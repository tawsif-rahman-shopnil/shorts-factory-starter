## 2026-12-13 08:19 - plan failed

```
headless plan run failed (exit 1): You've hit your 5-hour limit · resets 12pm (Asia/Dhaka)
```

## 2026-12-14 20:07 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/35328.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/35328.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 — Stills review blocked

I reviewed all 32 stills on the original sheet (`95d1732a360bf0dcc9fe08abd08392bf`). Frames 344 and 887 put the front row of paper faces in the caption band and cropped the outer figures. Frame 1374 clipped the frog on the pond model, and the board was nearly edge-on at frame 1533. I withheld approval.

I reframed the calendar and crowd, isolated the first specimen, adjusted the fish entrance and reeds, and changed the pond model reveal and turn. The revised camera projects the whole crowd above the 62% caption boundary at both openings. Running the studio's TypeScript checks directly in Node returned zero hard failures, warnings or waivers.

`python3 factory.py run 18 --until stills` exited 1 at the gates because the sandbox denied the local tsx socket (`listen EPERM`). A separate local stills attempt also failed because macOS denied Chromium's process registration (`MachPortRendezvousServer`, error 1100). The approval requests failed. The browser checks and a fresh contact sheet are still required before signing. The current sheet predates these edits. The earlier files are preserved in `work/18_mosquitoes_went_extinct/stills-95d1732a/`.

## 2026-12-14 20:09 - stills failed

```
FileNotFoundError: [Errno 2] No such file or directory: '/Users/74w51f/Downloads/shorts-factory-starter/work/18_mosquitoes_went_extinct/gates/probe_frames.json'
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
FileNotFoundError: [Errno 2] No such file or directory: '/Users/74w51f/Downloads/shorts-factory-starter/work/18_mosquitoes_went_extinct/gates/probe_frames.json'

```

