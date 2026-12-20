"""research: a video, channel, profile or playlist link from any site yt-dlp supports (YouTube, TikTok, Facebook,
Instagram, X, Vimeo, ...) -> research/<rid>/research.json + report.md.

  python3 factory.py research <url>                  rank the channel's videos by views and pick the references
  python3 factory.py research <url> --scan 150 --top 3

What it does:
1. Reads the link. A video link also gives its channel / profile; a channel link is read directly.
2. Lists up to --scan of the channel's videos with their views (fills in missing counts video by video).
3. Ranks them. If the linked video is in the channel's top quarter (--threshold), it is the main reference, with the
   channel's next best as support. Otherwise the channel's --top best videos are the references.
4. For each reference: title, description, hashtags, length, views, likes, comments, views per day, engagement, and
   the spoken words from the platform's subtitles (or a local Whisper transcript with --transcribe).
Nothing is downloaded except subtitles (and, with --transcribe, the audio of the references into research/<rid>/media/).
The report is the input for `factory.py ideas`."""
import datetime as dt
import json
import re
import statistics
import time
import urllib.request
from pathlib import Path

from .common import RESEARCH, StageFail

SUB_LANGS = ['bn', 'en', 'hi', 'ur', 'es', 'pt', 'ar', 'id', 'fr', 'de', 'ru', 'ja', 'ko']


def _ydl(**opts):
    try:
        import yt_dlp
    except ImportError as error:
        raise StageFail('yt-dlp is not installed. Run: .venv/bin/pip install -r requirements.txt') from error
    base = {'quiet': True, 'no_warnings': True, 'skip_download': True, 'ignoreerrors': True,
            'socket_timeout': 30, 'noprogress': True}
    import os
    if os.environ.get('SF_COOKIES_FROM_BROWSER'):          # e.g. chrome: for sites that need a signed-in session
        base['cookiesfrombrowser'] = (os.environ['SF_COOKIES_FROM_BROWSER'],)
    elif os.environ.get('SF_COOKIES'):                       # a cookies.txt file
        base['cookiefile'] = os.environ['SF_COOKIES']
    base.update(opts)
    return yt_dlp.YoutubeDL(base)


def extract(url, flat=False, limit=None):
    opts = {}
    if flat:
        opts['extract_flat'] = 'in_playlist'
    if limit:
        opts['playlistend'] = limit
    with _ydl(**opts) as ydl:
        info = ydl.extract_info(url, download=False)
        return ydl.sanitize_info(info) if info else None


def _slug(text, n=40):
    s = re.sub(r'[^a-z0-9]+', '_', (text or '').lower()).strip('_')
    return s[:n].strip('_') or 'link'


def _date(info):
    d = info.get('upload_date')
    if d and re.fullmatch(r'\d{8}', d):
        return dt.date(int(d[:4]), int(d[4:6]), int(d[6:]))
    ts = info.get('timestamp') or info.get('release_timestamp')
    return dt.datetime.fromtimestamp(ts).date() if ts else None


def _num(v):
    return int(v) if isinstance(v, (int, float)) else None


def _video_url(entry):
    url = entry.get('webpage_url') or entry.get('url') or ''
    if url.startswith('http'):
        return url
    if entry.get('ie_key') == 'Youtube' or (entry.get('id') and len(entry.get('id', '')) == 11 and not url):
        return f'https://www.youtube.com/watch?v={entry["id"]}'
    return url


def is_list(info):
    return info.get('_type') in ('playlist', 'multi_video') or bool(info.get('entries'))


def channel_urls(info, link):
    """the listing pages to read for a video's channel (YouTube: the Shorts tab for shorts, then Videos)"""
    base = info.get('channel_url') or info.get('uploader_url')
    if not base:
        return []
    base = base.rstrip('/')
    if 'youtube.com' in base:
        short = '/shorts/' in link or (info.get('duration') or 999) <= 180
        tabs = ['/shorts', '/videos'] if short else ['/videos', '/shorts']
        return [base + t for t in tabs]
    return [base]


