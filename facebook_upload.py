#!/usr/bin/env python3
"""Upload and schedule verified shorts-factory exports as Facebook Reels."""
import argparse
import json
import math
import os
import re
import sys
from contextlib import contextmanager
from datetime import datetime, timezone
from fractions import Fraction
from getpass import GetPassWarning, getpass
from http.client import HTTPException
from pathlib import Path
from tempfile import NamedTemporaryFile, TemporaryDirectory
from time import sleep, time
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode, urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener
from warnings import catch_warnings, simplefilter

sys.path.insert(0, str(Path(__file__).resolve().parent))
from factory.boot import WINDOWS, relaunch
relaunch(Path(__file__).resolve().parent)
from factory.common import ROOT, StageFail, all_jobs, md5_file, need, run

if WINDOWS:
    import msvcrt
else:
    import fcntl

DEFAULT_PAGE_ID = '61597389759989'
DEFAULT_API_VERSION = 'v27.0'
COMPLETED = {'complete', 'completed'}
MIN_SCHEDULE_DELAY = 10 * 60
MAX_SCHEDULE_DELAY = 29 * 24 * 60 * 60


def page_access_token():
    token = os.environ.get('FACEBOOK_PAGE_ACCESS_TOKEN', '').strip()
    if not token and sys.stdin.isatty():
        try:
            with catch_warnings():
                simplefilter('error', GetPassWarning)
                token = getpass('Paste your Facebook Page access token (hidden): ').strip()
        except GetPassWarning:
            raise StageFail('Set FACEBOOK_PAGE_ACCESS_TOKEN when hidden Terminal input is unavailable.') from None
        except (EOFError, KeyboardInterrupt):
            raise StageFail('Facebook token entry cancelled.') from None
    if not token or not token.isascii() or any(c.isspace() for c in token):
        raise StageFail('Enter a Page access token at the hidden Terminal prompt or set FACEBOOK_PAGE_ACCESS_TOKEN.')
    return token


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


