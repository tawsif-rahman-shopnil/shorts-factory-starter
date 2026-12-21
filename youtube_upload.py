#!/usr/bin/env python3
"""youtube_upload: publish delivered Shorts to YouTube with their SEO pack (YouTube Data API v3).

  python3 youtube_upload.py login                         one-time Google sign-in (opens the browser)
  python3 youtube_upload.py list                          delivered jobs and their YouTube state
  python3 youtube_upload.py upload 02 --dry-run           show exactly what would be sent; sends nothing
  python3 youtube_upload.py upload 02                     upload as private (default) with title, description, tags, captions
  python3 youtube_upload.py upload 02 --privacy public
  python3 youtube_upload.py upload --all --start "2026-12-15 18:00" --every 24
                                                          every delivered, not-yet-uploaded job, one per day from --start;
                                                          days that already have a video on the channel are skipped,
                                                          and a job whose title is already on the channel is linked, not re-uploaded
  python3 youtube_upload.py schedule --all --start "2026-12-13 19:30" --every 24
                                                          move release times of uploaded videos (no re-upload)
  python3 youtube_upload.py link 02 VIDEO_ID              record a video already on YouTube for job 02 (no upload)
  python3 youtube_upload.py forget 02                     after deleting a failed upload in Studio, allow a new upload
  python3 youtube_upload.py update 02                     push changed SEO (title/description/tags) to an uploaded video

What it sends, from deliver/<id>/:
  video        <id>.mp4 (byte for byte; YouTube makes it a Short: vertical, under 3 min)
  title        seo.json youtube.title (the first title option; <=100 chars, no < >)
  description  caption + hashtags (+ "youtube.footer" from config.json) + #Shorts when missing; <=5000 chars and bytes
  tags         seo.json keywords merged with seo_base.json, trimmed to YouTube's 500-character rule
  language     Bangla title/description and audio (bn); category by story type (config "youtube.category")
  captions     <id>.srt as a Bangla subtitle track (the script's exact words and timings)
  status       private unless --privacy; --start/--publish-at schedules (YouTube needs private + publishAt);
               made for kids: no; AI disclosure (containsSyntheticMedia) from config, default false: the cartoons are
               not realistic and no real person's voice or likeness is imitated - set it true if your use differs.

State: deliver/<id>/youtube.json (video id, URL, what was sent). A job that has it is never uploaded twice;
before uploading, the channel itself is checked for the same title too (so a lost or forgotten record can't cause a copy).
Secrets: the OAuth client file and token live in ~/.config/shorts-factory/, never in this folder.
Quota (Dec 2026): 100 uploads/day per project; a caption upload costs 400 of 10,000 daily units (~25/day)."""
import argparse, datetime as dt, hashlib, json, os, re, sys, time
from pathlib import Path

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT))
from factory.boot import relaunch
relaunch(ROOT)
import warnings
warnings.filterwarnings('ignore')

DELIVER = ROOT / 'deliver'
JOBS = ROOT / 'jobs'
SECRETS = Path.home() / '.config' / 'shorts-factory'
CLIENT = SECRETS / 'client_secret.json'
TOKEN = SECRETS / 'youtube_token.json'
SCOPES = ['https://www.googleapis.com/auth/youtube.upload', 'https://www.googleapis.com/auth/youtube.force-ssl']
DEFAULTS = {'privacy': 'private', 'language': 'bn', 'made_for_kids': False, 'contains_synthetic_media': False,
            'add_shorts_hashtag': True, 'footer': '', 'license': 'youtube', 'embeddable': True, 'captions': True,
            'caption_name': 'বাংলা',
            'category': {'Real Story': '27', 'What If': '27', 'Why': '27', 'How': '27', '_default': '27'}}
TITLE_MAX, DESC_MAX, TAGS_MAX = 100, 5000, 500


class Stop(Exception):
    pass


def cfg():
    p = ROOT / 'config.json'
    c = dict(DEFAULTS)
    if p.exists():
        y = json.loads(p.read_text()).get('youtube') or {}
        cat = dict(DEFAULTS['category']); cat.update(y.get('category') or {})
        c.update(y); c['category'] = cat
    return c


def md5(p):
    return hashlib.md5(Path(p).read_bytes()).hexdigest()


