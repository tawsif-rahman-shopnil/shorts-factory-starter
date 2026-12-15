# 07_mountain_man_bihar - gates blocked by the environment, not the story

- The gates.ts checks pass: **0 hard**, 25 warnings (work/07_mountain_man_bihar/gates/gates_ts.json).
- The browser probe (`probe_stills.mjs`) never starts: `selectComposition` hits
  "Timed out after 600000ms while setting up the headless browser". No probe still is written.
- It failed the same way on two runs (05:48 and the re-run at about 06:00 on 2026-12-14).
- It is not specific to this story. Every job's probe has failed this way since 2026-12-14 01:26
  (jobs 05 and 06 logs too). Before that, the same probe finished in about 1 minute.
- Likely cause: headless Chrome/ANGLE on this Mac does not start or hangs (a stuck Chrome process,
  GPU/`gl: angle` after an OS update, or a broken browser download in studio/node_modules/.remotion).

Needs a person: check for stuck Chrome/headless-shell processes or restart the Mac, and/or try
`REMOTION_GL=swangle` (or set `REMOTION_BROWSER`), then run `python3 factory.py run 07 --until gates`.
No story change was made. There is no gate failure to fix in it.
## 2026-12-14 06:19 - gates failed

```
command failed (1): node src/engine/tools/probe_stills.mjs /Users/74w51f/Downloads/shorts-factory-starter/work/07_mountain_man_bihar/gates/bundle /Users/74w51f/Downloads/shorts-factory-starter/work/07_mountain_man_bihar/gates/probe 0,41,46,56,69,81,82,133,184,185,204,223,245,246,250,253,276,290,304,305,341,347,362,376,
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

## 2026-12-14 build fix 3 - environment confirmed, no story change

Checked with `work/07_mountain_man_bihar/browser_check.mjs <bundleDir>` (openBrowser + selectComposition, 90 s limit):
- The headless browser itself **opens in 0.08 s** (the chrome-headless-shell download is present).
  The page load of the bundle is what hangs ("Timed out ... while setting up the headless browser").
- **Job 01's gates bundle hangs the same way.** That bundle passed gates on 2026-12-13 23:35.
  So the fault is the machine/browser environment (page load stalls: GPU `gl: angle`, or a
  font/network fetch the page waits on), not story 07.
- Could not try `REMOTION_GL=swangle`: setting env vars needs an approval this headless session cannot get.

Needs a person: run `REMOTION_GL=swangle node work/07_mountain_man_bihar/browser_check.mjs work/01_man_survived_both/gates/bundle`
from the project folder. If it prints `composition ok`, export `REMOTION_GL=swangle` for the runner. Otherwise restart the Mac or
kill stuck Chrome processes. Then run `python3 factory.py run 07 --until gates`. Re-running the headless build fix loop will keep failing
and each try costs about 10 minutes.

## 2026-12-14 06:33 - gates failed

```
command failed (1): node src/engine/tools/probe_stills.mjs /Users/74w51f/Downloads/shorts-factory-starter/work/07_mountain_man_bihar/gates/bundle /Users/74w51f/Downloads/shorts-factory-starter/work/07_mountain_man_bihar/gates/probe 0,41,46,56,69,81,82,133,184,185,204,223,245,246,250,253,276,290,304,305,341,347,362,376,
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

## 2026-12-14 13:37 - gates failed

```
7 hard gate failures (LIMBPOP, PROPVIS) - see jobs/07_mountain_man_bihar/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 13:37 - build failed

```
Google Antigravity failed during build (exit 3): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h17m36s.
```

## 2026-12-14 14:28 - gates failed

```
7 hard gate failures (LIMBPOP, PROPVIS) - see jobs/07_mountain_man_bihar/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 14:35 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/89577.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/89577.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 14:39 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /private/tmp/shorts07-62vg_eti/tsx-501/89756.pipe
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
  address: '/private/tmp/shorts07-62vg_eti/tsx-501/89756.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 14:40 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/89807.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/89807.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 14:40 — Build passed, factory gate verification blocked

Job 07 passed the build check for 2,050 frames. The master voice hash matches ingest and the word timing difference is 0 ms.