class FacebookAPI:
    def __init__(self, page_id):
        self.page_id = page_id
        self.token = page_access_token()
        version = os.environ.get('FACEBOOK_GRAPH_API_VERSION', DEFAULT_API_VERSION)
        if not re.fullmatch(r'v[0-9]+\.[0-9]+', version):
            raise StageFail('FACEBOOK_GRAPH_API_VERSION must look like v27.0.')
        self.base = f'https://graph.facebook.com/{version}'
        self.reels = f'{page_id}/video_reels'
        self.opener = build_opener(NoRedirect())

    def request(self, operation, request, timeout=30):
        try:
            with self.opener.open(request, timeout=timeout) as response:
                raw = response.read()
        except HTTPError as error:
            try:
                body = json.loads(error.read())
            except (ValueError, OSError):
                body = {}
            raise StageFail(f'Facebook {operation} failed (HTTP {error.code}){self.error_detail(body)}') from None
        except (URLError, OSError, HTTPException) as error:
            detail = str(error).replace(self.token, '[redacted]')
            raise StageFail(f'Facebook {operation} connection failed: {detail}') from None
        try:
            result = json.loads(raw)
        except ValueError:
            raise StageFail(f'Facebook {operation} returned an unreadable response.') from None
        if not isinstance(result, dict):
            raise StageFail(f'Facebook {operation} returned an unexpected response.')
        if result.get('error'):
            raise StageFail(f'Facebook {operation} failed{self.error_detail(result)}')
        return result

    def error_detail(self, result):
        error = result.get('error') if isinstance(result, dict) else None
        if not isinstance(error, dict):
            return ''
        message = str(error.get('message') or 'API error').replace(self.token, '[redacted]')
        return f' (code {error.get("code", "unknown")}): {message[:400]}'

    def graph(self, operation, path, *, query=None, payload=None):
        url = f'{self.base}/{path}'
        if query:
            url += '?' + urlencode(query)
        headers = {'Authorization': f'Bearer {self.token}'}
        data = None
        if payload is not None:
            data = json.dumps(payload, ensure_ascii=False).encode('utf-8')
            headers['Content-Type'] = 'application/json'
        return self.request(operation, Request(url, headers=headers, data=data))

    def check_page(self):
        page = self.graph('Page identity check', 'me', query={'fields': 'id,name'})
        if str(page.get('id')) != self.page_id:
            raise StageFail(f'Use a Page access token for Page {self.page_id}.')
        return page

    def start(self):
        result = self.graph('start upload', self.reels, payload={'upload_phase': 'start'})
        video_id = numeric_id(result.get('video_id'), 'Facebook video ID')
        url = upload_url(result.get('upload_url'), video_id)
        return video_id, url

    def video_status(self, video_id):
        result = self.graph('Reel status', numeric_id(video_id, 'Facebook video ID'), query={'fields': 'status'})
        status = result.get('status')
        if not isinstance(status, dict):
            raise StageFail(f'Facebook did not return a status for video {video_id}.')
        return status

    def transfer(self, record, file, size, offset):
        url = upload_url(record['upload_url'], record['video_id'])
        file.seek(offset)
        headers = {'Authorization': f'OAuth {self.token}', 'Content-Type': 'application/octet-stream',
                   'Content-Length': str(size - offset), 'offset': str(offset), 'file_size': str(size)}
        response = self.request('upload video', Request(url, data=file, headers=headers, method='POST'), timeout=120)
        if response.get('success') is not True:
            raise StageFail('Facebook did not confirm the video transfer. Rerun upload to resume the session.')

    def finish(self, record):
        payload = {'upload_phase': 'finish', 'video_id': record['video_id'], **record['metadata']}
        result = self.graph('finish Reel', self.reels, payload=payload)
        if result.get('success') is not True:
            raise StageFail('Facebook did not confirm the Reel submission. Rerun upload to check its status.')
        return result

    def scheduled_post_id(self, video_id):
        query = {'fields': 'id,attachments{target{id}}', 'limit': 50}
        matches = set()
        while True:
            response = self.graph('list scheduled posts', f'{self.page_id}/scheduled_posts', query=query)
            for post in response.get('data', []):
                attachments = (post.get('attachments') or {}).get('data', [])
                if any(str((attachment.get('target') or {}).get('id')) == str(video_id) for attachment in attachments):
                    matches.add(page_post_id(self.page_id, post.get('id')))
            paging = response.get('paging') or {}
            cursor = (paging.get('cursors') or {}).get('after')
            if not paging.get('next') or not cursor or cursor == query.get('after'):
                break
            query['after'] = cursor
        return next(iter(matches)) if len(matches) == 1 else None

    def post_status(self, post_id):
        return self.graph('read Page post', page_post_id(self.page_id, post_id), query={'fields': 'id,is_published'})

    def set_release_time(self, post_id, release):
        response = self.graph('update release time', page_post_id(self.page_id, post_id),
                              payload={'scheduled_publish_time': release})
        if response.get('success') is not True:
            raise StageFail(f'Facebook did not confirm the release time for post {post_id}.')


def numeric_id(value, label):
    value = str(value)
    if not re.fullmatch(r'[0-9]+', value):
        raise StageFail(f'{label} must be numeric.')
    return value


def page_post_id(page_id, value):
    value = str(value)
    if re.fullmatch(r'[0-9]+', value):
        return f'{page_id}_{value}'
    if not re.fullmatch(rf'{page_id}_[0-9]+', value):
        raise StageFail(f'Expected a Page post ID for Facebook Page {page_id}.')
    return value


def parse_release_time(value):
    try:
        date = datetime.fromisoformat(value.replace('Z', '+00:00'))
        return int(date.astimezone(timezone.utc).timestamp())
    except (ValueError, OverflowError, OSError):
        raise StageFail(f'Invalid release time {value!r}. Use YYYY-MM-DD HH:MM or an ISO time with an offset.') from None


def local_release_time(timestamp):
    return datetime.fromtimestamp(timestamp, timezone.utc).astimezone().isoformat(sep=' ', timespec='seconds')


def validate_release_time(release, now=None):
    delay = release - (time() if now is None else now)
    if delay <= MIN_SCHEDULE_DELAY or delay > MAX_SCHEDULE_DELAY:
        raise StageFail(f'Release at {local_release_time(release)} is outside the Facebook Reels scheduling window. '
                        'Choose a time more than 10 minutes and no more than 29 days ahead.')


