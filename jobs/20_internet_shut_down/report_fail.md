## 2026-12-13 08:19 - plan failed

```
headless plan run failed (exit 1): You've hit your 5-hour limit · resets 12pm (Asia/Dhaka)
```

## 2026-12-14 21:20 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/44819.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/44819.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 21:20 - stills review blocked

I reviewed all 36 opening and midpoint images for the 18 beats. The original sheet `afe7e64630900950015d46c5b7a68e65` remains unapproved. At frames 318 and 359 the forearm pierced the chat screen. At frame 1249 the frame edges cut through the customer's head and watch. The remaining subjects read at phone size, the cast looked like generic cartoons, and I saw no exposed gaps in the sets or captions covering faces.

I repositioned the commuter in the inbox shot and reframed the watch, queue and bank sign. I also gave the clock, cab phone, laptop and booking screen more room at the edges. The original sources, stills and working files are in `work/20_internet_shut_down/before_stills_fix/`.

The revised story passed the TypeScript checks directly in Node with zero hard failures and no waivers. Both CAPWIDE warnings, caption 17 at frame 535 and caption 50 at frame 1874, fit on the original sheet at frames 562 and 1890.

`python3 factory.py run 20 --until stills` exited 1. The sandbox blocked the local tsx socket (EPERM) and separately prevented Chromium from starting. Requests to run outside the sandbox failed. The browser checks and a fresh sheet are still required before approval. The sheet in the job folder still shows the original shots.

## 2026-12-14 21:21 - stills failed

```
FileNotFoundError: [Errno 2] No such file or directory: '/Users/74w51f/Downloads/shorts-factory-starter/work/20_internet_shut_down/gates/probe_frames.json'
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
FileNotFoundError: [Errno 2] No such file or directory: '/Users/74w51f/Downloads/shorts-factory-starter/work/20_internet_shut_down/gates/probe_frames.json'

```

## 2026-12-15 14:40 - gates failed

```
7 hard gate failures (COPLANAR) - see jobs/20_internet_shut_down/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-15 14:42 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/75734.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/75734.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-15 14:45 - Bank wall fixed, browser verification blocked

The build passed. `python3 factory.py run 20 --until gates` exited 1 because the sandbox blocked the local tsx socket (EPERM). The request to rerun outside the sandbox failed with “approval request failed”. The browser checks did not run. The current `gates_report.md` predates the fix. The previous gate outputs are preserved in `work/20_internet_shut_down/before_bank_wall_fix/`.

In `street.tsx`, the bank scene now raises the compound wall 10 mm into its parapet. An in-memory test using the engine's COPLANAR and PROPVIS functions reproduced the original overlap at frames 1272, 1277, 1281, 1291, 1306, 1322 and 1338. The revised scene had no overlaps across frames 1243–1338. The watch and bank sign were 100% visible and unsplit throughout their holds.

The TypeScript compiler passed. Running `gates.ts` directly in Node found zero hard failures, zero waivers and two CAPWIDE warnings, caption 17 at frame 535 and caption 50 at frame 1874. The full factory gate run is still required.

## 2026-12-15 14:53 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/80019.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/80019.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-15 – Stills review blocked after the office fix

I reviewed the opening and midpoint of all 18 beats on sheet `c03115dd5117807bd4d403c636b8250f`. At frames 992 and 1068 the commuter's forearm passed through the desk and keyboard. Frame 1012 in the browser probe shows the break clearly. I left this sheet unsigned.

The other subjects read at phone size. The chat screen is clear at 318 and 359. The bank customer's head and watch fit at 1249, and all five customers are visible under the sign at 1291. The characters are generic cartoons. I saw no faces in the caption band or gaps in the sets. Both CAPWIDE warnings fit within the picture, caption 17 at frame 535 as seen at 562 and caption 50 at frame 1874 as seen at 1890.

I adjusted the office elbows and wrists in this story's `stage.ts` and `grip.tsx`. A local geometry check of both arms across frames 986–1149 reproduced the original collision and found none after the change. The projected hands cleared the labels and loading rings. TypeScript compiled, and running `gates.ts` directly in Node found zero hard failures, zero waivers and the two warnings above. The prior files are preserved in `work/20_internet_shut_down/before_office_fix/`.

`python3 factory.py run 20 --until stills` exited 1 when the sandbox denied the local tsx socket. The local bundle built, but Chromium could not open its port for the preview. Both requests for permission to run outside the sandbox returned “approval request failed”. The job's sheet and gate report still predate the office fix. The browser checks and a fresh sheet review are required before approval.

