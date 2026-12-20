"""ideas + adopt: new Bangla scripts modelled on a research run and/or your channel analytics, written by the selected
agent (Claude Code, ChatGPT/Codex or Antigravity), then adopted as factory jobs.

  python3 factory.py ideas                       from the latest research run + latest analytics, 3 scripts
  python3 factory.py ideas <rid> --count 5       from a named research run (research/<rid>/)
  python3 factory.py ideas --analytics-only      from your channel analytics alone
  python3 factory.py ideas --check research/<rid>/ideas-<n>   validate an ideas folder (the agent runs this)
  python3 factory.py adopt research/<rid>/ideas-<n> [--pick 1,3]
        append the scripts to starter/scripts/generated-scripts-bangla.md with the next free job numbers, save their
        briefs (format, hook, visual direction, references) and create the jobs (factory.py jobs)."""
import json
import re
import subprocess
import time
from pathlib import Path

from .common import JOBS, RESEARCH, ROOT, SCRIPTS_GENERATED, BRIEFS_GENERATED, StageFail, all_jobs, config
from .jobs import all_entries, parse, cmd_jobs

MIN_WORDS, MAX_WORDS = 80, 190
BENGALI = re.compile(r'[\u0980-\u09FF]')


def check(folder):
    """-> list of problems with folder/scripts.md and briefs.json (empty when good)"""
    folder = Path(folder)
    problems = []
    sp = folder / 'scripts.md'
    if not sp.exists():
        return [f'{sp} is missing']
    entries, parse_problems = parse(sp.read_text(encoding='utf-8'))
    problems += parse_problems
    if not entries:
        problems.append('scripts.md has no script in the `## N. Title` + `**Final Script:**` format')
    existing = {e['title'].strip().lower() for e in all_entries()[0]}
    for e in entries:
        text = ' '.join(e['lines'])
        words = len(text.split())
        if not BENGALI.search(text):
            problems.append(f'script {e["num"]}: not in Bengali script')
        if not MIN_WORDS <= words <= MAX_WORDS:
            problems.append(f'script {e["num"]}: {words} words (want {MIN_WORDS}-{MAX_WORDS}, about 45-65 s)')
        if re.search(r'#\w|[\U0001F300-\U0001FAFF]', text):
            problems.append(f'script {e["num"]}: hashtags or emoji in the spoken script')
        if e['title'].strip().lower() in existing:
            problems.append(f'script {e["num"]}: "{e["title"]}" already exists as a job')
    bp = folder / 'briefs.json'
    if not bp.exists():
        problems.append(f'{bp} is missing')
    else:
        try:
            briefs = json.loads(bp.read_text(encoding='utf-8'))
            for e in entries:
                if str(e['num']) not in briefs:
                    problems.append(f'briefs.json has no entry "{e["num"]}"')
        except ValueError as error:
            problems.append(f'briefs.json is not valid JSON: {error}')
    return problems


def cmd_check(folder):
    problems = check(folder)
    for p in problems:
        print('PROBLEM:', p)
    if not problems:
        n = len(parse((Path(folder) / 'scripts.md').read_text(encoding='utf-8'))[0])
        print(f'OK: {n} scripts ready. Adopt them with: python3 factory.py adopt {folder}')
    return 1 if problems else 0


def _out_folder(rid):
    base = RESEARCH / (rid or f'{time.strftime("%Y%m%d-%H%M")}_analytics')
    base.mkdir(parents=True, exist_ok=True)
    n = 1
    while (base / f'ideas-{n}').exists():
        n += 1
    out = base / f'ideas-{n}'
    out.mkdir()
    return out


