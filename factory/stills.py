"""stills (agent): before the long render, a contact sheet of the story - each beat's opening frame (after the camera settles)
and its middle, rendered with the real look. The agent looks at it and signs it: jobs/<id>/stills_review.md `APPROVED <md5>`."""
import json, shutil
from .common import STUDIO, run, md5_file
from .render import story_hash, set_hash, bundle
from .agentfile import approved, need_review
from .sheet import sheet


def frames(job):
    pf = json.loads((job.work / 'gates' / 'probe_frames.json').read_text())
    first, mid, last = {}, {}, {}
    for f, why in pf['why'].items():
        for w in why:
            b, _, k = w.partition(' ')
            {'first': first, 'middle': mid, 'last': last}.get(k, {})[b] = int(f)
    out = []
    for b in sorted(first, key=first.get):
        out += [(min(first[b] + 6, last.get(b, first[b])), f'{b} open'), (mid.get(b, first[b]), f'{b} mid')]
    return sorted(set(out))


def inputs(job):
    return {'story': story_hash(job), 'set': set_hash(job)}


def run_stage(job):
    sh, rv = job.p('stills_sheet.jpg'), job.p('stills_review.md')
    if not sh.exists() or json.loads((job.work / 'stills.json').read_text() if (job.work / 'stills.json').exists() else '{}').get('story') != story_hash(job):
        fr = frames(job)
        d = job.work / 'stills'
        if d.exists():
            shutil.rmtree(d)
        run(['node', 'src/engine/tools/stills.mjs', str(bundle(job)), 'Video', str(d), ','.join(str(f) for f, _ in fr), '0.5'], cwd=STUDIO, timeout=3600)
        sheet([(d / f'f{f:04d}.jpg', f'{f}  {lab}') for f, lab in fr], sh, cols=6, title=f'{job.id} - stills ({job.story}) - {len(fr)} frames')
        (job.work / 'stills.json').write_text(json.dumps({'story': story_hash(job), 'frames': fr}))
    if not approved(rv, md5_file(sh)):
        need_review(job, 'stills', sh, rv, '\nJudge: every beat reads at phone size, the subject is clear, no face under the caption band, '
                    'no clipping, the set has no holes, people are generic cartoons (real public figures only on posters or text).')
    return {'sheet': md5_file(sh)}
