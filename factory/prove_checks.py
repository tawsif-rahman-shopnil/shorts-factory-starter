"""Prove every new check: put each fault seen on the Yamaguchi video back into a scratch copy of 03_yamaguchi and watch its
check fail; then run the same checks on the final Yamaguchi story and watch them pass.
usage: python3 -m factory.prove_checks [KIND ...]      -> work/check_proofs/PROOFS.md (scratch stories are removed after)"""
import json, re, shutil, subprocess, sys, time
from pathlib import Path
from .common import STUDIO, WORK
from . import gates

SRC = STUDIO / 'src' / 'videos' / '03_yamaguchi'
OUT = WORK / 'check_proofs'
KIT = STUDIO / 'src' / 'engine' / 'kits' / 'japan' / 'japan.tsx'


def edit(path, old, new):
    s = path.read_text(encoding='utf-8')
    if s.count(old) != 1:
        raise SystemExit(f'{path.name}: expected one "{old[:70]}", found {s.count(old)}')
    path.write_text(s.replace(old, new), encoding='utf-8')


def local_kit(d, *edits):
    """a faulty copy of the Japan kit inside the scratch story; set.tsx imports it instead of the engine kit"""
    s = KIT.read_text(encoding='utf-8').replace("from '../../", "from '../../engine/").replace("from './", "from '../../engine/kits/japan/")
    for old, new in edits:
        if s.count(old) != 1:
            raise SystemExit(f'kit: expected one "{old[:70]}", found {s.count(old)}')
        s = s.replace(old, new)
    (d / 'japan_fault.tsx').write_text(s, encoding='utf-8')
    edit(d / 'set.tsx', "from '../../engine/kits/japan/japan';", "from './japan_fault';")


def restore_crane(d):
    """the original 'dist' take: one crane move from the explosion framing to the 3 KM wide (no cut)"""
    p = d / 'takes.ts'; s = p.read_text(encoding='utf-8')
    a = s.index("  {name: 'dist',"); b = s.index("  {name: 'hurt',")
    s = s[:a] + """  {name: 'dist', why: 'crane high over the street - the red arc measures 3 KM', keys: [
    K(R.dist, 'yamaguchi', 'FS', 78, -4, 54, {sy: -0.4, push: 1.02, settle: [0, 0.01]}),
    K(t('dist', 'blast') - 0.1, 'yamaguchi', 'WS', 84, 8, 56, {sy: -0.72, move: 'pullpush', bump: 0.1, lead: 0.15, dur: 1.1, push: 1.02})]},
""" + s[b:]
    p.write_text(s, encoding='utf-8')


# kind: (what happened on Yamaguchi, how the fault is put back, probe frames or None for the TS gates)
FAULTS = {
    'BEATSYNC': ('Train cut out of frame for 7 frames: motion timed in seconds while the scene switched by frame',
                 lambda d: edit(d / 'stage.ts', "if (f < S('home')) return TRAIN_STOP", "if (t < 25.6) return TRAIN_STOP"), None),
    'TAKESTART': ('One frame of the previous room at a cut: the take started before its beat',
                  lambda d: edit(d / 'takes.ts', "K(R.train, 'yamab', 'WS', 14, 6, 44, {push: 1.03}),", "K(R.train - 0.04, 'yamab', 'WS', 14, 6, 44, {push: 1.03}),"), None),
    'SEED': ('Faces flickering on walking people: seed taken from position',
             lambda d: edit(d / 'stage.ts', "{bg: true, seed: 4.1, pace: 2.1}", "{bg: true, pace: 2.1}"), None),
    'PACE': ('Feet sliding: step rate not matched to speed',
             lambda d: edit(d / 'stage.ts', "...(walking ? {pace: 2.8} : {})", "...(walking ? {pace: 2.0} : {})"), None),
    'GAZESNAP': ('Head snapping to a new target: gaze switched on one frame',
                 lambda d: edit(d / 'stage.ts', "const gz = (f: number, keys: [number, Gz][], n = 6)", "const gz = (f: number, keys: [number, Gz][], n = 0)"), None),
    'LIMBPOP': ('Arm popping for one frame: the official points during the certificate close-up',
                lambda d: edit(d / 'stage.ts', "[w('y2009', 'স্বীকার') + 6, 'idle', 'happy']],", "[w('y2009', 'স্বীকার') + 6, 'point', 'happy']],"), 'flick'),
    'CAPFACE': ('Caption over a face: the crane to the 3 KM wide dragged his face through the caption band',
                lambda d: restore_crane(d), None),
    'PUFF': ('Smoke puffs popping: particles recycled at full size',
             lambda d: local_kit(d, ("const SMOKE_PUFF = particle('japan.smoke', (u) => (0.8 + u * 3.2) * puffEnv(u));", "const SMOKE_PUFF = particle('japan.smoke', (u) => (0.8 + u * 3.2));")), None),
    'CAMJUMP': ('Camera nudge inside a take',
                lambda d: edit(d / 'takes.ts', "    K(t('clock', '15') - 0.05, 'prop:clock', 'CU', -6, -4, 32, {move: 'dolly', lead: 0.1, dur: 0.5, push: 1.04})]},",
                               "    K(t('clock', '15') - 0.05, 'prop:clock', 'CU', -6, -4, 32, {move: 'dolly', lead: 0.1, dur: 0.5, push: 1.04}),\n    K(t('clock', 'মিনিট'), 'prop:clock', 'CU', 14, -4, 32, {move: 'dolly', lead: 0, dur: 0.034, smooth: 0, push: 1.04})]},"), None),
    'COPLANAR': ('Calendar shimmering: hung flush with the koshi lattice (front faces at z -0.015)',
                 lambda d: local_kit(d, ("p={CAL} s={[1.35, 1.8]} />", "p={[CAL[0], CAL[1], -0.015]} s={[1.35, 1.8]} />")), 'hook'),
    'PROPVIS': ('Station sign split by a pillar: prop placed behind geometry',
                lambda d: edit(d / 'set.tsx', "export const SetAfter: React.FC<P> = () => null;",
                               "import {SSIGN} from '../../engine/kits/japan/japanData';\nexport const SetAfter: React.FC<P> = () => (<mesh position={[SSIGN[0] + 0.1, 2.6, SSIGN[2] + 0.9]}><boxGeometry args={[0.45, 5.2, 0.45]} /><meshBasicMaterial color='#5a5048' /></mesh>);"), 'naga'),
    'VOID': ('Holes past the set: the street ground ended at z = 13 and the wide shots of Hiroshima saw past it',
             lambda d: local_kit(d, ("b.box('dirt', ruin ? '#a8988a' : '#d4c09c', [-5, -0.04, 14.5], [70, 0.08, 31], undefined, [4, 4]);", "b.box('dirt', ruin ? '#a8988a' : '#d4c09c', [-5, -0.04, 6], [70, 0.08, 14], undefined, [4, 4]);"),
                                 ("b.box('grass', '#8fb070', [-50, -0.06, -45], [200, 0.1, 170], undefined, [2, 2]);", "b.box('grass', '#8fb070', [-50, -0.06, -60], [200, 0.1, 140], undefined, [2, 2]);")), 'hiro'),
}


