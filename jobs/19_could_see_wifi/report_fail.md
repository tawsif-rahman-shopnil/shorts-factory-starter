## 2026-12-13 08:19 - plan failed

```
headless plan run failed (exit 1): You've hit your 5-hour limit · resets 12pm (Asia/Dhaka)
```

## 2026-12-14 20:31 - gates failed

```
6 hard gate failures (COPLANAR) - see jobs/19_could_see_wifi/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 20:32 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/37763.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/37763.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

The sandbox blocked the local socket required by `tsx`, and the request to run outside the sandbox failed. The browser checks did not run. The existing `gates_report.md` covers the earlier build.

The TypeScript checks passed in process. The scene probe reproduced all six wheel overlaps at the old spacing and found none with 8 mm clearance. In-memory checks passed for all 97 probe frames and all 369 street frames. The remaining caption warnings are CAPFLASH at frame 1618 and CAPWIDE at frame 1658. The factory still needs a full gates run.

