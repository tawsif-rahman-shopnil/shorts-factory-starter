"""analytics: your own YouTube channel and Facebook Page -> research/analytics/latest.json + latest.md.

  python3 factory.py analytics login              one-time Google sign-in with read-only analytics scopes
  python3 factory.py analytics                    YouTube and Facebook (whichever is connected), last 90 days
  python3 factory.py analytics --days 28 --only youtube

YouTube: YouTube Data API v3 (your uploads and their counts) + YouTube Analytics API v2 (views, watch time, average
view duration and percentage, likes, comments, shares, subscribers gained, per video). It uses the same OAuth client as
youtube_upload.py (~/.config/shorts-factory/client_secret.json) with its own read-only token
(youtube_analytics_token.json), so the upload sign-in is untouched. Enable "YouTube Analytics API" in the same project.
Facebook: Graph API Reels of the Page in FACEBOOK_PAGE_ID (default: the factory's Page) with their insights. Needs
FACEBOOK_PAGE_ACCESS_TOKEN with pages_read_engagement and read_insights.
Each video is matched to its factory job (deliver/<id>/youtube.json, facebook.json), so the summary shows which story
types, lengths and posting hours work. `factory.py ideas` reads the summary."""
import datetime as dt
import json
import os
import statistics
import urllib.error
import urllib.parse
import urllib.request
from collections import defaultdict
from pathlib import Path

from .common import DELIVER, JOBS, RESEARCH, StageFail

SECRETS = Path.home() / '.config' / 'shorts-factory'
CLIENT = SECRETS / 'client_secret.json'
TOKEN = SECRETS / 'youtube_analytics_token.json'
SCOPES = ['https://www.googleapis.com/auth/youtube.readonly', 'https://www.googleapis.com/auth/yt-analytics.readonly']
OUT = RESEARCH / 'analytics'
FB_DEFAULT_PAGE = '61597389759989'
FB_VERSION = os.environ.get('FACEBOOK_GRAPH_API_VERSION', 'v27.0')


# ---------------- job matching ----------------
def job_index():
    """platform video id -> {job, type, title}"""
    idx = {}
    for d in sorted(DELIVER.iterdir()) if DELIVER.exists() else []:
        meta_p = JOBS / d.name / 'job.json'
        meta = json.loads(meta_p.read_text()) if meta_p.exists() else {}
        info = {'job': d.name, 'type': meta.get('type'), 'brief_format': (meta.get('brief') or {}).get('format')}
        yt = d / 'youtube.json'
        if yt.exists():
            vid = json.loads(yt.read_text()).get('video_id')
            if vid:
                idx[vid] = info
        fb = d / 'facebook.json'
        if fb.exists():
            data = json.loads(fb.read_text())
            for rec in (data.values() if isinstance(data, dict) else []):
                if isinstance(rec, dict) and rec.get('video_id'):
                    idx[str(rec['video_id'])] = info
    return idx


# ---------------- YouTube ----------------
def _google():
    try:
        from google.auth.transport.requests import Request
        from google.oauth2.credentials import Credentials
        from googleapiclient.discovery import build
    except ImportError as error:
        raise StageFail('Google API libraries are missing. Run: .venv/bin/pip install -r requirements.txt') from error
    return Request, Credentials, build


def youtube_login():
    _google()
    from google_auth_oauthlib.flow import InstalledAppFlow
    if not CLIENT.exists():
        raise StageFail(f'Put your Google OAuth desktop client JSON at {CLIENT} first (see README "Connect YouTube").')
    creds = InstalledAppFlow.from_client_secrets_file(str(CLIENT), SCOPES).run_local_server(port=0)
    SECRETS.mkdir(parents=True, exist_ok=True)
    TOKEN.write_text(creds.to_json())
    os.chmod(TOKEN, 0o600)
    print(f'Saved the read-only analytics sign-in to {TOKEN}')
    return 0


def youtube_connected():
    return TOKEN.exists()


