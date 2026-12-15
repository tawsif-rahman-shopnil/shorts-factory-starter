## 2026-12-13 08:18 - plan failed

```
headless plan run failed (exit 1): You've hit your 5-hour limit · resets 12pm (Asia/Dhaka)
```

## 2026-12-14 13:39 - plan failed

```
Google Antigravity failed during plan (exit 3): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h15m31s.
```

## 2026-12-14 18:35 - gates failed

```
22 hard gate failures (OCCL) - see jobs/16_earth_had_rings/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 18:37 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/22646.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/22646.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

### Job 16 build verification

The opening camera target in `shadow` now sits 7 mm above the roof block. The studio's `gates.ts` passed when run directly in Node with zero hard failures and zero waivers. The sole warning was CAPWIDE for caption 52 at frame 2053. Framing passed on all 146 frames of the shot, including frames 1162–1204. Separate geometry checks on the 65 probe frames found no COPLANAR or PROPVIS failures.

`python3 factory.py run 16 --until gates` stopped before the browser probes. The sandbox denied the local socket required by the tsx launcher (EPERM), and the approval request failed. The current `gates_report.md` predates the camera fix. A full factory gates pass remains unverified, including the pixel check for holes in the set.