# ---------------- jobs ----------------
def delivered():
    out = []
    for d in sorted(DELIVER.iterdir()) if DELIVER.exists() else []:
        if d.is_dir() and (d / f'{d.name}.mp4').exists() and (d / 'seo.json').exists():
            st = JOBS / d.name / '.stage' / 'deliver.json'
            if st.exists() and json.loads(st.read_text()).get('ok'):
                out.append(d.name)
    return out


def find(key):
    ids = delivered()
    hit = [i for i in ids if i == key or i.split('_', 1)[0] == f'{int(key):02d}'] if key.isdigit() else [i for i in ids if i == key]
    if not hit:
        raise Stop(f'job {key} is not delivered yet (deliver/<id>/ with a passing deliver stage); run the factory first')
    return hit[0]


def state(jid):
    p = DELIVER / jid / 'youtube.json'
    return json.loads(p.read_text()) if p.exists() else None


# ---------------- SEO -> YouTube metadata ----------------
def tags_len(tags):
    return sum(len(t) + (2 if ' ' in t else 0) for t in tags) + max(0, len(tags) - 1)


def clean_tags(tags):
    out, seen = [], set()
    for t in tags:
        t = re.sub(r'[<>,]', '', t).strip()
        if not t or len(t) > 100 or (len(t) == 1 and ord(t) < 256) or t.lower() in seen:
            continue   # YouTube drops these silently; drop them here so the 500 count is honest
        seen.add(t.lower()); out.append(t)
    while out and tags_len(out) > TAGS_MAX:
        out.pop()   # keywords are written most important first: drop from the end
    return out


def metadata(jid, c):
    seo = json.loads((DELIVER / jid / 'seo.json').read_text(encoding='utf-8'))
    meta = json.loads((JOBS / jid / 'job.json').read_text())
    yt = seo['youtube']
    title = yt['title'].strip()
    if len(title) > TITLE_MAX or '<' in title or '>' in title:
        raise Stop(f'{jid}: title breaks YouTube rules ({len(title)} chars): {title}')
    desc = yt['description'].strip()
    if c['footer']:
        desc += '\n\n' + c['footer'].strip()
    if c['add_shorts_hashtag'] and '#shorts' not in desc.lower():
        desc += ' #Shorts' if desc.rstrip().split('\n')[-1].startswith('#') else '\n\n#Shorts'
    desc = desc.replace('<', '‹').replace('>', '›')   # YouTube rejects < and > in descriptions
    if len(desc) > DESC_MAX or len(desc.encode('utf-8')) > DESC_MAX:
        raise Stop(f'{jid}: description is {len(desc)} chars / {len(desc.encode())} bytes (max {DESC_MAX})')
    if len(re.findall(r'#\S+', desc)) > 60:
        raise Stop(f'{jid}: over 60 hashtags - YouTube would ignore them all')
    snippet = {'title': title, 'description': desc, 'tags': clean_tags(yt.get('tags') or seo.get('keywords') or []),
               'categoryId': str(c['category'].get(meta.get('type'), c['category']['_default'])),
               'defaultLanguage': c['language'], 'defaultAudioLanguage': c['language']}
    status = {'privacyStatus': c['privacy'], 'selfDeclaredMadeForKids': bool(c['made_for_kids']),
              'containsSyntheticMedia': bool(c['contains_synthetic_media']), 'license': c['license'],
              'embeddable': bool(c['embeddable'])}
    return snippet, status, md5(DELIVER / jid / 'seo.json')


