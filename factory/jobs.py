"""factory.py jobs: split the scripts file into jobs/<NN_slug>/ and pair each voice file in inbox/ with its job.

For each `## N. Title`: jobs/<NN_slug>/script.txt holds only the lines of its **Final Script:** block, and job.json
holds number, title, slug and story type (from the `# SECTION` above it). Existing job.json keys the person or the
agent added (story, sfx, loud_copy, ...) are kept. A changed script is rewritten and reported."""
import json, re
from .common import JOBS, INBOX, SCRIPTS_MD, SCRIPTS_GENERATED, BRIEFS_GENERATED, AUDIO_EXT

TYPES = {'REAL STORY': 'Real Story', 'WHAT IF': 'What If', 'WHY': 'Why', 'HOW': 'How'}
STOP = set('the a an who of and if to from for on in at its it just did do does is are was how why what your you can t s it s'.split())
# jobs whose story folder already exists in the studio (reference stories)
KNOWN_STORY = {1: '03_yamaguchi'}


def slugify(title, n=3):
    words = re.findall(r'[a-z0-9]+', title.lower().replace("'", ''))
    keep = [w for w in words if w not in STOP] or words
    return '_'.join(keep[:n])


def parse(md_text):
    """-> (entries, problems). entry = {num, title, type, lines}"""
    entries, problems, section = [], [], None
    lines = md_text.splitlines()
    i = 0
    while i < len(lines):
        ln = lines[i]
        m1 = re.match(r'^#\s+(.+?)\s*$', ln)
        m2 = re.match(r'^##\s+(\d+)\.\s+(.+?)\s*$', ln)
        if m1 and not ln.startswith('##'):
            head = m1.group(1).upper()
            section = next((v for k, v in TYPES.items() if head.startswith(k)), section if head.startswith('40 ') else None)
        elif m2:
            num, title = int(m2.group(1)), m2.group(2)
            j, block, found = i + 1, [], False
            while j < len(lines) and not re.match(r'^#{1,2}\s', lines[j]):
                if lines[j].strip() == '**Final Script:**':
                    found = True
                    k = j + 1
                    while k < len(lines) and not lines[k].startswith('**') and lines[k].strip() != '---' and not re.match(r'^#{1,2}\s', lines[k]):
                        if lines[k].strip():
                            block.append(lines[k].strip())
                        k += 1
                    break
                j += 1
            if not found or not block:
                problems.append(f'## {num}. {title}: no **Final Script:** block')
            elif section is None:
                problems.append(f'## {num}. {title}: no story-type section (# REAL STORY / WHAT IF / WHY / HOW) above it')
            else:
                entries.append({'num': num, 'title': title, 'type': section, 'lines': block})
        i += 1
    nums = [e['num'] for e in entries]
    for n in sorted(set(nums)):
        if nums.count(n) > 1:
            problems.append(f'script number {n} appears {nums.count(n)} times')
    return entries, problems


def pair(jobs_by_num):
    """inbox file -> job. A file belongs to job NN when its name starts with NN (two digits, then a non-digit).
    Returns (pairs {num: path}, unmatched [names], conflicts {num: [names]}); never guesses."""
    pairs, unmatched, conflicts = {}, [], {}
    if not INBOX.exists():
        return pairs, unmatched, conflicts
    for p in sorted(INBOX.iterdir()):
        if p.name.startswith('.') or not p.is_file():
            continue
        if p.suffix.lower() not in AUDIO_EXT:
            unmatched.append(f'{p.name} (not an audio file)')
            continue
        m = re.match(r'^(\d\d)(?!\d)', p.name)
        if not m or int(m.group(1)) not in jobs_by_num:
            unmatched.append(p.name)
            continue
        n = int(m.group(1))
        conflicts.setdefault(n, []).append(p.name)
    for n, names in list(conflicts.items()):
        if len(names) == 1:
            pairs[n] = INBOX / names[0]
            del conflicts[n]
    return pairs, unmatched, conflicts


def all_entries():
    """entries from the 40-scripts file plus scripts adopted from `factory.py ideas`; numbers must be unique across both"""
    entries, problems = [], []
    for path in (SCRIPTS_MD, SCRIPTS_GENERATED):
        if path.exists():
            e, p = parse(path.read_text(encoding='utf-8'))
            entries += e
            problems += [f'{path.name}: {x}' for x in p]
    nums = [e['num'] for e in entries]
    for n in sorted(set(nums)):
        if nums.count(n) > 1 and not any(f'script number {n} ' in x for x in problems):
            problems.append(f'script number {n} appears {nums.count(n)} times across the scripts files')
    return entries, problems


def briefs():
    return json.loads(BRIEFS_GENERATED.read_text(encoding='utf-8')) if BRIEFS_GENERATED.exists() else {}


def cmd_jobs(args=None):
    entries, problems = all_entries()
    brief_by_num = briefs()
    JOBS.mkdir(exist_ok=True)
    existing = {int(p.name[:2]): p for p in JOBS.iterdir() if p.is_dir() and re.match(r'\d\d_', p.name)}
    made, changed = 0, []
    for e in entries:
        jid = f"{e['num']:02d}_{slugify(e['title'])}"
        d = existing.get(e['num'], JOBS / jid)
        if d.name != jid:
            jid = d.name           # keep an existing folder name; slugs never move a job
        d.mkdir(parents=True, exist_ok=True)
        sp = d / 'script.txt'
        text = '\n'.join(e['lines']) + '\n'
        if not sp.exists():
            made += 1
        elif sp.read_text(encoding='utf-8') != text:
            changed.append(jid)
        sp.write_text(text, encoding='utf-8')
        jp = d / 'job.json'
        meta = json.loads(jp.read_text()) if jp.exists() else {}
        meta.update({'id': jid, 'number': e['num'], 'title': e['title'], 'slug': jid.split('_', 1)[1], 'type': e['type']})
        if e['num'] in KNOWN_STORY:
            meta.setdefault('story', KNOWN_STORY[e['num']])
        if str(e['num']) in brief_by_num:
            meta.setdefault('brief', brief_by_num[str(e['num'])])
        meta.setdefault('sfx', False)
        meta.setdefault('loud_copy', False)
        jp.write_text(json.dumps(meta, ensure_ascii=False, indent=2) + '\n')
    by_num = {e['num']: f"{e['num']:02d}" for e in entries}
    pairs, unmatched, conflicts = pair(by_num)
    # report
    from collections import Counter
    c = Counter(e['type'] for e in entries)
    print(f"{len(entries)} jobs in {JOBS.relative_to(JOBS.parent)}/ ({made} new, {len(changed)} scripts changed): "
          + ', '.join(f'{k} {v}' for k, v in c.items()))
    for e in entries:
        d = next(p for p in JOBS.iterdir() if p.name.startswith(f"{e['num']:02d}_"))
        v = pairs.get(e['num'])
        print(f"  {d.name:<34} {e['type']:<10} {len(' '.join(e['lines']).split()):>4} words  voice: {v.name if v else '-'}")
    for p in problems:
        print('  NOT SPLIT:', p)
    for n, names in conflicts.items():
        print(f'  CONFLICT: job {n:02d} has {len(names)} voice files, pick one: {", ".join(names)}')
    for u in unmatched:
        print('  UNMATCHED in inbox/:', u)
    if changed:
        print('  scripts changed since last split (their align and later stages will re-run):', ', '.join(changed))
    return 1 if problems else 0
