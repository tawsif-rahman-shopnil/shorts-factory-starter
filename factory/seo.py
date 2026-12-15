"""seo: the agent writes jobs/<id>/seo_draft.json from the script alone; this stage checks it (seo_check), merges
seo_base.json and writes jobs/<id>/seo.json and jobs/<id>/out/<id>_seo.md."""
import json
from .common import ROOT, NeedsAgent, StageFail, md5_file
from . import seo_check

DRAFT_HELP = '''Write {draft} (UTF-8 JSON), from script.txt alone - no fact, number or claim the script does not make:
{{
  "hook": "<the hook phrase; it must sit inside the first 40 characters of every title>",
  "title_options": ["<used title, Bangla, <=70 chars; add `| English Name` only if people search it in English>", "<option 2>", "<option 3>"],
  "caption": "<2-3 short Bangla teaser lines that do not give away the ending>\\n<one line asking a question or inviting a follow>",
  "hashtags": ["#...", "#...", "#..."],           (3-5 in all after seo_base.json is merged, Bangla + English, no spaces)
  "keywords": ["...", "..."]                      (10-15 search phrases: Bangla, English and Banglish)
}}
Then check it: python3 -m factory.seo_check {num}'''


def inputs(job):
    d = job.p('seo_draft.json')
    if not d.exists():
        raise NeedsAgent(DRAFT_HELP.format(draft=d, num=f'{job.num:02d}'))
    b = ROOT / 'seo_base.json'
    return {'seo_draft.json': md5_file(d), 'script.txt': md5_file(job.p('script.txt')),
            'seo_base.json': md5_file(b) if b.exists() else None, 'seo_check.py': md5_file(seo_check.__file__)}


def md(pack, H, W):
    L = [f'# SEO - {pack["id"]}', '', '## Title (used)', '', pack['title'], '', '## Title options to test', '']
    L += [f'{i + 1}. {t} ({len(t)} chars)' for i, t in enumerate(pack['title_options'])]
    L += ['', '## Caption (YouTube description, TikTok, Instagram)', '', '```', pack['youtube']['description'], '```', '',
          '## Hashtags', '', ' '.join(pack['hashtags']), '', '## YouTube tags (keywords)', '', '```', ', '.join(pack['keywords']), '```', '',
          '## Checks', '', f'- counts: `{json.dumps(pack["counts"], ensure_ascii=False)}`', f'- hard: {"PASS" if not H else "FAIL"}']
    L += [f'  - FAIL {x}' for x in H] + [f'- warning: {x}' for x in W]
    return '\n'.join(L) + '\n'


def run_stage(job):
    try:
        H, W, pack = seo_check.check(job)
    except (ValueError, KeyError, TypeError) as e:
        raise StageFail(f'seo_draft.json cannot be read: {e}')
    out = job.p('out'); out.mkdir(exist_ok=True)
    pack['warnings'] = W
    (out / f'{job.id}_seo.md').write_text(md(pack, H, W), encoding='utf-8')
    if H:
        raise NeedsAgent('seo_check failed - fix seo_draft.json:\n' + '\n'.join(f'  FAIL {x}' for x in H)
                         + f'\n(run python3 -m factory.seo_check {job.num:02d})')
    job.p('seo.json').write_text(json.dumps(pack, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    job.log(f'seo: title "{pack["title"]}" ({len(pack["title"])} chars), {len(pack["hashtags"])} hashtags, '
            f'{len(pack["keywords"])} tags, {len(W)} warnings')
    return {'seo.json': md5_file(job.p('seo.json')), 'warnings': len(W)}
