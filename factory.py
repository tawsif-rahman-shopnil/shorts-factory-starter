#!/usr/bin/env python3
"""shorts-factory: a link or your channel analytics -> new scripts -> ElevenLabs voiceover -> a finished 1080x1920 Short
with Bangla captions and an SEO pack -> YouTube / Facebook.

  python3 factory.py auto <url> [--count 3] [--upload youtube,facebook]   everything, from a link to an upload
  python3 factory.py research <url>           rank a channel (any platform yt-dlp reads), analyse its best videos
  python3 factory.py analytics [login]        your YouTube channel / Facebook Page performance
  python3 factory.py ideas [<rid>] [--count N]   the agent writes new scripts modelled on the winners
  python3 factory.py adopt <ideas folder>     scripts become jobs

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
sys.path.insert(0, str(ROOT))
# numpy / Pillow live in the project's .venv: re-run inside it (and in UTF-8 mode on Windows)
from factory.boot import relaunch
relaunch(ROOT)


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
    def agent_flags(command):
        command.add_argument('--provider', choices=PROVIDERS, help='choose an AI agent without the selector')
        command.add_argument('--model', help='override the selected agent’s model')
        command.add_argument('--headless', action='store_true', help='Claude in scripts unless --provider is set')
        command.add_argument('--manual', action='store_true', help=argparse.SUPPRESS)

    ky = sub.add_parser('keys', help='save API keys (ElevenLabs, Facebook) outside the project at a hidden prompt')
    ky.add_argument('action', nargs='?', choices=['list', 'set', 'remove'], default='list')
    ky.add_argument('service', nargs='?', help='elevenlabs | facebook | openai')
    rs = sub.add_parser('research', help='rank a video\'s channel or a channel link and analyse its best videos')
    rs.add_argument('url')
    rs.add_argument('--scan', type=int, default=120, help='how many of the channel\'s videos to rank (default 120)')
    rs.add_argument('--top', type=int, default=3, help='how many references to analyse (default 3)')
    rs.add_argument('--threshold', type=float, default=0.75, help='percentile a linked video needs to lead (default 0.75)')
    rs.add_argument('--transcribe', action='store_true', help='local Whisper transcript when a video has no subtitles')
    an = sub.add_parser('analytics', help='read your YouTube channel / Facebook Page performance')
    an.add_argument('action', nargs='?', choices=['login'], help='login: one-time read-only Google sign-in')
    an.add_argument('--days', type=int, default=90)
    an.add_argument('--only', choices=['youtube', 'facebook'])
    idp = sub.add_parser('ideas', help='the agent writes new scripts from a research run and your analytics')
    idp.add_argument('rid', nargs='?', help='research run folder name (default: the latest)')
    idp.add_argument('--count', type=int, default=3)
    idp.add_argument('--analytics-only', action='store_true', help='use only your channel analytics')
    idp.add_argument('--no-analytics', action='store_true', help='ignore your channel analytics')
    idp.add_argument('--notes', help='extra direction for the writer, e.g. "space topics, 50 s"')
    idp.add_argument('--check', metavar='FOLDER', help='only validate an ideas folder')
    agent_flags(idp)
    ad = sub.add_parser('adopt', help='turn checked scripts from an ideas folder into jobs')
    ad.add_argument('folder')
    ad.add_argument('--pick', help='script numbers to adopt, e.g. 1,3 (default: all)')
    au = sub.add_parser('auto', help='link -> research -> analytics -> scripts -> voice -> video -> upload')
    au.add_argument('url', nargs='?')
    au.add_argument('--count', type=int, default=1, help='how many new videos (default 1)')
    au.add_argument('--analytics-only', action='store_true', help='no link: write scripts from your analytics')
    au.add_argument('--no-analytics', action='store_true', help='skip reading your channels')
    au.add_argument('--days', type=int, default=90, help='analytics window in days')
    au.add_argument('--scan', type=int, default=120)
    au.add_argument('--top', type=int, default=3)
    au.add_argument('--transcribe', action='store_true')
    au.add_argument('--notes')
    au.add_argument('--review', action='store_true', help='stop after the scripts and ask before making videos')
    au.add_argument('--yes', action='store_true', help='agree to spend ElevenLabs credit without asking')
    au.add_argument('--until', choices=STAGES, help='stop each video after this stage')
    au.add_argument('--upload', help='youtube, facebook or youtube,facebook (default: no upload)')
    au.add_argument('--privacy', choices=['private', 'unlisted', 'public'], default='private',
                    help='YouTube privacy; public also publishes the Facebook Reel (otherwise a draft)')
    au.add_argument('--publish-at', help='"YYYY-MM-DD HH:MM" local time: schedule on both platforms')
    agent_flags(au)
    a = ap.parse_args(argv)
    if a.cmd == 'keys':
        from factory.keys import cmd_keys
        if a.action in ('set', 'remove') and not a.service:
            ap.error('keys set/remove needs a service: elevenlabs, facebook or openai')
        try:
            return cmd_keys(a)
        except StageFail as e:
            print('STOP:', e); return 1
    if a.cmd == 'research':
        from factory.research import cmd_research
        return cmd_research(a.url, a.scan, a.top, a.threshold, a.transcribe)
    if a.cmd == 'analytics':
        from factory.analytics import cmd_analytics
        return cmd_analytics(a.action, a.days, a.only)
    if a.cmd == 'adopt':
        from factory.ideate import adopt
        try:
            adopt(a.folder, [int(x) for x in a.pick.split(',')] if a.pick else None)
        except StageFail as error:
            print('STOP:', error); return 1
        return 0
    if a.cmd == 'ideas' and a.check:
        from factory.ideate import cmd_check
        return cmd_check(a.check)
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
    if a.cmd in ('ideas', 'auto'):
        until = None      # always choose an agent: these steps are agent work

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

    if a.cmd == 'ideas':
        from factory.ideate import run_ideas
        from factory.research import latest_rid
        rid = None if a.analytics_only else (a.rid or latest_rid())
        agent = select_agent()
        if agent is None:
            ap.error('ideas needs an agent: pass --provider claude|chatgpt|antigravity')
        try:
            folder = run_ideas(agent, rid, a.count, use_analytics=not a.no_analytics, notes=a.notes or '')
        except StageFail as error:
            print('STOP:', error); return 1
        print(f'Next: python3 factory.py adopt {folder.relative_to(Path(__file__).resolve().parent)}')
        return 0
    if a.cmd == 'auto':
        from factory.autopilot import cmd_auto
        return cmd_auto(a, select_agent)
    if a.cmd == 'run':
        if a.all:
            return runner.cmd_run_all(select_agent=select_agent, until=until)
        return runner.cmd_run(a.job, select_agent=select_agent, until=until)
    return runner.cmd_redo(a.job, a.frm, agent=select_agent())


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]) or 0)
