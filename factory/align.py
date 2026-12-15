"""align: voice.mp3 + script.txt -> words.json (every script word with start/end in seconds), phrases.tsv, align_report.md.

Aligners (config.json "aligner"):
  pauses         (default) align_bn.py: pauses under -52 dB -> word boundaries; nothing leaves the machine
  whisper_local  asr_sherpa.py --lang bn on this machine; recognised words mapped onto the script words
  elevenlabs_tts used automatically when the voice was made by `factory.py voice` (jobs/<id>/tts_alignment.json holds
                 ElevenLabs' own character times for this exact file); nothing is sent anywhere
  elevenlabs_stt ElevenLabs Speech to Text (sends the voice to ElevenLabs, spends credit) - only with
                 config "elevenlabs_stt_consent": true AND ELEVENLABS_API_KEY set; otherwise the stage stops and asks.
(ElevenLabs Forced Alignment is never used: Bengali is not one of its languages.)
Caption text always comes from script.txt, never from recognised text."""
import difflib, json, os, re, unicodedata
from .common import StageFail, md5_file, config, run, tool, PY
from . import align_bn

MIN_WORD = 0.060


def norm(s):
    return ''.join(ch for ch in s.lower() if ch == "'" or unicodedata.category(ch)[0] in 'LMN')


def tokens(job):
    return job.p('script.txt').read_text(encoding='utf-8').split()


def inputs(job):
    c = config()
    return {'voice': md5_file(job.voice), 'script.txt': md5_file(job.p('script.txt')), 'aligner': c.get('aligner', 'pauses'),
            'align_bn.py': md5_file(align_bn.__file__), 'tts_alignment': tts_alignment_md5(job)}


def tts_alignment(job):
    """ElevenLabs character times, only when they belong to this exact voice file and this script"""
    p = job.p('tts_alignment.json')
    if not p.exists() or not config().get('prefer_tts_timestamps', True):
        return None
    d = json.loads(p.read_text(encoding='utf-8'))
    import hashlib
    text = job.p('script.txt').read_text(encoding='utf-8').strip()
    if d.get('voice_md5') != md5_file(job.voice) or d.get('text_md5') != hashlib.md5(text.encode()).hexdigest():
        return None
    a = d.get('alignment')
    return a if a and a.get('characters') else None


def tts_alignment_md5(job):
    return md5_file(job.p('tts_alignment.json')) if tts_alignment(job) else None


def from_tts(job, toks, dur):
    """script words <- ElevenLabs character times. The sent text is script.txt, so characters match one to one
    (difflib covers any normalisation). A word's time runs from its first to its last letter/digit."""
    a = tts_alignment(job)
    text = job.p('script.txt').read_text(encoding='utf-8').strip()
    chars, cs, ce = a['characters'], a['character_start_times_seconds'], a['character_end_times_seconds']
    sm = difflib.SequenceMatcher(a=text, b=''.join(chars), autojunk=False)
    m = {}
    for blk in sm.get_matching_blocks():
        for k in range(blk.size): m[blk.a + k] = blk.b + k
    spans, pos = [], 0
    for t in toks:
        i = text.index(t, pos); spans.append((i, i + len(t))); pos = i + len(t)
    T = [None] * len(toks)
    for k, (i, j) in enumerate(spans):
        idx = [m[x] for x in range(i, j) if x in m and unicodedata.category(text[x])[0] in 'LMN'] or [m[x] for x in range(i, j) if x in m]
        if idx:
            T[k] = (float(cs[idx[0]]), float(ce[idx[-1]]))
    interp = [k for k, x in enumerate(T) if x is None]
    k = 0
    while k < len(toks):   # words with no matched character: between the neighbours, by syllables
        if T[k] is None:
            j = k
            while j < len(toks) and T[j] is None: j += 1
            s0 = T[k - 1][1] if k else 0.0
            e0 = T[j][0] if j < len(toks) else dur
            share(toks, T, k, j, s0, max(e0, s0 + MIN_WORD * (j - k)))
            k = j
        else:
            k += 1
    out = []
    for k, (s0, e0) in enumerate(T):   # no overlaps, at least 60 ms, inside the voice
        if out and s0 < out[-1][1]: s0 = out[-1][1]
        e0 = max(e0, s0 + MIN_WORD)
        out.append([s0, e0])
    for k in range(len(out) - 1, -1, -1):   # push back from the end when the last words ran past the voice
        lim = dur if k == len(out) - 1 else out[k + 1][0]
        if out[k][1] > lim: out[k][1] = lim
        if out[k][1] - out[k][0] < MIN_WORD: out[k][0] = out[k][1] - MIN_WORD
    W = [{'w': t, 's': round(s0, 3), 'e': round(e0, 3), 'p': 0.95 if k not in interp else 0.3} for k, (t, (s0, e0)) in enumerate(zip(toks, out))]
    return W, interp


