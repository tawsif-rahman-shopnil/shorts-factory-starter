"""plan (agent): jobs/<id>/plan.md - the beats, the kit, the people and the hook, written from the script and words.json.
Required sections: '## Story' (the story folder name), '## Kit', '## Beats' (one line per beat: `- [name] first words... - what we see`),
'## People' (every character: generic kit cartoon; real public figures only as posters, ballots or text)."""
import re
from .common import NeedsAgent, StageFail, md5_file

NEED = ['## Story', '## Kit', '## Beats', '## People']


def inputs(job):
    p = job.p('plan.md')
    return {'words.json': md5_file(job.p('words.json')), 'script.txt': md5_file(job.p('script.txt')), 'plan.md': md5_file(p) if p.exists() else None}


def run_stage(job):
    p = job.p('plan.md')
    if not p.exists():
        raise NeedsAgent(f'write {p}: follow "plan" in CLAUDE.md (sections {", ".join(NEED)}); timings are in {job.p("words.json")} '
                         f'and {job.p("align_report.md")}')
    s = p.read_text(encoding='utf-8')
    miss = [h for h in NEED if h not in s]
    if miss:
        raise StageFail(f'plan.md lacks {", ".join(miss)}')
    beats = re.findall(r'^- \[(\w+)\]', s.split('## Beats', 1)[1], re.M)
    if len(beats) < 4:
        raise StageFail(f'plan.md lists {len(beats)} beats; a Short needs at least 4 (one every 3-6 s)')
    story = re.search(r'## Story\s+`?([\w./-]+?)/?`?\s*$', s, re.M)   # a bare name or a path; the folder is its last part
    if not story:
        raise StageFail('plan.md: put the story folder name under ## Story')
    name = story.group(1).rstrip('/').split('/')[-1]
    if not re.fullmatch(r'\w[\w-]*', name) or name in ('studio', 'src', 'videos', '_template'):
        raise StageFail(f'plan.md: "{story.group(1)}" under ## Story is not a story folder name')
    if name != job.story:
        m = job.meta; m['story'] = name; job.save_meta(m)
    return {'beats': len(beats), 'story': name}
