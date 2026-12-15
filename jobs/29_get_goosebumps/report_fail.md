## 2026-12-13 08:19 - plan failed

```
headless plan run failed (exit 1): You've hit your 5-hour limit · resets 12pm (Asia/Dhaka)
```

## 2026-12-15 02:26 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/83785.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/83785.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-15 02:27 - gates failed

```
command failed (1): node src/engine/tools/probe_stills.mjs /Users/74w51f/Downloads/shorts-factory-starter/work/29_get_goosebumps/gates/bundle /Users/74w51f/Downloads/shorts-factory-starter/work/29_get_goosebumps/gates/probe 0,11,22,51,55,79,102,103,150,196,197,200,203,224,231,237,246,261,278,295,296,319,342,367,381,384
e*, base::TaskTraits const&, base::ThreadType) + 672
14  chrome-headless-shell               0x0000000108ec6708 base::internal::TaskTracker::RunAndPopNextTask(base::internal::RegisteredTaskSource) + 500
15  chrome-headless-shell               0x0000000108edb240 base::internal::WorkerThread::RunWorker() + 656
16  chrome-headless-shell               0x0000000108edaf94 base::internal::WorkerThread::RunDedicatedWorker() + 16
17  chrome-headless-shell               0x0000000108edae40 base::internal::WorkerThread::ThreadMain() + 208
18  chrome-headless-shell               0x0000000108ef9928 base::(anonymous namespace)::ThreadFunc(void*) + 172
19  libsystem_pthread.dylib             0x0000000198a8dd00 _pthread_start + 136
20  libsystem_pthread.dylib             0x0000000198a88cec thread_start + 8
Task trace:
0   chrome-headless-shell               0x0000000107e6d298 content::internal::ChildProcessLauncherHelper::StartLaunchOnClientThread() + 180

Received signal 6
 [0x000108f09ce4]
 [[1215/022747.127701:ERROR:net/socket/socket_posix.cc:175] bind() failed: Operation not permitted (1)
0x000108efaa50]
 [0x000108f09c3c]
 [0x000198a98144]
 [0x000198a8d97c]
 [0x000198990458]
 [0x000108e57be0]
 [0x000108e576cc]
 [0x00010e718320]
 [0x00010e718330]
 [0x000108f1cdec]
 [0x000108f1c62c]
 [0x000108f28fa0]
 [0x0001085c289c]
 [0x000107e6dbdc]
 [0x000108ea3bec]
 [0x000108ec72c4]
 [0x000108ec73d0]
 [0x000108ec6c90]
 [0x000108ec6708]
 [0x000108edb240]
 [0x000108edaf94]
 [0x000108edae40]
 [0x000108ef9928]
 [0x000198a8dd00]
 [0x000198a88cec]
[end of stack trace]
[1215/022747.127790:ERROR:content/browser/devtools/devtools_http_handler.cc:322] Cannot start http server for devtools.

Troubleshooting: https://remotion.dev/docs/troubleshooting/browser-launch
    at Socket.onClose (file:///Users/74w51f/Downloads/shorts-factory-starter/studio/node_modules/@remotion/renderer/dist/esm/index.mjs:4299:14)
    at Socket.emit (node:events:526:24)
    at Pipe.<anonymous> (node:net:362:12)

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-15 — Stills review blocked

I reviewed all 30 stills across 15 beats. At frames 1458 and 1512 the viewer’s hair obscured the music note and doorway on the phone. A gap showed beneath the grass at frame 688. The ancestor’s hair was intact in the original frames 1007 and 1051 but the sheet labels covered it. I adjusted the phone pose and framing, extended the ground beneath the grass and gave the ancestor more headroom. The original sheet and caches are preserved under `work/29_get_goosebumps/before-stills-0fa7d979/`.

`python3 factory.py run 29 --until stills` exited 1 at the gates. The sandbox denied the TSX socket. The same TypeScript checks passed with the local Node loader, with zero hard failures and two CAPWIDE warnings. Captions 6 and 19, flagged at frames 197 and 607, fit in the original frames 203 and 630. The required Chromium probe then failed because the sandbox denied its local server socket. Both requests to run the checks outside the sandbox returned “approval request failed”.

The current sheet predates the edits. The browser checks, a regenerated sheet and visual review of the revised frames are still pending. No approval was issued.

## 2026-12-15 02:28 - stills failed

```
FileNotFoundError: [Errno 2] No such file or directory: '/Users/74w51f/Downloads/shorts-factory-starter/work/29_get_goosebumps/gates/probe_frames.json'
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
FileNotFoundError: [Errno 2] No such file or directory: '/Users/74w51f/Downloads/shorts-factory-starter/work/29_get_goosebumps/gates/probe_frames.json'

```


## 2026-12-15 15:59 - qa blocked

The rendered video passed all hard checks. The disk refused to create qa_review.md with Errno 28 (no space left on device). No files were deleted. Free space is needed to save the approval and QA stamp.

Reviewed all 49 captions on sheet 0521d523a70b4b623a7bdf558353d393. SHIMMER f389 is normal movement. Across f387–391, four flagged pixels follow the rising hair tip and two track the root and muscle attachment. The background and caption stay steady. Both CAPWIDE captions at f197 and f607 fit on one line with clear margins.

