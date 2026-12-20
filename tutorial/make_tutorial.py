#!/usr/bin/env python3
"""Render the shorts-factory tutorial video (1920x1080, 30 fps, silent, on-screen text).

    python3 tutorial/make_tutorial.py                 -> tutorial/shorts-factory-tutorial.mp4
    python3 tutorial/make_tutorial.py --only 5        render one scene (1-based) for a quick look
    python3 tutorial/make_tutorial.py --list          list the scenes and their lengths

It follows README.md: setup, the six logins, then ideas -> scripts -> voice -> video -> upload.
Covers macOS and Windows. Every key shown is a placeholder. Needs Pillow (in .venv) and ffmpeg; runs on
macOS, Windows and Linux. The .mp4 is git-ignored.
"""
import argparse, os, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from factory.boot import relaunch
relaunch(ROOT)

from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 1920, 1080, 30
OUT = ROOT / 'tutorial' / 'shorts-factory-tutorial.mp4'

BG = (16, 18, 24); PANEL = (26, 29, 38); TERM = (11, 12, 16); EDGE = (48, 53, 66)
TEXT = (232, 234, 240); DIM = (150, 156, 172); ACCENT = (255, 196, 61); GREEN = (110, 220, 140)
BLUE = (110, 170, 255); RED = (255, 110, 110)

# macOS fonts first, then Windows, then Linux (DejaVu)
SANS = [('/System/Library/Fonts/HelveticaNeue.ttc', 0, 1), ('C:/Windows/Fonts/segoeui.ttf', None, 'C:/Windows/Fonts/segoeuib.ttf'),
        ('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', None, '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf')]
MONO = [('/System/Library/Fonts/Menlo.ttc', 0, 1), ('C:/Windows/Fonts/consola.ttf', None, 'C:/Windows/Fonts/consolab.ttf'),
        ('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf', None, '/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf')]


def font(family, size, bold=False):
    """family: list of (regular file, regular index or None, bold index or bold file)"""
    for reg, idx, b in family:
        path, index = (reg, b) if bold and isinstance(b, int) else ((b, 0) if bold else (reg, idx or 0))
        try:
            return ImageFont.truetype(path, size, index=index)
        except OSError:
            continue
    return ImageFont.load_default(size)


F_HUGE = font(SANS, 92, True)
F_TITLE = font(SANS, 60, True)
F_SUB = font(SANS, 36)
F_BODY = font(SANS, 33)
F_BODYB = font(SANS, 33, True)
F_SMALL = font(SANS, 24)
F_MONO = font(MONO, 27)
F_MONOB = font(MONO, 27, True)

CHAR_S = 1 / 22          # typing speed: seconds per character
NOTE_S = 2.6             # reading time per note or step
HOLD_S = 4.5             # pause at the end of a scene


# ---------------------------------------------------------------- scenes
# kind: 'title' | 'scene'. A scene has a chapter, a title, notes or numbered steps on the left, and
# terminal lines on the right: ('$', cmd) typed, ('>', output) shown, ('#', comment) shown dim.

def S(chapter, title, notes=(), steps=(), term=(), wide=False):
    return {'kind': 'scene', 'chapter': chapter, 'title': title, 'notes': list(notes), 'steps': list(steps),
            'term': list(term), 'wide': wide}


