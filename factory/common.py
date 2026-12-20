"""Shared paths, config, stamps and logging for shorts-factory.

State lives only in jobs/<id>/.stage/<stage>.json stamps: {"stage", "ok", "inputs": {path: md5}, "outputs": {...}, "at", "note"}.
A stage is fresh when its stamp says ok and every input still has the recorded MD5."""
import hashlib, json, os, re, shutil, subprocess, sys, time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

SECRETS = Path.home() / '.config' / 'shorts-factory'


def load_secrets():
    """read KEY=value lines (an `export ` prefix and quotes allowed) from ~/.config/shorts-factory/*.env into the
    environment, never over a value already set. Keys stay outside this folder, so git can never pick them up."""
    if not SECRETS.is_dir():
        return
    for f in sorted(SECRETS.glob('*.env')):
        try:
            lines = f.read_text(encoding='utf-8').splitlines()
        except OSError:
            continue
        for line in lines:
            line = line.strip()
            if not line or line.startswith('#') or '=' not in line:
                continue
            k, v = line.removeprefix('export ').split('=', 1)
            k, v = k.strip(), v.strip().strip('"').strip("'")
            if re.fullmatch(r'[A-Z][A-Z0-9_]*', k) and v and not os.environ.get(k):
                os.environ[k] = v


load_secrets()
STARTER = ROOT / 'starter'
STUDIO = ROOT / 'studio'
JOBS = ROOT / 'jobs'
INBOX = ROOT / 'inbox'
DELIVER = ROOT / 'deliver'
WORK = ROOT / 'work'          # bundles, frames, scratch renders (kept outside /tmp)
SCRIPTS_MD = STARTER / 'scripts' / '40-shorts-scripts-bangla.md'
SCRIPTS_GENERATED = STARTER / 'scripts' / 'generated-scripts-bangla.md'   # scripts adopted from `factory.py ideas`
BRIEFS_GENERATED = STARTER / 'scripts' / 'generated-briefs.json'          # job number -> format / visual brief
RESEARCH = ROOT / 'research'  # link research, channel analytics and script ideas
PY = sys.executable           # factory.py re-executes itself inside .venv when it exists

STAGES = ['ingest', 'align', 'plan', 'build', 'gates', 'stills', 'render', 'mux', 'qa', 'seo', 'deliver']
AGENT_STAGES = {'plan', 'build', 'stills', 'qa', 'seo'}   # the agent does (part of) the work; a script verifies it
AUDIO_EXT = ('.mp3', '.m4a', '.aac', '.wav', '.flac', '.ogg')


class StageFail(Exception):
    """A hard failure: the job stops, the reason goes to log.txt and the report."""


class NeedsAgent(Exception):
    """A creative stage is waiting for the agent; the message says exactly what is needed."""


def config():
    p = ROOT / 'config.json'
    return json.loads(p.read_text()) if p.exists() else {}


def md5_file(p, chunk=1 << 20):
    h = hashlib.md5()
    with open(p, 'rb') as f:
        for b in iter(lambda: f.read(chunk), b''):
            h.update(b)
    return h.hexdigest()


def md5_tree(d, pattern='*'):
    """MD5 over every file under d (sorted relative paths + contents)."""
    h = hashlib.md5()
    for p in sorted(Path(d).rglob(pattern)):
        if p.is_file():
            h.update(str(p.relative_to(d)).encode())
            h.update(md5_file(p).encode())
    return h.hexdigest()


def exe(cmd):
    """on Windows, npx / npm / claude are .cmd or .exe files that subprocess finds only by full path"""
    if os.name == 'nt' and cmd and not os.path.isabs(str(cmd[0])):
        found = shutil.which(str(cmd[0]))
        if found:
            return [found, *cmd[1:]]
    return list(cmd)


def run(cmd, cwd=None, env=None, check=True, capture=True, timeout=None):
    cmd = exe(cmd)
    e = os.environ.copy()
    if env:
        e.update(env)
    r = subprocess.run(cmd, cwd=cwd, env=e, capture_output=capture, text=True, timeout=timeout)
    if check and r.returncode != 0:
        tail = ((r.stdout or '') + (r.stderr or ''))[-2000:]
        raise StageFail(f'command failed ({r.returncode}): {" ".join(map(str, cmd))[:300]}\n{tail}')
    return r


