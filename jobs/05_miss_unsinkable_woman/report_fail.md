# 05_miss_unsinkable_woman - build/gates blocked (2026-12-14)

No story fix is possible: the gates never ran any check, so there is no gates_report.md and no hard failure to fix.

`probe_stills.mjs` fails with "Timed out after 600000ms while setting up the headless browser" (Remotion renderer).
Remotion cannot start its headless browser at all. This is a machine problem, not a problem in this story:

- Job 04_bostons_deadly_wave passed gates at 00:05 and 00:08 with 0 hard failures. From 00:20 on, every one of its gates runs hit this same timeout (3 times).
- Job 05 hit it on both of its gates runs (01:36, 01:57).

Running build again in a loop will not help. A person needs to:
1. Quit any leftover headless Chrome or Chromium processes (`pkill -f chrome-headless-shell`, or use Activity Monitor), and any stuck `node`/remotion processes.
2. If it still times out, reinstall the browser: `npx remotion browser ensure` in `studio/`, and check free disk space and memory.
3. Then run `python3 factory.py run 05 --until gates`.
## 2026-12-14 02:07 - gates failed

```
command failed (1): node src/engine/tools/probe_stills.mjs /Users/74w51f/Downloads/shorts-factory-starter/work/05_miss_unsinkable_woman/gates/bundle /Users/74w51f/Downloads/shorts-factory-starter/work/05_miss_unsinkable_woman/gates/probe 0,83,106,165,166,201,225,235,283,284,297,309,310,342,351,362,373,374,430,486,487,5
node:internal/modules/run_main:107
    triggerUncaughtException(
    ^

Error: Timed out after 600000ms while setting up the headless browser.
This could be because the you specified takes a long time to load (or network resources that it includes like fonts) or because the browser is not responding.
    at Timeout.<anonymous> (file:///Users/74w51f/Downloads/shorts-factory-starter/studio/node_modules/@remotion/renderer/dist/esm/index.mjs:19025:18)
    at listOnTimeout (node:internal/timers:685:17)
    at process.processTimers (node:internal/timers:618:7)

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 13:34 - gates failed

```
10 hard gate failures (COPLANAR) - see jobs/05_miss_unsinkable_woman/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 13:34 - build failed

```
Google Antigravity failed during build (exit 3): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h20m39s.
```

## 2026-12-14 13:47 - gates failed

```
10 hard gate failures (COPLANAR) - see jobs/05_miss_unsinkable_woman/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 13:51 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/82347.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/82347.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 13:53 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/82469.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/82469.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 — Job 05 build repair and verification

The build passed after the miniature ship geometry changed. The factory gate run stopped before the browser probe because the sandbox denied the local tsx IPC socket with `listen EPERM`. Approval to run `python3 factory.py run 05 --until gates` outside the sandbox failed. The gate stamp remains failed and `gates_report.md` still describes the previous geometry. The previous probe files are preserved in `work/05_miss_unsinkable_woman/gates_before_model_fix/`.

The local Node checks ran in memory without a browser. The engine's `gates.ts` reported 0 hard failures, 0 waivers and 128 warnings. The geometry checks covered the 90 scheduled frames plus the rest of frames 1654–1773, for 207 distinct frames. They found no COPLANAR hits. The revised details had at least 6.09 mm of clearance during the entrance. All 35 hero-prop hold samples were fully visible and unsplit. Camera coverage was inside the set domes on all 2,048 frames. The rendered VOID test and full browser run remain unverified.

- CAPWIDE warnings at frames 101 and 744.
- EDGE warnings at frames 0–92, 932, 1012–1034 and 1604–1652.

The separate no-emit TypeScript check also reported missing JSX declarations for Three.js elements and missing Node types in the project configuration. The shared engine, checkers, voice and timeline were left unchanged.

## 2026-12-14 14:05 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/84429.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/84429.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 — Stills review blocked for job 05

I reviewed all 50 opening and midpoint stills for the 25 beats. Sheet `c97bc457a295f544be69ad724c425877` failed visual review. Faces were cropped at frames 6, 83, 999, 1609 and 1628. The Olympic and Britannic names ran off the right edge at 342 and 1272. A caption overlapped boat 16 at 999. The last probe frame, 2047, also showed stacked letters on the lifebuoy and a caption over its lower text. The people were generic kit cartoons.

I revised this story's framing, ship and prop positions, iceberg seams and lifebuoy lettering. The direct local TypeScript checks passed with zero hard failures and zero waivers. All 126 EDGE warnings cleared. CAPWIDE remains at frames 101 and 744. The script, captions, timing and voice are unchanged. The original files and check outputs are preserved under `work/05_miss_unsinkable_woman/stills_before_c97bc457/`.

`python3 factory.py run 05 --until stills` exited 1 after the build passed. The sandbox denied the tsx socket at gates (`listen EPERM`). The revised story bundled locally, but a separate Remotion probe could not launch headless Chromium because the sandbox denied its socket bind and macOS Mach port registration. Both requests for approval to run outside the sandbox returned `approval request failed`.

The current sheet and gates report still describe the previous shots. Approval is withheld until the runner can complete the browser checks, regenerate the sheet and allow visual review of the corrected frames, including both wide captions and the final lifebuoy.

## 2026-12-14 14:07 - stills failed

```
FileNotFoundError: [Errno 2] No such file or directory: '/Users/74w51f/Downloads/shorts-factory-starter/work/05_miss_unsinkable_woman/gates/probe_frames.json'
Traceback (most recent call last):
  File "/Users/74w51f/Downloads/shorts-factory-starter/factory/runner.py", line 78, in run_job
    out = m.run_stage(job)
  File "/Users/74w51f/Downloads/shorts-factory-starter/factory/gates.py", line 194, in run_stage
    raise StageFail(f'{len(allh)} hard gate failures ({", ".join(kinds)}) - see jobs/{job.id}/gates_report.md; back to build')
factory.common.StageFail: 10 hard gate failures (COPLANAR) - see jobs/05_miss_unsinkable_woman/gates_report.md; back to build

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
FileNotFoundError: [Errno 2] No such file or directory: '/Users/74w51f/Downloads/shorts-factory-starter/work/05_miss_unsinkable_woman/gates/probe_frames.json'

```

