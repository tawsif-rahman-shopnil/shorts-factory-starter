"""Start-up shared by every command (factory.py, youtube_upload.py, facebook_upload.py, tutorial/make_tutorial.py).

- Re-runs the command inside the project's .venv when it exists (.venv/bin/python on macOS/Linux,
  .venv\\Scripts\\python.exe on Windows), so `python3 factory.py ...` / `python factory.py ...` just work.
- On Windows, turns on Python's UTF-8 mode: without it files are read as cp1252 and Bangla text breaks.
Standard library only: it runs before the .venv packages are available."""
import os, subprocess, sys
from pathlib import Path

WINDOWS = os.name == 'nt'


def venv_python(root):
    return Path(root) / '.venv' / ('Scripts/python.exe' if WINDOWS else 'bin/python')


def relaunch(root):
    root = Path(root).resolve()
    os.environ.setdefault('PYTHONUTF8', '1')            # children (render workers, agents' python) read UTF-8 too
    py = venv_python(root)
    need_venv = py.exists() and Path(sys.prefix).resolve() != (root / '.venv').resolve() and not os.environ.get('SF_NO_VENV')
    need_utf8 = WINDOWS and not sys.flags.utf8_mode
    if not (need_venv or need_utf8):
        return
    exe = str(py) if need_venv else sys.executable
    args = [exe, *(['-X', 'utf8'] if WINDOWS else []), *sys.argv]
    if WINDOWS:                                          # os.execv on Windows detaches from the console: wait instead
        sys.exit(subprocess.call(args))
    os.execv(exe, args)