def release_times(start, every, count, occupied=()):
    first = parse_release_time(start)
    interval = every * 3600
    if not math.isfinite(interval) or interval < 1:
        raise StageFail('--every must be a positive number of hours, at least one second.')
    occupied = set(occupied)
    times = []
    slot = 0
    now = time()
    while len(times) < count:
        release = int(first + interval * slot)
        slot += 1
        if release in occupied:
            continue
        validate_release_time(release, now)
        times.append(release)
    return times


def with_release_time(reel, release):
    return {**reel, 'video_state': 'SCHEDULED', 'scheduled_publish_time': release}


def upload_url(value, video_id):
    url = urlsplit(value if isinstance(value, str) else '')
    path = rf'/video-upload/(?:v[0-9]+\.[0-9]+/)?{numeric_id(video_id, "Facebook video ID")}/?'
    if url.scheme != 'https' or url.netloc != 'rupload.facebook.com' or url.query or url.fragment or not re.fullmatch(path, url.path):
        raise StageFail('Facebook returned an unexpected upload URL.')
    return url.geturl()


def delivered_jobs():
    return [job for job in all_jobs() if job.has_delivered_video()
            and (job.stamp('deliver') or {}).get('ok')
            and job.delivered_video.with_name('seo.json').is_file()]


def choose_job(jobs, key):
    for job in jobs:
        if job.id == key or (key.isdigit() and job.num == int(key)):
            return job
    raise StageFail(f'Job {key} needs a verified master MP4 and SEO pack in deliver/ before uploading.')


def metadata(job, publish):
    seo = json.loads(job.delivered_video.with_name('seo.json').read_text(encoding='utf-8'))
    youtube = seo.get('youtube') or {}
    title = (seo.get('title') or youtube.get('title') or '').strip()
    description = ((seo.get('instagram') or {}).get('caption') or youtube.get('description') or '').strip()
    if not title or not description:
        raise StageFail(f'{job.id} is missing a title or caption in its delivered seo.json.')
    return {'title': title, 'description': description, 'video_state': 'PUBLISHED' if publish else 'DRAFT',
            'is_ai_generated': True}


def media_format(path):
    need('ffprobe')
    result = run(['ffprobe', '-v', 'error', '-show_entries',
                  'stream=codec_type,codec_name,profile,channels,sample_rate,bit_rate,width,height,avg_frame_rate,duration,pix_fmt:format=duration',
                  '-of', 'json', str(path)])
    probe = json.loads(result.stdout)
    streams = probe.get('streams', [])
    videos = [stream for stream in streams if stream['codec_type'] == 'video']
    audios = [stream for stream in streams if stream['codec_type'] == 'audio']
    if len(videos) != 1 or len(audios) != 1:
        raise StageFail(f'{path.name} needs one video and one audio stream.')
    video, audio = videos[0], audios[0]
    width, height = video['width'], video['height']
    fps = Fraction(video['avg_frame_rate'])
    duration = float(video.get('duration') or probe['format']['duration'])
    if width < 540 or height < 960 or width * 16 != height * 9 or not 24 <= fps <= 60:
        raise StageFail(f'{path.name} must be 9:16, at least 540×960, and 24–60 fps for Facebook Reels.')
    if not 3 <= duration <= 90:
        raise StageFail(f'{path.name} is {duration:.2f} seconds. The Facebook Reels API accepts 3–90 seconds.')
    bit_rate = str(audio.get('bit_rate') or '')
    encode_audio = not (audio.get('codec_name') == 'aac' and audio.get('profile') == 'LC'
                        and audio.get('sample_rate') == '48000' and audio.get('channels') == 2
                        and bit_rate.isdecimal() and int(bit_rate) >= 128000)
    encode_video = video.get('pix_fmt') != 'yuv420p' or not has_reel_keyframes(path, fps, duration)
    return fps, encode_video, encode_audio


def has_reel_keyframes(path, fps, duration):
    result = run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-skip_frame', 'nokey',
                  '-show_entries', 'frame=best_effort_timestamp_time', '-of', 'json', str(path)])
    frames = json.loads(result.stdout).get('frames', [])
    times = [float(frame['best_effort_timestamp_time']) for frame in frames if 'best_effort_timestamp_time' in frame]
    if not times:
        return False
    tolerance = 1 / float(fps)
    gaps = (end - start for start, end in zip(times, times[1:]))
    trailing = duration - (times[-1] - times[0])
    return trailing <= 5 + tolerance and all(2 - tolerance <= gap <= 5 + tolerance for gap in gaps)