`python3 factory.py run 07 --until gates` exited 1 before the browser probe. The sandbox denied the local IPC socket required by the tsx launcher with `listen EPERM`. The request to run that command outside the sandbox failed with `approval request failed`. The existing gates_report.md still describes the earlier build. The previous probe files are preserved in `work/07_mountain_man_bihar/gates_before_build_20261214_143548/`.

- Moved the GEHLAUR board behind the walkers, kept the hammer swing beside the crack and ended the two outer villagers' gestures before the push-in. Reframed the tool handoff so both tools and the whole face stay in view.
- The story type check and the engine's gates.ts passed using the in-process TypeScript loader for the gates. No hard failures or waivers. The six warnings are APPEAR twice each at frames 1325 and 1378 as the worker ages, and CAPWIDE at frames 701 and 1666. The script and caption words are unchanged.
- A separate in-memory Three.js check used the probe's ray tests on the story meshes without painting textures. TOWN was fully visible on all 30 hold frames, the rock face on all 136 and the tools on all 59. No split, no flick candidates at 1181 or 1182 and no COPLANAR hits across 98 samples.

Full verification still requires the factory gates command in an environment that permits local IPC and browser rendering. The pixel-based VOID check remains unverified.

## 2026-12-14 14:51 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/91635.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/91635.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 14:54 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/91932.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/91932.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.


## 2026-12-14 — Job 07 stills review blocked

I reviewed all 38 opening and midpoint frames for the 19 beats. The old sheet with MD5 `c3ffea72b68ef49114b8bd82a77e11dc` remains unsigned. It shows a cropped head at frame 41, tight headroom during the vow, no goats at 952, an edge crop at 1181, the worker under the captions at 1290 and 1353, a missing hammer head at 1888 and 1930, and no clear view of the brass pot at 1984 or 2014. The characters are generic kit cartoons.

I adjusted the job’s staging, camera and prop placement, including a word-timed hand insert and a clear hold on the pot before the final pullback. The earlier source, sheet, stills, bundles and checks are preserved under `work/07_mountain_man_bihar/stills_before_c3ffea72/`. The voice, script, timeline and captions are unchanged.

`python3 factory.py run 07 --until stills` exited 1 after the build passed. The sandbox denied the local socket required by the tsx launcher with `listen EPERM`. Remotion also failed to launch its headless browser for a local voice-disabled check. Automatic approval rejected both requests to run outside the sandbox with the message `approval request failed`.

The revised story type-checks. Running gates.ts in process returned zero hard failures and zero waivers. The four APPEAR warnings at frames 1325 and 1378 mark the two staged hair changes. The CAPWIDE warnings are at 701 and 1666. A separate in-memory geometry check across 97 samples found no coplanar hits or split props and at least 92% visibility across 102 prop checks. These checks cannot verify rendered pixels, including VOID, text fit and phone-size readability.

The sheet and gates_report.md in the job folder still describe the previous story. A local factory run with IPC and headless Chrome available must regenerate the sheet. Review all 38 revised stills before signing the new digest.
## 2026-12-14 14:55 - stills failed

```
FileNotFoundError: [Errno 2] No such file or directory: '/Users/74w51f/Downloads/shorts-factory-starter/work/07_mountain_man_bihar/gates/probe_frames.json'
Traceback (most recent call last):
  File "/Users/74w51f/Downloads/shorts-factory-starter/factory/runner.py", line 78, in run_job
    out = m.run_stage(job)
  File "/Users/74w51f/Downloads/shorts-factory-starter/factory/gates.py", line 194, in run_stage
    raise StageFail(f'{len(allh)} hard gate failures ({", ".join(kinds)}) - see jobs/{job.id}/gates_report.md; back to build')
factory.common.StageFail: 7 hard gate failures (LIMBPOP, PROPVIS) - see jobs/07_mountain_man_bihar/gates_report.md; back to build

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
FileNotFoundError: [Errno 2] No such file or directory: '/Users/74w51f/Downloads/shorts-factory-starter/work/07_mountain_man_bihar/gates/probe_frames.json'

```

