"""gates: the pre-render checks. A hard fail sends the job back to build.

1. studio gates.ts (LOGIC FLOOR CAMIN CAMFACE CROP OCCL FGBLOCK CAMJUMP POP SNAP CAPWORDS CAPLEN CAPLANG CAPTIME SFX*, plus
   the factory checks TAKESTART BEATSYNC SEED PACE GAZESNAP LIMBPOP CAPFACE PUFF from check_factory.ts)
2. the browser probe on rendered stills (every beat's first / middle / last frame, every take start, every prop hold):
   VOID (magenta clear colour: any hole in the set), COPLANAR (parallel faces < 5 mm), PROPVIS (hero prop < 80 % visible)
3. job consistency: the story's timeline.ts is this job's voice (length within one frame) and script (every word, in order),
   its word timings match jobs/<id>/words.json, and the caption text is the script's.
usage (any story folder, e.g. a scratch copy):  python3 -m factory.gates --story _scratch_seed"""
import json, math, os, re, shutil, subprocess, sys
from pathlib import Path
from .common import STUDIO, WORK, StageFail, exe, md5_file, md5_tree, run
from .captions import read_timeline

PROBE_EXP = 'probe+void+noink+nobloom+nograde+nonoise+notone+nocolour+nolens'
VOID_MIN_PX = 1          # any magenta pixel fails (Rule: VOID)
PROPVIS_MIN = 0.8
TIMING_TOL = 0.1         # timeline words vs words.json


def ts_gates(story, out_json):
    Path(out_json).unlink(missing_ok=True)   # never read a stale result
    r = subprocess.run(exe(['npx', 'tsx', '--tsconfig', f'src/videos/{story}/tsconfig.json', 'src/engine/check/gates.ts']), cwd=STUDIO,
                       env={**os.environ, 'SF_GATES_JSON': str(out_json), 'SF_STORY': story}, capture_output=True, text=True, timeout=3600)
    if not Path(out_json).exists():
        raise StageFail(f'gates.ts did not run:\n{(r.stdout + r.stderr)[-3000:]}')
    d = json.loads(Path(out_json).read_text())
    d['text'] = r.stdout
    return d


def bundle_story(story, out):
    key = md5_tree(STUDIO / 'src') + md5_tree(STUDIO / 'public') + story
    kf = Path(str(out) + '.key')
    if Path(out).exists() and kf.exists() and kf.read_text() == key:
        return out
    if Path(out).exists():
        shutil.rmtree(out)
    run(['npx', 'remotion', 'bundle', 'src/index.ts', '--out-dir', str(out)], cwd=STUDIO, env={'VIDEO': story}, timeout=1800)
    kf.write_text(key)
    return out


def probe_frames(story, out_json):
    run(['npx', 'tsx', '--tsconfig', f'src/videos/{story}/tsconfig.json', 'src/engine/tools/probe_frames.ts', str(out_json)], cwd=STUDIO, timeout=1800)
    return json.loads(Path(out_json).read_text())


def magenta(png):
    import numpy as np
    from PIL import Image
    a = np.asarray(Image.open(png).convert('RGB')).astype(int)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    m = (r > 180) & (b > 180) & (g < 90) & (abs(r - b) < 70)
    n = int(m.sum())
    if not n:
        return 0, None
    ys, xs = m.nonzero()
    return n, [round(float(v), 2) for v in (xs.min() / a.shape[1], ys.min() / a.shape[0], xs.max() / a.shape[1], ys.max() / a.shape[0])]


