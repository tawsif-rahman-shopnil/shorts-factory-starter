## 2026-12-13 08:19 - plan failed

```
headless plan run failed (exit 1): You've hit your 5-hour limit · resets 12pm (Asia/Dhaka)
```

## 2026-12-15 08:39 - gates failed

```
5 hard gate failures (CAMJUMP, VOID) - see jobs/40_100_000_tonne/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-15 08:42 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/40850.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/40850.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

### Job 40 build verification

The sandbox blocked the local `tsx` pipe and the request for approval failed. The factory could not run the browser probes, so `gates_report.md` still describes the previous build. Its probe files are preserved in `work/40_100_000_tonne/gates-20261215-084217-572708/`.

The TypeScript gates ran directly in Node with zero hard failures and one CAPWIDE warning for caption 7 at frame 314. A separate geometry check found no uncovered frames, split props or coplanar conflicts across 2,115 frames after the fixes. Held props were at least 90% visible. The new water surface projects over all 6,370 blank pixels in the previous probes at frames 0, 2 and 3. The full factory gates still need a successful run.

