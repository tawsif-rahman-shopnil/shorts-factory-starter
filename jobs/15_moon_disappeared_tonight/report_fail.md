## 2026-12-13 08:18 - plan failed

```
headless plan run failed (exit 1): You've hit your 5-hour limit · resets 12pm (Asia/Dhaka)
```

## 2026-12-14 13:39 - plan failed

```
Google Antigravity failed during plan (exit 3): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h15m38s.
```

## 2026-12-14 17:59 - gates failed

```
6 hard gate failures (COPLANAR) - see jobs/15_moon_disappeared_tonight/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 18:01 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/18860.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/18860.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

### Job 15 build verification

The sandbox blocked the local socket that `tsx` needs for `python3 factory.py run 15 --until gates` (EPERM). The approval request failed, so the browser probe could not run. The six failures in `gates_report.md` predate the fixes to the crab and Moon slider. The previous probe files are preserved in `work/15_moon_disappeared_tonight/gates-previous-1/`.

The TypeScript checks ran directly in Node with zero hard failures and two CAPWIDE warnings at frames 1197 and 1274. In-memory Three.js checks found no COPLANAR hits and full set coverage across 2,132 frames. After fading foreground reflections near the tide gauge, all 339 hero-prop hold checks showed 100% visibility with no splits. The factory still needs a browser probe to verify the rendered pixels and refresh the gate report.

## 2026-12-14 18:11 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/20536.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/20536.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.


### Job 15 stills review blocked

I reviewed all 36 frames across 18 beats. The sheet with MD5 `775ed8186422411693fb4048dd56e180` cuts into the scientist’s head at frame 1248 and the Moon at 2081. The season dial stand covers part of the leaf and sun at 1576 and 1630. I withheld approval.

I adjusted the camera moves in `takes.ts` to keep the scientist, Moon, tilt gauge, empty cradle and measuring scale in view. In `instruments.tsx` I moved the stand behind the dial face and shortened the pointer to clear the symbols. The original files, stills and probe results are preserved in `work/15_moon_disappeared_tonight/stills-previous-1/`.

The TypeScript checks ran directly in Node with zero hard failures and two CAPWIDE warnings at frames 1197 and 1274. Both captions fit on the original sheet. At 540 × 960 the revised camera projects the scientist’s head 29 pixels inside the left edge at frame 1248 and the Moon about 80 pixels below the top at 2081.

`python3 factory.py run 15 --until stills` exited 1. The sandbox blocked the local tsx socket with EPERM and also denied Chromium process registration. Both requests to run outside the sandbox failed with “approval request failed”. The factory still needs to run its browser probe and regenerate the sheet for visual review. The current sheet and gates report predate the changes.
## 2026-12-14 18:12 - stills failed

```
FileNotFoundError: [Errno 2] No such file or directory: '/Users/74w51f/Downloads/shorts-factory-starter/work/15_moon_disappeared_tonight/gates/probe_frames.json'
Traceback (most recent call last):
  File "/Users/74w51f/Downloads/shorts-factory-starter/factory/runner.py", line 78, in run_job
    out = m.run_stage(job)
  File "/Users/74w51f/Downloads/shorts-factory-starter/factory/gates.py", line 194, in run_stage
    raise StageFail(f'{len(allh)} hard gate failures ({", ".join(kinds)}) - see jobs/{job.id}/gates_report.md; back to build')
factory.common.StageFail: 6 hard gate failures (COPLANAR) - see jobs/15_moon_disappeared_tonight/gates_report.md; back to build

During handling of the above exception, another exception occurred:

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
FileNotFoundError: [Errno 2] No such file or directory: '/Users/74w51f/Downloads/shorts-factory-starter/work/15_moon_disappeared_tonight/gates/probe_frames.json'

```

## 2026-12-15 14:26 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/66247.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/66247.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-15 — QA withheld for the tide-gauge shot

The original sheet with MD5 `b63af0b4a78b51ed9a93d5c3855e6723` shows 55 readable captions. The original MP4 passed all hard checks. Its 2,721 audio packets and decoded PCM match the voice. The video ends 0.8 frames after the voice, and the maximum caption timing error is 15.7 ms. The two CAPWIDE captions flagged at f1197 and f1274 fit on one line at f1235 and f1301.

I checked all 67 SHIMMER warnings against the adjacent frames in the MP4.

- **Tide gauge, 22 warnings at f758, f761–770, f781, f783–787, f789, f795 and f798–800.** The foam ring and reflections move with the tide. The camera also dips below the water at f748–770 and f779–801. The turquoise surface disappears, briefly returns as a broad band at f771–778, then disappears again. This visible flash is why I withheld approval.
- **Crab, 3 warnings at f1062–1064.** A pale oval reflection travels right across the bottom of the water. The rock and crab stay steady.
- **Globe, 42 warnings at f1459–1497 and f1500–1502.** Coastlines and white highlights move across the spinning globe. The stand, angle scale and backdrop remain stable.

I raised the final camera angle in the `range` shot from 5° to 13° and adjusted its framing in `studio/src/videos/15_moon_disappeared_tonight/takes.ts`. The camera now clears the water by at least 14 cm throughout f701–801. Both gauge marks project inside the frame. Only f727–801 changed, with the same captions and timing. The TypeScript checks passed directly in Node with zero hard failures and the two CAPWIDE warnings above.

`python3 factory.py run 15 --until qa` exited 1 at gates. The sandbox denied the local tsx socket with EPERM. Remotion's headless Chromium also could not bind its socket or register its macOS process. Both requests for execution outside the sandbox returned “approval request failed”. The browser probe, render and QA of the correction remain pending. The current MP4 and sheet still show the original shot. I restored all 2,132 original frames and verified their links. The original camera file, affected frames, MP4 and reports are backed up in `work/15_moon_disappeared_tonight/qa-before-b63af0b4/`.

