## 2026-12-13 08:19 - plan failed

```
headless plan run failed (exit 1): You've hit your 5-hour limit · resets 12pm (Asia/Dhaka)
```

## 2026-12-14 19:16 - gates failed

```
8 hard gate failures (COPLANAR, OCCL) - see jobs/17_every_human_jumped/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 19:19 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/28369.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/28369.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

The sandbox blocked the local socket used by `tsx`, and the request to run `python3 factory.py run 17 --until gates` outside it failed. The browser checks could not run. The existing `gates_report.md` predates the fixes.

After the camera, buckle and arrow edits, a direct local run of `gates.ts` found 0 hard failures, 0 waivers and 664 warnings. The studio’s geometry checks found no coplanar faces on the 79 original samples or across the 261 frames of `gather` and `push`. All sampled hero props were unsplit and at least 96% visible. The earlier probe files are preserved in `work/17_every_human_jumped/gates-before-build-fix/`.

