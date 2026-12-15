## 2026-12-13 08:19 - plan failed

```
headless plan run failed (exit 1): You've hit your 5-hour limit · resets 12pm (Asia/Dhaka)
```

## 2026-12-15 04:07 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/97461.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/97461.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-15 – Stills review blocked

I reviewed the 36 frames in the original sheet `6f03a0e241a6ff339d448c2c15168b75`. Frame 158 cut through the chameleon's eye, frame 694 cut through the researcher's face, and the researcher remained at the edge of the microscope close-up in frames 716–738. I withheld approval.

I adjusted the camera for the flank, sketchbook, palette, folder and reflected beam, separated the microscope close-up from the researcher on “আসল”, raised the fork so the beam clears the jaw, and strengthened the crystal-spacing bracket. TypeScript passed. The local framing check reported zero issues across 2,280 frames. Running the studio gate module directly in Node reported zero hard failures and zero waivers. The remaining warnings were CAPWIDE at frames 283, 444, 847, 1222, 1294 and 1370 and SNAPMISS at frame 509. The Geneva cut uses the rounded beat frame 509.

`python3 factory.py run 32 --until stills` exited 1 at gates. The sandbox denied the local tsx socket with EPERM and also blocked Chromium startup. Automatic approval rejected the local retries with “approval request failed”. The browser checks and the replacement sheet still need to run. The sheet in the job folder and the previous gates report predate the edits. Original files and caches are preserved in `work/32_chameleons_really_change/before-stills-6f03a0e2/`. No stills approval was issued.

## 2026-12-15 04:08 - stills failed

```
FileNotFoundError: [Errno 2] No such file or directory: '/Users/74w51f/Downloads/shorts-factory-starter/work/32_chameleons_really_change/gates/probe_frames.json'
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
FileNotFoundError: [Errno 2] No such file or directory: '/Users/74w51f/Downloads/shorts-factory-starter/work/32_chameleons_really_change/gates/probe_frames.json'

```

