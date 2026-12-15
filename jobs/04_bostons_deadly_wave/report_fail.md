## 2026-12-13 08:18 - plan failed

```
headless plan run failed (exit 1): You've hit your 5-hour limit · resets 12pm (Asia/Dhaka)
```

## 2026-12-13 12:54 - gates failed

```
58 hard gate failures (COPLANAR, LIMBPOP) - see jobs/04_bostons_deadly_wave/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-13 12:59 - gates failed

```
6 hard gate failures (COPLANAR) - see jobs/04_bostons_deadly_wave/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-13 13:08 - gates failed

```
6 hard gate failures (COPLANAR, CROP) - see jobs/04_bostons_deadly_wave/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-13 13:10 - gates failed

```
5 hard gate failures (OCCL) - see jobs/04_bostons_deadly_wave/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-13 13:13 - gates failed

```
6 hard gate failures (OCCL) - see jobs/04_bostons_deadly_wave/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-13 23:52 - gates failed

```
1 hard gate failures (COPLANAR) - see jobs/04_bostons_deadly_wave/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 00:00 - gates failed

```
96 hard gate failures (CAMIN, CROP, OCCL) - see jobs/04_bostons_deadly_wave/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 00:03 - gates failed

```
28 hard gate failures (OCCL) - see jobs/04_bostons_deadly_wave/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 00:31 - gates failed

```
command failed (1): node src/engine/tools/probe_stills.mjs /Users/74w51f/Downloads/shorts-factory-starter/work/04_bostons_deadly_wave/gates/bundle /Users/74w51f/Downloads/shorts-factory-starter/work/04_bostons_deadly_wave/gates/probe 0,63,85,125,169,170,237,304,305,332,355,358,405,406,490,573,574,628,681,682,770,858,85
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

## 2026-12-14 - stills agent: stopped, headless browser hangs (environment, not the story)

The first stills sheet (APPROVED 45bb22e9...) was **not** approved: 4 beats did not read. They are fixed in the story:
- **speed**: the side view lost the wave; now the camera is down the street (az -80, WS), so the brown wall is right behind the runner. The "50 km/h" card now faces the camera and sits just over his head (it pops on "50", frame 1075).
- **buildings**: the house was a speck beside the tank; the first key now frames the wooden house.
- **stuck**: the boot close-up read as a post on stilts. Now the worker is stuck in the flood (pull, then tired on "অসম্ভব"), el 20 to keep the lens above the flood surface.
- **probe** mid: the inspector was cut by the frame edge; the key now frames him with the lens.

Gates passed (0 hard) after these fixes, and the speed, buildings, stuck and probe stills looked right, except that the 50 card had not popped yet in the sampled frame.
The last change made the 50 card smaller and moved it (`set.tsx` Card for `c50`). After that, every browser launch timed out
("Timed out after 600000ms while setting up the headless browser"), in `probe_stills.mjs` (gates) on two runner attempts.
It began after an ad-hoc `node studio/src/engine/tools/stills.mjs` check render that I started from the project root (not `studio/`):
it downloaded Chrome Headless Shell and then timed out. A stray Chrome/headless process from it may still be running.
I cannot list or stop processes with the commands I'm allowed, and I deleted nothing.

To resume: check for and quit leftover `chrome-headless-shell` processes (or reboot), then `python3 factory.py run 04 --until stills`.
Check that the "50 km/h" card reads in [speed] (frames ~1080-1140), then sign the new sheet.

## 2026-12-14 00:53 - gates failed

```
command failed (1): node src/engine/tools/probe_stills.mjs /Users/74w51f/Downloads/shorts-factory-starter/work/04_bostons_deadly_wave/gates/bundle /Users/74w51f/Downloads/shorts-factory-starter/work/04_bostons_deadly_wave/gates/probe 0,63,85,125,169,170,237,304,305,332,355,358,405,406,490,573,574,628,681,682,770,858,85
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

## 2026-12-14 01:03 - stills failed

```
command failed (1): node src/engine/tools/stills.mjs /Users/74w51f/Downloads/shorts-factory-starter/work/04_bostons_deadly_wave/bundle Video /Users/74w51f/Downloads/shorts-factory-starter/work/04_bostons_deadly_wave/stills 6,85,176,237,311,355,412,490,580,628,688,770,865,922,992,1066,1153,1196,1252,1292,1345,1384,1436,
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

## 2026-12-14 13:02 - gates failed

```
command failed (1): node src/engine/tools/probe_stills.mjs /Users/74w51f/Downloads/shorts-factory-starter/work/04_bostons_deadly_wave/gates/bundle /Users/74w51f/Downloads/shorts-factory-starter/work/04_bostons_deadly_wave/gates/probe 0,63,85,125,169,170,237,304,305,332,355,358,405,406,490,573,574,628,681,682,770,858,85

node:internal/modules/run_main:107
    triggerUncaughtException(
    ^
ErrorEvent {
  Symbol(kTarget): WebSocket {
    _events: [Object: null prototype] {
      open: [Function: onOpen] {
        Symbol(kIsForOnEventAttribute): false,
        Symbol(kListener): [Function (anonymous)]
      },
      error: [Function: onError] {
        Symbol(kIsForOnEventAttribute): false,
        Symbol(kListener): [Function (anonymous)]
      }
    },
    _eventsCount: 2,
    _maxListeners: undefined,
    _binaryType: 'nodebuffer',
    _closeCode: 1006,
    _closeFrameReceived: false,
    _closeFrameSent: false,
    _closeMessage: Buffer(0) [Uint8Array] [],
    _closeTimer: null,
    _errorEmitted: true,
    _extensions: {},
    _paused: false,
    _protocol: '',
    _readyState: 3,
    _receiver: null,
    _sender: null,
    _socket: null,
    _bufferedAmount: 0,
    _isServer: false,
    _redirects: 0,
    _url: 'ws://127.0.0.1:61912/devtools/browser/c5e5b047-9611-446a-bb1c-e9c25873a3fb',
    _originalIpc: false,
    _originalSecure: false,
    _originalHostOrSocketPath: '127.0.0.1:61912',
    _req: null,
    _autoPong: true,
    _autoPongComplete: [Function (anonymous)],
    _pendingAutoPongs: 0,
    _maxPendingAutoPongs: 60,
    _closeTimeout: 30000,
    Symbol(shapeMode): false,
    Symbol(kCapture): false
  },
  Symbol(kType): 'error',
  Symbol(kError): Error: connect EPERM 127.0.0.1:61912 - Local (0.0.0.0:0)
      at internalConnect (node:net:1406:16)
      at defaultTriggerAsyncIdScope (node:internal/async_hooks:474:12)
      at node:net:1729:9
      at process.processTicksAndRejections (node:internal/process/task_queues:85:11) {
    errno: -1,
    code: 'EPERM',
    syscall: 'connect',
    address: '127.0.0.1',
    port: 61912
  },
  Symbol(kMessage): 'connect EPERM 127.0.0.1:61912 - Local (0.0.0.0:0)'
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 13:05 - gates failed

```
60 hard gate failures (OCCL) - see jobs/04_bostons_deadly_wave/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 13:09 - gates failed

```
2 hard gate failures (CAPFACE) - see jobs/04_bostons_deadly_wave/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 13:17 - gates failed

```
195 hard gate failures (CAMIN, COPLANAR, OCCL) - see jobs/04_bostons_deadly_wave/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 13:21 - gates failed

```
5 hard gate failures (CAMIN, OCCL) - see jobs/04_bostons_deadly_wave/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 13:33 - qa failed

```
Google Antigravity failed during qa (exit 3): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h21m56s.
```

