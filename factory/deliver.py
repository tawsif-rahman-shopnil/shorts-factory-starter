"""deliver: copy a finished job to deliver/<id>/ - only when every hard check passed - and update the batch files.

deliver/<id>/: <id>.mp4 (the master, copied byte for byte), <id>.srt, <id>_seo.md, seo.json, <id>_report.md,
<id>_sheet.jpg (one frame per second); <id>_loud.mp4 when job.json has "loud_copy": true (gain only, true peak <= -1 dBTP;
the master is never touched). deliver/batch_report.md and deliver/seo_all.csv cover every job."""
import csv, json, shutil, subprocess
from .common import DELIVER, ROOT, StageFail, md5_file, all_jobs, config
from .captions import read_timeline, srt
from .sheet import sheet

LOUD_TARGET = -14.0   # LUFS for the optional louder copy
TP_MAX = -1.0         # dBTP


def mp4(job):
    return job.p('out', f'{job.id}.mp4')


def inputs(job):
    need = [mp4(job), job.p('seo.json'), job.p('out', 'qa.json'), job.p('out', 'audio_proof.json')]
    miss = [str(p.relative_to(ROOT)) for p in need if not p.exists()]
    if miss:
        raise StageFail('cannot deliver, missing: ' + ', '.join(miss))
    m = job.meta
    return {'mp4': md5_file(mp4(job)), 'seo.json': md5_file(job.p('seo.json')), 'qa.json': md5_file(job.p('out', 'qa.json')),
            'timeline': md5_file(job.story_dir / 'timeline.ts'), 'loud_copy': bool(m.get('loud_copy')), 'sfx': bool(m.get('sfx')),
            'deliver.py': md5_file(__file__)}


def hard_checks(job):
    """every hard check, from the stamps and files - nothing is delivered on a stale or failed check"""
    fails = []
    for s in ['ingest', 'align', 'plan', 'build', 'gates', 'stills', 'render', 'mux', 'qa', 'seo']:
        st = job.stamp(s)
        if not st or not st.get('ok'):
            fails.append(f'stage {s} has not passed')
    q = json.loads(job.p('out', 'qa.json').read_text())
    if q.get('mp4') != md5_file(mp4(job)):
        fails.append('qa.json belongs to another render of the MP4')
    if q.get('hard'):
        fails.append(f'{len(q["hard"])} QA hard failures')
    from .mux import prove
    ok, res = prove(mp4(job), job.voice)   # prove the audio once more on the exact file being delivered
    fails += res['fails']
    return fails, q, res


def write_srt(job, dst):
    T = read_timeline(job.story_dir / 'timeline.ts')
    dst.write_text(srt(T['WORDS'], T['CAPS']), encoding='utf-8')


def write_sheet(job, dst):
    d = job.work / 'deliver_sheet'; d.mkdir(exist_ok=True)
    for p in d.glob('*.jpg'): p.unlink()
    subprocess.run(['ffmpeg', '-v', 'error', '-i', str(mp4(job)), '-vf', "select='not(mod(n\\,30))',scale=216:384",
                    '-fps_mode', 'passthrough', '-q:v', '3', str(d / '%03d.jpg')], check=True)
    files = sorted(d.glob('*.jpg'))
    sheet([(p, f'{k}s') for k, p in enumerate(files)], dst, cols=10, w=162, title=f'{job.id} - one frame per second')


def loud_copy(job, dst, lufs, tp):
    from .qa import loudness
    gain = min(LOUD_TARGET - lufs, TP_MAX - 0.5 - tp)
    for _ in range(4):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(mp4(job)), '-map', '0:v', '-map', '0:a', '-c:v', 'copy',
                        '-af', f'volume={gain:.2f}dB', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', str(dst)], check=True)
        L, P = loudness(dst)
        if P is not None and P <= TP_MAX:
            return gain, L, P
        gain -= (P - TP_MAX) + 0.2
    raise StageFail(f'loud copy: true peak {P} dBTP stays above {TP_MAX}')


def report(job, q, res, seo, extras):
    g = job.p('gates_report.md')
    L = [f'# {job.id} - delivery report', '', f'**DELIVERED**: every hard check passed.', '',
         f'- title: {seo["title"]}', f'- length: {res["video_s"]} s, {res["frames"]} frames, {res["size"]} {res["vcodec"]} {res["pix_fmt"]} {res["fps"]}', '',
         '## Hard checks', '']
    a = q['info']
    L += [f'- AUDIO PASS: 1 audio stream ({res["codec"]}), {res["packets_identical"]}/{res["voice_packets"]} packets identical to the voice, decoded PCM identical (md5 {res["pcm_md5_mp4"]})',
          f'- LENGTH PASS: video {res["video_s"]} s vs voice {res["voice_s"]} s ({res["end_diff_frames"]:+} frames)',
          f'- SYNC PASS: max {a["sync_ms"]["max_abs"]} ms, mean {a["sync_ms"]["mean"]} ms (limit ±20 ms)',
          '- CAPWORDS, BLACK, FLICKER, STUTTER PASS', f'- gates: {job.stamp("gates")["outputs"].get("hard", 0)} hard',
          f'- SEO check PASS: {json.dumps(seo["counts"], ensure_ascii=False)}', '',
          f'## Loudness', '', f'- {a["loudness"]["lufs"]} LUFS integrated, peak {a["loudness"]["peak_dbfs"]} dBFS'
          + (' - below -20 LUFS: quiet; a louder ElevenLabs export, or "loud_copy": true, fixes it' if a['loudness']['lufs'] is not None and a['loudness']['lufs'] < config().get('loud_warn_lufs', -20) else '')]
    L += [f'- {x}' for x in extras]
    L += ['', f'## QA warnings ({len(q["warn"])}), with frames', ''] + [f'- {k} f{f} ({f / 30:.2f} s): {m}' for k, f, m in q['warn']]
    for name in ['qa_review.md', 'stills_review.md']:
        p = job.p(name)
        if p.exists():
            L += ['', f'## {name}', '', p.read_text(encoding='utf-8').strip()]
    if seo.get('warnings'):
        L += ['', '## SEO warnings', ''] + [f'- {w}' for w in seo['warnings']]
    if g.exists():
        L += ['', '## Gates report', '', g.read_text(encoding='utf-8').replace('\n# ', '\n### ').strip()]
    return '\n'.join(L) + '\n'


