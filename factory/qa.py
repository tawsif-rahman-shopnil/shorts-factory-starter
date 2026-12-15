"""qa: the acceptance checks on the finished MP4, then the agent's look at its contact sheet.

hard:  AUDIO (the mux proof, again, on the file that will ship), LENGTH, SYNC (each caption on screen within 20 ms of its
       first word), CAPWORDS (the captions are the script's words, each once, in order), BLACK, FLICKER, STUTTER
warn:  SHIMMER (pixels that flip back and forth on a still camera - z-fighting or texture crawl), LOUD (voice below the
       loudness target), the gates' warnings
writes jobs/<id>/out/qa.json, qa_report.md, <id>_sheet.jpg; the agent signs jobs/<id>/qa_review.md `APPROVED <md5>`."""
import json, math, re, subprocess
import numpy as np
from .common import StageFail, md5_file, config
from .captions import read_timeline
from .agentfile import approved, need_review
from .sheet import sheet

SYNC_MS = 20
BLACK_Y = 16          # mean luma (0-255) under which a frame is black
FLICK_Y = 10          # a one-frame luma spike against both neighbours, inside a shot
W, H = 90, 160        # analysis size


def gray_frames(mp4):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(mp4), '-vf', f'scale={W}:{H}:flags=area,format=gray', '-f', 'rawvideo', '-'], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.uint8).reshape(-1, H, W).astype(np.int16)


def loudness(path):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(path), '-map', '0:a:0', '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True)
    s = r.stderr[r.stderr.rfind('Summary:'):]
    I = re.search(r'I:\s+(-?[\d.]+) LUFS', s); P = re.search(r'Peak:\s+(-?[\d.]+) dBFS', s)
    return (float(I.group(1)) if I else None), (float(P.group(1)) if P else None)


def cuts(cams):
    """frames where the camera jumps (a cut): position > 0.25 m or look-at > 0.5 m in one frame, or the fov changes > 2 deg"""
    out = {0}
    for i in range(1, len(cams)):
        a, b = np.array(cams[i - 1]), np.array(cams[i])
        if np.linalg.norm(b[:3] - a[:3]) > 0.25 or np.linalg.norm(b[3:6] - a[3:6]) > 0.5 or abs(b[6] - a[6]) > 2:
            out.add(i)
    return out


def checks(job):
    from .mux import prove
    from .render import compute_state
    mp4 = job.p('out', f'{job.id}.mp4')
    if not mp4.exists():
        raise StageFail('no MP4 - run mux')
    hard, warn, info = [], [], {}
    # AUDIO + LENGTH
    ok, pr = prove(str(mp4), job.voice)
    info['audio'] = {k: pr.get(k) for k in ('packets_identical', 'voice_packets', 'pcm_md5_mp4', 'video_s', 'voice_s', 'end_diff_frames', 'frames')}
    if not ok:
        hard += [('AUDIO', 0, f) for f in pr['fails']]
    st = compute_state(job)
    T = read_timeline(job.story_dir / 'timeline.ts')
    total = st['total']
    if pr.get('frames') != total:
        hard.append(('LENGTH', 0, f'{pr.get("frames")} frames in the MP4, the voice needs {total}'))
    # SYNC + CAPWORDS from the caption each frame shows
    words, caps, shown = T['WORDS'], T['CAPS'], st['caps']
    first, seq = {}, []
    for f, c in enumerate(shown):
        if c >= 0:
            first.setdefault(c, f)
            if not seq or seq[-1] != c:
                seq.append(c)
    errs = []
    for i, (a, b) in enumerate(caps):
        if i not in first:
            hard.append(('CAPWORDS', 0, f'caption {i} "{" ".join(w[0] for w in words[a:b + 1])}" is never on screen')); continue
        e = (first[i] / 30 - words[a][1]) * 1000; errs.append(e)
        if abs(e) > SYNC_MS:
            hard.append(('SYNC', first[i], f'caption {i} "{words[a][0]}" shows {e:+.0f} ms from its word'))
    info['sync_ms'] = {'max_abs': round(max(map(abs, errs)), 1) if errs else None, 'mean': round(float(np.mean(errs)), 1) if errs else None}
    if seq != sorted(set(seq)) or len(seq) != len(caps):
        hard.append(('CAPWORDS', 0, f'captions shown out of order or twice: {seq[:20]}...'))
    toks = job.p('script.txt').read_text(encoding='utf-8').split()
    cw = [w[0] for a, b in caps for w in words[a:b + 1]]
    if cw != toks:
        hard.append(('CAPWORDS', 0, 'caption words differ from script.txt'))
    if any(not 1 <= b - a + 1 <= 3 for a, b in caps):
        hard.append(('CAPWORDS', 0, 'a caption has more than 3 words'))
    # pictures: BLACK / FLICKER / STUTTER / SHIMMER
    G = gray_frames(mp4)
    n = min(len(G), total)
    m = G[:n].reshape(n, -1).mean(1)
    C = cuts(st['cams']) if 'cams' in st else {0}
    fl = st.get('flash', [0] * n)
    for f in range(n):
        if m[f] < BLACK_Y:
            hard.append(('BLACK', f, f'mean luma {m[f]:.0f}'))
    for f in range(1, n - 1):
        if f in C or f + 1 in C or max(fl[f - 1:f + 2]) > 0:
            continue
        d1, d2 = m[f] - m[f - 1], m[f] - m[f + 1]
        if abs(d1) > FLICK_Y and abs(d2) > FLICK_Y and d1 * d2 > 0:
            hard.append(('FLICKER', f, f'luma {m[f - 1]:.0f} -> {m[f]:.0f} -> {m[f + 1]:.0f} for one frame'))
    sh = []
    for f in range(1, n):
        moved = np.linalg.norm(np.array(st['cams'][f][:6]) - np.array(st['cams'][f - 1][:6])) > 0.01 if 'cams' in st else False
        diff = np.abs(G[f] - G[f - 1]).mean()
        if moved and f not in C and diff < 0.05:
            hard.append(('STUTTER', f, f'the camera moved but the picture repeats frame {f - 1}'))
        if 1 < f < n - 1 and not moved and f not in C and f + 1 not in C and max(fl[f - 1:f + 2]) == 0:
            a, b, c = G[f - 1], G[f], G[f + 1]
            px = int(((np.abs(a - c) < 4) & (np.abs(b - a) > 30) & (np.abs(b - c) > 30)).sum())
            if px >= 6:
                sh.append((f, px))
    for f, px in sh:
        warn.append(('SHIMMER', f, f'{px} px (of {W}x{H}) flip for one frame on a still camera - a blink is fine; a wall or a sign is not'))
    # LOUD
    I, P = loudness(job.voice)
    info['loudness'] = {'lufs': I, 'peak_dbfs': P}
    lim = config().get('loud_warn_lufs', -20)
    if I is not None and I < lim:
        warn.append(('LOUD', 0, f'voice at {I:.1f} LUFS (below {lim}); set "loud_copy": true in job.json for a gain-only copy'))
    return hard, warn, info, G, st


