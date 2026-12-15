"""voice: script.txt -> inbox/NN.mp3 with ElevenLabs Text to Speech, for jobs that have no voiceover yet.

This SPENDS ELEVENLABS CREDIT (one character of script = about one credit). It runs only when the person has agreed:
config.json "tts": {"consent": true, "voice_id": "..."} and ELEVENLABS_API_KEY set in the environment.

- The script text is sent exactly as written (script.txt), so the voice says the caption words.
- The MP3 is written byte-for-byte as ElevenLabs returned it; nothing here edits audio. From then on it is the master.
- The with-timestamps endpoint also returns character times; they go to jobs/<id>/tts_alignment.json and give exact
  caption timing (aligner "elevenlabs_tts"). If the model refuses timestamps, plain TTS is used and the pauses aligner runs.
- An existing inbox file or job voice is never overwritten.

  python3 factory.py voice 02            make inbox/02.mp3
  python3 factory.py voice --all         every job with no voice
  python3 factory.py voice --all --dry-run   show characters and balance, spend nothing"""
import base64, json, os, time, urllib.error, urllib.request
from .common import INBOX, StageFail, config, md5_file, all_jobs, find_job
from .jobs import pair

API = 'https://api.elevenlabs.io'
DEFAULTS = {'consent': False, 'voice_id': None, 'model_id': 'eleven_v3', 'language_code': 'bn',
            'output_format': 'mp3_44100_128', 'voice_settings': None, 'seed': None, 'max_chars_per_job': 2500}


def cfg():
    c = dict(DEFAULTS)
    c.update(config().get('tts') or {})
    return c


def key():
    k = os.environ.get('ELEVENLABS_API_KEY')
    if not k:
        raise StageFail('ELEVENLABS_API_KEY is not set. Run `export ELEVENLABS_API_KEY=...` in this terminal first '
                        '(never put the key in config.json).')
    return k


def ready():
    """-> None when voice generation may run, else the reason it may not"""
    c = cfg()
    if not c['consent']:
        return ('making a voice with ElevenLabs spends credit; the person must agree first: set "tts": {"consent": true} '
                'in config.json')
    if not c['voice_id']:
        return 'set "tts": {"voice_id": "..."} in config.json (the ElevenLabs voice to use; `python3 factory.py voice --voices` lists yours)'
    if not os.environ.get('ELEVENLABS_API_KEY'):
        return 'ELEVENLABS_API_KEY is not set in this terminal'
    return None


def text_of(job):
    return job.p('script.txt').read_text(encoding='utf-8').strip()


def _req(method, path, body=None, timeout=300):
    data = json.dumps(body, ensure_ascii=False).encode() if body is not None else None
    rq = urllib.request.Request(API + path, data=data, method=method,
                                headers={'xi-api-key': key(), 'Content-Type': 'application/json', 'Accept': 'application/json'})
    for attempt in range(4):
        try:
            with urllib.request.urlopen(rq, timeout=timeout) as r:
                return json.load(r), dict(r.headers)
        except urllib.error.HTTPError as e:
            msg = e.read().decode('utf-8', 'replace')[:800]
            if e.code in (429, 500, 502, 503, 504) and attempt < 3:
                time.sleep(5 * (attempt + 1)); continue
            raise StageFail(f'ElevenLabs {method} {path.split("?")[0]}: HTTP {e.code}: {msg}')
        except urllib.error.URLError as e:
            if attempt < 3:
                time.sleep(5 * (attempt + 1)); continue
            raise StageFail(f'ElevenLabs {method} {path.split("?")[0]}: {e}')


def balance():
    """-> balance dict, or None when the key may not read it (no user_read permission)"""
    try:
        d, _ = _req('GET', '/v1/user/subscription', timeout=60)
    except StageFail as e:
        if 'HTTP 401' in str(e) and 'permission' in str(e):
            return None
        raise
    used, lim = d.get('character_count', 0), d.get('character_limit', 0)
    return {'used': used, 'limit': lim, 'left': lim - used, 'tier': d.get('tier'),
            'reset': d.get('next_character_count_reset_unix')}


def voices():
    d, _ = _req('GET', '/v2/voices?page_size=100&include_total_count=false', timeout=60)
    return [(v['voice_id'], v.get('name'), v.get('category'), (v.get('labels') or {}).get('language') or '') for v in d.get('voices', [])]


def inbox_has(job):
    pairs, _, conflicts = pair({job.num: job.id})
    return job.num in pairs or job.num in conflicts