def reel_copy(master, path, fps, encode_video, encode_audio):
    need('ffmpeg')
    video = ['-c:v', 'copy']
    if encode_video:
        keyframe_interval = str(round(3 * fps))
        video = ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p',
                 '-r', str(fps), '-fps_mode', 'cfr', '-g', keyframe_interval, '-sc_threshold', '0', '-flags:v', '+cgop']
    audio = ['-c:a', 'copy']
    if encode_audio:
        audio = ['-c:a', 'aac', '-profile:a', 'aac_low', '-b:a', '160k', '-ar', '48000', '-ac', '2', '-flags:a', '+bitexact']
    run(['ffmpeg', '-nostdin', '-v', 'error', '-i', str(master), '-map', '0:v:0', '-map', '0:a:0',
         *video, *audio, '-map_metadata', '-1', '-fflags', '+bitexact', '-movflags', '+faststart', str(path)])
    return path


def records_path(job):
    return job.delivered_video.with_name('facebook.json')


def read_records(job):
    try:
        records = json.loads(records_path(job).read_text(encoding='utf-8'))
    except FileNotFoundError:
        return {}
    phases = {'started', 'uploaded', 'finishing', 'submitted'}
    if not isinstance(records, dict) or any(not isinstance(record, dict) or record.get('phase') not in phases
                                            for record in records.values()):
        raise StageFail(f'Invalid Facebook upload records in {records_path(job)}.')
    return records


def save_record(job, records, page_id, record):
    records[page_id] = record
    path = records_path(job)
    with NamedTemporaryFile('w', encoding='utf-8', dir=path.parent, prefix='.facebook-', delete=False) as file:
        temporary = Path(file.name)
        try:
            json.dump(records, file, ensure_ascii=False, indent=2)
            file.write('\n')
            file.flush()
            os.fsync(file.fileno())
            os.replace(temporary, path)
        finally:
            temporary.unlink(missing_ok=True)


@contextmanager
def lock_job(job):
    lock_path = job.delivered_video.with_name('.facebook-upload.lock')
    with lock_path.open('a') as lock:
        try:
            if WINDOWS:
                lock.seek(0)
                msvcrt.locking(lock.fileno(), msvcrt.LK_NBLCK, 1)
            else:
                fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except OSError if WINDOWS else BlockingIOError:   # Windows: the byte is locked by another run
            raise StageFail(f'Another Facebook operation is already running for {job.id}.') from None
        yield


def offset_from_status(status, size):
    uploading = status.get('uploading_phase') or {}
    if uploading.get('status') in COMPLETED or status.get('video_status') == 'upload_complete':
        return size
    offset = int(uploading.get('bytes_transfered', 0))
    if not 0 <= offset <= size:
        raise StageFail(f'Facebook reported an upload offset outside the file ({offset} of {size} bytes).')
    return offset


def mark_submitted(job, records, page_id, record, post_id=None):
    record['phase'] = 'submitted'
    if post_id:
        record['post_id'] = str(post_id)
    save_record(job, records, page_id, record)


def finish_reel(api, job, records, record):
    if record['phase'] == 'finishing':
        status = api.video_status(record['video_id'])
        phase = status.get('publishing_phase') or {}
        phase_status = phase.get('status')
        publish_status = phase.get('publish_status')
        expected = record['metadata']['video_state'].lower()
        confirmed = publish_status in {'published', 'scheduled'} or phase_status in COMPLETED
        accepted = {expected, 'published'} if expected == 'scheduled' else {expected}
        if confirmed and publish_status and publish_status not in accepted:
            raise StageFail(f'Facebook reports video {record["video_id"]} as {publish_status}. '
                            f'The request was for {expected}.')
        if confirmed or phase_status == 'in_progress':
            mark_submitted(job, records, api.page_id, record, phase.get('post_id'))
            return True
        if phase_status == 'not_started' and status.get('video_status') == 'expired':
            return False
        if phase_status != 'not_started' or status.get('video_status') == 'error':
            raise StageFail(f'Facebook has not confirmed the finish request for video {record["video_id"]}. '
                            f'Run `python3 facebook_upload.py status {job.num:02d}` to check it.')
    if record['metadata']['video_state'] == 'SCHEDULED':
        validate_release_time(record['metadata']['scheduled_publish_time'])
    record['phase'] = 'finishing'
    save_record(job, records, api.page_id, record)
    result = api.finish(record)
    mark_submitted(job, records, api.page_id, record, result.get('post_id'))
    return True


