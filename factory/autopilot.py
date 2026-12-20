"""auto: one command from a link (or your analytics) to finished, optionally uploaded Shorts.

  python3 factory.py auto <url>                         research -> analytics -> 1 script -> voice -> video
  python3 factory.py auto <url> --count 3 --upload youtube,facebook --privacy public
  python3 factory.py auto --analytics-only --count 2    ideas from your channel analytics alone

Steps (each one is also its own command, so a stopped run can be continued by hand):
  1 research   factory.py research <url>          rank the channel, pick the references, read their transcripts
  2 analytics  factory.py analytics               your YouTube / Facebook performance (skipped when not connected)
  3 ideas      factory.py ideas <rid>             the agent writes new scripts modelled on what wins
  4 adopt      factory.py adopt <folder>          scripts become jobs NN_slug with their briefs
  5 voice      factory.py voice NN                ElevenLabs TTS; asks before spending credit (or --yes)
  6 video      factory.py run NN                  plan, build, gates, stills, render, mux, qa, seo, deliver
  7 upload     youtube_upload.py / facebook_upload.py upload NN   only with --upload"""
import subprocess
import sys

from .common import ROOT, PY, StageFail, find_job


def _confirm(question, yes):
    if yes:
        return True
    if not sys.stdin.isatty():
        print(f'{question} [not asked: no terminal; pass --yes to agree]')
        return False
    try:
        return input(f'{question} [y/N] ').strip().lower() in ('y', 'yes')
    except (EOFError, KeyboardInterrupt):
        return False


def _voices(jobs, yes):
    from . import voice
    todo = [j for j in jobs if not voice.inbox_has(j) and not j.voice.exists()]
    if not todo:
        return True
    why = voice.ready()
    if why:
        print(f'voice: cannot make voiceovers: {why}')
        return False
    chars = sum(len(voice.text_of(j)) for j in todo)
    bal = voice.balance()
    left = f', {bal["left"]:,} of {bal["limit"]:,} characters left' if bal else ''
    if not _confirm(f'Make {len(todo)} voiceover(s) with ElevenLabs: {chars:,} characters of credit{left}. Spend it?', yes):
        print('voice: skipped. Record your own voice as inbox/NN.mp3 or run `python3 factory.py voice NN` later.')
        return False
    ok = True
    for j in todo:
        try:
            voice.generate(j)
        except StageFail as error:
            print(f'[{j.id}] voice FAILED: {error}')
            ok = False
    return ok


def _upload(job, targets, privacy, publish_at):
    results = {}
    nn = f'{job.num:02d}'
    if 'youtube' in targets:
        cmd = [PY, 'youtube_upload.py', 'upload', nn]
        cmd += ['--publish-at', publish_at] if publish_at else (['--privacy', privacy] if privacy else [])
        results['youtube'] = subprocess.run(cmd, cwd=ROOT).returncode
    if 'facebook' in targets:
        cmd = [PY, 'facebook_upload.py', 'upload', nn]
        if publish_at:
            cmd += ['--publish-at', publish_at]
        elif privacy == 'public':
            cmd += ['--publish']        # otherwise Facebook keeps it as a draft for you to review
        results['facebook'] = subprocess.run(cmd, cwd=ROOT).returncode
    return results


def cmd_auto(a, select_agent):
    from . import research, analytics, ideate, runner, voice
    try:
        rid = None
        if a.url:
            rid = research.run_research(a.url, scan=a.scan, top=a.top, use_whisper=a.transcribe)
        elif not a.analytics_only:
            raise StageFail('give a link, or --analytics-only to write scripts from your channel analytics')
        if not a.no_analytics:
            print('\n== analytics ==')
            analytics.run_analytics(days=a.days)
        agent = select_agent()
        if agent is None:
            raise StageFail('auto needs an agent: pass --provider claude|chatgpt|antigravity (or run it in a terminal to choose)')
        print('\n== ideas ==')
        folder = ideate.run_ideas(agent, rid, a.count, use_analytics=not a.no_analytics, notes=a.notes or '')
        if a.review and not _confirm(f'Read {folder}/scripts.md. Make videos from these scripts?', False):
            print(f'Stopped before making jobs. Later: python3 factory.py adopt {folder.relative_to(ROOT)}')
            return 0
        print('\n== adopt ==')
        jobs = [find_job(i) for i in ideate.adopt(folder)]
        print('\n== voice ==')
        _voices(jobs, a.yes)
        print('\n== video ==')
        made = []
        for job in jobs:
            if not job.voice.exists() and not voice.inbox_has(job):
                print(f'[{job.id}] no voiceover; skipped')
                continue
            rc = runner.run_job(job, agent, a.until)
            print(f'[{job.id}] ' + {0: 'done', 1: 'FAILED (see jobs/%s/report_fail.md)' % job.id, 2: 'waiting for agent work'}[rc])
            if rc == 0 and job.has_delivered_video():
                made.append(job)
        targets = [t.strip() for t in (a.upload or '').split(',') if t.strip()]
        if targets and made:
            print('\n== upload ==')
            for job in made:
                print(f'[{job.id}] upload: {_upload(job, targets, a.privacy, a.publish_at)}')
        elif made:
            print('\nUpload when you are happy with them:')
            for job in made:
                print(f'  python3 youtube_upload.py upload {job.num:02d} --privacy public')
                print(f'  python3 facebook_upload.py upload {job.num:02d} --publish')
        print('\nDone:', ', '.join(f'deliver/{j.id}/{j.id}.mp4' for j in made) or 'no finished video')
        return 0 if made or a.until else 1
    except StageFail as error:
        print('STOP:', error)
        return 1
