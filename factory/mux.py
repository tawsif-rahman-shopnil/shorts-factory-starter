"""mux: rendered frames + voice.mp3 -> jobs/<id>/out/<id>.mp4 with the voice copied (-c:a copy), then the audio proof.

The only allowed command shape:
  ffmpeg -framerate 30 -i lnk/%05d.jpg -i voice.mp3 -map 0:v -map 1:a -c:v libx264 -preset medium -crf 16 -pix_fmt yuv420p
         -movflags +faststart -c:a copy out/<id>.mp4
plus, on the video side only, a range conversion: the rendered JPEGs are full-range (ffmpeg would write `yuvj420p`, which
re-encoding platforms can show with shifted colours), so the frames are converted to standard TV-range BT.709 yuv420p:
  -vf scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709 -colorspace bt709 -color_primaries bt709
  -color_trc bt709 -color_range tv
The audio half of the command is exactly the allowed shape (-map 1:a ... -c:a copy).
Audio proof (Rule 2), after every mux:
  AUDIO   exactly one audio stream; every audio packet's MD5 (ffmpeg -f framemd5) equals the voice file's; decoded PCM identical
  LENGTH  the video ends within one frame of the voice
A silent or altered file fails the job and is never delivered."""
import hashlib, json, os, re, subprocess
from .common import StageFail, md5_file, run, need


def frame_files(d):
    """frame number -> file, for render_frames.py's element-N.jpeg (mixed zero padding) - helpers/fr.py"""
    out = {}
    for n in os.listdir(d):
        m = re.fullmatch(r'element-0*(\d+)\.jpeg', n)
        if m and os.path.getsize(os.path.join(d, n)) > 1000:
            out[int(m.group(1))] = os.path.join(d, n)
    return out


def link(frames_dir, lnk, total):
    """one %05d.jpg sequence 0..total-1; fails if any frame is missing"""
    F = frame_files(frames_dir)
    miss = [f for f in range(total) if f not in F]
    if miss:
        raise StageFail(f'{len(miss)} frames missing in {frames_dir} (first {miss[:5]})')
    extra = sorted(f for f in F if f >= total)
    os.makedirs(lnk, exist_ok=True)
    for n in os.listdir(lnk):
        os.unlink(os.path.join(lnk, n))
    for f in range(total):
        os.symlink(os.path.abspath(F[f]), os.path.join(lnk, f'{f:05d}.jpg'))
    return extra


def mux(lnk, voice, out):
    need('ffmpeg')
    os.makedirs(os.path.dirname(out), exist_ok=True)
    tmp = out + '.part.mp4'
    cmd = ['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', os.path.join(lnk, '%05d.jpg'), '-i', str(voice), '-map', '0:v', '-map', '1:a',
           '-vf', 'scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709',
           '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p',
           '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
           '-movflags', '+faststart', '-c:a', 'copy', tmp]
    run(cmd, timeout=7200)
    os.replace(tmp, out)
    return cmd


def _packets(path):
    """[(size, md5)] of every audio packet, stream copied (no decode)"""
    r = run(['ffmpeg', '-v', 'error', '-i', str(path), '-map', '0:a:0', '-c', 'copy', '-f', 'framemd5', '-'])
    out = []
    for ln in r.stdout.splitlines():
        if ln.startswith('#') or not ln.strip(): continue
        p = [x.strip() for x in ln.split(',')]
        out.append((int(p[4]), p[5]))
    return out


def _pcm_md5(path):
    p = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-map', '0:a:0', '-f', 's16le', '-acodec', 'pcm_s16le', '-'], capture_output=True)
    if p.returncode != 0:
        raise StageFail(f'cannot decode audio of {path}')
    return hashlib.md5(p.stdout).hexdigest(), len(p.stdout)


def streams(path):
    r = run(['ffprobe', '-v', 'error', '-show_entries', 'stream=index,codec_type,codec_name,nb_frames,duration,width,height,pix_fmt,r_frame_rate,sample_rate,channels',
             '-show_entries', 'format=duration', '-of', 'json', str(path)])
    return json.loads(r.stdout)