def upload_one(api, job, reel):
    with lock_job(job):
        records = read_records(job)
        record = records.get(api.page_id)
        if record and record['phase'] == 'submitted':
            print(f'[{job.id}] Already submitted as video {record["video_id"]}. Skipped.')
            return
        if reel['video_state'] == 'SCHEDULED' and (not record or record['phase'] != 'finishing'):
            validate_release_time(reel['scheduled_publish_time'])
        if record and record['phase'] == 'uploaded':
            record['metadata'] = reel
            if api.video_status(record['video_id']).get('video_status') == 'expired':
                record = None
        if not record or record['phase'] not in {'uploaded', 'finishing'}:
            record = transfer_reel(api, job, records, record, reel)
        if not finish_reel(api, job, records, record):
            record = transfer_reel(api, job, records, None, record['metadata'])
            finish_reel(api, job, records, record)
        state = record['metadata']['video_state'].lower()
        release = record['metadata'].get('scheduled_publish_time')
        when = f' for {local_release_time(release)}' if release else ''
        print(f'[{job.id}] Submitted to Facebook as {state}{when}, video {record["video_id"]}.', flush=True)


def transfer_reel(api, job, records, record, reel):
    master = job.delivered_video
    delivery = job.stamp('deliver') or {}
    if not delivery.get('ok'):
        raise StageFail(f'{job.id} needs a passing delivery before upload.')
    original = master.stat()
    checksum = md5_file(master)
    expected = delivery.get('outputs', {}).get('mp4')
    if expected and checksum != expected:
        raise StageFail(f'{master.name} differs from the verified delivery. Deliver the job again before uploading.')

    fps, encode_video, encode_audio = media_format(master)
    with TemporaryDirectory(prefix='shorts-facebook-') as temp:
        media = master
        if encode_video or encode_audio:
            media = reel_copy(master, Path(temp) / master.name, fps, encode_video, encode_audio)
        current = master.stat()
        if not os.path.samestat(original, current) or original.st_mtime_ns != current.st_mtime_ns:
            raise StageFail(f'{master.name} changed during upload preparation. Run the same upload again.')
        upload_checksum = md5_file(media) if media != master else checksum
        status = {}
        if record and record.get('upload_md5') == upload_checksum:
            status = api.video_status(record['video_id'])
            if status.get('video_status') == 'expired':
                record = None
        else:
            record = None
        if record is None:
            video_id, url = api.start()
            record = {'video_id': video_id, 'upload_url': url, 'phase': 'started', 'mp4_md5': checksum,
                      'upload_md5': upload_checksum, 'metadata': reel, 'started_at': datetime.now(timezone.utc).isoformat()}
            save_record(job, records, api.page_id, record)
            status = {}
        with media.open('rb') as file:
            info = os.fstat(file.fileno())
            if media == master and (not os.path.samestat(original, info) or original.st_mtime_ns != info.st_mtime_ns):
                raise StageFail(f'{master.name} changed before transfer. Run the same upload again.')
            size = info.st_size
            offset = offset_from_status(status, size)
            if offset < size:
                print(f'[{job.id}] Uploading video {record["video_id"]} from byte {offset:,} of {size:,}.', flush=True)
                api.transfer(record, file, size, offset)
        record.update(phase='uploaded', metadata=reel)
        save_record(job, records, api.page_id, record)
        return record


def list_jobs(jobs, page_id):
    if not jobs:
        print('No verified exports in deliver/.')
    for job in jobs:
        record = read_records(job).get(page_id)
        status = 'ready' if not record else f'{record["phase"]} · {record["metadata"]["video_state"].lower()} · {record["video_id"]}'
        if record and record['metadata'].get('scheduled_publish_time'):
            status += f' · releases {local_release_time(record["metadata"]["scheduled_publish_time"])}'
        print(f'{job.id:<34} {status}')


