## 2026-12-13 08:18 - plan failed

```
headless plan run failed (exit 1): You've hit your 5-hour limit · resets 12pm (Asia/Dhaka)
```

## 2026-12-14 13:38 - gates failed

```
747 hard gate failures (CAMIN, CAPFACE, COPLANAR, LIMBPOP, OCCL, PROPVIS) - see jobs/10_town_that_couldnt/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 13:39 - build failed

```
Google Antigravity failed during build (exit 3): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h16m15s.
```

## 2026-12-14 14:56 - gates failed

```
747 hard gate failures (CAMIN, CAPFACE, COPLANAR, LIMBPOP, OCCL, PROPVIS) - see jobs/10_town_that_couldnt/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 15:06 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/93238.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/93238.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 15:07 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /Users/74w51f/Downloads/shorts-factory-starter/work/10_town_that_couldnt/tsx-501/93288.pipe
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
  address: '/Users/74w51f/Downloads/shorts-factory-starter/work/10_town_that_couldnt/tsx-501/93288.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 15:12 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/93618.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/93618.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 15:13 - Build repair and gate verification

The build passed. The full gates command exited 1 because the sandbox blocked the local tsx IPC socket (EPERM). The separate audio-disabled browser probe could not launch Chromium because macOS denied its socket and process registration. Requests to run those checks outside the sandbox returned an approval request failure. The 747 failures in gates_report.md describe the preceding build. A full browser gate run is still pending.

The studio gates.ts check ran directly in Node with 0 hard failures, 0 warnings and 0 waivers. The story type check passed. Separate in-memory mesh checks found no coplanar hits or gaps in the projected background over 2,177 frames. All 916 prop samples on holds were unsplit and fully visible on the probe grid. At frame 512 the head was in frame with the hand. These geometry checks do not validate browser pixels. Voice, words and script hashes match the original stage records, with 0 ms timing difference.

## 2026-12-14 15:27 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/97065.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/97065.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.


## 2026-12-14 — QA blocked after visual review of job 10

**Approval withheld.** The original sheet `8bd7a2bb0383344fa040f28a07893760` shows the render before the set corrections. The wall flashes behind the dancing shoes, the gutter hides their soles on landing, and a candle passes across the left councillor's face at f1275.

`python3 factory.py run 10 --until qa` exited 1 at gates. The sandbox denied the local tsx socket with EPERM. It also denied Chromium process registration during a separate frame check. Both requests to run outside the sandbox returned `approval request failed`. The corrected set needs the browser checks, a new render and a fresh QA review. The original MP4, sheet and render files are back in place. The voice, MP4 and sheet hashes are unchanged.

### Review of the original MP4

Reviewed all 58 caption samples and compared the 63 SHIMMER warnings with adjacent frames. Captions remain readable and clear of visible faces. The original report shows zero hard failures, 2,779 matching audio packets, identical decoded PCM, a 0.2-frame end difference and maximum caption error of 14.3 ms. Loudness was −17.4 LUFS with a −0.4 dBFS peak.

| SHIMMER frames | What changed |
| --- | --- |
| f170–172 | The doctors point and spread their arms. The dark hands cross the doorway and each other. |
| f478–483 | The apron hem and shoes rise on the jump. A separate block pattern flashes on the wall to the right of the door at f474, f479 and f482–484. The doorway and stone base shared the same depth. The gutter also covers the shoes on landing at f458–461 and f476–478. |
| f589, f591–595, f597–600, f607 | Troffea dips and springs up. Her hands open away from her bonnet and swing back in front of the well. |
| f675–677, f679–680, f682–685 | The next bounce moves her arms and bonnet as the square darkens. The lighting fades steadily. |
| f692–697, f699–702 | Her hands spread and rise again, and the outline of her face moves against the well in the night shot. |
| f710–712, f714, f716–720, f725 | Her raised hands and bonnet move with the following bounce as daylight returns. The well stays stable. |
| f782–790 | Troffea on the right and the man in green on the left bounce out of phase. The changes follow their arms, hats and feet. |
| f927 | Dancers at the left and the man behind the scroll raise their arms. The scroll stays legible. |
| f1351 | Eight samples in one row change brightness along the thin page edge of the book on the council table. |
| f1439 | The foreground audience bobs and waves in front of the musicians. The stage and bunting remain steady. |
| f1611 | Heads and arms in the lower right crowd move in front of the councillors. The arch stays steady. |
| f1901 | The expert spreads both arms beside the chalkboard. The board stays clear. |

### Corrections in the story

Updated only this story's `set.tsx` to separate the doorway from the plinth and timber, move the raised gutter beyond the walking path, keep the candles clear of the councillors and give the book's page edge a flat colour. The type check passed. Running the studio TypeScript gates directly in Node returned zero hard failures, warnings or waivers. Geometry checks measured a 40 mm gap between the doorway and stone front and found no candle stem crossing a head in f1193–1354. Verification of the rendered pixels remains pending.
## 2026-12-15 14:14 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/62517.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/62517.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-15 — Stills review blocked after correcting the doorway and map

**Approval withheld for `e4a90f87dc60bba29cdbfbdc759ff38f`.** The sheet contains 38 stills across 19 beats. At f349 a piece of Troffea’s bonnet shows through the door. Adjacent saved frames show the knob on her cheek at f347 and the door splitting her face at f348. The map caption also overlaps the pin at f262 and touches the France label in the pullback at f336.

In this story’s `stage.ts`, the door now starts open far enough to clear Troffea and finishes swinging before she walks. In `takes.ts`, both map views sit higher. The type check and the studio’s TypeScript gates passed in Node with zero hard failures, warnings or waivers. At 540 × 960, the projected door edge clears her head by 20–21 pixels at f347–349. The projected map pin and labels stay above the caption band throughout f182–342.

`python3 factory.py run 10 --until stills` exited 1 at gates. The sandbox denied the local tsx socket with `EPERM`. A separate audio-disabled browser probe could not launch Chromium because macOS denied socket binding and process registration. Both requests for execution outside the sandbox returned `approval request failed`.

The original stills, sheet and review remain in place. The browser gates and a fresh sheet still need to run before the corrected images can be reviewed and signed. The prior review covers another checksum.

