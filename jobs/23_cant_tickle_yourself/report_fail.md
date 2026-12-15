## 2026-12-13 08:19 - plan failed

```
headless plan run failed (exit 1): You've hit your 5-hour limit · resets 12pm (Asia/Dhaka)
```

## 2026-12-14 22:48 - gates failed

```
49 hard gate failures (COPLANAR) - see jobs/23_cant_tickle_yourself/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 22:49 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/55149.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/55149.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

### Verification after the window and axle repair

The build passed. The sandbox denied the local socket required by `tsx`, and the request to rerun outside the sandbox failed. The factory stopped before the browser probe. The 49 failures in `gates_report.md` describe the earlier geometry. The earlier probe files are preserved in `work/23_cant_tickle_yourself/gates-before-window-and-axle-fix/`.

Running `gates.ts` directly through Node passed with zero warnings or waivers. The in-memory Three.js probe matched the earlier browser results on all 123 sampled frames, including all 49 overlaps. With the repaired geometry, it found zero overlaps across 1,668 frames. All 642 held prop samples were fully visible and unsplit. The wall and floor covered every camera view in a geometric check. The factory browser run, including the pixel check for empty background, remains unverified.