# ---------------- recognised words -> script words ----------------
def map_recognised(toks, rec):
    """toks: script tokens; rec: [(text, s, e)] recognised words in order.
    Sequence alignment on normalised text; script words without a match take their time from their neighbours,
    shared by syllables. -> (words, interpolated indices)"""
    a, b = [norm(t) for t in toks], [norm(r[0]) for r in rec]
    sm = difflib.SequenceMatcher(a=a, b=b, autojunk=False)
    T = [None] * len(toks)
    for blk in sm.get_matching_blocks():
        for k in range(blk.size):
            T[blk.a + k] = (rec[blk.b + k][1], rec[blk.b + k][2])
    # replace blocks: when the script and recognised spans differ (e.g. an English word written in Bengali letters), give
    # the script words the recognised span's time, shared by syllables
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        if op == 'replace' and j2 > j1:
            s0, e0 = rec[j1][1], rec[j2 - 1][2]
            share(toks, T, i1, i2, s0, e0)
    interp = [i for i, t in enumerate(T) if t is None]
    i = 0
    while i < len(toks):   # remaining gaps: between the neighbours' edges
        if T[i] is None:
            j = i
            while j < len(toks) and T[j] is None: j += 1
            s0 = T[i - 1][1] if i else (rec[0][1] if rec else 0.0)
            e0 = T[j][0] if j < len(toks) else (rec[-1][2] if rec else s0 + 0.3 * (j - i))
            if e0 - s0 < MIN_WORD * (j - i):   # no room: borrow from the neighbours
                e0 = s0 + MIN_WORD * (j - i)
            share(toks, T, i, j, s0, e0)
            i = j
        else:
            i += 1
    W = [{'w': t, 's': round(s, 3), 'e': round(e, 3), 'p': 0.9 if k not in interp else 0.3} for k, (t, (s, e)) in enumerate(zip(toks, T))]
    return W, interp


def share(toks, T, i1, i2, s0, e0):
    w = [align_bn.weight(toks[k]) for k in range(i1, i2)]
    tot, acc = sum(w), s0
    for k, wk in zip(range(i1, i2), w):
        d = (e0 - s0) * wk / tot
        T[k] = (acc, acc + d); acc += d


def whisper_local(job, toks):
    c = config()
    mdir = c.get('whisper_model_dir')
    if not mdir or not os.path.isdir(os.path.expanduser(mdir)):
        raise StageFail('whisper_local: set "whisper_model_dir" in config.json to an unpacked sherpa-onnx Whisper model '
                        '(see studio/src/engine/tools/asr_sherpa.py; one model download) and `pip install sherpa-onnx` in .venv')
    out = job.work / 'asr_phrases.json'
    run([PY, str(tool('asr_sherpa.py')), 'phrases', str(job.voice), os.path.expanduser(mdir), str(out), '--lang', 'bn'], timeout=3600)
    rec = []
    for ph in json.load(open(out)):   # phrase -> words shared by syllables inside the phrase (sherpa gives phrase times)
        ws = ph['text'].split()
        if not ws: continue
        w = [align_bn.weight(x) for x in ws]; acc = ph['s']
        for x, wk in zip(ws, w):
            d = (ph['e'] - ph['s']) * wk / sum(w); rec.append((x, acc, acc + d)); acc += d
    return map_recognised(toks, rec)


def elevenlabs_stt(job, toks):
    c = config()
    if not c.get('elevenlabs_stt_consent'):
        raise StageFail('elevenlabs_stt sends the voice file to ElevenLabs and spends credit. Ask the person first; if they agree, '
                        'set "elevenlabs_stt_consent": true in config.json and export ELEVENLABS_API_KEY.')
    key = os.environ.get('ELEVENLABS_API_KEY')
    if not key:
        raise StageFail('elevenlabs_stt: ELEVENLABS_API_KEY is not set')
    cache = job.work / 'elevenlabs_stt.json'
    if not cache.exists() or json.load(open(cache)).get('_voice_md5') != md5_file(job.voice):
        import urllib.request, uuid
        bnd = uuid.uuid4().hex
        body = b''.join([f'--{bnd}\r\nContent-Disposition: form-data; name="model_id"\r\n\r\nscribe_v1\r\n'.encode(),
                         f'--{bnd}\r\nContent-Disposition: form-data; name="language_code"\r\n\r\nben\r\n'.encode(),
                         f'--{bnd}\r\nContent-Disposition: form-data; name="timestamps_granularity"\r\n\r\nword\r\n'.encode(),
                         f'--{bnd}\r\nContent-Disposition: form-data; name="file"; filename="voice.mp3"\r\nContent-Type: audio/mpeg\r\n\r\n'.encode(),
                         job.voice.read_bytes(), f'\r\n--{bnd}--\r\n'.encode()])
        rq = urllib.request.Request('https://api.elevenlabs.io/v1/speech-to-text', data=body, method='POST',
                                    headers={'xi-api-key': key, 'Content-Type': f'multipart/form-data; boundary={bnd}'})
        d = json.load(urllib.request.urlopen(rq, timeout=600))
        d['_voice_md5'] = md5_file(job.voice)
        cache.write_text(json.dumps(d, ensure_ascii=False))
    d = json.load(open(cache))
    rec = [(w['text'], float(w['start']), float(w['end'])) for w in d.get('words', []) if w.get('type', 'word') == 'word']
    return map_recognised(toks, rec)