def when(s):
    """'2026-12-15 18:00' (this computer's time zone) or ISO -> UTC ISO 8601"""
    t = dt.datetime.fromisoformat(s.replace('Z', '+00:00'))
    if t.tzinfo is None:
        t = t.astimezone()
    return t.astimezone(dt.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')


# ---------------- Google API ----------------
def service():
    from google.oauth2.credentials import Credentials
    from google.auth.transport.requests import Request
    from googleapiclient.discovery import build
    creds = Credentials.from_authorized_user_file(str(TOKEN), SCOPES) if TOKEN.exists() else None
    if creds and creds.expired and creds.refresh_token:
        creds.refresh(Request()); save_token(creds)
    if not creds or not creds.valid:
        raise Stop('not signed in: run `python3 youtube_upload.py login` first')
    return build('youtube', 'v3', credentials=creds, cache_discovery=False)


def save_token(creds):
    SECRETS.mkdir(parents=True, exist_ok=True)
    TOKEN.write_text(creds.to_json()); TOKEN.chmod(0o600)


def cmd_login(a):
    if not CLIENT.exists():
        raise Stop(f'''no OAuth client file at {CLIENT}
  1. https://console.cloud.google.com/ -> create a project -> APIs & Services -> enable "YouTube Data API v3"
  2. OAuth consent screen: External, add your Google account as a test user
  3. Credentials -> Create credentials -> OAuth client ID -> Desktop app -> Download JSON
  4. mkdir -p {SECRETS} && mv ~/Downloads/client_secret_*.json {CLIENT}
  5. python3 youtube_upload.py login''')
    from google_auth_oauthlib.flow import InstalledAppFlow
    creds = InstalledAppFlow.from_client_secrets_file(str(CLIENT), SCOPES).run_local_server(port=0)
    save_token(creds)
    ch = service().channels().list(part='snippet', mine=True).execute().get('items', [])
    print('signed in; channel:', ch[0]['snippet']['title'] if ch else '(no channel on this account)')
    return 0


def api_error(e):
    from googleapiclient.errors import HttpError
    if isinstance(e, HttpError):
        try:
            r = json.loads(e.content.decode())['error']
            reason = (r.get('errors') or [{}])[0].get('reason', '')
            return e.resp.status, reason, r.get('message', '')
        except Exception:
            return e.resp.status, '', str(e)
    return None, '', str(e)


def execute_upload(req):
    """resumable upload with retries on network and 5xx errors"""
    resp, tries = None, 0
    while resp is None:
        try:
            status, resp = req.next_chunk()
            if status:
                print(f'  {int(status.progress() * 100)} %', end='\r', flush=True)
        except Exception as e:
            code, reason, msg = api_error(e)
            if (code is None or code >= 500) and tries < 6:
                tries += 1; time.sleep(2 ** tries); continue
            raise
    return resp


def verify_mp4(jid, mp4):
    """only the exact file that passed delivery goes up - never a Git LFS pointer, a partial copy or a re-encode"""
    head = mp4.read_bytes()[:64] if mp4.stat().st_size < 4096 else b''
    if head.startswith(b'version https://git-lfs'):
        raise Stop(f'{mp4} is a Git LFS pointer, not the video. Restore it: git lfs checkout {mp4.relative_to(ROOT)}')
    st = JOBS / jid / '.stage' / 'deliver.json'
    want = json.loads(st.read_text())['outputs'].get('mp4')
    if want and md5(mp4) != want:
        raise Stop(f'{mp4} is not the file that passed delivery (md5 differs); re-run `python3 factory.py run {jid[:2]}`')


def find_recent_upload(yt, title, since):
    """the id of a video on this channel with this exact title, uploaded after `since` (UTC datetime), else None"""
    ch = yt.channels().list(part='contentDetails', mine=True).execute()['items'][0]
    pl = ch['contentDetails']['relatedPlaylists']['uploads']
    items = yt.playlistItems().list(part='snippet', playlistId=pl, maxResults=25).execute().get('items', [])
    for it in items:
        sn = it['snippet']
        when_up = dt.datetime.strptime(sn['publishedAt'][:19], '%Y-%m-%dT%H:%M:%S')
        if sn['title'] == title and when_up >= since:
            return sn['resourceId']['videoId']
    return None


def channel_videos(yt):
    """every video on the signed-in channel: [{id, title, privacy, when}] where `when` is the release time
    (UTC ISO: publishAt for a scheduled video, else publishedAt)"""
    try:
        pl = yt.channels().list(part='contentDetails', mine=True).execute()['items'][0]['contentDetails']['relatedPlaylists']['uploads']
        ids, tok = [], None
        while True:
            r = yt.playlistItems().list(part='contentDetails', playlistId=pl, maxResults=50, pageToken=tok).execute()
            ids += [i['contentDetails']['videoId'] for i in r.get('items', [])]
            tok = r.get('nextPageToken')
            if not tok: break
        out = []
        for k in range(0, len(ids), 50):
            for v in yt.videos().list(part='snippet,status', id=','.join(ids[k:k + 50])).execute().get('items', []):
                st = v['status']
                up = dt.datetime.strptime(v['snippet']['publishedAt'][:19], '%Y-%m-%dT%H:%M:%S')
                # broken: YouTube rejected it, or it never finished processing (an upload cut off mid-file stays
                # "uploaded" forever and never publishes)
                broken = st.get('uploadStatus') in ('failed', 'rejected', 'deleted') or (
                    st.get('uploadStatus') == 'uploaded' and dt.datetime.utcnow() - up > dt.timedelta(hours=6))
                out.append({'id': v['id'], 'title': v['snippet']['title'], 'privacy': st['privacyStatus'],
                            'when': st.get('publishAt') or v['snippet']['publishedAt'], 'scheduled': bool(st.get('publishAt')),
                            'broken': broken, 'upload_status': st.get('uploadStatus')})
        return out
    except Exception as e:
        quota_stop(e)


def local_day(utc_iso):
    """the calendar day (this computer's time zone) of a UTC ISO time"""
    t = dt.datetime.strptime(utc_iso[:19], '%Y-%m-%dT%H:%M:%S').replace(tzinfo=dt.timezone.utc)
    return t.astimezone().date()


def busy_days(videos, skip_ids=()):
    """days that already have a public or scheduled video (unlisted and plain private ones don't count)"""
    return {local_day(v['when']) for v in videos if v['id'] not in skip_ids and not v.get('broken')
            and (v['privacy'] == 'public' or (v['privacy'] == 'private' and v.get('scheduled')))}


def free_slots(t0, n, every, taken):
    """n publish times from t0, `every` hours apart, never on a day in `taken` (and never two on one day)"""
    out, t, taken = [], t0, set(taken)
    while len(out) < n:
        day = t.replace(tzinfo=dt.timezone.utc).astimezone().date()
        if day not in taken:
            out.append(t.strftime('%Y-%m-%dT%H:%M:%SZ')); taken.add(day)
        t += dt.timedelta(hours=every)
    return out


def write_link(jid, c, v):
    """save youtube.json for job `jid` pointing at existing channel video v (from channel_videos or videos.list)"""
    d = DELIVER / jid
    _, _, seo_md5 = metadata(jid, c)
    rec = {'video_id': v['id'], 'url': f'https://youtube.com/shorts/{v["id"]}', 'uploaded_at': None,
           'privacy': v['privacy'], 'publish_at': v['when'] if v['privacy'] == 'private' else None,
           'mp4_md5': md5(d / f'{jid}.mp4'), 'seo_md5': seo_md5, 'title': v['title'], 'captions_id': None, 'linked': True}
    (d / 'youtube.json').write_text(json.dumps(rec, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    return rec


def upload_one(yt, jid, c, publish_at=None, dry=False):
    from googleapiclient.http import MediaFileUpload
    d = DELIVER / jid
    snippet, status, seo_md5 = metadata(jid, c)
    if publish_at:
        status['privacyStatus'] = 'private'; status['publishAt'] = publish_at
    body = {'snippet': snippet, 'status': status}
    srt = d / f'{jid}.srt'
    print(f'\n[{jid}] {snippet["title"]}')
    print(f'  {status["privacyStatus"]}' + (f', publishes {publish_at} UTC' if publish_at else '')
          + f', category {snippet["categoryId"]}, {len(snippet["tags"])} tags ({tags_len(snippet["tags"])}/500 chars), '
          f'captions {"yes" if c["captions"] and srt.exists() else "no"}')
    if dry:
        print(json.dumps(body, ensure_ascii=False, indent=2)); return None
    mp4 = d / f'{jid}.mp4'
    verify_mp4(jid, mp4)
    req = yt.videos().insert(part='snippet,status', body=body, notifySubscribers=True,
                             media_body=MediaFileUpload(str(mp4), mimetype='video/mp4', chunksize=8 * 1024 * 1024, resumable=True))
    started = dt.datetime.utcnow() - dt.timedelta(minutes=2)
    try:
        vid = execute_upload(req)['id']
    except Exception as e:
        # a retried final chunk can answer 409 alreadyExists after YouTube already stored the video:
        # find that upload instead of failing (and instead of uploading it a second time on the next run)
        if api_error(e)[1] != 'alreadyExists':
            raise
        vid = find_recent_upload(yt, snippet['title'], started)
        if not vid:
            raise
        print(f'  YouTube answered "already exists"; the upload went through as {vid}')
    rec = {'video_id': vid, 'url': f'https://youtube.com/shorts/{vid}', 'uploaded_at': time.strftime('%Y-%m-%d %H:%M:%S'),
           'privacy': status['privacyStatus'], 'publish_at': publish_at, 'mp4_md5': md5(mp4), 'seo_md5': seo_md5,
           'title': snippet['title'], 'captions_id': None}
    (d / 'youtube.json').write_text(json.dumps(rec, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'  uploaded: {rec["url"]}')
    if c['captions'] and srt.exists():
        try:
            cap = yt.captions().insert(part='snippet', body={'snippet': {'videoId': vid, 'language': c['language'], 'name': c['caption_name'], 'isDraft': False}},
                                       media_body=MediaFileUpload(str(srt), mimetype='application/octet-stream')).execute()
            rec['captions_id'] = cap['id']
            (d / 'youtube.json').write_text(json.dumps(rec, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
            print('  captions: uploaded')
        except Exception as e:
            code, reason, msg = api_error(e)
            print(f'  captions NOT uploaded ({code} {reason}): {msg[:200]} - the video is up; retry with `captions {jid[:2]}`')
    return rec


def quota_stop(e):
    code, reason, msg = api_error(e)
    if reason in ('quotaExceeded', 'uploadLimitExceeded', 'dailyLimitExceeded', 'rateLimitExceeded'):
        raise Stop(f'YouTube quota reached ({reason}); it resets at midnight Pacific time. Run the same command again then.')
    raise Stop(f'YouTube API error {code} {reason}: {msg[:400]}')


def cmd_upload(a):
    c = cfg()
    if a.privacy: c['privacy'] = a.privacy
    if a.no_captions: c['captions'] = False
    ids = delivered() if a.all else [find(a.job)]
    todo = [j for j in ids if not state(j)]
    for j in ids:
        if state(j): print(f'[{j}] already on YouTube: {state(j)["url"]} (skipped)')
    # Look at the channel first: a job whose title is already there is linked, never uploaded a second time,
    # and no release lands on a day that already has a video (two Shorts on one day split the views).
    yt = service() if (not a.dry_run or TOKEN.exists()) else None
    videos = channel_videos(yt) if yt else []
    if not yt:
        print('(not signed in: dry run without the channel check)')
    on_channel = {v['id'] for v in videos if not v.get('broken')}
    for v in videos:
        if v.get('broken'):
            print(f'BROKEN on YouTube: {v["id"]} "{v["title"]}" ({v["upload_status"]}, never finished processing; it will not publish). '
                  f'Delete it in YouTube Studio; its job is uploaded again below if it has no other copy.')
    for j in ids:
        if yt and state(j) and state(j)['video_id'] not in on_channel:
            print(f'[{j}] its video {state(j)["video_id"]} is broken or no longer on the channel; '
                  f'`python3 youtube_upload.py forget {j[:2]}` lets it be uploaded again')
    by_title = {}
    for v in videos:
        if not v.get('broken'):
            by_title.setdefault(v['title'], []).append(v)
    fresh = []
    for j in todo:
        title = metadata(j, c)[0]['title']
        same = by_title.get(title, [])
        if not same:
            fresh.append(j); continue
        v = same[0]
        print(f'[{j}] already on the channel as {v["id"]} ({v["privacy"]}, {v["when"]}): not uploading it again'
              + (f'; {len(same)} copies with this title - delete the extra ones in YouTube Studio' if len(same) > 1 else ''))
        if not a.dry_run:
            write_link(j, c, v); print(f'  linked: deliver/{j}/youtube.json')
    todo = fresh
    if not todo:
        print('nothing to upload'); return 0
    taken = set() if a.same_day else busy_days(videos)
    times = [None] * len(todo)
    if a.publish_at:
        if len(todo) != 1: raise Stop('--publish-at is for one job; use --start/--every for several')
        times = [when(a.publish_at)]
        if local_day(times[0]) in taken:
            raise Stop(f'{local_day(times[0])} already has a video on the channel; pick another day (or add --same-day)')
    elif a.start:
        t0 = dt.datetime.strptime(when(a.start), '%Y-%m-%dT%H:%M:%SZ')
        times = free_slots(t0, len(todo), a.every, taken)
        skipped = sorted(d for d in taken if local_day(when(a.start)) <= d <= local_day(times[-1]))
        if skipped:
            print(f'skipping {len(skipped)} day(s) that already have a video: ' + ', '.join(str(d) for d in skipped))
    elif dt.date.today() in taken and c['privacy'] == 'public':
        print(f'note: today ({dt.date.today()}) already has a video on the channel; use --start to schedule instead')
    now = dt.datetime.utcnow().strftime('%Y-%m-%dT%H:%M:%SZ')
    if any(t and t <= now for t in times):
        raise Stop('a publish time is in the past (YouTube would publish at once); pick a later --start')
    done = 0
    for j, t in zip(todo, times):
        try:
            if upload_one(yt, j, c, t, a.dry_run): done += 1
        except Stop:
            raise
        except Exception as e:
            quota_stop(e)
    if not a.dry_run:
        print(f'\n{done} uploaded')
    return 0


def cmd_update(a):
    c = cfg()
    jid = find(a.job); s = state(jid)
    if not s: raise Stop(f'{jid} is not on YouTube yet; use upload')
    snippet, _, seo_md5 = metadata(jid, c)
    print(f'[{jid}] updating {s["url"]}: {snippet["title"]}')
    if a.dry_run:
        print(json.dumps(snippet, ensure_ascii=False, indent=2)); return 0
    try:
        service().videos().update(part='snippet', body={'id': s['video_id'], 'snippet': snippet}).execute()
    except Exception as e:
        quota_stop(e)
    s.update({'seo_md5': seo_md5, 'title': snippet['title'], 'updated_at': time.strftime('%Y-%m-%d %H:%M:%S')})
    (DELIVER / jid / 'youtube.json').write_text(json.dumps(s, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print('  updated'); return 0


def cmd_captions(a):
    from googleapiclient.http import MediaFileUpload
    c = cfg(); jid = find(a.job); s = state(jid)
    if not s: raise Stop(f'{jid} is not on YouTube yet')
    try:
        cap = service().captions().insert(part='snippet', body={'snippet': {'videoId': s['video_id'], 'language': c['language'], 'name': c['caption_name'], 'isDraft': False}},
                                          media_body=MediaFileUpload(str(DELIVER / jid / f'{jid}.srt'), mimetype='application/octet-stream')).execute()
    except Exception as e:
        quota_stop(e)
    s['captions_id'] = cap['id']
    (DELIVER / jid / 'youtube.json').write_text(json.dumps(s, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[{jid}] captions uploaded'); return 0


def cmd_link(a):
    """record a video that is already on YouTube (uploaded, but the run stopped before saving youtube.json)"""
    c = cfg(); jid = find(a.job)
    if state(jid): raise Stop(f'{jid} already has a YouTube record: {state(jid)["url"]}')
    d = DELIVER / jid; mp4 = d / f'{jid}.mp4'
    snippet, _, seo_md5 = metadata(jid, c)
    try:
        items = service().videos().list(part='snippet,status', id=a.video_id).execute().get('items', [])
    except Exception as e:
        quota_stop(e)
    if not items: raise Stop(f'no video {a.video_id} on this channel')
    v = items[0]
    if v['snippet']['title'] != snippet['title'] and not a.force:
        raise Stop(f'title on YouTube "{v["snippet"]["title"]}" differs from {jid}\'s "{snippet["title"]}"; add --force if it is the right video')
    st = v['status']
    rec = {'video_id': a.video_id, 'url': f'https://youtube.com/shorts/{a.video_id}', 'uploaded_at': v['snippet']['publishedAt'],
           'privacy': st['privacyStatus'], 'publish_at': st.get('publishAt'), 'mp4_md5': md5(mp4), 'seo_md5': seo_md5,
           'title': v['snippet']['title'], 'captions_id': None, 'linked': True}
    (d / 'youtube.json').write_text(json.dumps(rec, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[{jid}] linked to {rec["url"]} ({st["privacyStatus"]}' + (f', publishes {st["publishAt"]} UTC' if st.get('publishAt') else '') + ')')
    if c['captions'] and (d / f'{jid}.srt').exists():
        print(f'  captions are not uploaded yet: python3 youtube_upload.py captions {jid[:2]}')
    return 0


def cmd_schedule(a):
    """set (or move) release times of uploaded, not-yet-public videos: one per --every hours from --start, in job order"""
    c = cfg()
    ids = [j for j in delivered() if state(j)] if a.all else [find(a.job)]
    ids = [j for j in ids if state(j)]
    if not ids:
        raise Stop('no uploaded videos to schedule')
    t0 = dt.datetime.strptime(when(a.start), '%Y-%m-%dT%H:%M:%SZ')
    now = dt.datetime.utcnow()
    if t0 <= now:
        raise Stop('--start is in the past (YouTube would publish at once)')
    yt = service()
    moving = {state(j)['video_id'] for j in ids}
    slots = free_slots(t0, len(ids), a.every, busy_days(channel_videos(yt), skip_ids=moving))
    for j, t in zip(ids, slots):
        s = state(j)
        status = {'privacyStatus': 'private', 'publishAt': t, 'selfDeclaredMadeForKids': bool(c['made_for_kids']),
                  'containsSyntheticMedia': bool(c['contains_synthetic_media']), 'license': c['license'], 'embeddable': bool(c['embeddable'])}
        local = dt.datetime.strptime(t, '%Y-%m-%dT%H:%M:%SZ').replace(tzinfo=dt.timezone.utc).astimezone().strftime('%Y-%m-%d %H:%M')
        if a.dry_run:
            print(f'[{j}] would publish {local} ({s["url"]})'); continue
        try:
            yt.videos().update(part='status', body={'id': s['video_id'], 'status': status}).execute()
        except Exception as e:
            quota_stop(e)
        s.update({'privacy': 'private', 'publish_at': t})
        (DELIVER / j / 'youtube.json').write_text(json.dumps(s, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        print(f'[{j}] publishes {local} local time: {s["url"]}')
    return 0


def cmd_forget(a):
    """after you deleted a failed upload in YouTube Studio: let `upload` send this job again (the old record is kept)"""
    jid = find(a.job); p = DELIVER / jid / 'youtube.json'
    if not p.exists():
        print(f'[{jid}] has no upload record'); return 0
    old = json.loads(p.read_text())
    p.rename(p.with_name(f'youtube.forgotten_{old["video_id"]}.json'))
    print(f'[{jid}] forgot {old["url"]}; `upload {jid[:2]}` will upload it again'); return 0


def cmd_list(a):
    ids = delivered()
    if not ids:
        print('no delivered jobs'); return 0
    for j in ids:
        s = state(j)
        seo_changed = s and s.get('seo_md5') != md5(DELIVER / j / 'seo.json')
        print(f'{j:<34} ' + (f'{s["url"]}  {s["privacy"]}' + (f' at {s["publish_at"]}' if s.get('publish_at') else '')
                             + ('  (SEO changed: run update)' if seo_changed else '') if s else 'not uploaded'))
    return 0


def main(argv):
    ap = argparse.ArgumentParser(prog='youtube_upload.py', description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest='cmd', required=True)
    sub.add_parser('login'); sub.add_parser('list')
    u = sub.add_parser('upload')
    u.add_argument('job', nargs='?'); u.add_argument('--all', action='store_true')
    u.add_argument('--privacy', choices=['private', 'unlisted', 'public'])
    u.add_argument('--publish-at', help='"YYYY-MM-DD HH:MM" in this computer\'s time zone (uploads private, YouTube publishes then)')
    u.add_argument('--start', help='first publish time for --all; later jobs follow every --every hours')
    u.add_argument('--every', type=float, default=24.0)
    u.add_argument('--no-captions', action='store_true'); u.add_argument('--dry-run', action='store_true')
    u.add_argument('--same-day', action='store_true', help='allow a release on a day that already has a video')
    p = sub.add_parser('update'); p.add_argument('job'); p.add_argument('--dry-run', action='store_true')
    k = sub.add_parser('captions'); k.add_argument('job')
    sc = sub.add_parser('schedule', help='set or move release times of uploaded videos')
    sc.add_argument('job', nargs='?'); sc.add_argument('--all', action='store_true')
    sc.add_argument('--start', required=True); sc.add_argument('--every', type=float, default=24.0)
    sc.add_argument('--dry-run', action='store_true')
    l = sub.add_parser('link', help='record a video already on YouTube for a job (no upload)')
    l.add_argument('job'); l.add_argument('video_id'); l.add_argument('--force', action='store_true')
    f = sub.add_parser('forget', help='after deleting a failed upload in YouTube Studio, allow uploading the job again'); f.add_argument('job')
    a = ap.parse_args(argv)
    if a.cmd == 'upload' and not (a.job or a.all):
        ap.error('upload needs a job number or --all')
    try:
        return {'login': cmd_login, 'list': cmd_list, 'upload': cmd_upload, 'update': cmd_update, 'captions': cmd_captions, 'forget': cmd_forget, 'link': cmd_link, 'schedule': cmd_schedule}[a.cmd](a)
    except Stop as e:
        print('STOP:', e); return 1


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]) or 0)