SCENES = [
    {'kind': 'title', 'title': 'shorts-factory', 'sub': 'From a video link to an uploaded Short  ·  macOS and Windows',
     'foot': 'Setup  ·  Logins  ·  Ideas  ·  Scripts  ·  Voice  ·  Video  ·  Upload'},

    S('Overview', 'One tool, seven steps', steps=[
        'research: rank any channel or video link (YouTube, TikTok, Facebook...)',
        'analytics: read what works on your own YouTube and Facebook',
        'ideas: an AI agent writes new Bangla scripts from both',
        'adopt: the scripts become numbered jobs',
        'voice: ElevenLabs makes each voiceover (asks before spending credit)',
        'run: plan, build, checks, render, QA, SEO, deliver',
        'upload: YouTube Shorts and Facebook Reels, now or scheduled']),

    S('macOS and Windows', 'Same commands, three small differences', wide=True, steps=[
        'Where you type:   macOS: Terminal   |   Windows: PowerShell',
        'Run Python:   macOS: python3 factory.py ...   |   Windows: python factory.py ...',
        'Split a long command:   macOS: end the line with \\   |   Windows: end it with ` (backtick)',
        'Key folder:   macOS: ~/.config/shorts-factory   |   Windows: C:\\Users\\<you>\\.config\\shorts-factory',
        'Everything else (git, claude, codex, agy, ffmpeg, the factory commands) is the same.']),

    S('1 · Setup · macOS', 'Install the tools on macOS', notes=[
        'Install Homebrew from brew.sh first.',
        'Use Node 22: newer Node versions hang the renderer.',
        'factory.py switches into .venv by itself.'], term=[
        ('$', 'brew install python@3.12 ffmpeg node@22 deno git git-lfs'),
        ('$', 'echo \'export PATH="/opt/homebrew/opt/node@22/bin:$PATH"\' >> ~/.zshrc'),
        ('$', 'git lfs install'),
        ('$', 'python3.12 -m venv .venv'),
        ('$', '.venv/bin/pip install -r requirements.txt'),
        ('$', 'cd studio && npm ci && cd ..')]),

    S('1 · Setup · Windows', 'Install the tools on Windows', notes=[
        'Open PowerShell. winget is built into Windows 10 and 11.',
        'After winget, close PowerShell and open a new window.',
        'nvm picks Node 22, which the renderer needs.',
        'In UTF-8 mode Bangla text works: the tools switch it on.'], term=[
        ('P', 'winget install Python.Python.3.12 Gyan.FFmpeg `'),
        ('P', '  DenoLand.Deno Git.Git CoreyButler.NVMforWindows'),
        ('#', '# open a new PowerShell window, then:'),
        ('P', 'nvm install 22; nvm use 22'),
        ('P', 'git lfs install'),
        ('P', 'Set-ExecutionPolicy -Scope CurrentUser RemoteSigned'),
        ('P', 'py -3.12 -m venv .venv'),
        ('P', '.venv\\Scripts\\pip install -r requirements.txt'),
        ('P', 'cd studio; npm ci; cd ..')]),

    S('2 · Logins', 'Where logins are kept', notes=[
        'Every key and sign-in lives in your home folder, outside the project.',
        'Git only sees the project, so it can never upload them.',
        '"keys set" asks at a hidden prompt: not on screen, not in history.',
        'Never paste a key into a chat or a project file.'], term=[
        ('$', 'python3 factory.py keys'),
        ('>', 'key folder: ~/.config/shorts-factory'),
        ('>', '  elevenlabs  ELEVENLABS_API_KEY          not set'),
        ('>', '  facebook    FACEBOOK_PAGE_ACCESS_TOKEN  not set'),
        ('#', '# Windows: python factory.py keys')]),

    S('2.1 · Claude Code', 'Log in to Claude Code', notes=[
        'The recommended agent: it writes scripts, plans and builds.',
        'A browser window opens: approve, then come back.',
        'Headless runs use this same login. No key to set.'], term=[
        ('#', '# macOS'),
        ('$', 'curl -fsSL https://claude.ai/install.sh | bash'),
        ('#', '# Windows (PowerShell)'),
        ('P', 'irm https://claude.ai/install.ps1 | iex'),
        ('#', '# both'),
        ('$', 'claude auth login'),
        ('$', 'claude auth status'),
        ('#', '# use it with:  --provider claude')]),

    S('2.2 · ChatGPT', 'Log in to Codex (ChatGPT)', notes=[
        'Optional: a second agent choice. Same on both systems.',
        'Sign in with your ChatGPT account in the browser.',
        '--device-auth gives a code for remote machines.'], term=[
        ('$', 'npm install -g @openai/codex'),
        ('$', 'codex login'),
        ('#', '# browser opens -> sign in with ChatGPT'),
        ('$', 'codex login status'),
        ('#', '# use it with:  --provider chatgpt')]),

    S('2.3 · Antigravity', 'Log in to Antigravity (Gemini)', notes=[
        'Optional: Google\'s agent.',
        'There is no "agy login": you sign in the first time you start agy.',
        'Choose Sign in with Google, approve, then type /exit.'], term=[
        ('#', '# macOS'),
        ('$', 'curl -fsSL https://antigravity.google/cli/install.sh | bash'),
        ('#', '# Windows (PowerShell)'),
        ('P', 'irm https://antigravity.google/cli/install.ps1 | iex'),
        ('#', '# both'),
        ('$', 'agy'),
        ('$', 'agy models'),
        ('#', '# use it with:  --provider antigravity')]),

    S('2.4 · ElevenLabs', 'Save your ElevenLabs key', steps=[
        'elevenlabs.io -> Developers -> API Keys',
        'Create API key, copy it (shown only once)',
        'Paste it at the hidden prompt: nothing shows, that is normal',
        'Check: the dry run shows the cost and your balance, spends nothing'], term=[
        ('$', 'python3 factory.py keys set elevenlabs'),
        ('>', 'ElevenLabs API key (hidden, paste then Enter):'),
        ('>', 'saved to ~/.config/shorts-factory/elevenlabs.env'),
        ('$', 'python3 factory.py voice --all --dry-run'),
        ('>', 'ElevenLabs balance: ... characters left'),
        ('#', '# Windows: python instead of python3')]),

    S('2.5 · YouTube', 'YouTube: create your Google app (once)', wide=True, steps=[
        'console.cloud.google.com -> create a project',
        'APIs & Services -> Library: enable YouTube Data API v3 and YouTube Analytics API',
        'OAuth consent screen: External; add your own Google account as a test user',
        'Credentials -> Create credentials -> OAuth client ID -> Desktop app',
        'Download JSON']),

    S('2.5 · YouTube', 'YouTube: save the file, sign in twice', notes=[
        'Move the downloaded file into the private key folder.',
        'In the browser, pick the account that owns your channel.',
        '"Google hasn\'t verified this app" means your own app: click Continue.',
        'While the app is in Testing, sign in again every 7 days.'], term=[
        ('#', '# macOS'),
        ('$', 'mkdir -p ~/.config/shorts-factory'),
        ('$', 'mv ~/Downloads/client_secret_*.json ~/.config/shorts-factory/client_secret.json'),
        ('#', '# Windows (PowerShell)'),
        ('P', 'New-Item -ItemType Directory -Force "$HOME\\.config\\shorts-factory"'),
        ('P', 'Move-Item "$HOME\\Downloads\\client_secret_*.json" `'),
        ('P', '  "$HOME\\.config\\shorts-factory\\client_secret.json"'),
        ('#', '# both'),
        ('$', 'python3 youtube_upload.py login'),
        ('>', 'signed in; channel: <your channel>'),
        ('$', 'python3 factory.py analytics login')]),

    S('2.6 · Facebook', 'Facebook: get a Page access token', wide=True, steps=[
        'developers.facebook.com/tools/explorer -> pick your Meta app',
        'Permissions: pages_show_list, pages_read_engagement, pages_manage_posts, read_insights',
        'Generate Access Token -> allow your Page',
        'Access Token Debugger -> Debug -> Extend Access Token',
        'GET  me/accounts?fields=id,name,access_token  -> copy your Page\'s access_token']),

    S('2.6 · Facebook', 'Facebook: save the token', notes=[
        'A Page token made from an extended token does not expire.',
        'The token prompt is hidden. Enter keeps the default Page id.',
        'Without a saved token, the uploader asks each time.'], term=[
        ('$', 'python3 factory.py keys set facebook'),
        ('>', 'Facebook Page access token (hidden, paste then Enter):'),
        ('>', 'Facebook Page id (Enter keeps 61597389759989):'),
        ('>', 'saved to ~/.config/shorts-factory/facebook.env'),
        ('$', 'python3 facebook_upload.py list')]),

    S('2.8 · Safety', 'Check: nothing secret goes to GitHub', notes=[
        'Run before every git push.',
        'No output means safe.',
        'If a key is ever exposed, revoke it at the service and make a new one.'], term=[
        ('#', '# macOS'),
        ('$', "git ls-files | grep -iE 'secret|token|\\.env$'"),
        ('#', '# Windows (PowerShell)'),
        ('P', "git ls-files | Select-String 'secret|token|\\.env$'"),
        ('#', '# both: shows the .gitignore rule that blocks each file'),
        ('$', 'git check-ignore -v client_secret.json elevenlabs.env'),
        ('>', '.gitignore:21:client_secret*.json   client_secret.json'),
        ('>', '.gitignore:20:*.env   elevenlabs.env')]),

    S('4.1 · Ideas', 'Research a link', notes=[
        'Any video, channel or profile link yt-dlp can read.',
        'A video in the channel\'s top quarter becomes the main reference.',
        'Otherwise the channel\'s best videos are used.'], term=[
        ('$', 'python3 factory.py research "https://www.youtube.com/shorts/VIDEO_ID"'),
        ('>', 'report: research/<rid>/report.md'),
        ('$', 'python3 factory.py analytics'),
        ('>', 'research/analytics/latest.md')]),

    S('4.3 · Scripts', 'Write scripts and make jobs', notes=[
        'The agent studies the references and your best videos.',
        'It writes new Bangla scripts with checked facts.',
        'Read and edit them before adopting.'], term=[
        ('$', 'python3 factory.py ideas --count 3 --provider claude'),
        ('>', 'research/<rid>/ideas-1/scripts.md'),
        ('$', 'python3 factory.py adopt research/<rid>/ideas-1'),
        ('>', 'jobs/41_pilot_sucked_out ...'),
        ('$', 'python3 factory.py status')]),

    S('4.5 · Voice', 'Make the voiceovers', notes=[
        'Preview the cost first: one character = about one credit.',
        'Or put your own recording in inbox/NN.mp3.',
        'The voice file is the master and is never edited.'], term=[
        ('$', 'python3 factory.py voice --all --dry-run'),
        ('$', 'python3 factory.py voice 41'),
        ('>', 'inbox/41.mp3  99.36 s  (word timings saved)')]),

    S('4.6 · Video', 'Make the video', notes=[
        'Every stage is checked. Failed checks go back to the agent to fix.',
        'Node 22 must be active (macOS PATH / Windows nvm use 22).',
        'The finished video: deliver/<id>/<id>.mp4'], term=[
        ('$', 'python3 factory.py run 41 --provider claude'),
        ('>', '[41] plan / build / gates      ok'),
        ('>', '[41] stills: headless Claude   ok'),
        ('>', '[41] render: 2981 frames in 1.7 min'),
        ('>', '[41] mux: AUDIO PASS  LENGTH PASS'),
        ('>', '[41] qa / seo / deliver        ok')]),

    S('7 · Upload', 'Upload to YouTube', notes=[
        'Dry run first: shows exactly what will be sent.',
        'Dates are "YYYY-MM-DD HH:MM" in your time zone, on both systems.',
        'link records a video that is already up.'], term=[
        ('$', 'python3 youtube_upload.py upload 41 --dry-run'),
        ('$', 'python3 youtube_upload.py upload --all --start "2026-12-22 18:00" --every 24'),
        ('>', '  uploaded: https://youtube.com/shorts/...'),
        ('>', '  captions: uploaded'),
        ('$', 'python3 youtube_upload.py link 41 VIDEO_ID')]),

    S('7 · Upload', 'Upload to Facebook', notes=[
        '--publish posts now; --start schedules.',
        'Scheduling works from 10 minutes to 29 days ahead.'], term=[
        ('$', 'python3 facebook_upload.py upload 41 --publish'),
        ('$', 'python3 facebook_upload.py upload --all --start "2026-12-22 18:00" --every 24'),
        ('$', 'python3 facebook_upload.py status 41')]),

    S('3 · One command', 'Or do it all in one command', notes=[
        '--review stops to show the scripts first.',
        'It asks before spending ElevenLabs credit.',
        'Nothing is uploaded unless you pass --upload.'], term=[
        ('$', 'python3 factory.py auto "<any video or channel link>" \\'),
        ('$', '  --count 3 --review \\'),
        ('$', '  --upload youtube,facebook --privacy public'),
        ('#', '# Windows: python, and ` instead of \\ at the line ends')]),

    {'kind': 'title', 'title': 'That\'s it', 'sub': 'Every command is in README.md',
     'foot': 'Section 1: setup on macOS and Windows   ·   Section 2: logins   ·   Section 8: cheat sheet'},
]


