"""build (agent): the story folder studio/src/videos/<story>/ (timeline.ts, stage.ts, takes.ts, set.tsx, look.ts, sfx.ts),
made from the plan. The factory checks it belongs to this job: its timeline is this job's voice and words."""
from .common import NeedsAgent, StageFail, md5_file
from .render import story_hash

FILES = ['timeline.ts', 'stage.ts', 'takes.ts', 'set.tsx', 'look.ts', 'tsconfig.json']


def inputs(job):
    return {'story': story_hash(job) if job.story_dir.exists() else None, 'plan.md': md5_file(job.p('plan.md')), 'words.json': md5_file(job.p('words.json'))}


def run_stage(job):
    d = job.story_dir
    if not d.exists() or any(not (d / f).exists() for f in FILES):
        raise NeedsAgent(f'build the story at {d} from {job.p("plan.md")}: follow "build" in CLAUDE.md '
                         f'(copy src/videos/_template; timeline.ts from timeline.py with {job.p("words.json")})')
    from .gates import consistency
    iss, info = consistency(job, d)
    hard = [i for i in iss if i.get('hard')]
    if hard:
        raise StageFail('the story does not match this job:\n' + '\n'.join(f'- {i["kind"]}: {i["msg"]}' for i in hard))
    return {'frames': info['frames']}
