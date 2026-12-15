"""Agent hand-off files: a creative stage passes when the agent has written its file and signed the exact thing it reviewed.
A review line is `APPROVED <md5>`, the md5 of what was looked at (the stills sheet, the QA sheet): change the video and the
signature no longer matches, so the stage asks again."""
import re
from .common import NeedsAgent, md5_file


def approved(path, md5):
    if not path.exists():
        return False
    return bool(re.search(r'^APPROVED\s+' + re.escape(md5) + r'\s*$', path.read_text(encoding='utf-8'), re.M))


def need_review(job, what, sheet, review, extra=''):
    m = md5_file(sheet)
    raise NeedsAgent(f'{what}: look at {sheet} and judge it against the playbook (CLAUDE.md).\n'
                     f'If it is good, write {review} with your notes and the line\n  APPROVED {m}\n'
                     f'If not, fix the story (or the stage) and run again.{extra}')