def prove(mp4, voice, fps=30):
    """-> (ok, result dict). Every number is kept for the report."""
    need('ffprobe')
    d = streams(mp4)
    A = [s for s in d['streams'] if s['codec_type'] == 'audio']
    Vs = [s for s in d['streams'] if s['codec_type'] == 'video']
    res = {'audio_streams': len(A), 'video_streams': len(Vs)}
    fails = []
    if len(A) != 1: fails.append(f'AUDIO {len(A)} audio streams (need exactly 1)')
    if len(Vs) != 1: fails.append(f'{len(Vs)} video streams (need exactly 1)')
    if A:
        pv, po = _packets(voice), _packets(mp4)
        same = sum(1 for a, b in zip(pv, po) if a == b)
        res.update({'voice_packets': len(pv), 'mp4_packets': len(po), 'packets_identical': same, 'codec': A[0].get('codec_name')})
        if len(pv) != len(po) or same != len(pv):
            fails.append(f'AUDIO packets differ: voice {len(pv)}, mp4 {len(po)}, identical {same}')
        mv, nv = _pcm_md5(voice); mo, no = _pcm_md5(mp4)
        res.update({'pcm_md5_voice': mv, 'pcm_md5_mp4': mo, 'pcm_bytes_voice': nv, 'pcm_bytes_mp4': no})
        if mv != mo: fails.append(f'AUDIO decoded PCM differs ({nv} vs {no} bytes)')
    if Vs:
        v = Vs[0]
        nf = int(v.get('nb_frames') or 0)
        vdur = nf / fps
        adur = float(run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(voice)]).stdout.strip())
        res.update({'frames': nf, 'video_s': round(vdur, 4), 'voice_s': adur, 'end_diff_frames': round((vdur - adur) * fps, 3),
                    'size': f'{v.get("width")}x{v.get("height")}', 'pix_fmt': v.get('pix_fmt'), 'fps': v.get('r_frame_rate'), 'vcodec': v.get('codec_name')})
        if abs(vdur - adur) > 1 / fps + 1e-6: fails.append(f'LENGTH video {vdur:.3f} s vs voice {adur:.3f} s ({(vdur - adur) * fps:+.2f} frames)')
        if (v.get('width'), v.get('height')) != (1080, 1920): fails.append(f'size {v.get("width")}x{v.get("height")} (need 1080x1920)')
        if v.get('pix_fmt') != 'yuv420p' or v.get('codec_name') != 'h264' or v.get('r_frame_rate') != '30/1':
            fails.append(f'video {v.get("codec_name")} {v.get("pix_fmt")} {v.get("r_frame_rate")} (need h264 yuv420p 30/1)')
    res['fails'] = fails
    return not fails, res


def proof_lines(res):
    return [f'AUDIO  {"PASS" if not any(f.startswith("AUDIO") for f in res["fails"]) else "FAIL"}  {res.get("audio_streams")} audio stream ({res.get("codec")}), '
            f'{res.get("packets_identical")}/{res.get("voice_packets")} packets identical to the voice, decoded PCM '
            f'{"identical" if res.get("pcm_md5_voice") == res.get("pcm_md5_mp4") else "DIFFERENT"} (md5 {res.get("pcm_md5_mp4")})',
            f'LENGTH {"PASS" if not any(f.startswith("LENGTH") for f in res["fails"]) else "FAIL"}  video {res.get("video_s")} s ({res.get("frames")} frames) vs voice '
            f'{res.get("voice_s")} s: {res.get("end_diff_frames")} frames']


def inputs(job):
    from .render import frames_dir, frames_state
    return {'voice': md5_file(job.voice), 'frames': frames_state(job)}


def run_stage(job):
    from .render import frames_dir, total_frames
    total = total_frames(job)
    lnk = str(job.work / 'lnk')
    extra = link(frames_dir(job), lnk, total)
    out = str(job.p('out', f'{job.id}.mp4'))
    mux(lnk, job.voice, out)
    ok, res = prove(out, job.voice)
    res['extra_frames_ignored'] = extra
    job.p('out', 'audio_proof.json').write_text(json.dumps(res, indent=2) + '\n')
    for ln in proof_lines(res):
        job.log('mux: ' + ln)
    if not ok:
        bad = out.replace('.mp4', '.FAILED.mp4')
        os.replace(out, bad)
        raise StageFail('audio proof failed: ' + '; '.join(res['fails']) + f' (kept as {os.path.basename(bad)}, never delivered)')
    return {'mp4': md5_file(out), 'frames': res['frames']}
