"""render: bundle once per job, then render_frames.py with one worker per CPU core on its own frame range (60-frame chunks,
resumable, frames kept in work/<id>/frames outside /tmp).

Re-render only what changed: frame_state.ts hashes each frame's state (camera, characters, props, caption, flash, beat);
the set files (engine render code, kits, characters, the story's set.tsx and look.ts, public assets) are hashed together.
A changed set hash re-renders the whole job; otherwise only frames whose state hash changed are deleted and rendered again.
The new state is written BEFORE rendering (after stale frames are deleted), so a stopped run resumes without waste."""
import json, math, os, shutil, subprocess, sys, time
from pathlib import Path
from .common import STUDIO, StageFail, md5_file, md5_tree, run, config
from .captions import read_timeline

SET_DIRS = ['chars', 'chars_full', 'kits', 'look', 'render', 'audio']


def frames_dir(job):
    d = job.work / 'frames'
    d.mkdir(parents=True, exist_ok=True)
    return d


def total_frames(job):
    T = read_timeline(job.story_dir / 'timeline.ts')
    return math.ceil(T['VOICE_END'] * 30)


def set_hash(job):
    eng = STUDIO / 'src' / 'engine'
    parts = [md5_tree(eng / d) for d in SET_DIRS if (eng / d).exists()]
    parts += [md5_file(job.story_dir / f) for f in ('set.tsx', 'look.ts') if (job.story_dir / f).exists()]
    parts += [md5_file(STUDIO / f) for f in ('src/Root.tsx', 'src/index.ts', 'remotion.config.ts', 'package-lock.json')]
    parts.append(os.environ.get('REMOTION_LOOK', 'lite'))
    import hashlib
    return hashlib.md5('|'.join(parts).encode()).hexdigest()


def state_path(job):
    return frames_dir(job) / '.state.json'


def frames_state(job):
    """the identity of the current rendered frame set (for mux's stamp)"""
    p = state_path(job)
    return md5_file(p) if p.exists() else 'none'


def forget_frames(job):
    p = state_path(job)
    if p.exists():
        p.unlink()


def compute_state(job):
    out = job.work / 'frame_state.json'
    run(['npx', 'tsx', '--tsconfig', f'src/videos/{job.story}/tsconfig.json', 'src/engine/tools/frame_state.ts', str(out)], cwd=STUDIO, timeout=3600)
    return json.loads(out.read_text())


def story_hash(job):
    return md5_tree(job.story_dir) + md5_tree(STUDIO / 'src' / 'engine')


def inputs(job):
    return {'story': story_hash(job), 'set': set_hash(job), 'voice': md5_file(job.voice)}


def bundle(job):
    b = job.work / 'bundle'
    key = md5_tree(STUDIO / 'src') + md5_tree(STUDIO / 'public')
    kf = job.work / 'bundle.key'
    if b.exists() and kf.exists() and kf.read_text() == key:
        return b
    if b.exists():
        shutil.rmtree(b)
    run(['npx', 'remotion', 'bundle', 'src/index.ts', '--out-dir', str(b)], cwd=STUDIO, env={'VIDEO': job.story}, timeout=1800)
    kf.write_text(key)
    return b


def workers():
    c = config().get('workers')
    return int(c) if c else (os.cpu_count() or 2)


def plan_frames(job, new):
    """delete frames whose state changed (or every frame when the set changed); return (#kept, #to render, reason)"""
    from .mux import frame_files
    D = frames_dir(job)
    sp = state_path(job)
    old = json.loads(sp.read_text()) if sp.exists() else None
    F = frame_files(D)
    if old is None or old.get('set') != new['set'] or old.get('total') != new['total']:
        why = 'first render' if old is None else ('set files changed' if old.get('set') != new['set'] else 'length changed')
        for p in F.values():
            os.unlink(p)
        stale = list(range(new['total']))
    else:
        stale = [f for f in range(new['total']) if old['frames'][f] != new['frames'][f]]
        for f in stale:
            if f in F:
                os.unlink(F[f])
        why = f'{len(stale)} frames changed state'
    for f in [f for f in frame_files(D) if f >= new['total']]:
        os.unlink(frame_files(D)[f])
    sp.write_text(json.dumps(new))   # written before rendering: every frame on disk now matches this state
    have = frame_files(D)
    return len(have), new['total'] - len(have), why


def run_stage(job):
    st = compute_state(job)
    new = {'set': set_hash(job), 'total': st['total'], 'frames': st['frames']}
    kept, todo, why = plan_frames(job, new)
    job.log(f'render: {new["total"]} frames, {kept} kept, {todo} to render ({why})')
    if todo:
        b = bundle(job)
        n = max(1, min(workers(), todo // 30 or 1))
        total = new['total']
        step = math.ceil(total / n)
        ranges = [(a, min(total - 1, a + step - 1)) for a in range(0, total, step)]
        t = time.time()
        logs = []
        procs = []
        for a, z in ranges:
            lf = open(job.work / f'render_{a:05d}.log', 'a')
            logs.append(lf)
            procs.append(subprocess.Popen([os.environ.get('SF_PY', sys.executable), 'src/engine/tools/render_frames.py', str(b), str(frames_dir(job)), str(a), str(z), '60'],
                                          cwd=STUDIO, stdout=lf, stderr=subprocess.STDOUT))
        from .mux import frame_files
        last = 0
        while any(p.poll() is None for p in procs):
            time.sleep(20)
            have = len(frame_files(frames_dir(job)))
            if have - last >= 120 or all(p.poll() is not None for p in procs):
                el = time.time() - t
                rate = (have - kept) / max(1, el) * 60
                print(f'[{job.id}] render {have}/{total} frames, {rate:.0f} frames/min, {el / 60:.1f} min', flush=True)
                last = have
        for lf in logs:
            lf.close()
        bad = [p.returncode for p in procs if p.returncode != 0]
        el = time.time() - t
        job.log(f'render: {todo} frames in {el / 60:.1f} min ({todo / max(1, el) * 60:.0f} frames/min, {len(ranges)} workers)')
        if bad:
            raise StageFail(f'render workers failed: {bad} (logs in {job.work})')
    from .mux import frame_files
    F = frame_files(frames_dir(job))
    miss = [f for f in range(new['total']) if f not in F]
    if miss:
        raise StageFail(f'{len(miss)} frames still missing after render (first {miss[:5]}) - run again to resume')
    size = sum(os.path.getsize(p) for p in F.values())
    return {'frames': new['total'], 'rendered': todo, 'bytes': size, 'state': md5_file(state_path(job))}
