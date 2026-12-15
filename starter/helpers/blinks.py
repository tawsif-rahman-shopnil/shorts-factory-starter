#!/usr/bin/env python3
"""Flicker finder: frames where an 8x8 screen cell jumps for one frame and comes straight back.
usage: blinks.py video.mp4 [--flash 12.30,46.77] [--min 4]
  --flash  times in seconds of intended flashes to skip (white-outs, lightning)
  --min    report cells with at least this many events (default 4)
Prints (row, col) of the cell (1-8, top-left = 1,1), the event count and the frame numbers."""
import subprocess, sys, numpy as np
args = sys.argv[1:]; flashes, mn = [], 4
if '--flash' in args: i = args.index('--flash'); flashes = [float(t) for t in args[i + 1].split(',') if t]; del args[i:i + 2]
if '--min' in args: i = args.index('--min'); mn = int(args[i + 1]); del args[i:i + 2]
src = args[0]; fps = 30; W, H = 72, 128
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', src, '-vf', f'fps={fps},scale={W}:{H}', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], stdout=subprocess.PIPE)
fr = []
while True:
    b = p.stdout.read(W * H)
    if len(b) < W * H: break
    fr.append(np.frombuffer(b, np.uint8).astype(np.float32).reshape(H, W))
F = np.array(fr); nF = len(F); G = F.reshape(nF, 8, H // 8, 8, W // 8).mean(axis=(2, 4)); D = np.abs(np.diff(F, axis=0)).mean(axis=(1, 2))
cut = np.zeros(nF, bool); cut[1:] = D > 28
near = lambda i: any(abs(i / fps - t) < 0.2 for t in flashes)
ev = {}
for i in range(1, nF - 1):
    if cut[i] or cut[i + 1] or near(i): continue
    a_, b_, c_ = G[i - 1], G[i], G[i + 1]
    m = (np.abs(b_ - a_) > 10) & (np.abs(b_ - c_) > 10) & (np.abs(c_ - a_) < 3) & (np.sign(b_ - a_) == np.sign(b_ - c_))
    if m.sum() > 16: continue
    for (r, c) in zip(*np.nonzero(m)): ev.setdefault((int(r) + 1, int(c) + 1), []).append(i)
for k, v in sorted(ev.items(), key=lambda kv: -len(kv[1])):
    if len(v) >= mn: print(k, len(v), v)