def list_channel(url, scan):
    info = extract(url, flat=True, limit=scan)
    if not info:
        return None, []
    entries = [e for e in (info.get('entries') or []) if e]
    # a YouTube channel root lists its tabs as playlists: read the first tab with videos
    if entries and all(e.get('_type') == 'playlist' or 'playlist' in (e.get('ie_key') or '').lower() for e in entries):
        for tab in entries:
            sub = extract(tab.get('url'), flat=True, limit=scan)
            if sub and sub.get('entries'):
                return info, [e for e in sub['entries'] if e][:scan]
        return info, []
    return info, entries[:scan]


def fill_views(rows, budget):
    """flat listings on some sites have no view counts: read the videos one by one (up to budget)"""
    missing = [r for r in rows if r['views'] is None]
    for r in missing[:budget]:
        full = extract(r['url'])
        if full:
            r.update(row(full))
    return rows


def row(info):
    views, likes, comments = _num(info.get('view_count')), _num(info.get('like_count')), _num(info.get('comment_count'))
    d = _date(info)
    age = max(1, (dt.date.today() - d).days) if d else None
    return {
        'id': info.get('id'), 'url': _video_url(info), 'title': (info.get('title') or '').strip(),
        'views': views, 'likes': likes, 'comments': comments,
        'duration': info.get('duration'), 'upload_date': d.isoformat() if d else None,
        'views_per_day': round(views / age, 1) if views is not None and age else None,
        'engagement': round(((likes or 0) + (comments or 0)) / views, 4) if views else None,
    }