def run_stage(job):
    if job.meta.get('sfx'):
        raise StageFail('"sfx": true - the SFX variant is not built yet; set "sfx": false to deliver the master')
    fails, q, res = hard_checks(job)
    if fails:
        raise StageFail('not delivered: ' + '; '.join(fails))
    seo = json.loads(job.p('seo.json').read_text(encoding='utf-8'))
    dst = job.delivered_video
    d = dst.parent
    d.mkdir(parents=True, exist_ok=True)
    tmp = d / f'.{job.id}.mp4.part'
    shutil.copyfile(mp4(job), tmp)
    if md5_file(tmp) != md5_file(mp4(job)):
        tmp.unlink(); raise StageFail('delivered MP4 copy differs from the checked MP4')
    write_srt(job, d / f'{job.id}.srt')
    shutil.copyfile(job.p('seo.json'), d / 'seo.json')
    shutil.copyfile(job.p('out', f'{job.id}_seo.md'), d / f'{job.id}_seo.md')
    write_sheet(job, d / f'{job.id}_sheet.jpg')
    extras = []
    lp = d / f'{job.id}_loud.mp4'
    if job.meta.get('loud_copy'):
        from .qa import loudness
        lufs, tp = loudness(mp4(job))
        gain, L, P = loud_copy(job, lp, lufs, tp)
        extras.append(f'loud copy {lp.name}: gain {gain:+.2f} dB -> {L} LUFS, true peak {P} dBTP (AAC; the master keeps the untouched voice)')
    elif lp.exists():
        lp.unlink()
    (d / f'{job.id}_report.md').write_text(report(job, q, res, seo, extras), encoding='utf-8')
    # Publish the master after writing the rest of the delivery.
    tmp.replace(dst)
    job.log(f'deliver: {d.relative_to(ROOT)}')
    return {'path': str(dst.relative_to(ROOT)), 'mp4': md5_file(dst)}


def write_batch_report():
    DELIVER.mkdir(exist_ok=True)
    rows, csv_rows = [], []
    for j in all_jobs():
        st = {s: j.stamp(s) for s in ['ingest', 'gates', 'mux', 'qa', 'seo', 'deliver']}
        failed = next((s for s in ['ingest', 'align', 'plan', 'build', 'gates', 'stills', 'render', 'mux', 'qa', 'seo', 'deliver']
                       if j.stamp(s) and not j.stamp(s).get('ok')), None)
        if not st['ingest'] and not failed:
            continue
        pr = j.p('probe.json')
        length = f'{json.loads(pr.read_text())["duration"]:.1f} s' if pr.exists() else '-'
        g, q = st['gates'], st['qa']
        checks = []
        if g and g.get('ok'): checks.append(f'gates {g["outputs"].get("hard", 0)}h')
        if st['mux'] and st['mux'].get('ok'): checks.append('audio identical')
        if q and q.get('ok'): checks.append('qa pass')
        if st['seo'] and st['seo'].get('ok'): checks.append('seo pass')
        warns = (g['outputs'].get('warnings', 0) if g and g.get('ok') else 0) + (q['outputs'].get('warnings', 0) if q and q.get('ok') else 0)
        dl = st['deliver']
        delivered = dl and dl.get('ok') and j.has_delivered_video()
        where = dl['outputs']['path'] if delivered else (f'FAILED at {failed}' if failed else 'in progress')
        rows.append(f'| {j.id} | {length} | {", ".join(checks) or "-"} | {warns} | {where} |')
        seo_path = j.delivered_video.with_name('seo.json')
        if delivered and seo_path.is_file():
            s = json.loads(seo_path.read_text(encoding='utf-8'))
            csv_rows.append([j.id, dl['outputs']['path'], s['youtube']['title'], s['youtube']['description'],
                             ','.join(s['youtube']['tags']), ' '.join(s['hashtags'])])
    (DELIVER / 'batch_report.md').write_text('# Batch report\n\n| job | length | checks | warnings | delivered |\n|---|---|---|---|---|\n'
                                             + '\n'.join(rows) + '\n', encoding='utf-8')
    with open(DELIVER / 'seo_all.csv', 'w', newline='', encoding='utf-8-sig') as f:
        w = csv.writer(f); w.writerow(['id', 'file', 'title', 'description', 'tags', 'hashtags']); w.writerows(csv_rows)