# ---------------------------------------------------------------- timing

def plan(scene):
    """events: (t_start, kind, index). Returns (events, duration)."""
    if scene['kind'] == 'title':
        return [], 5.0
    t, ev = 0.9, []
    left = scene['steps'] or scene['notes']
    for i in range(len(left)):
        ev.append((t, 'left', i)); t += NOTE_S if not scene['term'] else 1.6
    if scene['term']:
        t = 1.4
        for i, (k, s) in enumerate(scene['term']):
            ev.append((t, 'term', i))
            t += (len(s) * CHAR_S + 0.5) if k in '$P' else 0.7
        t = max(t, 0.9 + NOTE_S * len(left) * 0.75)
    return ev, t + HOLD_S


# ---------------------------------------------------------------- drawing

def wrap(text, f, width, d):
    words, lines, cur = text.split(), [], ''
    for w in words:
        trial = (cur + ' ' + w).strip()
        if d.textlength(trial, font=f) <= width or not cur:
            cur = trial
        else:
            lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines


def chrome(d, scene, n, idx, t, dur):
    d.rectangle([0, 0, W, 6], fill=EDGE)
    d.rectangle([0, 0, int(W * (idx + min(t / dur, 1)) / n), 6], fill=ACCENT)
    d.text((80, 50), scene['chapter'].upper(), font=F_SMALL, fill=ACCENT)
    d.text((80, 86), scene['title'], font=F_TITLE, fill=TEXT)
    d.text((W - 80, H - 54), f'{idx + 1} / {n}', font=F_SMALL, fill=DIM, anchor='ra')
    d.text((80, H - 54), 'shorts-factory tutorial', font=F_SMALL, fill=DIM)