def _yt_services():
    Request, Credentials, build = _google()
    if not TOKEN.exists():
        raise StageFail('YouTube analytics is not connected. Run: python3 factory.py analytics login')
    creds = Credentials.from_authorized_user_file(str(TOKEN), SCOPES)
    if not creds.valid:
        if creds.expired and creds.refresh_token:
            creds.refresh(Request())
            TOKEN.write_text(creds.to_json())
        else:
            raise StageFail('The YouTube analytics sign-in expired. Run: python3 factory.py analytics login')
    return (build('youtube', 'v3', credentials=creds, cache_discovery=False),
            build('youtubeAnalytics', 'v2', credentials=creds, cache_discovery=False))


def _iso_seconds(d):
    import re
    m = re.fullmatch(r'P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?', d or '')
    if not m:
        return None
    days, h, mi, s = (int(x or 0) for x in m.groups())
    return days * 86400 + h * 3600 + mi * 60 + s


def youtube_report(days, max_videos=200):
    yt, ya = _yt_services()
    ch = yt.channels().list(part='snippet,statistics,contentDetails', mine=True).execute()['items'][0]
    uploads = ch['contentDetails']['relatedPlaylists']['uploads']
    ids, page = [], None
    while len(ids) < max_videos:
        r = yt.playlistItems().list(part='contentDetails', playlistId=uploads, maxResults=50, pageToken=page).execute()
        ids += [i['contentDetails']['videoId'] for i in r.get('items', [])]
        page = r.get('nextPageToken')
        if not page:
            break
    videos = {}
    for i in range(0, len(ids), 50):
        r = yt.videos().list(part='snippet,statistics,contentDetails,status', id=','.join(ids[i:i + 50])).execute()
        for v in r.get('items', []):
            st, sn = v.get('statistics', {}), v['snippet']
            videos[v['id']] = {
                'id': v['id'], 'url': f'https://youtube.com/shorts/{v["id"]}', 'title': sn['title'],
                'published': sn['publishedAt'], 'privacy': v.get('status', {}).get('privacyStatus'),
                'duration': _iso_seconds(v['contentDetails'].get('duration')),
                'views': int(st.get('viewCount', 0)), 'likes': int(st.get('likeCount', 0)),
                'comments': int(st.get('commentCount', 0))}
    end = dt.date.today()
    start = end - dt.timedelta(days=days)
    rep = ya.reports().query(
        ids='channel==MINE', startDate=start.isoformat(), endDate=end.isoformat(), dimensions='video',
        metrics='views,estimatedMinutesWatched,averageViewDuration,averageViewPercentage,likes,comments,shares,subscribersGained',
        sort='-views', maxResults=200).execute()
    cols = [c['name'] for c in rep.get('columnHeaders', [])]
    for r in rep.get('rows', []) or []:
        rec = dict(zip(cols, r))
        v = videos.setdefault(rec['video'], {'id': rec['video'], 'url': f'https://youtube.com/shorts/{rec["video"]}'})
        v['period'] = {k: rec[k] for k in cols if k != 'video'}
    return {'channel': ch['snippet']['title'], 'channel_id': ch['id'],
            'subscribers': int(ch['statistics'].get('subscriberCount', 0)),
            'total_views': int(ch['statistics'].get('viewCount', 0)), 'period_days': days,
            'videos': list(videos.values())}


# ---------------- Facebook ----------------
def facebook_connected():
    return bool(os.environ.get('FACEBOOK_PAGE_ACCESS_TOKEN', '').strip())


def _fb(path, **query):
    token = os.environ.get('FACEBOOK_PAGE_ACCESS_TOKEN', '').strip()
    if not token:
        raise StageFail('Set FACEBOOK_PAGE_ACCESS_TOKEN (README "Connect Facebook") to read Page insights.')
    query['access_token'] = token
    url = f'https://graph.facebook.com/{FB_VERSION}/{path}?{urllib.parse.urlencode(query)}'
    try:
        with urllib.request.urlopen(url, timeout=60) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        detail = e.read().decode('utf-8', 'replace').replace(token, '[redacted]')[:600]
        raise StageFail(f'Facebook {path.split("?")[0]}: HTTP {e.code}: {detail}') from None


