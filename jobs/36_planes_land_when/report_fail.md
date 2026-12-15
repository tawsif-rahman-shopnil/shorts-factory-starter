## 2026-12-13 08:19 - plan failed

```
headless plan run failed (exit 1): You've hit your 5-hour limit · resets 12pm (Asia/Dhaka)
```

## 2026-12-15 06:21 - gates failed

```
11 hard gate failures (CAMIN, OCCL) - see jobs/36_planes_land_when/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-15 06:23 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/19498.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/19498.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

### Job 36 build repair and verification

Raised the camera elevation for the pilot row from −4° to 1° in `takes.ts`. The camera now clears the desk by at least 33 cm. The build passed for all 1,868 frames.

`python3 factory.py run 36 --until gates` stopped before the browser probes because the sandbox blocked the local `tsx` socket. The approval request for an unrestricted retry failed. The current `gates_report.md` still describes the earlier build. Its original probe files are preserved in `work/36_planes_land_when/gates_failed_20261215_062143_956461/`.

Running the engine’s `gates.ts` directly in Node returned zero hard failures, zero waivers and 29 warnings. Frame-by-frame framing checks found no camera collisions or occlusions. An independent geometry check of the checklist found the pilot row fully visible and unsplit across its 34 frames, with no overlapping faces closer than 5 mm or frame corners beyond the backdrop. The full browser checks remain unverified.

The TypeScript warnings were SIZE at frames 334–344, 426–436 and 1200–1228, CAPFLASH at 797 and CAPWIDE at 1690.