def draw_left(d, scene, shown, x, y, width):
    items = scene['steps'] or scene['notes']
    for i, txt in enumerate(items[:shown]):
        if scene['steps']:
            d.ellipse([x, y + 2, x + 46, y + 48], fill=ACCENT)
            d.text((x + 23, y + 25), str(i + 1), font=F_BODYB, fill=BG, anchor='mm')
            tx, tw = x + 68, width - 68
        else:
            d.rectangle([x, y + 14, x + 12, y + 26], fill=ACCENT)
            tx, tw = x + 34, width - 34
        for ln in wrap(txt, F_BODY, tw, d):
            d.text((tx, y), ln, font=F_BODY, fill=TEXT); y += 44
        y += 26 if scene['steps'] else 14


def chunks(text, n):
    """split a terminal line into pieces of at most n characters (monospace wrap)"""
    return [text[k:k + n] for k in range(0, len(text), n)] or ['']


def draw_term(d, scene, t, events, x, y, w, h, blink):
    d.rounded_rectangle([x, y, x + w, y + h], radius=18, fill=TERM, outline=EDGE, width=2)
    for k, c in enumerate((RED, ACCENT, GREEN)):
        d.ellipse([x + 24 + k * 30, y + 20, x + 40 + k * 30, y + 36], fill=c)
    d.text((x + w / 2, y + 28), 'Terminal', font=F_SMALL, fill=DIM, anchor='mm')
    cy, lh, cursor, last = y + 74, 40, None, '$'
    starts = {i: s for s, kind, i in events if kind == 'term'}
    cw = d.textlength('M', font=F_MONO)
    for i, (kind, s) in enumerate(scene['term']):
        if i not in starts or t < starts[i]:
            break
        if kind in '$P':
            last = kind
            n = min(len(s), int((t - starts[i]) / CHAR_S))
            prev = scene['term'][i - 1] if i else ('', '')
            cont = prev[0] == kind and prev[1].rstrip().endswith(('\\', '`'))
            prompt = '$ ' if kind == '$' else 'PS> '
            if not cont:
                d.text((x + 28, cy), prompt, font=F_MONOB, fill=GREEN if kind == '$' else BLUE)
            px = x + 28 + d.textlength(prompt, font=F_MONOB)
            per = int((x + w - 28 - px) // cw)
            parts = chunks(s[:n], per)
            for j, part in enumerate(parts):
                d.text((px, cy), part, font=F_MONO, fill=TEXT)
                if j < len(parts) - 1:
                    cy += lh
            if n < len(s):
                cursor = (px + d.textlength(parts[-1], font=F_MONO), cy)
        else:
            per = int((w - 56) // cw)
            parts = chunks(s, per)
            for j, part in enumerate(parts):
                d.text((x + 28, cy), part, font=F_MONO, fill=DIM if kind == '#' else BLUE)
                if j < len(parts) - 1:
                    cy += lh
        cy += lh
    if cursor is None:
        prompt = '$ ' if last == '$' else 'PS> '
        cursor = (x + 28 + d.textlength(prompt, font=F_MONOB), cy)
        d.text((x + 28, cy), prompt, font=F_MONOB, fill=GREEN if last == '$' else BLUE)
    if blink:
        d.rectangle([cursor[0] + 2, cursor[1] + 4, cursor[0] + 16, cursor[1] + 34], fill=TEXT)


def render(scene, t, idx, n):
    img = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(img)
    if scene['kind'] == 'title':
        a = min(1, t / 0.8)
        col = tuple(int(BG[k] + (TEXT[k] - BG[k]) * a) for k in range(3))
        acc = tuple(int(BG[k] + (ACCENT[k] - BG[k]) * a) for k in range(3))
        d.text((W / 2, H / 2 - 90), scene['title'], font=F_HUGE, fill=col, anchor='mm')
        d.text((W / 2, H / 2 + 10), scene['sub'], font=F_SUB, fill=acc, anchor='mm')
        d.text((W / 2, H / 2 + 110), scene['foot'], font=F_BODY, fill=tuple(int(c * a) for c in DIM), anchor='mm')
        return img
    events, dur = plan(scene)
    chrome(d, scene, n, idx, t, dur)
    shown = sum(1 for s, k, _ in events if k == 'left' and t >= s)
    blink = int(t * 2) % 2 == 0
    if scene['term']:
        d.rounded_rectangle([60, 190, 760, H - 100], radius=18, fill=PANEL)
        draw_left(d, scene, shown, 96, 230, 630)
        draw_term(d, scene, t, events, 800, 190, W - 860, H - 290, blink)
    else:
        d.rounded_rectangle([60, 190, W - 60, H - 100], radius=18, fill=PANEL)
        draw_left(d, scene, shown, 110, 240, W - 280)
    return img


# ---------------------------------------------------------------- output

def main(argv):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--only', type=int, help='render one scene (1-based)')
    ap.add_argument('--list', action='store_true')
    ap.add_argument('--out', default=str(OUT))
    a = ap.parse_args(argv)
    scenes = SCENES if not a.only else [SCENES[a.only - 1]]
    durs = [plan(s)[1] for s in SCENES]
    if a.list:
        for i, (s, dsec) in enumerate(zip(SCENES, durs), 1):
            print(f'{i:2}  {dsec:5.1f} s  {s["title"]}')
        print(f'total {sum(durs) / 60:.1f} min'); return 0
    out = Path(a.out if not a.only else Path(a.out).with_name(f'scene_{a.only:02}.mp4'))
    ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}',
                           '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20',
                           '-tune', 'stillimage', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(out)],
                          stdin=subprocess.PIPE)
    total = 0
    for s in scenes:
        idx = SCENES.index(s)
        frames = int(round(plan(s)[1] * FPS))
        last_key, last = None, None
        for f in range(frames):
            t = f / FPS
            if s['kind'] == 'title':
                key = ('title', min(f, 25))
            else:
                ev, dur = plan(s)
                key = (sum(1 for st, _, _ in ev if t >= st), int(t / CHAR_S), int(t * 2) % 2, int(W * t / dur) // 4)
            if key != last_key:
                last = render(s, t, idx, len(SCENES)).tobytes(); last_key = key
            ff.stdin.write(last)
        total += frames
        print(f'scene {idx + 1:2}/{len(SCENES)}  {frames / FPS:5.1f} s  {s["title"]}', flush=True)
    ff.stdin.close()
    if ff.wait():
        print('ffmpeg failed'); return 1
    print(f'{out}  ({total / FPS / 60:.1f} min)')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
