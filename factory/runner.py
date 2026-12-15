"""The batch runner: run / run --all / status / redo. State lives only in jobs/<id>/.stage/*.json stamps.

Each stage module has inputs(job) -> {name: md5/value} and run_stage(job) -> outputs. A stage re-runs only when an input
changed (its stamp records them). A creative stage raises NeedsAgent with what is needed. The selected agent does that
work in an unattended run, and the runner checks the stage again."""
import importlib, json, re, subprocess, time
from .common import STAGES, AGENT_STAGES, ROOT, StageFail, NeedsAgent, all_jobs, find_job, config

MOD = {s: f'factory.{s}' for s in STAGES}


def stage_mod(s):
    return importlib.import_module(MOD[s])


def report_fail(job, stage, msg):
    job.log(f'FAIL {stage}: {msg}')
    with open(job.p('report_fail.md'), 'a', encoding='utf-8') as f:
        f.write(f'## {time.strftime("%Y-%m-%d %H:%M")} - {stage} failed\n\n```\n{msg}\n```\n\n'
                + ('A hard gate failure sends the job back to build: fix the story, then run again.\n\n' if stage == 'gates' else ''))


def headless(job, stage, need_msg, agent):
    """Run the selected agent for a creative stage and save its output."""
    settings = config().get('headless', {})
    prompt = (ROOT / 'factory' / 'prompts' / f'{stage}.md').read_text(encoding='utf-8')
    command = agent.command(f'{prompt}\n\nJob: {job.id}\n\nWhat the runner says is needed:\n{need_msg}', settings)
    timeout = int(settings.get('timeout_s', 7200))
    limit_wait = float(settings.get('limit_wait_h', 6)) * 3600
    job.log(f'headless: {agent.label} ({agent.model}) for {stage}')
    waited = 0
    while True:
        started = time.monotonic()
        try:
            result = subprocess.run(command, cwd=ROOT, stdin=subprocess.DEVNULL,
                                    capture_output=True, text=True, timeout=timeout)
        except subprocess.TimeoutExpired as error:
            raise StageFail(f'{agent.label} timed out after {timeout} seconds during {stage}.') from error
        except OSError as error:
            raise StageFail(f'Could not start {agent.label}: {error}') from error

        session_id, agent_error = agent.result_status(result.stdout)
        extension = 'jsonl' if agent.provider == 'chatgpt' else 'json'
        job.p('log').mkdir(exist_ok=True)
        output = job.p('log', f'{time.strftime("%Y%m%d-%H%M%S")}_{stage}.{extension}')
        output.write_text(result.stdout or json.dumps({'stderr': result.stderr[-4000:]}), encoding='utf-8')
        job.log(f'headless {stage}: exit {result.returncode} in {time.monotonic() - started:.0f}s '
                f'session {session_id} -> {output.name}')
        if result.returncode == 0 and not agent_error:
            return

        diagnostic = str(agent_error or result.stderr.strip() or result.stdout.strip())
        retry_wait = min(900, limit_wait - waited)
        failure_output = f'{diagnostic}\n{result.stderr}'
        if retry_wait <= 0 or not re.search(r'hit your .{0,20}limit|usage[ _]limit|rate[ _]limit', failure_output, re.I):
            raise StageFail(f'{agent.label} failed during {stage} (exit {result.returncode}): {diagnostic[-800:]}')
        reset = re.search(r'resets [^"\n]{0,40}', failure_output)
        reset_note = f' ({reset.group(0)})' if reset else ''
        job.log(f'{agent.label} usage limit reached{reset_note}. Retrying {stage} in {retry_wait:g} seconds.')
        time.sleep(retry_wait)
        waited += retry_wait


def run_job(job, agent=None, until=None, quiet=False, _fix=0):
    """-> 0 delivered / up to `until`, 1 failed, 2 waiting for the agent.
    Headless: a hard gates failure goes back to a build run with the report, up to config headless.gate_fixes times."""
    for s in STAGES:
        m = stage_mod(s)
        tries = 0
        while True:
            inp = {}
            try:
                inp = m.inputs(job)
                if job.fresh(s, inp) and (s != 'deliver' or job.has_delivered_video()):
                    if not quiet: print(f'[{job.id}] {s:<8} up to date')
                    break
                job.log(f'{s}: running')
                out = m.run_stage(job)
                job.write_stamp(s, inp, outputs=out or {})
                if s == 'deliver':
                    from .deliver import write_batch_report
                    write_batch_report()
                job.log(f'{s}: ok')
                break
            except NeedsAgent as e:
                if agent and tries == 0 and s in AGENT_STAGES:
                    tries += 1
                    try:
                        headless(job, s, str(e), agent)
                    except StageFail as f:
                        report_fail(job, s, str(f)); return 1
                    continue
                job.log(f'{s}: waiting for the agent')
                print(f'\n[{job.id}] {s.upper()} needs agent work:\n{e}\n')
                return 2
            except StageFail as e:
                job.write_stamp(s, inp, ok=False, note=str(e)[:4000])
                report_fail(job, s, str(e))
                if agent and s == 'gates' and _fix < int(config().get('headless', {}).get('gate_fixes', 2)):
                    msg = (f'The gates found hard failures in the story you built. Read {job.p("gates_report.md")}, fix every '
                           f'hard failure in studio/src/videos/{job.story}/ (move faces >= 5 mm apart, keep hero props unsplit '
                           f'and >= 80 % visible, extend the set past every view...), then run '
                           f'`python3 factory.py run {job.num:02d} --until gates`.\n{e}')
                    job.log(f'gates failed: headless build fix {_fix + 1}')
                    try:
                        headless(job, 'build', msg, agent)
                    except StageFail as f:
                        report_fail(job, 'build', str(f)); return 1
                    return run_job(job, agent, until, quiet, _fix + 1)
                return 1
            except Exception as e:   # a crash is a failure with its traceback, never a silent pass
                import traceback
                msg = f'{type(e).__name__}: {e}\n' + traceback.format_exc()[-3000:]
                job.write_stamp(s, inp, ok=False, note=msg[:4000])
                report_fail(job, s, msg)
                print(f'[{job.id}] {s} crashed: {type(e).__name__}: {e}')
                return 1
        if until and s == until:
            return 0
    return 0