def run_ideas(agent, rid=None, count=3, use_analytics=True, notes=''):
    """-> the ideas folder, checked. Raises StageFail when the agent's scripts do not pass the check."""
    research = RESEARCH / rid if rid else None
    if research and not (research / 'research.json').exists():
        raise StageFail(f'no research run {rid} (research/{rid}/research.json); run: python3 factory.py research <url>')
    analytics = RESEARCH / 'analytics' / 'latest.md'
    if not research and not (use_analytics and analytics.exists()):
        raise StageFail('nothing to learn from: run `python3 factory.py research <url>` or `python3 factory.py analytics` first')
    out = _out_folder(rid)
    rel = lambda p: str(p.relative_to(ROOT))
    titles = sorted({e['title'] for e in all_entries()[0]})
    context = [f'Output folder: {rel(out)}', f'Number of scripts: {count}']
    if research:
        context += [f'Research: {rel(research / "research.json")} and {rel(research / "report.md")}']
    if use_analytics and analytics.exists():
        context += [f'Channel analytics: {rel(analytics)}']
    if notes:
        context += [f'Notes from the person: {notes}']
    context += ['Titles that already exist (do not repeat these topics):'] + [f'- {t}' for t in titles]
    prompt = (ROOT / 'factory' / 'prompts' / 'ideate.md').read_text(encoding='utf-8') + '\n\n' + '\n'.join(context)

    settings = dict(config().get('headless', {}))
    if agent.provider == 'claude':   # fact-checking needs the web; the stage prompts do not
        settings['allowed_tools'] = list(settings.get('allowed_tools', [])) + ['WebSearch', 'WebFetch']
    command = agent.command(prompt, settings)
    print(f'ideas: {agent.label} ({agent.model}) is writing {count} scripts into {rel(out)}', flush=True)
    t0 = time.monotonic()
    try:
        result = subprocess.run(command, cwd=ROOT, stdin=subprocess.DEVNULL, capture_output=True, text=True,
                                timeout=int(settings.get('timeout_s', 7200)))
    except subprocess.TimeoutExpired as error:
        raise StageFail(f'{agent.label} timed out writing scripts') from error
    (out / 'agent_log.json').write_text(result.stdout or json.dumps({'stderr': result.stderr[-4000:]}), encoding='utf-8')
    _, agent_error = agent.result_status(result.stdout)
    if result.returncode != 0 or agent_error:
        raise StageFail(f'{agent.label} failed writing scripts: {str(agent_error or result.stderr)[-800:]}')
    problems = check(out)
    if problems:
        raise StageFail(f'the scripts in {rel(out)} do not pass the check:\n- ' + '\n- '.join(problems))
    print(f'ideas: {len(parse((out / "scripts.md").read_text(encoding="utf-8"))[0])} scripts in {rel(out)} '
          f'({time.monotonic() - t0:.0f}s). Read them in {rel(out / "scripts.md")}', flush=True)
    return out


def next_number():
    used = {e['num'] for e in all_entries()[0]} | {j.num for j in all_jobs()}
    return max(used, default=0) + 1


def adopt(folder, pick=None):
    """-> the new job ids"""
    folder = Path(folder)
    if not folder.is_absolute():
        folder = ROOT / folder
    problems = check(folder)
    if problems:
        raise StageFail('not adopting; fix these first:\n- ' + '\n- '.join(problems))
    text = (folder / 'scripts.md').read_text(encoding='utf-8')
    entries, _ = parse(text)
    briefs = json.loads((folder / 'briefs.json').read_text(encoding='utf-8'))
    if pick:
        entries = [e for e in entries if e['num'] in pick]
        if not entries:
            raise StageFail(f'--pick {pick} matches no script number in {folder}/scripts.md')
    n = next_number()
    if n + len(entries) - 1 > 99:
        raise StageFail('job numbers are two digits (01-99) and would pass 99; archive finished jobs first')
    section = {'Real Story': 'REAL STORY', 'What If': 'WHAT IF', 'Why': 'WHY', 'How': 'HOW'}
    blocks, all_briefs = [], json.loads(BRIEFS_GENERATED.read_text(encoding='utf-8')) if BRIEFS_GENERATED.exists() else {}
    source = str(folder.relative_to(ROOT))
    nums = []
    for e in entries:
        brief = dict(briefs.get(str(e['num'])) or {})
        brief['ideas'] = source
        all_briefs[str(n)] = brief
        blocks.append(f'# {section[e["type"]]}\n\n## {n}. {e["title"]}\n\n**Final Script:**\n\n' + '\n'.join(e['lines'])
                      + f'\n\n**Source:** {source} script {e["num"]}\n\n---\n')
        nums.append(n)
        n += 1
    SCRIPTS_GENERATED.parent.mkdir(parents=True, exist_ok=True)
    head = '' if SCRIPTS_GENERATED.exists() else ('# Generated Shorts Scripts (Bangla)\n\nScripts adopted from '
                                                  '`python3 factory.py ideas`. Edit a script here, then run `python3 factory.py jobs`.\n\n')
    with SCRIPTS_GENERATED.open('a', encoding='utf-8') as f:
        f.write(head + '\n'.join(blocks) + '\n')
    BRIEFS_GENERATED.write_text(json.dumps(all_briefs, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    cmd_jobs()
    ids = [p.name for p in sorted(JOBS.iterdir()) if p.is_dir() and re.match(r'\d\d_', p.name) and int(p.name[:2]) in nums]
    print('adopted as jobs:', ', '.join(ids))
    return ids