FB_METRICS = ['blue_reels_play_count', 'post_impressions_unique', 'post_video_avg_time_watched',
              'post_video_view_time', 'post_video_followers', 'post_video_social_actions']


def _fb_insights(video_id):
    out = {}
    try:
        data = _fb(f'{video_id}/video_insights', metric=','.join(FB_METRICS)).get('data', [])
    except StageFail:
        data = []
        for m in FB_METRICS:     # one unsupported metric fails the whole request: ask one at a time
            try:
                data += _fb(f'{video_id}/video_insights', metric=m).get('data', [])
            except StageFail:
                pass
    for item in data:
        values = item.get('values') or [{}]
        out[item.get('name')] = values[-1].get('value')
    return out


def facebook_report(days, max_videos=100):
    page = os.environ.get('FACEBOOK_PAGE_ID', FB_DEFAULT_PAGE)
    info = _fb(page, fields='name,followers_count,fan_count')
    since = int((dt.datetime.now() - dt.timedelta(days=days)).timestamp())
    videos, after = [], None
    while len(videos) < max_videos:
        q = {'fields': 'id,description,created_time,length,permalink_url', 'limit': 50, 'since': since}
        if after:
            q['after'] = after
        r = _fb(f'{page}/video_reels', **q)
        videos += r.get('data', [])
        after = (r.get('paging') or {}).get('cursors', {}).get('after')
        if not after or not r.get('data'):
            break
    rows = []
    for v in videos[:max_videos]:
        ins = _fb_insights(v['id'])
        plays = ins.get('blue_reels_play_count')
        social = ins.get('post_video_social_actions') or {}
        rows.append({'id': v['id'], 'url': 'https://www.facebook.com' + v['permalink_url'] if str(v.get('permalink_url', '')).startswith('/') else v.get('permalink_url'),
                     'title': (v.get('description') or '').split('\n')[0][:120], 'published': v.get('created_time'),
                     'duration': v.get('length'), 'views': plays if isinstance(plays, int) else None,
                     'reach': ins.get('post_impressions_unique'),
                     'avg_watch_ms': ins.get('post_video_avg_time_watched'),
                     'followers_gained': ins.get('post_video_followers'),
                     'social': social if isinstance(social, dict) else None})
    return {'page': info.get('name'), 'page_id': page, 'followers': info.get('followers_count') or info.get('fan_count'),
            'period_days': days, 'videos': rows}


# ---------------- summary ----------------
def _avg(xs):
    xs = [x for x in xs if isinstance(x, (int, float))]
    return round(statistics.mean(xs), 1) if xs else None


