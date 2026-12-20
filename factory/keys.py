"""factory.py keys: save API keys outside the project, the same way on macOS, Windows and Linux.

  python3 factory.py keys                       which keys are saved (masked)
  python3 factory.py keys set elevenlabs        asks for ELEVENLABS_API_KEY at a hidden prompt
  python3 factory.py keys set facebook          asks for the Page access token (hidden) and the Page id
  python3 factory.py keys remove elevenlabs     deletes the saved key file

Keys go to ~/.config/shorts-factory/<service>.env (on Windows C:\\Users\\<you>\\.config\\shorts-factory\\), readable
only by you. Typing at a hidden prompt keeps the key out of your shell history and off the screen.
factory.py and facebook_upload.py load these files automatically (factory/common.py load_secrets)."""
import os
from getpass import getpass
from .common import SECRETS, StageFail

SERVICES = {
    'elevenlabs': [('ELEVENLABS_API_KEY', 'ElevenLabs API key', True)],
    'facebook': [('FACEBOOK_PAGE_ACCESS_TOKEN', 'Facebook Page access token', True),
                 ('FACEBOOK_PAGE_ID', 'Facebook Page id (Enter keeps 61597389759989)', False)],
    'openai': [('OPENAI_API_KEY', 'OpenAI API key (only for Codex with an API key)', True)],
}


def _private(path):
    if os.name == 'nt':        # a file in your user folder is private to your Windows account already
        return
    os.chmod(path, 0o600)


def mask(v):
    return v[:4] + '…' + v[-4:] if len(v) > 12 else '…'


def cmd_keys(a):
    if a.action == 'list' or not a.action:
        print(f'key folder: {SECRETS}')
        for svc, fields in SERVICES.items():
            f = SECRETS / f'{svc}.env'
            vals = {}
            if f.exists():
                for line in f.read_text(encoding='utf-8').splitlines():
                    if '=' in line:
                        k, v = line.removeprefix('export ').split('=', 1); vals[k.strip()] = v.strip().strip('"\'')
            for k, _, _ in fields:
                v = vals.get(k)
                src = 'saved ' + mask(v) if v else ('set in this terminal' if os.environ.get(k) and not v else 'not set')
                print(f'  {svc:11} {k:28} {src}')
        return 0
    if a.service not in SERVICES:
        raise StageFail(f'unknown service {a.service!r}; choose from {", ".join(SERVICES)}')
    f = SECRETS / f'{a.service}.env'
    if a.action == 'remove':
        f.unlink(missing_ok=True); print(f'removed {f}'); return 0
    lines = []
    for k, label, secret in SERVICES[a.service]:
        v = (getpass(f'{label} (hidden, paste then Enter): ') if secret else input(f'{label}: ')).strip()
        if not v and k == 'FACEBOOK_PAGE_ID':
            v = '61597389759989'
        if not v:
            raise StageFail(f'nothing entered for {k}; nothing saved')
        if any(c.isspace() for c in v) or not v.isascii():
            raise StageFail(f'{k} has spaces or unusual characters; copy it again')
        lines.append(f'{k}={v}')
    SECRETS.mkdir(parents=True, exist_ok=True)
    if os.name != 'nt':
        os.chmod(SECRETS, 0o700)
    f.write_text('\n'.join(lines) + '\n', encoding='utf-8')
    _private(f)
    print(f'saved to {f} (outside the project, never in git)')
    return 0
