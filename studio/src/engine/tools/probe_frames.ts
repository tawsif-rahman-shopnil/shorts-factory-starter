// ENGINE tool (shorts-factory): the frames the browser probe and the stills review look at.
//   every beat's first, middle and last frame; the first frame of every take; three frames of every key that frames a prop.
//   npx tsx --tsconfig src/videos/<id>/tsconfig.json src/engine/tools/probe_frames.ts <out.json>
import * as fs from 'fs';
import {TOTAL, SH} from '../core/clock';
import {TAKES, CUTS, setupAt} from '../camera/camera';
const why = new Map<number, string[]>();
const add = (f: number, w: string) => { f = Math.max(0, Math.min(TOTAL - 1, Math.round(f))); if (!why.has(f)) why.set(f, []); why.get(f)!.push(w); };
SH.forEach(([name, a], i) => { const b = (i + 1 < SH.length ? SH[i + 1][1] : TOTAL) - 1; add(a, `${name} first`); add((a + b) / 2, `${name} middle`); add(b, `${name} last`); });
CUTS.forEach((t) => add(Math.ceil(t * 30 - 1e-6), 'take start'));
// prop keys: sample the hold of every key whose subjects include a prop
let last = '';
for (let fr = 0; fr < TOTAL; fr++) { const s = setupAt(fr / 30), k = `${s.shot}${s.k}`;
  if (k !== last && !s.moving && s.s.sub.some((x) => x.startsWith('prop:'))) { const a = Math.ceil(s.t0 * 30), b = Math.min(TOTAL - 1, Math.floor(s.t1 * 30) - 1), props = s.s.sub.filter((x) => x.startsWith('prop:')).join(' ');
    for (const f of [Math.max(a, fr), (Math.max(a, fr) + b) / 2, b]) add(f, `${s.shot}#${s.k} hold ${props}`); }
  if (!s.moving) last = k; }
const frames = [...why.keys()].sort((a, b) => a - b);
fs.writeFileSync(process.argv[2], JSON.stringify({total: TOTAL, frames, why: Object.fromEntries(frames.map((f) => [f, why.get(f)]))}));
console.log(`probe_frames: ${frames.length} frames (${SH.length} beats, ${TAKES.length} takes) -> ${process.argv[2]}`);
