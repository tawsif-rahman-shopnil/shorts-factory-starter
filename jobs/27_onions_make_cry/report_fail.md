## 2026-12-13 08:19 - plan failed

```
headless plan run failed (exit 1): You've hit your 5-hour limit · resets 12pm (Asia/Dhaka)
```

## 2026-12-15 01:14 - gates failed

```
7 hard gate failures (PROPVIS) - see jobs/27_onions_make_cry/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-15 01:18 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/74578.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/74578.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

The sandbox blocked the local TSX socket, and the request to run the gate command outside it failed. The browser probe did not run, so `gates_report.md` still describes the previous build. The earlier probe files are preserved in `work/27_onions_make_cry/gates-before-prop-fix/`.

Direct local checks of the revised story passed. The TypeScript gates reported zero hard failures and two CAPWIDE warnings at frames 594 and 1157. The studio's visibility test reproduced all seven previous failures with the old prop positions. With the revised scene it measured 100% visibility and no splits on all eight fridge hold frames and all 49 cloth hold frames. The full runner still needs to verify the browser images.

