## 2026-12-13 08:19 - plan failed

```
headless plan run failed (exit 1): You've hit your 5-hour limit · resets 12pm (Asia/Dhaka)
```

## 2026-12-14 23:24 - gates failed

```
3 hard gate failures (COPLANAR) - see jobs/24_mars_red_scientists/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 23:26 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/61189.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/61189.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 23:28 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/61300.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/61300.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## Job 24 build verification after the pencil fix

The sandbox blocked the local tsx socket with EPERM during `python3 factory.py run 24 --until gates`. The request to run outside the sandbox returned “approval request failed”. The browser checks did not run, so gates_report.md still describes the previous geometry. The previous probe files are preserved in `work/24_mars_red_scientists/gates_before_pencil_fix/`.

The pencil band in desk.tsx now clears the barrel by 6.10 mm and the desk by 5.40 mm. An in-memory Three.js check using the studio's coplanar and propvis functions reproduced the old failures at frames 1784, 1795 and 1805. Across all 2,040 updated frames it found no coplanar hits or split props, with at least 98% visibility during holds. All four corners fell within the floor in all 558 desk frames. The rendered pixel check for VOID remains pending.

The TypeScript gates passed directly with 0 hard failures and 0 waivers. CAPWIDE remains at frames 254, 506 and 1270, and CAPFLASH at frame 1034. The voice, words and timeline are unchanged.
## 2026-12-14 23:37 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/63591.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/63591.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 23:39 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/63803.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/63803.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## Job 24 stills review blocked after reframing

I reviewed the 30 opening and middle frames across all 15 beats. The original sheet (`b21289564edcc48d6770279f132acc5c`) clips the start of “hematite” at frame 586, the hourglass at 730 and both researchers at 861. The sample diagram also runs off the frame at 1614 and 1696. The two scientists are generic kit cartoons. Their faces clear the captions.

I adjusted the cameras in `studio/src/videos/24_mars_red_scientists/takes.ts`, including a cut to the display on “spacecraft-এর” at frame 886. The original sheet, camera file and prior work files are preserved in `work/24_mars_red_scientists/before_stills_framing_b2128956/`. The voice, words and timeline are unchanged.

Direct TypeScript checks passed with zero hard failures and zero waivers. CAPWIDE remains at frames 254, 506 and 1270. CAPFLASH remains at frame 1034 for “ফল?” (0.16 s). An in-memory geometry check across 2,040 frames found no split props, coplanar hits or uncovered corners. At preview size, the visible heads have at least 21 px of side clearance and end above 44% of the picture height. The caption band begins at 62%.

`python3 factory.py run 24 --until stills` exited 1 at gates because the sandbox denied the local tsx socket (`listen EPERM`). The project’s headless renderer also failed to launch Chromium because macOS denied its Mach port. Both requests to run outside the sandbox returned “approval request failed”. The browser probe, including the pixel check for holes, and a fresh contact sheet are still required. The existing sheet predates the edits and has no approval.

## 2026-12-14 23:40 - stills failed

```
FileNotFoundError: [Errno 2] No such file or directory: '/Users/74w51f/Downloads/shorts-factory-starter/work/24_mars_red_scientists/gates/probe_frames.json'
Traceback (most recent call last):
  File "/Users/74w51f/Downloads/shorts-factory-starter/factory/runner.py", line 78, in run_job
    out = m.run_stage(job)
  File "/Users/74w51f/Downloads/shorts-factory-starter/factory/gates.py", line 194, in run_stage
    raise StageFail(f'{len(allh)} hard gate failures ({", ".join(kinds)}) - see jobs/{job.id}/gates_report.md; back to build')
factory.common.StageFail: 3 hard gate failures (COPLANAR) - see jobs/24_mars_red_scientists/gates_report.md; back to build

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
FileNotFoundError: [Errno 2] No such file or directory: '/Users/74w51f/Downloads/shorts-factory-starter/work/24_mars_red_scientists/gates/probe_frames.json'

```

