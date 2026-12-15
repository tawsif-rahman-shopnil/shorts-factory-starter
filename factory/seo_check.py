"""seo_check: the limits every SEO pack must meet (checked December 2026). Counts are Unicode code points (Bengali vowel
signs count as characters); the YouTube description is also counted in UTF-8 bytes (API limit).

  python3 -m factory.seo_check 01        checks jobs/<id>/seo_draft.json merged with seo_base.json
Exit 0 = pass (warnings may remain), 1 = hard fail."""
import json, re, sys
from .common import ROOT, find_job

TITLE_MAX, TITLE_HOOK, YT_TITLE = 70, 40, 100
CAPTION_MAX = 300
HASH_MIN, HASH_MAX = 3, 5
KW_MIN, KW_MAX = 10, 15
YT_DESC_CHARS, YT_DESC_BYTES, YT_TAGS = 5000, 5000, 500
BN_DIGITS = str.maketrans('০১২৩৪৫৬৭৮৯', '0123456789')


def base():
    p = ROOT / 'seo_base.json'
    d = json.loads(p.read_text(encoding='utf-8')) if p.exists() else {}
    return {'hashtags': d.get('hashtags', []), 'keywords': d.get('keywords', [])}


def dedup(xs):
    seen, out = set(), []
    for x in xs:
        k = x.strip().lower()
        if k and k not in seen:
            seen.add(k); out.append(x.strip())
    return out


def merge(draft):
    b = base()
    return dedup(draft.get('hashtags', []) + b['hashtags']), dedup(draft.get('keywords', []) + b['keywords'])


def tags_len(tags):
    """YouTube: commas between tags count; a tag with a space is quoted (+2)"""
    return sum(len(t) + (2 if ' ' in t else 0) for t in tags) + max(0, len(tags) - 1)


def numbers(s):
    return set(re.findall(r'\d+', s.translate(BN_DIGITS)))


def latin_words(s):
    return {w.lower().strip("'-") for w in re.findall(r'[A-Za-z][A-Za-z\'-]+', s)} - CTA


CTA = {'follow', 'like', 'subscribe', 'share', 'comment', 'comments', 'part', 'shorts'}   # calls to action state no fact


def check(job, draft=None):
    """-> (hard [str], warn [str], pack dict)"""
    if draft is None:
        draft = json.loads(job.p('seo_draft.json').read_text(encoding='utf-8'))
    script = job.p('script.txt').read_text(encoding='utf-8')
    H, W = [], []
    opts = draft.get('title_options') or []
    hook = (draft.get('hook') or '').strip()
    cap = (draft.get('caption') or '').strip()
    if len(opts) != 3:
        H.append(f'title_options: {len(opts)} given, need exactly 3')
    if not hook:
        H.append('hook: missing (the phrase that must sit in the first 40 characters of every title)')
    for i, t in enumerate(opts):
        if len(t) > TITLE_MAX:
            H.append(f'title {i + 1}: {len(t)} characters (max {TITLE_MAX}): {t}')
        if '<' in t or '>' in t:
            H.append(f'title {i + 1}: contains < or >')
        k = t.find(hook) if hook else -1
        if hook and (k < 0 or k + len(hook) > TITLE_HOOK):
            H.append(f'title {i + 1}: the hook "{hook}" is not inside the first {TITLE_HOOK} characters')
    if not cap:
        H.append('caption: missing')
    if len(cap) >= CAPTION_MAX:
        H.append(f'caption: {len(cap)} characters before the hashtags (must be under {CAPTION_MAX})')
    if '#' in cap:
        H.append('caption: hashtags belong in "hashtags", not in the caption text')
    lines = [x for x in cap.splitlines() if x.strip()]
    if not 3 <= len(lines) <= 4:
        W.append(f'caption: {len(lines)} lines (aim for 2-3 teaser lines plus one question or follow line)')
    if not re.search(r'[?？]|follow|ফলো|জানাও|লিখুন|লিখো|বলুন|বলো', lines[-1] if lines else '', re.I):
        W.append('caption: the last line should ask a question or invite a follow')
    hashtags, keywords = merge(draft)
    own_kw = dedup(draft.get('keywords', []))
    if not HASH_MIN <= len(hashtags) <= HASH_MAX:
        H.append(f'hashtags: {len(hashtags)} after merging seo_base.json (need {HASH_MIN}-{HASH_MAX})')
    for h in hashtags:
        if not re.fullmatch(r'#[^\s#]+', h):
            H.append(f'hashtag "{h}": must start with # and have no spaces')
    if not KW_MIN <= len(own_kw) <= KW_MAX:
        H.append(f'keywords: {len(own_kw)} for this video (need {KW_MIN}-{KW_MAX})')
    for k in keywords:
        if '<' in k or '>' in k or ',' in k:
            H.append(f'keyword "{k}": no <, > or commas')
    tl = tags_len(keywords)
    if tl > YT_TAGS:
        H.append(f'YouTube tags: {tl} characters with commas and quotes (max {YT_TAGS})')
    title = opts[0] if opts else ''
    desc = cap + '\n\n' + ' '.join(hashtags)
    if len(title) > YT_TITLE: H.append(f'YouTube title: {len(title)} characters (max {YT_TITLE})')
    if len(desc) > YT_DESC_CHARS: H.append(f'YouTube description: {len(desc)} characters (max {YT_DESC_CHARS})')
    if len(desc.encode('utf-8')) > YT_DESC_BYTES: H.append(f'YouTube description: {len(desc.encode())} bytes (API max {YT_DESC_BYTES})')
    if len([h for h in hashtags]) > 60: H.append('YouTube ignores every hashtag when there are over 60')
    # facts: every number must be in the script; English words not in the script are flagged for a look
    snum, swords = numbers(script), latin_words(script)
    for name, txt in [('title ' + str(i + 1), t) for i, t in enumerate(opts)] + [('caption', cap)]:
        extra = numbers(txt) - snum
        if extra:
            H.append(f'{name}: number(s) {", ".join(sorted(extra))} are not in the script (Rule 8)')
        new = latin_words(txt) - swords
        if new:
            W.append(f'{name}: English word(s) not in the script: {", ".join(sorted(new))} - check they state nothing the script does not')
    pack = {
        'id': job.id, 'title': title, 'title_options': opts, 'hook': hook, 'caption': cap,
        'hashtags': hashtags, 'keywords': keywords,
        'youtube': {'title': title, 'description': desc, 'tags': keywords},
        'tiktok': {'caption': desc}, 'instagram': {'caption': desc},
        'counts': {'title': [len(t) for t in opts], 'caption': len(cap), 'hashtags': len(hashtags), 'keywords_own': len(own_kw),
                   'keywords_merged': len(keywords), 'youtube_tags_chars': tl, 'youtube_description_bytes': len(desc.encode('utf-8'))},
    }
    return H, W, pack


def main(argv):
    if not argv:
        print(__doc__); return 2
    job = find_job(argv[0])
    if not job.p('seo_draft.json').exists():
        print(f'no {job.p("seo_draft.json")}'); return 1
    H, W, pack = check(job)
    print(json.dumps(pack['counts'], ensure_ascii=False))
    for x in H: print('FAIL', x)
    for x in W: print('WARN', x)
    print('SEO CHECK', 'PASS' if not H else 'FAIL')
    return 1 if H else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