def frames_for(story, beat):
    """the probe frames inside the beat, plus one every 10 frames of it"""
    pf = gates.probe_frames(story, WORK / '_gates' / f'{story}_frames.json')
    T = __import__('factory.captions', fromlist=['read_timeline']).read_timeline(STUDIO / 'src' / 'videos' / story / 'timeline.ts')
    st = sorted(T['SHOT_START'].items(), key=lambda kv: kv[1]); a = T['SHOT_START'][beat]
    b = next((v for _, v in st if v > a), pf.get('total', a + 90))
    return sorted({f for f in pf['frames'] if a <= f < b} | set(range(a, b, 10)))


def prove(kind):
    what, put_back, probe_beat = FAULTS[kind]
    story = f'_scratch_{kind.lower()}'
    d = STUDIO / 'src' / 'videos' / story
    if d.exists():
        shutil.rmtree(d)
    shutil.copytree(SRC, d)
    put_back(d)
    t = time.time()
    try:
        if probe_beat is None:
            ts = gates.ts_gates(story, WORK / '_gates' / f'{story}.json')
            hits = [g for g in ts['issues'] if g['kind'] == kind and g.get('hard')]
        else:
            fl = []
            if probe_beat == 'flick':
                fl = gates.ts_gates(story, WORK / '_gates' / f'{story}.json').get('flicks', []); fr = [0]
            else:
                fr = sorted(set(frames_for(story, probe_beat)))
            pr, _ = gates.probe(story, WORK / '_gates' / story, frames=fr, flicks=fl)
            hits = [g for g in pr if g['kind'] == kind]
    finally:
        shutil.rmtree(d, ignore_errors=True)
        shutil.rmtree(WORK / '_gates' / story, ignore_errors=True)
    first = hits[0] if hits else None
    return {'kind': kind, 'fault': what, 'caught': bool(hits), 'n': len(hits),
            'example': f"f{first['f']} {first['key']}: {first['msg']}" if first else '', 's': round(time.time() - t)}


def final_pass():
    ts = gates.ts_gates('03_yamaguchi', WORK / '_gates' / 'final.json')
    pr, info = gates.probe('03_yamaguchi', WORK / '_gates' / 'final', flicks=ts.get('flicks', []))
    kinds = list(FAULTS)
    bad = {k: [g for g in ts['issues'] + pr if g['kind'] == k and g.get('hard')] for k in kinds}
    return bad, info, ts['text'].strip().splitlines()[-1]


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    kinds = sys.argv[1:] or list(FAULTS)
    rows = []
    for k in kinds:
        r = prove(k); rows.append(r)
        print(f"{k:<10} {'FAILS on its fault' if r['caught'] else 'NOT CAUGHT'} ({r['n']} hits, {r['s']} s)  {r['example'][:150]}", flush=True)
    bad, info, line = final_pass()
    print(f'final 03_yamaguchi: {line}; probe {info["frames"]} stills;', 'new checks: ' + ', '.join(f'{k} {"PASS" if not v else "FAIL x%d" % len(v)}' for k, v in bad.items()))
    L = ['# New checks: proof on the Yamaguchi faults', '', f'Run {time.strftime("%Y-%m-%d %H:%M")}. Each fault was put back into a scratch copy of `03_yamaguchi`; '
         'the check must fail there and pass on the final story.', '', '| check | fault put back | on the fault | on the final story | first hit |', '|---|---|---|---|---|']
    for r in rows:
        L.append(f"| {r['kind']} | {r['fault']} | {'FAIL ({} hits)'.format(r['n']) if r['caught'] else '**not caught**'} | {'PASS' if not bad[r['kind']] else '**FAIL**'} | {r['example'][:160].replace('|', '/')} |")
    L += ['', f'Final story gates: {line}; probe: {info["frames"]} stills.']
    (OUT / 'PROOFS.md').write_text('\n'.join(L) + '\n', encoding='utf-8')
    sys.exit(0 if all(r['caught'] for r in rows) and not any(bad.values()) else 1)
