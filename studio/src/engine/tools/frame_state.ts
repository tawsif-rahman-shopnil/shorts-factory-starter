// ENGINE tool (shorts-factory): one hash per frame of everything the frame shows that the STORY controls - camera pose,
// every character's pose / position / gaze, the kit fx (props), the caption text, the flash and the beat.
// Set files (engine, set.tsx, look.ts) are hashed separately by the factory: a change there re-renders the whole job.
//   npx tsx --tsconfig src/videos/<id>/tsconfig.json src/engine/tools/frame_state.ts <out.json>
import * as fs from 'fs';
import {createHash} from 'crypto';
import {TOTAL, shotAt} from '../core/clock';
import {stage} from '../core/staging';
import {camAt, oldF, flashAt} from '../camera/camera';
import {WORDS, CAPS} from '@story/timeline';

const r4 = (x: number) => Math.round(x * 1e4) / 1e4;
const round = (v: unknown): unknown => typeof v === 'number' ? r4(v) : Array.isArray(v) ? v.map(round)
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v as Record<string, unknown>).filter(([, x]) => typeof x !== 'function').map(([k, x]) => [k, round(x)])) : v;
const capIdx = (t: number) => {   // the same rule as Video.tsx Caption
  let ci = -1; for (let i = 0; i < CAPS.length; i++) if (WORDS[CAPS[i][0]][1] <= t + 1 / 60) ci = i;
  if (ci < 0) return -1;
  const [, b] = CAPS[ci], end = WORDS[b][2] + 0.6, next = CAPS[ci + 1] ? WORDS[CAPS[ci + 1][0]][1] : 1e9;
  return t > Math.min(end, next) ? -1 : ci;
};
const capAt = (t: number) => {
  const ci = capIdx(t); if (ci < 0) return '';
  const [a, b] = CAPS[ci], end = WORDS[b][2] + 0.6, next = CAPS[ci + 1] ? WORDS[CAPS[ci + 1][0]][1] : 1e9;
  return t > Math.min(end, next) ? '' : WORDS.slice(a, b + 1).map((w) => w[0]).join(' ');
};
const out: string[] = [], caps: number[] = [], cams: number[][] = [], flash: number[] = [];
for (let fr = 0; fr < TOTAL; fr++) {
  const rt = fr / 30, f = oldF(rt), c = camAt(rt), st = stage(f);
  const cam = {p: c.p.toArray(), l: c.l.toArray(), fov: c.fov, roll: c.roll, yaw: c.yaw, pitch: c.pitch, blur: c.blur, focus: c.focus, cInf: c.cInf};
  const s = JSON.stringify(round({fr, beat: shotAt(f).name, cam, st, cap: capAt(rt), flash: flashAt(rt)}));
  out.push(createHash('md5').update(s).digest('hex').slice(0, 16)); caps.push(capIdx(rt));
  cams.push([...c.p.toArray(), ...c.l.toArray(), c.fov].map((v) => Math.round(v * 1000) / 1000)); flash.push(Math.round(flashAt(rt) * 1000) / 1000);
}
fs.writeFileSync(process.argv[2], JSON.stringify({total: TOTAL, frames: out, caps, cams, flash}));   // caps: the caption index each frame shows (-1 none); cams: camera [p, look-at, fov]; flash: white flash 0-1
console.log(`frame_state: ${TOTAL} frames -> ${process.argv[2]}`);
