## 2026-12-13 08:19 - plan failed

```
headless plan run failed (exit 1): You've hit your 5-hour limit · resets 12pm (Asia/Dhaka)
```

## 2026-12-15 01:58 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/81196.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/81196.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-15 — Stills review blocked

Frame 687 in the original sheet cuts through the adult’s face and the right side of the 50-cell grid. In this job’s `takes.ts`, the camera now holds both in view through frame 688 and cuts to the corner cell on “একটা” at frame 689. The original files are preserved in `work/28_time_feels_faster/before-stills-fd110e9f/`.

`python3 factory.py run 28 --until stills` exited 1 at gates. The sandbox denied the local TypeScript socket (EPERM). A separate local browser check also failed because Chromium could not bind a socket or register its macOS process port. The requests for permission to run outside the sandbox returned “approval request failed”.

The TypeScript checks run directly in Node passed with zero hard failures and one CAPWIDE warning at frame 998. The full caption fits at frame 1004. The revised camera projection puts the full head and board above the caption band at frame 687. The browser probes and a fresh sheet are still required to verify the change visually. The existing sheet (fd110e9f2b5e6376982496f1668c8ad5) predates the fix and remains unapproved.

## 2026-12-15 02:00 - stills failed

```
FileNotFoundError: [Errno 2] No such file or directory: '/Users/74w51f/Downloads/shorts-factory-starter/work/28_time_feels_faster/gates/probe_frames.json'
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
FileNotFoundError: [Errno 2] No such file or directory: '/Users/74w51f/Downloads/shorts-factory-starter/work/28_time_feels_faster/gates/probe_frames.json'

```