def insights(videos, idx):
    """what works: top / bottom videos, story types, lengths, weekdays and hours"""
    rows = [v for v in videos if isinstance(v.get('views'), int)]
    for v in rows:
        v.update({k: val for k, val in (idx.get(str(v['id'])) or {}).items() if val})
    rows.sort(key=lambda v: -v['views'])
    if not rows:
        return {'videos': 0}
    by = defaultdict(lambda: defaultdict(list))
    for v in rows:
        by['type'][v.get('type') or 'not a factory job'].append(v)
        d = v.get('duration') or 0
        by['length'][('<30 s' if d < 30 else '30-45 s' if d < 45 else '45-60 s' if d < 60 else '60-90 s' if d < 90 else '90 s+')].append(v)
        if v.get('published'):
            t = dt.datetime.fromisoformat(v['published'].replace('Z', '+00:00').replace('+0000', '+00:00')).astimezone()
            by['weekday'][t.strftime('%A')].append(v)
            by['hour'][f'{t.hour:02d}:00'].append(v)

    def group(name):
        g = [{'key': k, 'videos': len(vs), 'avg_views': _avg([v['views'] for v in vs]),
              'avg_view_pct': _avg([(v.get('period') or {}).get('averageViewPercentage') for v in vs])}
             for k, vs in by[name].items()]
        return sorted(g, key=lambda x: -(x['avg_views'] or 0))

    q = max(1, len(rows) // 4)
    slim = lambda v: {k: v.get(k) for k in ('title', 'url', 'views', 'duration', 'type', 'job', 'published')} | (
        {'avg_view_pct': v['period'].get('averageViewPercentage'), 'avg_view_s': v['period'].get('averageViewDuration'),
         'subs': v['period'].get('subscribersGained')} if v.get('period') else {})
    return {'videos': len(rows), 'median_views': int(statistics.median([v['views'] for v in rows])),
            'winners': [slim(v) for v in rows[:max(q, 5)]], 'losers': [slim(v) for v in rows[-q:]],
            'by_type': group('type'), 'by_length': group('length'), 'by_weekday': group('weekday'), 'by_hour': group('hour')}


def summary_md(data):
    s = [f'# Channel analytics ({data["at"]})', '']
    for plat in ('youtube', 'facebook'):
        p = data.get(plat)
        if not p:
            continue
        if 'error' in p:
            s += [f'## {plat.title()}', '', f'Not read: {p["error"]}', '']
            continue
        ins = p['insights']
        s += [f'## {plat.title()}: {p.get("channel") or p.get("page")}', '',
              f'Last {p["period_days"]} days · {ins.get("videos", 0)} videos · median views {ins.get("median_views", "-")}', '']
        if not ins.get('videos'):
            continue
        s += ['### Winners (top quarter)', '', '| views | view % | length | type | title |', '|---|---|---|---|---|']
        s += [f'| {v["views"]:,} | {v.get("avg_view_pct") or "-"} | {v.get("duration") or "-"} | {v.get("type") or "-"} | '
              f'[{(v["title"] or "-")[:60].replace("|", "/")}]({v["url"]}) |' for v in ins['winners']]
        s += ['', '### Weakest', '']
        s += [f'- {v["views"]:,} views: {v["title"][:80]}' for v in ins['losers']]
        for g in ('by_type', 'by_length', 'by_weekday', 'by_hour'):
            s += ['', f'### {g.replace("_", " ").title()}', '']
            s += [f'- {x["key"]}: {x["videos"]} videos, avg {x["avg_views"]} views'
                  + (f', avg {x["avg_view_pct"]} % watched' if x['avg_view_pct'] else '') for x in ins[g][:8]]
        s.append('')
    return '\n'.join(s) + '\n'


def run_analytics(days=90, only=None, quiet=False):
    idx = job_index()
    data = {'at': dt.datetime.now().strftime('%Y-%m-%d %H:%M')}
    wanted = [only] if only else ['youtube', 'facebook']
    for plat in wanted:
        connected = youtube_connected() if plat == 'youtube' else facebook_connected()
        if not connected and not only:
            continue
        try:
            rep = youtube_report(days) if plat == 'youtube' else facebook_report(days)
            rep['insights'] = insights(rep['videos'], idx)
            data[plat] = rep
            if not quiet:
                print(f'analytics: {plat} read, {len(rep["videos"])} videos')
        except Exception as error:  # a missing API, scope or token must not stop the rest of the run
            data[plat] = {'error': str(error)[:800]}
            print(f'analytics: {plat} not read: {str(error)[:300]}')
    if not any(isinstance(data.get(p), dict) and 'error' not in data[p] for p in ('youtube', 'facebook')):
        if not quiet:
            print('analytics: no channel connected. Run `python3 factory.py analytics login` (YouTube) and/or set '
                  'FACEBOOK_PAGE_ACCESS_TOKEN (Facebook).')
        if not any(p in data for p in ('youtube', 'facebook')):
            return None
    OUT.mkdir(parents=True, exist_ok=True)
    stamp = dt.datetime.now().strftime('%Y%m%d-%H%M')
    text = json.dumps(data, ensure_ascii=False, indent=2) + '\n'
    (OUT / f'{stamp}.json').write_text(text, encoding='utf-8')
    (OUT / 'latest.json').write_text(text, encoding='utf-8')
    (OUT / 'latest.md').write_text(summary_md(data), encoding='utf-8')
    if not quiet:
        print(f'analytics: wrote research/analytics/latest.md')
    return OUT / 'latest.md'


def cmd_analytics(action, days, only):
    try:
        if action == 'login':
            return youtube_login()
        return 0 if run_analytics(days, only) else 1
    except StageFail as error:
        print('STOP:', error)
        return 1
