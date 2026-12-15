"""ingest: inbox/NN.mp3 -> jobs/<id>/voice.mp3 (byte copy, MD5 checked) + probe.json.
Stops when the voice is under 10 s or over 3 min (almost certainly the wrong file). Never touches the audio."""
import json, shutil
from .common import INBOX, AUDIO_EXT, StageFail, md5_file, run, need
from .jobs import pair

MIN_S, MAX_S = 10.0, 180.0


def source(job):
    pairs, _, conflicts = pair({job.num: f'{job.num:02d}'})
    if job.num in conflicts:
        raise StageFail(f'inbox/ has {len(conflicts[job.num])} voice files for job {job.num:02d}: {", ".join(conflicts[job.num])} - keep one')
    return pairs.get(job.num)


def inputs(job):
    src = source(job)
    if src is None:
        if job.voice.exists() and (job.p('probe.json')).exists():
            # the inbox file was moved away after ingest: the job's own copy is the master now
            return {'voice': md5_file(job.voice)}
        from . import voice   # no voiceover yet: make one with ElevenLabs when the person has agreed (config "tts")
        if voice.ready() is None:
            src = voice.generate(job)
        else:
            raise StageFail(f'no voice file for job {job.num:02d}: put it in inbox/ as {job.num:02d}.mp3, '
                            f'or generate it with ElevenLabs ({voice.ready()})')
    return {f'inbox/{src.name}': md5_file(src)}


def probe(path):
    need('ffprobe')
    r = run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration,bit_rate,format_name:stream=codec_name,sample_rate,channels,codec_type',
             '-of', 'json', str(path)])
    d = json.loads(r.stdout)
    a = [s for s in d.get('streams', []) if s.get('codec_type') == 'audio']
    if len(a) != 1:
        raise StageFail(f'{path.name}: expected exactly one audio stream, found {len(a)}')
    f = d['format']
    return {'file': path.name, 'codec': a[0].get('codec_name'), 'sample_rate': int(a[0].get('sample_rate', 0)),
            'channels': a[0].get('channels'), 'duration': float(f['duration']), 'bit_rate': int(f.get('bit_rate', 0) or 0),
            'container': f.get('format_name'), 'md5': md5_file(path), 'bytes': path.stat().st_size}


def run_stage(job):
    src = source(job)
    if src is not None:
        if src.suffix.lower() not in ('.mp3', '.m4a', '.aac'):
            raise StageFail(f'{src.name}: {src.suffix} audio cannot be copied into an MP4 unchanged (-c:a copy). Export MP3 from ElevenLabs.')
        for ext in AUDIO_EXT:   # one voice per job
            old = job.dir / f'voice{ext}'
            if old.exists():
                old.chmod(0o644); old.unlink()
        dst = job.dir / f'voice{src.suffix.lower()}'
        shutil.copyfile(src, dst)
        if md5_file(dst) != md5_file(src):
            raise StageFail('voice copy MD5 differs from the inbox file')
        dst.chmod(0o444)   # read-only: the master is never edited
    pr = probe(job.voice)
    if not MIN_S <= pr['duration'] <= MAX_S:
        raise StageFail(f'voice is {pr["duration"]:.1f} s; expected 10 s to 3 min - almost certainly the wrong file')
    pr['source'] = f'inbox/{src.name}' if src else '(job copy)'
    job.p('probe.json').write_text(json.dumps(pr, indent=2) + '\n')
    job.log(f'ingest: {pr["file"]} {pr["codec"]} {pr["sample_rate"]} Hz {pr["channels"]} ch {pr["duration"]:.3f} s md5 {pr["md5"]}')
    return {'voice': pr['md5'], 'duration': pr['duration']}