def upload_jobs(args, jobs, page_id):
    pending = []
    occupied = set()
    for job in jobs:
        record = read_records(job).get(page_id)
        if record and record['phase'] in {'submitted', 'finishing'}:
            release = record['metadata'].get('scheduled_publish_time')
            if release:
                occupied.add(release)
        if record and record['phase'] == 'submitted':
            print(f'[{job.id}] Already submitted as video {record["video_id"]}. Skipped.')
        else:
            pending.append((job, record))
    pending = pending[:args.limit]
    if not pending:
        print('No Facebook uploads pending.')
        return

    if args.publish_at and len(pending) != 1:
        raise StageFail('--publish-at schedules one upload. Use --start and --every for a batch.')
    new_finishes = sum(not record or record['phase'] != 'finishing' for _, record in pending)
    times = iter(release_times(args.start, args.every, new_finishes, occupied)) if args.start else None
    single_release = parse_release_time(args.publish_at) if args.publish_at else None

    plan = []
    for job, record in pending:
        if record and record['phase'] == 'finishing':
            reel = record['metadata']
            if single_release is not None and reel.get('scheduled_publish_time') != single_release:
                raise StageFail(f'{job.id} has a finish request in progress. Run upload again to reconcile it, then use schedule.')
        else:
            reel = dict(record['metadata']) if record else metadata(job, args.publish)
            release = next(times) if times is not None else single_release
            if release is not None:
                reel = with_release_time(reel, release)
            elif args.publish or reel['video_state'] != 'SCHEDULED':
                reel['video_state'] = 'PUBLISHED' if args.publish else 'DRAFT'
                reel.pop('scheduled_publish_time', None)
            if reel['video_state'] == 'SCHEDULED':
                validate_release_time(reel['scheduled_publish_time'])
        plan.append((job, reel))

    if args.dry_run:
        for job, reel in plan:
            _, encode_video, encode_audio = media_format(job.delivered_video)
            preview = {'page_id': page_id, 'file': str(job.delivered_video.relative_to(ROOT)),
                       'reencode_video_for_reels': encode_video, 'aac_upload_copy': encode_audio, **reel}
            if reel.get('scheduled_publish_time'):
                preview['release_local'] = local_release_time(reel['scheduled_publish_time'])
            print(json.dumps(preview, ensure_ascii=False, indent=2))
        return

    api = FacebookAPI(page_id)
    page = api.check_page()
    print(f'Facebook Page {page_id} · {page.get("name", "")}')
    for job, reel in plan:
        upload_one(api, job, reel)


def reschedule_reel(api, job, record, post_id, release, current_release):
    with lock_job(job):
        records = read_records(job)
        saved = records.get(api.page_id)
        if saved != record:
            raise StageFail(f'{job.id} changed during schedule preparation. Run schedule again.')
        if api.post_status(post_id).get('is_published') is True:
            raise StageFail(f'{job.id} is already published on Facebook.')
        if current_release != release:
            validate_release_time(release)
            api.set_release_time(post_id, release)
            for attempt in range(3):
                if attempt:
                    sleep(1)
                phase = api.video_status(saved['video_id']).get('publishing_phase') or {}
                if phase.get('publish_status') == 'scheduled' and int(phase.get('publish_time') or 0) == release:
                    break
            else:
                raise StageFail(f'Facebook accepted the update for {job.id} and has yet to confirm the Reel release time. '
                                f'Run `python3 facebook_upload.py status {job.num:02d}` to check it.')
        saved['post_id'] = post_id
        saved['metadata'] = with_release_time(saved['metadata'], release)
        save_record(job, records, api.page_id, saved)
        print(f'[{job.id}] Releases {local_release_time(release)} · video {saved["video_id"]}', flush=True)