def probe(story, work, frames=None, flicks=()):
    """-> issues [{kind, f, key, msg, hard}] from VOID / COPLANAR / PROPVIS, and LIMBPOP for flick candidates the camera sees"""
    work = Path(work); work.mkdir(parents=True, exist_ok=True)
    pf = probe_frames(story, work / 'probe_frames.json')
    fr = list(frames or pf['frames'])
    pts = {}
    for c in flicks:
        for f, xyz in c['pts'].items():
            pts.setdefault(str(f), []).append([c['who'], *xyz])
    fr = sorted(set(fr) | {int(f) for f in pts})
    (work / 'probe_pts.json').write_text(json.dumps(pts))
    b = bundle_story(story, work / 'bundle')
    out = work / 'probe'
    if out.exists():
        shutil.rmtree(out)
    run(['node', 'src/engine/tools/probe_stills.mjs', str(b), str(out), ','.join(map(str, fr))], cwd=STUDIO, timeout=7200, env={'SF_PROBE_PTS': str(work / 'probe_pts.json')})
    res = json.loads((out / 'probe.json').read_text())
    issues = []
    for f in fr:
        why = ', '.join(pf['why'].get(str(f), [])) or 'LIMBPOP candidate'
        n, box = magenta(out / f'p{f:05d}.png')
        if n >= VOID_MIN_PX:
            issues.append({'kind': 'VOID', 'f': f, 'key': f'f{f}', 'hard': True, 'msg': f'{n} px of empty background (magenta) at {box} (x0 y0 x1 y1 of the frame) - {why}: build the set out past the camera view'})
        r = res.get(str(f), {})
        if r.get('error'):
            issues.append({'kind': 'PROBE', 'f': f, 'key': f'f{f}', 'hard': True, 'msg': f'probe failed: {r["error"]}'})
        for h in r.get('coplanar', []):
            issues.append({'kind': 'COPLANAR', 'f': f, 'key': f'{h["at"]}', 'hard': True,
                           'msg': f'faces {h["gapMm"]} mm apart, {h["areaCm2"]} cm2 overlap at world {h["at"]} (screen {h["scr"]}): move one >= 5 mm'})
        for p in r.get('propvis', []):
            if p['moving']:
                continue
            if p['vis'] < PROPVIS_MIN or p.get('split'):
                occ = ', '.join(p['occluders']) or 'the frame edge'
                issues.append({'kind': 'PROPVIS', 'f': f, 'key': p['prop'], 'hard': True,
                               'msg': f'hero prop {p["prop"]} {p["vis"] * 100:.0f} % visible ({p["inFrame"] * 100:.0f} % in frame){", split by something in front" if p.get("split") else ""}, hidden by {occ} - {why}'})
    for c in flicks:
        seen = [int(f) for f in c['pts'] if any(p['seen'] for p in res.get(str(f), {}).get('points', []) if p['who'] == c['who'])]
        if seen:
            issues.append({'kind': 'LIMBPOP', 'f': min(seen), 'key': c['key'], 'hard': True,
                           'msg': f"{c['key'].split('/')[0]} is off camera but its {c['key'].split('/')[1]} is seen in the frame for only {len(seen)} frame(s) ({min(seen)}-{max(seen)}): a disembodied arm flick - keep the gesture out of the frame or the person in it"})
    return issues, {'frames': len(fr), 'dir': str(out)}


def consistency(job, story_dir):
    """the story's timeline.ts belongs to this job's voice and script"""
    T = read_timeline(story_dir / 'timeline.ts')
    issues = []
    pr = json.loads(job.p('probe.json').read_text())
    tot_story, tot_voice = math.ceil(T['VOICE_END'] * 30), math.ceil(pr['duration'] * 30)
    if abs(T['VOICE_END'] - pr['duration']) > 1 / 30:
        issues.append({'kind': 'VOICELEN', 'f': 0, 'key': 'timeline', 'hard': True, 'msg': f'timeline VOICE_END {T["VOICE_END"]} s vs voice {pr["duration"]:.3f} s - regenerate timeline.ts from this voice'})
    toks = job.p('script.txt').read_text(encoding='utf-8').split()
    words = [w[0] for w in T['WORDS']]
    if words != toks:
        import difflib
        d = [x for x in difflib.ndiff(toks, words) if x[0] in '+-'][:6]
        issues.append({'kind': 'SCRIPTWORDS', 'f': 0, 'key': 'timeline', 'hard': True, 'msg': f'timeline words differ from script.txt: {d}'})
    else:
        W = json.loads(job.p('words.json').read_text())
        diffs = [max(abs(a[1] - b['s']), abs(a[2] - b['e'])) for a, b in zip(T['WORDS'], W)]
        mx = max(diffs) if diffs else 0
        if mx > TIMING_TOL:
            i = diffs.index(mx)
            issues.append({'kind': 'WORDTIME', 'f': round(T['WORDS'][i][1] * 30), 'key': 'timeline', 'hard': True,
                           'msg': f'timeline word {i} "{words[i]}" is {mx * 1000:.0f} ms from words.json - regenerate timeline.ts (timeline.py)'})
        else:
            issues.append({'kind': 'WORDTIME', 'f': 0, 'key': 'timeline', 'hard': False, 'info': True,
                           'msg': f'timeline word timings within {mx * 1000:.0f} ms of words.json'})
    # captions cover every word once, in order (CAPWORDS in gates.ts does the same on the timeline)
    nxt = 0
    for a, b in T['CAPS']:
        if a != nxt:
            issues.append({'kind': 'CAPWORDS', 'f': 0, 'key': 'caps', 'hard': True, 'msg': f'caption starts at word {a}, expected {nxt}'}); break
        nxt = b + 1
    if nxt != len(T['WORDS']):
        issues.append({'kind': 'CAPWORDS', 'f': 0, 'key': 'caps', 'hard': True, 'msg': f'words {nxt}.. never captioned'})
    return issues, {'frames': tot_story, 'voice_frames': tot_voice}