class Job:
    def __init__(self, jid):
        self.id = jid
        self.dir = JOBS / jid
        self.stage_dir = self.dir / '.stage'

    # ---- identity ----
    @property
    def meta(self):
        return json.loads((self.dir / 'job.json').read_text())

    def save_meta(self, m):
        (self.dir / 'job.json').write_text(json.dumps(m, ensure_ascii=False, indent=2) + '\n')

    @property
    def num(self):
        return int(self.id.split('_', 1)[0])

    @property
    def story(self):
        """studio/src/videos/<story> - the job id unless job.json names another story folder (job 01 -> 03_yamaguchi)"""
        return self.meta.get('story') or self.id

    @property
    def story_dir(self):
        return STUDIO / 'src' / 'videos' / self.story

    @property
    def work(self):
        d = WORK / self.id
        d.mkdir(parents=True, exist_ok=True)
        return d

    def p(self, *a):
        return self.dir.joinpath(*a)

    @property
    def voice(self):
        for ext in AUDIO_EXT:
            q = self.dir / f'voice{ext}'
            if q.exists():
                return q
        return self.dir / 'voice.mp3'

    @property
    def delivered_video(self):
        return DELIVER / self.id / f'{self.id}.mp4'

    def has_delivered_video(self):
        path = self.delivered_video
        if not path.is_file():
            return False
        lfs_header = b'version https://git-lfs.github.com/spec/v1'
        try:
            with path.open('rb') as video:
                header = video.read(len(lfs_header))
        except (FileNotFoundError, IsADirectoryError, NotADirectoryError):
            return False
        return bool(header) and not header.startswith(lfs_header)

    # ---- stamps ----
    def stamp_path(self, stage):
        return self.stage_dir / f'{stage}.json'

    def stamp(self, stage):
        q = self.stamp_path(stage)
        return json.loads(q.read_text()) if q.exists() else None

    def write_stamp(self, stage, inputs, ok=True, outputs=None, note='', extra=None):
        self.stage_dir.mkdir(parents=True, exist_ok=True)
        d = {'stage': stage, 'ok': ok, 'at': time.strftime('%Y-%m-%d %H:%M:%S'),
             'inputs': {str(k): v for k, v in inputs.items()}, 'outputs': outputs or {}, 'note': note}
        if extra:
            d.update(extra)
        self.stamp_path(stage).write_text(json.dumps(d, ensure_ascii=False, indent=2) + '\n')
        return d

    def clear_stamps(self, from_stage):
        i = STAGES.index(from_stage)
        for s in STAGES[i:]:
            q = self.stamp_path(s)
            if q.exists():
                q.unlink()

    def fresh(self, stage, inputs):
        s = self.stamp(stage)
        return bool(s and s.get('ok') and s.get('inputs') == {str(k): v for k, v in inputs.items()})

    # ---- log ----
    def log(self, msg):
        line = f'{time.strftime("%Y-%m-%d %H:%M:%S")} {msg}'
        print(f'[{self.id}] {msg}', flush=True)
        with open(self.dir / 'log.txt', 'a') as f:
            f.write(line + '\n')


def all_jobs():
    return [Job(p.name) for p in sorted(JOBS.iterdir()) if p.is_dir() and re.match(r'\d\d_', p.name)] if JOBS.exists() else []


def find_job(key):
    key = str(key)
    m = re.match(r'\d+', key)
    for j in all_jobs():
        if j.id == key or (m and j.num == int(m.group(0)) and (key.isdigit() or j.id.startswith(key))):
            return j
    raise SystemExit(f'no job matching {key!r} (run: python3 factory.py jobs)')


def tool(name):
    """the path of a studio engine tool"""
    return STUDIO / 'src' / 'engine' / 'tools' / name


def need(binary):
    if not shutil.which(binary):
        raise StageFail(f'{binary} not found on PATH')