# ---------------- hard checks ----------------
def check_words(toks, W, dur):
    """every script word once and in order, no overlaps, nothing outside the voice, no word shorter than 60 ms"""
    fails = []
    if [w['w'] for w in W] != toks:
        fails.append(f'words differ from the script ({len(W)} timed, {len(toks)} in the script)')
    for i, w in enumerate(W):
        if w['e'] - w['s'] < MIN_WORD - 1e-9:
            fails.append(f'word {i} "{w["w"]}" lasts {1000 * (w["e"] - w["s"]):.0f} ms (< 60 ms)')
        if i and w['s'] < W[i - 1]['e'] - 1e-6:
            fails.append(f'word {i} "{w["w"]}" starts {w["s"]:.3f} before the previous word ends {W[i - 1]["e"]:.3f}')
        if w['s'] < -1e-9 or w['e'] > dur + 1e-6:
            fails.append(f'word {i} "{w["w"]}" {w["s"]:.3f}-{w["e"]:.3f} s lies outside the voice (0-{dur:.3f} s)')
    return fails


def run_stage(job):
    c = config()
    name = c.get('aligner', 'pauses')
    if name != 'elevenlabs_tts' and tts_alignment(job):
        name = 'elevenlabs_tts'   # exact times from the TTS that made this voice beat any estimate
    toks = tokens(job)
    dur = json.loads(job.p('probe.json').read_text())['duration']
    logl = []
    interp, phrases, notes = [], [], []
    if name == 'pauses':
        W, phrases, notes = align_bn.align(toks, job.voice, log=logl.append)
    elif name == 'elevenlabs_tts':
        if not tts_alignment(job):
            raise StageFail('aligner elevenlabs_tts: no jobs/<id>/tts_alignment.json for this voice and script')
        W, interp = from_tts(job, toks, dur)
    elif name == 'whisper_local':
        W, interp = whisper_local(job, toks)
    elif name == 'elevenlabs_stt':
        W, interp = elevenlabs_stt(job, toks)
    elif name == 'elevenlabs_forced_alignment':
        raise StageFail('ElevenLabs Forced Alignment does not support Bengali - use pauses, whisper_local or elevenlabs_stt')
    else:
        raise StageFail(f'unknown aligner {name!r} in config.json')
    fails = check_words(toks, W, dur)
    job.p('words.json').write_text(json.dumps(W, ensure_ascii=False, indent=0))
    if phrases:
        job.p('phrases.tsv').write_text(''.join(f'{s:.2f}\t{e:.2f}\t{" ".join(t)}\n' for s, e, t in phrases), encoding='utf-8')
    from .captions import chunk, capw
    caps = chunk([(w['w'], w['s'], w['e']) for w in W])
    wide = [(i, ' '.join(W[k]['w'] for k in range(a, b + 1))) for i, (a, b) in enumerate(caps)]
    wide = [(i, t) for i, t in wide if len(t.replace('"', '').replace('“', '').replace('”', '').replace('…', '')) > 20]
    R = [f'# Caption timing - {job.id}', '', f'- aligner: `{name}`' + (' (pauses under -52 dB; phrase edges exact, word edges inside a phrase estimated by syllables)' if name == 'pauses' else ''),
         f'- voice: {dur:.3f} s · {len(toks)} script words · {len(W)} timed words · {len(caps)} captions (1-3 words)',
         f'- hard checks: {"PASS" if not fails else "FAIL"}', '']
    R += [f'  - FAIL {x}' for x in fails]
    if interp:
        R += ['', '## Script words without a recognised match (time from neighbours, by syllables)', ''] + [f'- {i}: {toks[i]} {W[i]["s"]:.2f}-{W[i]["e"]:.2f} s' for i in interp]
    if notes:
        R += ['', '## Notes', ''] + [f'- {x}' for x in notes]
    if wide:
        R += ['', '## CAPWIDE warnings (caption over 20 characters)', ''] + [f'- cap {i} @ {W[caps[i][0]]["s"]:.2f} s: "{t}" ({len(t)} chars, ~{capw(t)} px)' for i, t in wide]
    if phrases:
        R += ['', '## Phrases (speech runs between pauses)', '', '| start | end | words |', '|---|---|---|'] + [f'| {s:.2f} | {e:.2f} | {" ".join(t)} |' for s, e, t in phrases]
    R += ['', '## Words', '', '| # | word | start | end | ms |', '|---|---|---|---|---|'] + [f'| {i} | {w["w"]} | {w["s"]:.3f} | {w["e"]:.3f} | {1000 * (w["e"] - w["s"]):.0f} |' for i, w in enumerate(W)]
    job.p('align_report.md').write_text('\n'.join(R) + '\n', encoding='utf-8')
    (job.work / 'align.log').write_text('\n'.join(logl) + '\n')
    if fails:
        raise StageFail('words.json hard checks failed: ' + '; '.join(fails[:5]))
    job.log(f'align ({name}): {len(W)} words, {len(caps)} captions, {len(wide)} CAPWIDE warnings, {len(notes)} notes')
    return {'words.json': md5_file(job.p('words.json')), 'captions': len(caps), 'capwide': len(wide)}
