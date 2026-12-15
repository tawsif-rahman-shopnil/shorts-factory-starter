## 2026-12-13 08:18 - plan failed

```
headless plan run failed (exit 1): You've hit your 5-hour limit · resets 12pm (Asia/Dhaka)
```

## 2026-12-14 13:39 - plan failed

```
Google Antigravity failed during plan (exit 3): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h16m1s.
```

## 2026-12-14 16:23 - gates failed

```
5 hard gate failures (COPLANAR) - see jobs/12_jumped_into_tunnel/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-14 16:24 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/4074.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/4074.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

### Verification after the ledge fix

The build passed for all 2,024 frames. Both tunnel rims now project 18 mm beyond the shaft wall. The sandbox blocked the local tsx socket with EPERM and automatic approval failed, so `python3 factory.py run 12 --until gates` stopped before the browser probe. The current `gates_report.md` describes the earlier geometry. Its probe files remain in `work/12_jumped_into_tunnel/gates-before-rim-fix/`.

Running the TypeScript checks directly in Node found zero hard failures and three CAPWIDE warnings at frames 719, 828 and 1272. The engine's geometry checks reproduced the five overlaps at frames 497, 556, 615, 616 and 667 on the old geometry. With the fix they found no overlaps in all 989 shaft and far-rim frames. The dial was fully visible and unsplit throughout its holds. All camera corners intersected the sky. The full browser check, including the pixel test for gaps, remains pending.