def generate(job):
    """inbox/NN.mp3 (+ jobs/<id>/tts_alignment.json). Never overwrites."""
    why = ready()
    if why:
        raise StageFail(f'no voice file for job {job.num:02d}, and the voice cannot be generated: {why}')
    c = cfg()
    if inbox_has(job) or job.voice.exists():
        raise StageFail(f'job {job.num:02d} already has a voice; not generating another')
    text = text_of(job)
    if len(text) > c['max_chars_per_job']:
        raise StageFail(f'script is {len(text)} characters, over "max_chars_per_job" {c["max_chars_per_job"]}; not spending that much')
    b = balance() or {'left': 'unknown (the key may not read the balance)', 'limit': 0}
    if b['limit'] and b['left'] < len(text):
        raise StageFail(f'ElevenLabs balance too low: {b["left"]} characters left, this script needs {len(text)}')
    body = {'text': text, 'model_id': c['model_id']}
    if c['language_code']: body['language_code'] = c['language_code']
    if c['voice_settings']: body['voice_settings'] = c['voice_settings']
    if c['seed'] is not None: body['seed'] = int(c['seed'])
    q = f'?output_format={c["output_format"]}'
    job.log(f'voice: ElevenLabs TTS {c["model_id"]} voice {c["voice_id"]} {len(text)} chars (balance {b["left"]})')
    t0 = time.time()
    align = None
    try:
        d, hdr = _req('POST', f'/v1/text-to-speech/{c["voice_id"]}/with-timestamps{q}', body)
        audio = base64.b64decode(d['audio_base64'])
        align = d.get('alignment') or d.get('normalized_alignment')
    except StageFail as e:
        if 'HTTP 4' not in str(e) or 'HTTP 401' in str(e) or 'HTTP 402' in str(e) or 'quota' in str(e).lower():
            raise
        job.log(f'voice: with-timestamps refused ({str(e)[:200]}); plain TTS, the pauses aligner will time the captions')
        audio, hdr = _plain(c, q, body)
    INBOX.mkdir(exist_ok=True)
    dst = INBOX / f'{job.num:02d}.mp3'
    tmp = dst.with_suffix('.part')
    tmp.write_bytes(audio)
    try:
        os.link(tmp, dst)   # fails when the file exists: a voice is never overwritten, even by a second run at the same time
    except FileExistsError:
        tmp.unlink()
        raise StageFail(f'inbox/{dst.name} appeared while this voice was being made (another run?); kept the existing file')
    tmp.unlink()
    md5 = md5_file(dst)
    meta = {'voice_md5': md5, 'text_md5': __import__('hashlib').md5(text.encode()).hexdigest(), 'model_id': c['model_id'],
            'voice_id': c['voice_id'], 'output_format': c['output_format'], 'chars': len(text),
            'request_id': hdr.get('request-id') or hdr.get('Request-Id'), 'at': time.strftime('%Y-%m-%d %H:%M:%S'),
            'alignment': align}
    job.p('tts_alignment.json').write_text(json.dumps(meta, ensure_ascii=False) + '\n', encoding='utf-8')
    job.log(f'voice: wrote inbox/{dst.name} ({dst.stat().st_size} bytes, md5 {md5}) in {time.time() - t0:.0f}s, '
            f'timestamps {"yes" if align else "no"}')
    print(f'[{job.id}] voice: inbox/{dst.name} from ElevenLabs ({len(text)} chars)')
    return dst


def _plain(c, q, body):
    rq = urllib.request.Request(f'{API}/v1/text-to-speech/{c["voice_id"]}{q}', data=json.dumps(body, ensure_ascii=False).encode(),
                                method='POST', headers={'xi-api-key': key(), 'Content-Type': 'application/json', 'Accept': 'audio/mpeg'})
    try:
        with urllib.request.urlopen(rq, timeout=300) as r:
            return r.read(), dict(r.headers)
    except urllib.error.HTTPError as e:
        raise StageFail(f'ElevenLabs TTS: HTTP {e.code}: {e.read().decode("utf-8", "replace")[:800]}')


def cmd_voice(job_key=None, all_=False, dry=False, list_voices=False):
    if list_voices:
        for v in voices(): print('  '.join(x or '' for x in v))
        return 0
    jobs = all_jobs() if all_ else [find_job(job_key)]
    todo = [j for j in jobs if not inbox_has(j) and not j.voice.exists()]
    chars = sum(len(text_of(j)) for j in todo)
    c = cfg()
    print(f'{len(todo)} jobs without a voice, {chars} characters in all (model {c["model_id"]}, voice {c["voice_id"]})')
    for j in todo: print(f'  {j.id:<34} {len(text_of(j))} chars')
    if os.environ.get('ELEVENLABS_API_KEY'):
        b = balance()
        if b is None:
            print('ElevenLabs balance: unknown (this API key has no user_read permission)')
        else:
          print(f'ElevenLabs balance: {b["left"]} of {b["limit"]} characters left ({b["tier"]})'
                + ('  - NOT ENOUGH' if b['limit'] and b['left'] < chars else ''))
    if dry or not todo:
        return 0
    why = ready()
    if why:
        print('Not generating:', why); return 1
    bad = 0
    for j in todo:
        try:
            generate(j)
        except StageFail as e:
            print(f'[{j.id}] voice FAILED: {e}'); bad += 1
            if 'balance' in str(e) or 'HTTP 401' in str(e) or 'HTTP 402' in str(e): break
    return 1 if bad else 0