def write_sheet(job, G_unused, st):
    """one frame per caption (its middle), from the MP4 itself"""
    T = read_timeline(job.story_dir / 'timeline.ts')
    shown = st['caps']; mids = []
    for i in range(len(T['CAPS'])):
        fs = [f for f, c in enumerate(shown) if c == i]
        if fs:
            mids.append(fs[len(fs) // 2])
    d = job.work / 'qa_sheet'; d.mkdir(exist_ok=True)
    for p in d.glob('*.jpg'):
        p.unlink()
    sel = '+'.join(f'eq(n\\,{f})' for f in mids)
    subprocess.run(['ffmpeg', '-v', 'error', '-i', str(job.p('out', f'{job.id}.mp4')), '-vf', f"select='{sel}',scale=270:480", '-fps_mode', 'passthrough', '-q:v', '3', str(d / '%03d.jpg')], check=True)
    files = sorted(d.glob('*.jpg'))
    out = job.p('out', f'{job.id}_sheet.jpg')
    sheet([(p, f'{f}  {f / 30:.2f}s') for p, f in zip(files, mids)], out, cols=8, w=200, title=f'{job.id} - one frame per caption ({len(mids)})')
    return out


def inputs(job):
    mp4 = job.p('out', f'{job.id}.mp4')
    return {'mp4': md5_file(mp4) if mp4.exists() else None, 'qa.py': md5_file(__file__)}


def run_stage(job):
    qj = job.p('out', 'qa.json')
    mp4md5 = md5_file(job.p('out', f'{job.id}.mp4'))
    if not qj.exists() or json.loads(qj.read_text()).get('mp4') != mp4md5:
        hard, warn, info, G, st = checks(job)
        sh = write_sheet(job, G, st)
        res = {'mp4': mp4md5, 'hard': [list(x) for x in hard], 'warn': [list(x) for x in warn], 'info': info, 'sheet': md5_file(sh)}
        qj.write_text(json.dumps(res, ensure_ascii=False, indent=1))
        L = [f'# QA - {job.id}', '', f'**{"PASS" if not hard else "FAIL"}**: {len(hard)} hard, {len(warn)} warnings', '',
             f'- AUDIO: {info["audio"]["packets_identical"]}/{info["audio"]["voice_packets"]} packets identical, decoded PCM md5 {info["audio"]["pcm_md5_mp4"]} (same as the voice)',
             f'- LENGTH: {info["audio"]["frames"]} frames, video {info["audio"]["video_s"]} s vs voice {info["audio"]["voice_s"]} s ({info["audio"]["end_diff_frames"]:+} frames)',
             f'- SYNC: max {info["sync_ms"]["max_abs"]} ms, mean {info["sync_ms"]["mean"]} ms (limit {SYNC_MS})',
             f'- LOUD: {info["loudness"]["lufs"]} LUFS, peak {info["loudness"]["peak_dbfs"]} dBFS', '']
        for k, f, msg in hard:
            L.append(f'- **{k}** f{f}: {msg}')
        if warn:
            L += ['', '## Warnings', ''] + [f'- {k} f{f}: {msg}' for k, f, msg in warn]
        job.p('out', 'qa_report.md').write_text('\n'.join(L) + '\n', encoding='utf-8')
    res = json.loads(qj.read_text())
    if res['hard']:
        kinds = sorted({h[0] for h in res['hard']})
        raise StageFail(f'{len(res["hard"])} QA failures ({", ".join(kinds)}) - see jobs/{job.id}/out/qa_report.md')
    sh = job.p('out', f'{job.id}_sheet.jpg')
    if not approved(job.p('qa_review.md'), md5_file(sh)):
        need_review(job, 'qa', sh, job.p('qa_review.md'), f'\nAlso read {job.p("out", "qa_report.md")} (warnings with frames).')
    return {'hard': 0, 'warnings': len(res['warn'])}
