## 2026-12-13 08:19 - plan failed

```
headless plan run failed (exit 1): You've hit your 5-hour limit · resets 12pm (Asia/Dhaka)
```

## 2026-12-15 04:57 - gates failed

```
7 hard gate failures (PROPVIS) - see jobs/34_mosquitoes_find_dark/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-15 05:00 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/5091.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/5091.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## Job 34 build follow-up

The factory's browser check is pending. The sandbox denied the local tsx socket (EPERM) and the request to run outside the sandbox returned `approval request failed`. The existing gates_report.md describes the previous leg positions. The previous probe files are preserved in `work/34_mosquitoes_find_dark/gates-before-foreleg-fix/`.

After lowering the forelegs, the studio's TypeScript gates ran directly with zero hard failures and CAPWIDE warnings at frames 0, 437, 840 and 1880. A local Three.js check reproduced the original visibility readings on all 158 sampled frames. The revised eye and profile were fully visible and unsplit on frames 1162, 1165, 1184, 1206, 1237, 1242 and 1247. The full browser probe still requires `python3 factory.py run 34 --until gates` with local IPC available.

