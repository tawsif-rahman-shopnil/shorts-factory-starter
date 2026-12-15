## 2026-12-13 08:19 - plan failed

```
headless plan run failed (exit 1): You've hit your 5-hour limit · resets 12pm (Asia/Dhaka)
```

## 2026-12-15 07:40 - gates failed

```
gates.ts did not run:
node:net:2306
      const error = new UVExceptionWithHostPort(rval, 'listen', address, port);
                    ^

Error: listen EPERM: operation not permitted /var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/32699.pipe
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
  address: '/var/folders/n1/zkpzqxss0gq0k2gfl1jdy70r0000gn/T/tsx-501/32699.pipe',
  port: -1
}

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-15 — stills review blocked

I reviewed all 26 images on sheet `dc0ab6fe596e4481a4abb4b3a7ac2aac`. The cook's hair crossed the right edge at frame 1601. The sink view also cropped the tip at 1096, and the heat curl reached the edge at 110. I adjusted the camera framing in this story's `takes.ts` and preserved the original sheet, previews and camera settings in `work/38_fridge_makes_things/before-stills-dc0ab6fe/`.

`python3 factory.py run 38 --until stills` exited 1 at gates. The sandbox blocked the tsx IPC socket with `EPERM`. The TypeScript checks passed in-process with 0 hard failures, 0 warnings and 0 waivers. At 540 px width the revised camera projects the hair tips about 25 px and 21 px inside the right edge at frames 1096 and 1601 before outlines, and the curl stays over 22 px inside through frames 96–141.

Remotion could not launch headless Chromium for the updated previews. The sandbox denied the local socket bind and Mach port registration. Both permission requests returned `approval request failed`. The browser checks and a fresh visual review remain pending. The existing sheet predates the framing changes and has no approval.