def report(title, ts, pr, cons, path):
    allh = [g for g in ts['issues'] if g.get('hard')] + [g for g in pr if g.get('hard')] + [g for g in cons if g.get('hard')]
    warn = [g for g in ts['issues'] if not g.get('hard') and not g.get('waived')] + [g for g in cons if not g.get('hard') and not g.get('info')]
    L = [f'# Gates - {title}', '', f'**{"PASS" if not allh else "FAIL"}**: {len(allh)} hard, {len(warn)} warnings, {ts["waived"]} waived', '']
    def grp(items):
        G = {}
        for g in items:
            G.setdefault((g['kind'], g['key']), []).append(g)
        return G
    if allh:
        L += ['## Hard fails', '']
        for (k, key), l in sorted(grp(allh).items()):
            fr = sorted(x['f'] for x in l)
            L.append(f'- **{k}** {key} x{len(l)} frames {fr[0]}-{fr[-1]}: {l[0]["msg"]}')
        L.append('')
    if warn:
        L += ['## Warnings', '']
        for (k, key), l in sorted(grp(warn).items()):
            fr = sorted(x['f'] for x in l)
            L.append(f'- {k} {key} x{len(l)} frames {fr[0]}-{fr[-1]}: {l[0]["msg"]}')
        L.append('')
    info = [g for g in cons if g.get('info')]
    if info:
        L += ['## Notes', ''] + [f'- {g["msg"]}' for g in info] + ['']
    Path(path).write_text('\n'.join(L), encoding='utf-8')
    return allh, warn


def check_story(story, work, job=None):
    work = Path(work); work.mkdir(parents=True, exist_ok=True)
    ts = ts_gates(story, work / 'gates_ts.json')
    pr, pinfo = probe(story, work, flicks=ts.get('flicks', []))
    cons, cinfo = consistency(job, STUDIO / 'src' / 'videos' / story) if job else ([], {})
    allh, warn = report(job.id if job else story, ts, pr, cons, work / 'gates_report.md')
    return allh, warn, {'probe_frames': pinfo['frames'], 'probe_dir': pinfo['dir'], **cinfo}


# ---------------- stage ----------------
def inputs(job):
    from .render import story_hash
    return {'story': story_hash(job), 'words.json': md5_file(job.p('words.json')), 'script.txt': md5_file(job.p('script.txt')),
            'voice': md5_file(job.voice), 'gates.py': md5_file(__file__)}


def run_stage(job):
    if not (job.story_dir / 'timeline.ts').exists():
        raise StageFail(f'no story at {job.story_dir} - build first')
    allh, warn, info = check_story(job.story, job.work / 'gates', job)
    shutil.copyfile(job.work / 'gates' / 'gates_report.md', job.p('gates_report.md'))
    job.log(f'gates: {len(allh)} hard, {len(warn)} warnings, {info["probe_frames"]} probe stills -> gates_report.md')
    if allh:
        kinds = sorted({g['kind'] for g in allh})
        raise StageFail(f'{len(allh)} hard gate failures ({", ".join(kinds)}) - see jobs/{job.id}/gates_report.md; back to build')
    return {'hard': 0, 'warnings': len(warn), 'probe_frames': info['probe_frames']}


if __name__ == '__main__':
    import argparse
    ap = argparse.ArgumentParser(); ap.add_argument('--story', required=True); a = ap.parse_args()
    allh, warn, info = check_story(a.story, WORK / '_gates' / a.story)
    print(Path(WORK / '_gates' / a.story / 'gates_report.md').read_text())
    sys.exit(1 if allh else 0)
