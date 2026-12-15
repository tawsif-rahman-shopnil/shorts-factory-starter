#!/usr/bin/env python3
"""shorts-factory: each ElevenLabs voiceover + its script -> a finished 1080x1920 Short, Bangla captions and an SEO pack.

  python3 factory.py jobs                     split the scripts file into jobs/<NN_slug>/ and pair inbox/ voice files
  python3 factory.py run 01                   choose an AI agent and run job 01
  python3 factory.py run --all                choose one AI agent for the jobs without an export
  python3 factory.py voice --all [--dry-run]  make missing voiceovers with ElevenLabs (spends credit; see config "tts")
  python3 factory.py status                   one row per job: last stage passed, checks, output path
  python3 factory.py redo 01 --from render    re-run job 01 from a named stage
Stages: ingest align plan* build* gates stills* render mux qa* seo* deliver   (* = agent work, see CLAUDE.md)"""
import os, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
VENV_PY = ROOT / '.venv' / 'bin' / 'python'
# numpy / Pillow live in the project's .venv: re-run inside it (python3 factory.py ... keeps working)
if VENV_PY.exists() and Path(sys.prefix).resolve() != (ROOT / '.venv').resolve() and not os.environ.get('SF_NO_VENV'):
    os.execv(str(VENV_PY), [str(VENV_PY), *sys.argv])
sys.path.insert(0, str(ROOT))


def main(argv):
    import argparse
    from factory.agents import PROVIDERS, pick_agent, resolve_agent
    from factory.common import STAGES, StageFail, config

    ap = argparse.ArgumentParser(prog='factory.py', description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest='cmd', required=True)
    sub.add_parser('jobs')
    r = sub.add_parser('run')
    r.add_argument('job', nargs='?')
    r.add_argument('--all', action='store_true')
    r.add_argument('--until', choices=STAGES, help='stop after this stage')
    sub.add_parser('status')
    v = sub.add_parser('voice', help='make missing voiceovers with ElevenLabs TTS (spends credit)')
    v.add_argument('job', nargs='?')
    v.add_argument('--all', action='store_true')
    v.add_argument('--dry-run', action='store_true', help='show characters and balance only')
    v.add_argument('--voices', action='store_true', help='list the voices on your ElevenLabs account')
    d = sub.add_parser('redo')
    d.add_argument('job')
    d.add_argument('--from', dest='frm', choices=STAGES, required=True)
    for command in (r, d):
        command.add_argument('--provider', choices=PROVIDERS, help='choose an AI agent without the selector')
        command.add_argument('--model', help='override the selected agent’s model')
        command.add_argument('--headless', action='store_true', help='run agent stages automatically (Claude in scripts unless --provider is set)')
        command.add_argument('--manual', action='store_true', help='pause when a stage needs agent work')
    a = ap.parse_args(argv)
    if a.cmd == 'jobs':
        from factory.jobs import cmd_jobs
        return cmd_jobs()
    if a.cmd == 'voice':
        from factory.voice import cmd_voice
        if not (a.job or a.all or a.voices):
            ap.error('voice needs a job number, --all or --voices')
        return cmd_voice(a.job, a.all, a.dry_run, a.voices)
    from factory import runner
    if a.cmd == 'status':
        return runner.cmd_status()
    if a.cmd == 'run' and not (a.all or a.job):
        ap.error('run needs a job number or --all')
    if a.manual and (a.provider or a.model or a.headless):
        ap.error('--manual cannot be combined with --provider, --model or --headless')

    until = getattr(a, 'until', None)

    def select_agent():
        show_picker = sys.stdin.isatty() and sys.stdout.isatty() and (a.headless or not until)
        if a.manual or not (a.provider or a.headless or show_picker):
            if a.model:
                ap.error('--model requires an agent. Use --provider or --headless.')
            return None
        settings = config().get('headless', {})
        try:
            if a.provider or not show_picker:
                agent = resolve_agent(a.provider or 'claude', settings, a.model)
            else:
                agent = pick_agent(settings, a.model)
        except StageFail as error:
            raise SystemExit(str(error)) from error
        print(f'Using {agent.label} with {agent.model}', flush=True)
        return agent

    if a.cmd == 'run':
        if a.all:
            return runner.cmd_run_all(select_agent=select_agent, until=until)
        return runner.cmd_run(a.job, select_agent=select_agent, until=until)
    return runner.cmd_redo(a.job, a.frm, agent=select_agent())


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]) or 0)