def schedule_jobs(args, jobs, page_id):
    candidates = []
    for job in jobs:
        record = read_records(job).get(page_id)
        if record and record['phase'] == 'submitted' and record['metadata']['video_state'] in {'DRAFT', 'SCHEDULED'}:
            candidates.append((job, record))
        elif not args.all:
            raise StageFail(f'{job.id} needs a submitted Facebook draft or scheduled Reel. '
                            'Use upload with --publish-at to schedule a new Reel.')
    if not candidates:
        raise StageFail('No Facebook drafts or scheduled uploads to update. Use upload with --start for new releases.')

    if args.dry_run:
        candidates = candidates[:args.limit]
        releases = release_times(args.start, args.every, len(candidates))
        for (job, record), release in zip(candidates, releases):
            print(f'[{job.id}] Would release {local_release_time(release)} · video {record["video_id"]}')
        return

    api = FacebookAPI(page_id)
    api.check_page()
    pending = []
    for job, record in candidates:
        status = api.video_status(record['video_id'])
        phase = status.get('publishing_phase') or {}
        state = phase.get('publish_status')
        if state == 'published':
            if not args.all:
                raise StageFail(f'{job.id} is already published on Facebook.')
            print(f'[{job.id}] Already published on Facebook. Skipped.')
            continue
        if state not in {'draft', 'scheduled'} or status.get('video_status') in {'error', 'expired', 'upload_failed'}:
            raise StageFail(f'Facebook has not confirmed {job.id} as a draft or scheduled Reel. Check its status first.')
        post_id = record.get('post_id') or phase.get('post_id')
        if not post_id and state == 'scheduled':
            post_id = api.scheduled_post_id(record['video_id'])
        if not post_id:
            raise StageFail(f'Meta did not provide a Page post ID for {job.id}. Set its release in Meta Business Suite.')
        current_release = int(phase.get('publish_time') or 0) if state == 'scheduled' else None
        pending.append((job, record, page_post_id(page_id, post_id), current_release))
        if args.limit is not None and len(pending) == args.limit:
            break
    if not pending:
        print('No unpublished Facebook Reels to schedule.')
        return

    releases = release_times(args.start, args.every, len(pending))
    for (job, record, post_id, current_release), release in zip(pending, releases):
        reschedule_reel(api, job, record, post_id, release, current_release)


def positive_count(value):
    count = int(value)
    if count < 1:
        raise argparse.ArgumentTypeError('expected a positive job count')
    return count


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest='command', required=True)
    commands.add_parser('list', help='list verified exports and their local Facebook upload records')
    status = commands.add_parser('status', help='check one saved upload on Facebook')
    status.add_argument('job')
    upload = commands.add_parser('upload', help='upload verified exports as draft, scheduled, or public Reels')
    schedule = commands.add_parser('schedule', help='set or move release times for uploaded Reels')
    for command in (upload, schedule):
        selection = command.add_mutually_exclusive_group(required=True)
        selection.add_argument('job', nargs='?')
        selection.add_argument('--all', action='store_true', help='process eligible jobs in job order')
        command.add_argument('--limit', type=positive_count, help='process up to this many eligible jobs')
        command.add_argument('--every', type=float, default=24.0, help='hours between releases with --start (default 24)')
        command.add_argument('--dry-run', action='store_true', help='preview the planned action locally')
    publication = upload.add_mutually_exclusive_group()
    publication.add_argument('--publish', action='store_true', help='publish publicly on the Page instead of saving drafts')
    publication.add_argument('--publish-at', help='release time for one upload in local time or ISO format')
    publication.add_argument('--start', help='first release time for an upload batch in local time or ISO format')
    schedule.add_argument('--start', required=True, help='first release time in local time or ISO format')
    args = parser.parse_args(argv)

    try:
        page_id = numeric_id(os.environ.get('FACEBOOK_PAGE_ID', DEFAULT_PAGE_ID), 'FACEBOOK_PAGE_ID')
        jobs = all_jobs() if args.command == 'schedule' else delivered_jobs()
        if args.command == 'list':
            list_jobs(jobs, page_id)
            return 0
        if args.command == 'status':
            job = choose_job(jobs, args.job)
            record = read_records(job).get(page_id)
            if not record:
                raise StageFail(f'{job.id} has no Facebook upload record for Page {page_id}.')
            api = FacebookAPI(page_id)
            api.check_page()
            print(json.dumps(api.video_status(record['video_id']), ensure_ascii=False, indent=2)
                  .replace(api.token, '[redacted]'))
            return 0

        selected = jobs if args.all else [choose_job(jobs, args.job)]
        command = schedule_jobs if args.command == 'schedule' else upload_jobs
        command(args, selected, page_id)
        return 0
    except (StageFail, OSError, ValueError, KeyError, OverflowError, ZeroDivisionError) as error:
        print(f'STOP: {error}', file=sys.stderr)
        return 1


if __name__ == '__main__':
    sys.exit(main())