def _skip_delivered(job):
    if not job.has_delivered_video():
        return False
    print(f'[{job.id}] Skipped. Already generated at {job.delivered_video.relative_to(ROOT)}')
    return True


def cmd_run(key, agent=None, until=None, *, select_agent=None):
    job = find_job(key)
    # Stage checks are also used to verify work during an explicit redo.
    full_run = until in (None, 'deliver')
    if full_run and _skip_delivered(job):
        return 0
    if select_agent:
        agent = select_agent()
        if full_run and _skip_delivered(job):
            return 0
    return run_job(job, agent, until)


def cmd_run_all(agent=None, until=None, *, select_agent=None):
    from .jobs import pair
    jobs = all_jobs()
    pending = [job for job in jobs if not _skip_delivered(job)]
    if not pending:
        print('No videos to generate.')
        return 0

    pairs, unmatched, conflicts = pair({j.num: j.id for j in jobs})
    runnable = {j.num for j in pending if j.num in pairs or j.voice.exists()}
    missing = {j.num for j in pending if j.num not in runnable and j.num not in conflicts}
    if missing:
        from . import voice
        voice_issue = voice.ready()
        if voice_issue is None:
            runnable.update(missing)
        else:
            print(f'{len(missing)} pending jobs need a voiceover. {voice_issue}')
    todo = [j for j in pending if j.num in runnable]
    for u in unmatched: print('UNMATCHED in inbox/:', u)
    for job in pending:
        if job.num in conflicts:
            print(f'CONFLICT job {job.num:02d}: {", ".join(conflicts[job.num])}')
    print(f'{len(todo)} jobs to run: {", ".join(j.id for j in todo)}')
    if not todo:
        return 0

    if select_agent:
        agent = select_agent()
    res = {}
    success = f'completed through {until}' if until and until != 'deliver' else 'delivered'
    for j in todo:   # one job at a time: a render uses every core
        if _skip_delivered(j):
            continue
        rc = run_job(j, agent, until)
        res[j.id] = {0: success, 1: 'FAILED', 2: 'waiting for agent'}[rc]
    if res:
        from .deliver import write_batch_report
        write_batch_report()
        print('\n'.join(f'{k:<34} {v}' for k, v in res.items()))
    return 0 if all(v == success for v in res.values()) else 1


def cmd_redo(key, frm, agent=None):
    if frm not in STAGES:
        raise SystemExit(f'unknown stage {frm!r}; stages: {" ".join(STAGES)}')
    job = find_job(key)
    job.clear_stamps(frm)
    if frm == 'render':   # a forced re-render: forget which frames are current
        from .render import forget_frames
        forget_frames(job)
    job.log(f'redo from {frm}')
    return run_job(job, agent)


def cmd_status():
    rows = []
    for j in all_jobs():
        last, failed, checks = '-', '', []
        for s in STAGES:
            st = j.stamp(s)
            if not st: break
            if not st.get('ok'):
                failed = f'FAILED {s}'; break
            last = s
        g = j.stamp('gates'); q = j.stamp('qa'); mx = j.stamp('mux')
        if g and g.get('ok'): checks.append(f"gates {g['outputs'].get('hard', 0)}h/{g['outputs'].get('warnings', 0)}w")
        if mx and mx.get('ok'): checks.append('audio ok')
        if q and q.get('ok'): checks.append(f"qa {q['outputs'].get('verdict', '')} {q['outputs'].get('warnings', 0)}w")
        voice = 'voice' if j.voice.exists() else ('inbox' if _in_inbox(j) else '-')
        video = str(j.delivered_video.relative_to(ROOT)) if j.has_delivered_video() else ''
        rows.append((j.id, voice, failed or last, ', '.join(checks), video))
    w = [max(len(r[i]) for r in rows + [('job', 'voice', 'last stage', 'checks', 'output')]) for i in range(5)]
    hdr = ('job', 'voice', 'last stage', 'checks', 'output')
    print('  '.join(h.ljust(w[i]) for i, h in enumerate(hdr)))
    for r in rows:
        print('  '.join(c.ljust(w[i]) for i, c in enumerate(r)))
    return 0


def _in_inbox(j):
    from .jobs import pair
    return j.num in pair({j.num: j.id})[0]