def _fetch(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read().decode('utf-8', 'replace')


def vtt_text(vtt):
    out = []
    for line in vtt.splitlines():
        line = line.strip()
        if not line or line == 'WEBVTT' or '-->' in line or re.match(r'^(Kind|Language|NOTE|STYLE)\b', line) or line.isdigit():
            continue
        line = re.sub(r'<[^>]+>', '', line).strip()
        if line and (not out or out[-1] != line):
            out.append(line)
    # auto captions repeat the previous line as the start of the next one
    text = ' '.join(out)
    return re.sub(r'\s+', ' ', text).strip()


def subtitles(info):
    title = info.get('title') or ''
    scripts = {'bn': r'[\u0980-\u09FF]', 'hi': r'[\u0900-\u097F]', 'ar': r'[\u0600-\u06FF]', 'en': r'[A-Za-z]'}
    # the title's script is the creator's language; YouTube's `language` can be an auto-dub track
    lang0 = next((l for l, rx in scripts.items() if len(re.findall(rx, title)) > len(title) / 3), None) \
        or (info.get('language') or '').split('-')[0]
    order = ([lang0] if lang0 else []) + [l for l in SUB_LANGS if l != lang0]
    for kind in ('subtitles', 'automatic_captions'):
        tracks = info.get(kind) or {}
        keys = list(tracks)
        for lang in order:
            # '<lang>-orig' is the spoken track; plain '<lang>' may be a machine translation (and gets rate-limited)
            cands = [k for k in (f'{lang}-orig', lang) if k in tracks] + \
                    [k for k in keys if k.startswith(lang + '-') and k != f'{lang}-orig']
            for key in cands:
                fmt = next((t for t in tracks[key] if t.get('ext') == 'vtt'), None)
                if not fmt:
                    continue
                try:
                    text = vtt_text(_fetch(fmt['url']))
                except OSError:
                    continue
                if text:
                    return {'source': kind, 'lang': key, 'text': text}
    return None


def transcribe(info, media_dir):
    """local Whisper (faster-whisper) on the reference's audio; nothing leaves this computer"""
    try:
        from faster_whisper import WhisperModel
    except ImportError:
        return None
    media_dir.mkdir(parents=True, exist_ok=True)
    with _ydl(skip_download=False, format='bestaudio/best', outtmpl=str(media_dir / '%(id)s.%(ext)s')) as ydl:
        got = ydl.extract_info(info['webpage_url'], download=True)
        path = ydl.prepare_filename(got) if got else None
    if not path or not Path(path).exists():
        return None
    model = WhisperModel('small', compute_type='int8')
    segments, meta = model.transcribe(path)
    return {'source': 'whisper_local', 'lang': meta.language, 'text': ' '.join(s.text.strip() for s in segments)}


def reference(url, rank, media_dir, use_whisper):
    info = extract(url)
    if not info:
        return None
    r = row(info)
    sub = subtitles(info) or (transcribe(info, media_dir) if use_whisper else None)
    words = len(sub['text'].split()) if sub else 0
    desc = (info.get('description') or '').strip()
    r.update({
        'rank': rank, 'platform': info.get('extractor_key'), 'channel': info.get('channel') or info.get('uploader'),
        'description': desc[:2000], 'tags': (info.get('tags') or [])[:30],
        'hashtags': sorted(set(re.findall(r'#\w+', desc + ' ' + (info.get('title') or ''))))[:20],
        'language': info.get('language'), 'categories': info.get('categories'),
        'transcript': sub['text'][:8000] if sub else None,
        'transcript_source': f"{sub['source']}:{sub['lang']}" if sub else None,
        'hook': ' '.join(sub['text'].split()[:25]) if sub else None,
        'words_per_second': round(words / info['duration'], 2) if sub and info.get('duration') else None,
        'width': info.get('width'), 'height': info.get('height'),
    })
    return r


def summary(rows):
    views = [r['views'] for r in rows if r['views'] is not None]
    durs = [r['duration'] for r in rows if r.get('duration')]
    if not views:
        return {'videos': len(rows)}
    return {'videos': len(rows), 'with_views': len(views), 'median_views': int(statistics.median(views)),
            'mean_views': int(statistics.mean(views)), 'max_views': max(views),
            'median_duration': round(statistics.median(durs), 1) if durs else None,
            'top_quartile_views': int(sorted(views)[int(len(views) * 0.75)]) if len(views) > 3 else max(views)}


def percentile(rows, views):
    vs = [r['views'] for r in rows if r['views'] is not None]
    return round(sum(v < views for v in vs) / len(vs), 3) if vs and views is not None else None


def run_research(link, scan=120, top=3, threshold=0.75, fill=40, use_whisper=False, out_root=None):
    print(f'research: reading {link}', flush=True)
    first = extract(link, flat=True)
    if not first:
        raise StageFail(f'yt-dlp could not read {link}. Check the link (private videos and some sites need cookies: '
                        'see README "Research a link").')
    target, rows, channel_name = None, [], None
    if is_list(first):
        listing, entries = list_channel(link, scan)
        channel_name = first.get('channel') or first.get('uploader') or first.get('title')
    else:
        target = row(extract(link) or first)
        channel_name = first.get('channel') or first.get('uploader')
        entries = []
        for url in channel_urls(first, link):
            print(f'research: listing {url}', flush=True)
            _, entries = list_channel(url, scan)
            if entries:
                break
    rows = [row(e) for e in entries]
    rows = [r for r in rows if r['url']]
    if rows and sum(r['views'] is None for r in rows) > len(rows) / 2:
        print(f'research: this site lists no view counts; reading up to {fill} videos one by one', flush=True)
        fill_views(rows, fill)
    if target and not any(r['id'] == target['id'] for r in rows):
        rows.append(dict(target))
    ranked = sorted([r for r in rows if r['views'] is not None], key=lambda r: -r['views'])
    for i, r in enumerate(ranked, 1):
        r['rank'] = i
    stats = summary(rows)

    decision, refs = '', []
    if target:
        pct = percentile(rows, target['views'])
        target['percentile'] = pct
        if len(ranked) < 4:
            decision = ('The channel listing was not available (or too short), so the linked video is the only '
                        'reference.')
            refs = [target['url']]
        elif pct is not None and pct >= threshold:
            decision = (f'The linked video beats {pct:.0%} of the channel ({target["views"]:,} views, median '
                        f'{stats["median_views"]:,}): it is the main reference, with the channel\'s next best as support.')
            refs = [target['url']] + [r['url'] for r in ranked if r['id'] != target['id']][:max(0, top - 1)]
        else:
            decision = (f'The linked video beats only {(pct or 0):.0%} of the channel: the channel\'s top {top} '
                        f'videos are the references instead.')
            refs = [r['url'] for r in ranked[:top]]
    else:
        decision = f'Channel link: its top {top} videos by views are the references.'
        refs = [r['url'] for r in ranked[:top]]
    if not refs:
        raise StageFail('no videos with view counts were found for this link')

    rid = f'{time.strftime("%Y%m%d-%H%M")}_{_slug(channel_name or (target or {}).get("title"))}'
    out = (out_root or RESEARCH) / rid
    out.mkdir(parents=True, exist_ok=True)
    references = []
    for n, url in enumerate(refs, 1):
        print(f'research: analysing reference {n}/{len(refs)} {url}', flush=True)
        rank = next((r.get('rank') for r in ranked if r['url'] == url), None)
        ref = reference(url, rank, out / 'media', use_whisper)
        if ref:
            ref['percentile'] = percentile(rows, ref['views'])
            references.append(ref)
    if not references:
        raise StageFail('none of the reference videos could be read. Update yt-dlp (.venv/bin/pip install -U "yt-dlp[default]"), '
                        'check that deno is installed (YouTube needs it), or pass cookies (README "Research a link").')
    data = {'rid': rid, 'link': link, 'at': time.strftime('%Y-%m-%d %H:%M:%S'), 'channel': channel_name,
            'platform': first.get('extractor_key'), 'target': target, 'decision': decision, 'channel_stats': stats,
            'top_videos': ranked[:25], 'references': references}
    (out / 'research.json').write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    (out / 'report.md').write_text(report_md(data), encoding='utf-8')
    print(f'research: wrote {out / "report.md"}', flush=True)
    print(decision)
    return rid


def _fmt(v):
    return f'{v:,}' if isinstance(v, int) else ('-' if v is None else str(v))


def report_md(d):
    s = [f'# Research: {d["channel"] or d["link"]}', '', f'Link: {d["link"]}  ', f'Platform: {d["platform"]}  ',
         f'Read: {d["at"]}', '', '## Decision', '', d['decision'], '', '## Channel', '']
    s += [f'- {k.replace("_", " ")}: {_fmt(v)}' for k, v in d['channel_stats'].items()]
    s += ['', '## Top videos by views', '', '| # | views | views/day | length | date | title |', '|---|---|---|---|---|---|']
    for r in d['top_videos'][:15]:
        s.append(f'| {r.get("rank")} | {_fmt(r["views"])} | {_fmt(r["views_per_day"])} | {_fmt(r["duration"])} | '
                 f'{r["upload_date"] or "-"} | [{(r["title"] or "-")[:70].replace("|", "/")}]({r["url"]}) |')
    s += ['', '## References', '']
    for r in d['references']:
        s += [f'### {r["title"]}', '', f'{r["url"]}  ',
              f'Views {_fmt(r["views"])} (rank {_fmt(r["rank"])}, beats {r["percentile"]:.0%} of the channel), '
              f'likes {_fmt(r["likes"])}, comments {_fmt(r["comments"])}, {_fmt(r["duration"])} s, '
              f'{_fmt(r["words_per_second"])} words/s', '']
        if r['hook']:
            s += [f'Hook: "{r["hook"]}…"', '']
        if r['hashtags']:
            s += ['Hashtags: ' + ' '.join(r['hashtags']), '']
        s += [f'Transcript ({r["transcript_source"] or "none found; use --transcribe for a local Whisper transcript"}):', '',
              '> ' + (r['transcript'] or '-')[:1500], '']
    return '\n'.join(s) + '\n'


def latest_rid():
    runs = sorted(p.name for p in RESEARCH.iterdir() if p.is_dir() and (p / 'research.json').exists()) if RESEARCH.exists() else []
    return runs[-1] if runs else None


def cmd_research(link, scan, top, threshold, use_whisper):
    try:
        run_research(link, scan=scan, top=top, threshold=threshold, use_whisper=use_whisper)
    except StageFail as error:
        print('STOP:', error)
        return 1
    return 0
