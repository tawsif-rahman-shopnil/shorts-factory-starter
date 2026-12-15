## 2026-12-13 08:19 - plan failed

```
headless plan run failed (exit 1): You've hit your 5-hour limit · resets 12pm (Asia/Dhaka)
```

## 2026-12-15 00:50 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/71759.pipe
    at Server.setupListenHandle [as _listen2] (node:net:2306:21)
    at listenInCluster (node:net:2437:12)
    at Server.listen (node:net:2579:5)
    at file:///Users/74w51f/Downloads/shorts-factory-starter/studio/node_modules/tsx/dist/cli.mjs:53:32174
    at new Promise (<anonymous>)
    at createIpcServer (file:///Users/74w51f/Downloads/shorts-factory-starter/studio/node_modules/tsx/dist/cli.mjs:53:32152)
    at async file:///Users/74w51f/Downloads/shorts-factory-starter/studio/node_modules/tsx/dist/cli.mjs:55:542 {
  code: 'EPERM',
  errno: -1,
  syscall: 'listen',
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/71759.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-15 00:52 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/71970.pipe
    at Server.setupListenHandle [as _listen2] (node:net:2306:21)
    at listenInCluster (node:net:2437:12)
    at Server.listen (node:net:2579:5)
    at file:///Users/74w51f/Downloads/shorts-factory-starter/studio/node_modules/tsx/dist/cli.mjs:53:32174
    at new Promise (<anonymous>)
    at createIpcServer (file:///Users/74w51f/Downloads/shorts-factory-starter/studio/node_modules/tsx/dist/cli.mjs:53:32152)
    at async file:///Users/74w51f/Downloads/shorts-factory-starter/studio/node_modules/tsx/dist/cli.mjs:55:542 {
  code: 'EPERM',
  errno: -1,
  syscall: 'listen',
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/71970.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-15 — Stills review blocked

I reviewed all 30 images on sheet `a67fd3a05a8251a7136a57d21e53765a`. Frame 225 cuts off the reader’s hair and frame 356 cuts into her friend’s face and hat. The hat brims also reach the edge at 695 and 807. The pencil obscures the question mark at 1724. The characters are generic cartoons, the faces clear the captions and I saw no gaps in the set.

I adjusted the framing, camera timing and pencil pose in this story. The original sheet, source versions and cached frames are preserved under `work/26_yawns_contagious/stills-history/a67fd3a05a8251a7136a57d21e53765a/`. The revised story passed the TypeScript checks directly with zero hard failures and two CAPWIDE warnings, caption 18 at frame 547 and caption 50 at frame 1689.

`python3 factory.py run 26 --until stills` exited 1. The sandbox denied the local tsx socket (EPERM) and separately blocked Chromium from starting (Mach port permission denied). Automatic approval rejected the local rerun with “approval request failed”. The browser checks and a fresh sheet are still required. The existing sheet predates the edits and remains unapproved.

## 2026-12-15 00:52 - stills failed

```
FileNotFoundError: [Errno 2] No such file or directory: '/Users/74w51f/Downloads/shorts-factory-starter/work/26_yawns_contagious/gates/probe_frames.json'
Traceback (most recent call last):
  File "/Users/74w51f/Downloads/shorts-factory-starter/factory/runner.py", line 78, in run_job
    out = m.run_stage(job)
  File "/Users/74w51f/Downloads/shorts-factory-starter/factory/stills.py", line 30, in run_stage
    fr = frames(job)
  File "/Users/74w51f/Downloads/shorts-factory-starter/factory/stills.py", line 11, in frames
    pf = json.loads((job.work / 'gates' / 'probe_frames.json').read_text())
  File "/Applications/Xcode.app/Contents/Developer/Library/Frameworks/Python3.framework/Versions/3.9/lib/python3.9/pathlib.py", line 1256, in read_text
    with self.open(mode='r', encoding=encoding, errors=errors) as f:
  File "/Applications/Xcode.app/Contents/Developer/Library/Frameworks/Python3.framework/Versions/3.9/lib/python3.9/pathlib.py", line 1242, in open
    return io.open(self, mode, buffering, encoding, errors, newline,
  File "/Applications/Xcode.app/Contents/Developer/Library/Frameworks/Python3.framework/Versions/3.9/lib/python3.9/pathlib.py", line 1110, in _opener
    return self._accessor.open(self, flags, mode)
FileNotFoundError: [Errno 2] No such file or directory: '/Users/74w51f/Downloads/shorts-factory-starter/work/26_yawns_contagious/gates/probe_frames.json'

```

## 2026-12-15 15:38 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/2580.pipe
    at Server.setupListenHandle [as _listen2] (node:net:2306:21)
    at listenInCluster (node:net:2437:12)
    at Server.listen (node:net:2579:5)
    at file:///Users/74w51f/Downloads/shorts-factory-starter/studio/node_modules/tsx/dist/cli.mjs:53:32174
    at new Promise (<anonymous>)
    at createIpcServer (file:///Users/74w51f/Downloads/shorts-factory-starter/studio/node_modules/tsx/dist/cli.mjs:53:32152)
    at async file:///Users/74w51f/Downloads/shorts-factory-starter/studio/node_modules/tsx/dist/cli.mjs:55:542 {
  code: 'EPERM',
  errno: -1,
  syscall: 'listen',
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/2580.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-15 — QA blocked after reframing the picture book

I reviewed all 56 caption samples on sheet `73301b73aefc5cb3c5ab8486df27d2d8` and checked the surrounding video frames. The original MP4 passed the automated hard checks. All 2,470 voice packets and the decoded PCM matched, the video ended 0.6 frames after the voice and the largest caption timing error was 13.3 ms.

I withheld approval because “মানুষ নয়।” crosses the puppy’s eyes around frames 1499–1502 and stays across its forehead at frame 1507. I widened the last camera move in the older beat in `studio/src/videos/26_yawns_contagious/takes.ts` to include the dogs beneath the paw print. The revised camera projection keeps the faces above the caption band. Only frames 1472–1523 change. Caption timing and all 30 stills samples are unchanged.

### Warnings on the original render

- SHIMMER f901, 14 pixels. Across f899–903 the view moves over the sketchpad. The ring binding, readers’ outlines and orange bookmark shift across the small analysis grid. The page and text stay steady.
- SHIMMER f1259, 8 pixels. Across f1257–1261 the child steps left. The eyes move with the head and the swinging arm passes across the striped shirt. The BANK sign and wall remain steady.
- SHIMMER f1566, 14 pixels. Across f1564–1568 the view moves along the book spine as the larger dog opens its mouth. The differences follow the spine, ear outlines and paws. No part of the page flashes.
- CAPWIDE f547 and f1689. Both captions fit on one line with side margins. The same two width warnings were the only findings when I ran the revised TypeScript checks directly.

`python3 factory.py run 26 --until qa` exited 1 at gates. The sandbox denied the local tsx socket with EPERM. Automatic approval rejected the retry with “approval request failed”. The browser checks, render of the 52 changed frames, mux proof and fresh QA review remain pending. The MP4 and contact sheet in `out/` still show the original framing.

The previous take, output copies, caches and 52 affected frames are preserved under `work/26_yawns_contagious/qa-history/73301b73aefc5cb3c5ab8486df27d2d8/`. The other 1,883 frames remain in the active cache.

