// FACTORY CHECKS (shorts-factory): every fault seen on the Yamaguchi video, caught before render. gates.ts runs them.
//   npx tsx --tsconfig src/videos/<id>/tsconfig.json src/engine/check/check_factory.ts          (direct run, with numbers)
// Hard (fail the gates):
//   TAKESTART  the location (stage.ts sceneOf, else the beat) changes on a frame that is not a camera cut
//              (a take started before / after its beat -> one frame of the previous room)
//   BEATSYNC   the stage jumps (a prop / fx value, a person appearing, vanishing or teleporting) within 10 frames of a cut
//              but not on it (motion timed in raw seconds while the scene switches on beat frames)
//   SEED       a moving or walking character without a fixed `seed` (blinks and glances re-roll every frame)
//   PACE       walking stride error over 15 %: mean ground speed vs pace x 0.61 m (one walk cycle) over a walking run
//   GAZESNAP   a head turns over GAZE_DEG in one frame (eye-line switched on one frame; use the gz() blend)
//   LIMBPOP    a hand (or carried basket) moves over 12 % of the frame height in one frame relative to the shoulders, or an
//              off-camera person's hand shows in the frame for 8 frames or fewer inside a take
//   CAPFACE    a face inside the caption band (0.62-0.76 of the height, under the caption's width) while a caption shows
//   PUFF       a recycled particle appears or vanishes above 30 % of its size (engine/look/particles registry)
// Warnings: SNAPMISS (a take starts within 0.2 s of a beat but not on it), PUFFLINT (a cyclic particle not in the registry)
// The browser probe (tools/probe_stills.mjs) adds VOID, COPLANAR and PROPVIS on rendered stills.
import * as fs from 'fs';
import * as path from 'path';
import * as THREE from 'three';
import {TOTAL, shotAt, SHOT_REAL} from '../core/clock';
import {stage, velocities} from '../core/staging';
import {camAt, applyCam, oldF, charPts, viewOf, ASPECT, CUTS, TAKES} from '../camera/camera';
import {computePose, type PersonP} from '../chars/rig';
import {WORDS, CAPS} from '@story/timeline';
import * as STORY from '@story/stage';
import {PARTICLES} from '../look/particles';
import '@story/set';   // registers the kit's particles

export type FIssue = {kind: string; f: number; key: string; msg: string};
/** LIMBPOP flick candidates: world points of the hand per frame, confirmed (visible?) by the browser probe in factory/gates.py */
export const FLICKS: {key: string; who: string; a: number; b: number; pts: Record<number, number[]>}[] = [];   // pts: hand xyz + head xyz + head radius
export const GAZE_DEG = 18, LIMB_FRAC = 0.12, PACE_ERR = 0.15, BAND: [number, number] = [0.62, 0.76], PUFF_FRAC = 0.3, SYNC_WIN = 10, LIMB_FLICK = 8;
const D2R = Math.PI / 180;
const sceneOf: ((f: number) => string) | undefined = (STORY as any).sceneOf;
const room = (f: number) => (sceneOf ? sceneOf(f) : shotAt(f).name);
const cutFrames = new Set(CUTS.map((t) => Math.ceil(t * 30 - 1e-6)));
const nearestCut = (fr: number) => { let b = 1e9; for (const c of cutFrames) if (Math.abs(c - fr) < Math.abs(b - fr)) b = c; return b; };
function capAt(t: number) {
  let ci = -1; for (let i = 0; i < CAPS.length; i++) if (WORDS[CAPS[i][0]][1] <= t) ci = i;
  if (ci < 0) return '';
  const [a, b] = CAPS[ci], end = WORDS[b][2] + 0.6, next = CAPS[ci + 1] ? WORDS[CAPS[ci + 1][0]][1] : 1e9;
  return t > Math.min(end, next) ? '' : WORDS.slice(a, b + 1).map((w) => w[0]).join(' ').replace(/["”“…]/g, '');
}
/** caption width in px @1080 (as timeline.py capw: Archivo Black ~46 px, Bengali base letters ~52 px, marks 0) */
const capw = (t: string) => { let w = 0; for (const ch of t) { if (ch === ' ') w += 20; else if (/\p{M}/u.test(ch)) w += 0; else if (ch >= 'ঀ' && ch <= '৿') w += 52; else w += 46; } return w; };
const flat = (o: unknown, pre = '', out: Record<string, number> = {}) => {
  if (typeof o === 'number') out[pre] = o;
  else if (typeof o === 'boolean') out[pre] = o ? 1 : 0;
  else if (typeof o === 'string') out[pre] = [...o].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 1e6, 7) + 1e7;   // a text change = a jump
  else if (Array.isArray(o)) o.forEach((x, i) => flat(x, `${pre}[${i}]`, out));
  else if (o && typeof o === 'object') for (const [k, x] of Object.entries(o)) flat(x, pre ? `${pre}.${k}` : k, out);
  return out;
};
const headTurnDeg = (turn: number) => Math.asin(Math.max(-1, Math.min(1, turn))) / D2R;

type P = {who: string; p: THREE.Vector3; c: PersonP; inView: boolean; partly: boolean; view: string; turn: number; hd: number;
  hand: [number, number][]; handW: [number, number, number][]; headW: [number, number, number, number]; sh: [number, number]; face?: {y0: number; y1: number; x0: number; x1: number}};
type Fr = {fr: number; take: string; room: string; fx: Record<string, number>; people: Map<string, P>; cap: string};

/** largest value each check measured (for tuning thresholds on a known-good story) */
export const STATS = {gaze: 0, limb: 0, pace: 0, capface: 0};
export function factoryChecks(): FIssue[] {
  const out: FIssue[] = [], add = (kind: string, f: number, key: string, msg: string) => out.push({kind, f, key, msg});
  const cam = new THREE.PerspectiveCamera(40, ASPECT, 0.05, 80);
  const F: Fr[] = [];
  const toS = (v: THREE.Vector3): [number, number] => { const n = v.clone().project(cam); return [n.x, n.y]; };
  for (let fr = 0; fr < TOTAL; fr++) {
    const rt = fr / 30, f = oldF(rt), c = camAt(rt); applyCam(cam, c);
    const st = stage(f), vel = velocities(f, st), seen = new Map<string, number>(), people = new Map<string, P>();
    st.people.forEach((p, i) => {
      const n = (seen.get(p.who) ?? 0) + 1; seen.set(p.who, n);
      if (p.bg && Math.abs(p.p[0] - c.p.x) > 32) return;
      const q = charPts(p, f, c.p, vel[i]), {view, dir} = viewOf(p, c.p, vel[i]), pose = computePose(p, f, view as any, dir, c.p);
      const hp = q.head.clone().project(cam), inView = hp.z < 1 && Math.abs(hp.x) < 1.05 && Math.abs(hp.y) < 1.05, partly = hp.z < 1 && Math.abs(hp.x) < 1.25 && Math.abs(hp.y) < 1.15;
      const top = q.top.clone().project(cam), chin = q.chin.clone().project(cam), cl = q.cheekL.clone().project(cam), cr = q.cheekR.clone().project(cam);
      const face = hp.z < 1 ? {y0: (1 - top.y) / 2, y1: (1 - chin.y) / 2, x0: (Math.min(cl.x, cr.x) + 1) / 2, x1: (Math.max(cl.x, cr.x) + 1) / 2} : undefined;
      const hands: [number, number][] = [toS(q.handL), toS(q.handR)]; if (q.basket) hands.push(toS(q.basket));
      people.set(`${p.who}#${n}`, {who: p.who, p: new THREE.Vector3(...p.p), c: p, inView, partly, view, turn: view === 'side' ? 0 : pose.turn, hd: pose.hd, hand: hands, handW: [q.handL, q.handR, ...(q.basket ? [q.basket] : [])].map((v) => [+v.x.toFixed(3), +v.y.toFixed(3), +v.z.toFixed(3)] as [number, number, number]), headW: [+q.head.x.toFixed(3), +q.head.y.toFixed(3), +q.head.z.toFixed(3), +Math.max(q.head.distanceTo(q.cheekL), q.head.distanceTo(q.cheekR), q.head.distanceTo(q.top), q.head.distanceTo(q.chin)).toFixed(3)], sh: toS(q.shoulders), face});
    });
    F.push({fr, take: c.shot, room: room(f), fx: flat((st as any).fx ?? {}), people, cap: capAt(rt)});
  }
  const isCut = (fr: number) => cutFrames.has(fr);

  // ---- TAKESTART: every location change is a camera cut, on the same frame ----
  if (!sceneOf) add('SCENEOF', 0, 'stage', 'stage.ts does not export sceneOf(f): TAKESTART falls back to beats (every beat change must then be a cut)');
  for (let i = 1; i < F.length; i++) if (F[i].room !== F[i - 1].room && !isCut(i)) {
    const nc = nearestCut(i);
    add('TAKESTART', i, `${F[i - 1].room}>${F[i].room}`, `location changes ${F[i - 1].room} -> ${F[i].room} at frame ${i} but the camera cut is at frame ${nc} (${nc - i > 0 ? '+' : ''}${nc - i}): ${nc < i ? `frames ${nc}-${i - 1} show the new take in the old room` : `frames ${i}-${nc - 1} show the old take in the new room`}`);
  }
  for (const t of TAKES) { const at = t.keys[0].at, b = Object.entries(SHOT_REAL).find(([, s]) => Math.abs(s - at) < 0.2 && Math.abs(s - at) > 1e-6);
    if (b) add('SNAPMISS', Math.round(at * 30), t.name, `take '${t.name}' starts at ${at.toFixed(3)} s, ${((at - b[1]) * 1000).toFixed(0)} ms from beat '${b[0]}' (${b[1]} s): it does not snap to the beat frame`); }

  // ---- BEATSYNC: stage discontinuities near (but not on) a cut ----
  for (let i = 1; i < F.length; i++) {
    if (isCut(i)) continue;
    const nc = nearestCut(i); if (Math.abs(nc - i) > SYNC_WIN) continue;
    const A = F[i - 1], B = F[i], why: string[] = [];
    const keys = new Set([...Object.keys(A.fx), ...Object.keys(B.fx)]);
    for (const k of keys) {
      const a = A.fx[k], b = B.fx[k];
      if (a === undefined || b === undefined) { why.push(`fx.${k} ${a === undefined ? 'appears' : 'disappears'}`); continue; }
      const d = Math.abs(b - a); if (d < 1e-9) continue;
      const nb: number[] = []; for (let j = Math.max(1, i - 4); j <= Math.min(F.length - 1, i + 4); j++) if (j !== i) { const x = F[j].fx[k], y = F[j - 1].fx[k]; if (x !== undefined && y !== undefined) nb.push(Math.abs(x - y)); }
      nb.sort((x, y) => x - y); const med = nb.length ? nb[nb.length >> 1] : 0;
      if (d > 0.5 && d > 5 * med + 0.2) why.push(`fx.${k} jumps ${a.toFixed(2)} -> ${b.toFixed(2)}`);
    }
    for (const [id, b] of B.people) { const a = A.people.get(id);
      if (!a) { if (b.inView) why.push(`${id} appears`); continue; }
      const d = a.p.distanceTo(b.p);
      if ((a.inView || b.inView) && d > 0.3) {   // a jump, not fast motion: much bigger than the same person's motion around it
        const nb: number[] = []; for (let j = Math.max(1, i - 4); j <= Math.min(F.length - 1, i + 4); j++) if (j !== i) { const x = F[j].people.get(id), y = F[j - 1].people.get(id); if (x && y) nb.push(x.p.distanceTo(y.p)); }
        nb.sort((x, y) => x - y); const med = nb.length ? nb[nb.length >> 1] : 0;
        if (d > 4 * med + 0.1) why.push(`${id} jumps ${d.toFixed(2)} m`); } }
    for (const [id, a] of A.people) if (!B.people.has(id) && a.inView) why.push(`${id} vanishes`);
    if (why.length) add('BEATSYNC', i, `cut@${nc}`, `${why.slice(0, 3).join(', ')} at frame ${i}, ${i - nc > 0 ? '+' : ''}${i - nc} frames from the cut at ${nc}: time it from S(beat) so it switches on the cut frame`);
  }

  // ---- SEED: moving / walking characters need a fixed seed ----
  const seedDone = new Set<string>();
  for (let i = 1; i < F.length; i++) {
    if (isCut(i)) continue;
    for (const [id, b] of F[i].people) { const a = F[i - 1].people.get(id); if (!a) continue;
      const moving = a.p.distanceTo(b.p) > 1e-4 || b.c.act === 'walk';
      const key = `${id}@${F[i].take}`;
      if (moving && b.c.seed === undefined && !seedDone.has(key)) { seedDone.add(key); add('SEED', i, id, `${id} moves (${b.c.act}) without a fixed seed: its blinks and glances re-roll every frame`); } }
  }

  // ---- PACE: stride error per walking run (mean speed vs pace x 0.61 m) ----
  type Run = {id: string; a: number; b: number; d: number; pace: number; inView: boolean};
  const runs: Run[] = [], open = new Map<string, Run>();
  for (let i = 1; i < F.length; i++) {
    const cut = isCut(i);
    for (const [id, b] of F[i].people) {
      const a = F[i - 1].people.get(id), walking = b.c.act === 'walk' && !b.c.inCar && (b.c.k ?? 1) >= 0.99 && a && !cut && a.c.act === 'walk';
      const r = open.get(id);
      if (walking && a) {
        const d = Math.hypot(b.p.x - a.p.x, b.p.z - a.p.z);
        if (r && r.b === i - 1 && Math.abs(r.pace - (b.c.pace ?? 1.45)) < 1e-9) { r.b = i; r.d += d; r.inView ||= b.inView; }
        else { if (r) runs.push(r); open.set(id, {id, a: i, b: i, d, pace: b.c.pace ?? 1.45, inView: b.inView}); }
      }
    }
  }
  runs.push(...open.values());
  for (const r of runs) { const n = r.b - r.a + 1; if (n < 10 || !r.inView) continue;
    const v = r.d / n * 30, ve = r.pace * 0.61, err = v > 0.02 ? Math.abs(ve - v) / v : 9;
    STATS.pace = Math.max(STATS.pace, err);
    if (err > PACE_ERR) add('PACE', r.a, r.id, `${r.id} walks ${v.toFixed(2)} m/s over frames ${r.a}-${r.b} with pace ${r.pace} (${ve.toFixed(2)} m/s): stride error ${(err * 100).toFixed(0)} % - set pace = speed / 0.61 = ${(v / 0.61).toFixed(2)}`); }

  // ---- GAZESNAP + LIMBPOP: per-frame head turn and hand motion of people in view ----
  const H = 1 / ASPECT;   // frame height in units of frame width
  for (let i = 1; i < F.length; i++) {
    if (isCut(i)) continue;
    for (const [id, b] of F[i].people) { const a = F[i - 1].people.get(id); if (!a) continue;   // LIMBPOP also looks at people out of view: an off-camera arm can flick into the frame
      if ((a.inView || b.inView) && a.view === b.view && a.view !== 'side') {
        const dy = Math.abs(headTurnDeg(b.turn) - headTurnDeg(a.turn)), dr = Math.abs(b.hd - a.hd) / D2R;
        STATS.gaze = Math.max(STATS.gaze, dy, dr);
        if (Math.max(dy, dr) > GAZE_DEG) add('GAZESNAP', i, id, `${id}'s head turns ${dy.toFixed(1)} deg (roll ${dr.toFixed(1)} deg) in one frame - blend the eye-line with gz()`);
      }
      if (i + 1 < F.length && !isCut(i + 1)) { const c = F[i + 1].people.get(id);
        if (c) b.hand.forEach((h, k) => { const g = a.hand[k], n = c.hand[k]; if (!g || !n) return;
          const inF = (q: [number, number]) => Math.abs(q[0]) <= 1.1 && Math.abs(q[1]) <= 1.1;
          if (!inF(h) && !inF(g) && !inF(n)) return;
          // hand relative to the shoulders, in frame heights: a pop goes out and comes straight back (one-frame spike)
          const rel = (q: [number, number], s_: [number, number]): [number, number] => [(q[0] - s_[0]) / 2 / H, (q[1] - s_[1]) / 2];
          const A_ = rel(g, a.sh), B_ = rel(h, b.sh), C_ = rel(n, c.sh);
          const d1: [number, number] = [B_[0] - A_[0], B_[1] - A_[1]], d2: [number, number] = [C_[0] - B_[0], C_[1] - B_[1]];
          const m1 = Math.hypot(...d1), m2 = Math.hypot(...d2), back = d1[0] * d2[0] + d1[1] * d2[1] < 0;
          STATS.limb = Math.max(STATS.limb, back ? Math.min(m1, m2) : 0);
          if (back && Math.min(m1, m2) > LIMB_FRAC) add('LIMBPOP', i, `${id}.${['handL', 'handR', 'basket'][k]}`, `${id} ${['left hand', 'right hand', 'basket'][k]} pops ${(m1 * 100).toFixed(0)} % of the frame height out and ${(m2 * 100).toFixed(0)} % back in one frame`); }); }
    }
  }

  // ---- LIMBPOP (b): an off-camera person's hand shows in the frame for only a few frames inside a take (a disembodied arm flick) ----
  { const open = new Map<string, number>();
    const inF = (q: [number, number]) => Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1;
    // a candidate only: the model has no set geometry, so the probe checks the hand is not hidden (by a desk, a bench, a crowd)
    const close = (key: string, a: number, i: number) => { const n = i - a, [id, part] = key.split('/'), k = ['left hand', 'right hand', 'basket'].indexOf(part);
      if (n > LIMB_FLICK) return;
      const pts: Record<number, number[]> = {}; for (let j = a; j < i; j++) { const q = F[j].people.get(id)!; pts[j] = [...q.handW[k], ...q.headW]; }
      FLICKS.push({key, who: F[a].people.get(id)!.who, a, b: i - 1, pts}); };
    for (let i = 0; i < F.length; i++) {
      const cut = i === 0 || isCut(i), now = new Set<string>();
      if (cut) open.clear();   // a run that touches a cut is a framing choice, not a flick
      for (const [id, b] of F[i].people) b.hand.forEach((h, k) => { if (b.partly || !inF(h)) return;   /* partly: some of the head shows, so the arm has a body */ const key = `${id}/${['left hand', 'right hand', 'basket'][k]}`; now.add(key);
        if (!open.has(key)) open.set(key, cut ? -1 : i); });
      for (const [key, a] of [...open]) if (!now.has(key)) { if (a >= 0) close(key, a, i); open.delete(key); }
      if (i + 1 < F.length && isCut(i + 1)) open.clear();
    } }

  // ---- CAPFACE: faces inside the caption band while a caption shows ----
  const capRuns = new Map<string, number[]>();
  for (let i = 0; i < F.length; i++) {
    const t = F[i].cap; if (!t) continue;
    const hw = Math.min(0.46, capw(t) / 2 / 1080 + 0.02);
    for (const [id, p] of F[i].people) { const q = p.face; if (!q || !p.inView) continue;
      const fh = q.y1 - q.y0; if (fh < 0.02) continue;
      const oy = Math.max(0, Math.min(q.y1, BAND[1]) - Math.max(q.y0, BAND[0])), ox = Math.max(0, Math.min(q.x1, 0.5 + hw) - Math.max(q.x0, 0.5 - hw));
      if (oy / fh >= 0.3 && ox > 0) { const k = `${id}|${F[i].take}`; if (!capRuns.has(k)) capRuns.set(k, []); capRuns.get(k)!.push(i); } }
  }
  for (const [k, fs_] of capRuns) { let s = 0; for (let j = 1; j <= fs_.length; j++) if (j === fs_.length || fs_[j] !== fs_[j - 1] + 1) { const n = j - s;
    if (n >= 3) add('CAPFACE', fs_[s], k.split('|')[0], `${k.split('|')[0]}'s face sits in the caption band (0.62-0.76 of the height) for ${n} frames (${fs_[s]}-${fs_[j - 1]}) - reframe with sy`); s = j; } }

  // ---- PUFF: registered recycled particles fade in and out ----
  for (const [name, fn] of Object.entries(PARTICLES)) {
    let mx = 0; for (let k = 0; k <= 200; k++) mx = Math.max(mx, Math.abs(fn(k / 200 * 0.999999)));
    const s0 = Math.abs(fn(0)) / (mx || 1), s1 = Math.abs(fn(0.999999)) / (mx || 1);
    if (s0 > PUFF_FRAC || s1 > PUFF_FRAC) add('PUFF', 0, name, `particle '${name}' ${s0 > PUFF_FRAC ? `appears at ${(s0 * 100).toFixed(0)} %` : ''}${s0 > PUFF_FRAC && s1 > PUFF_FRAC ? ' and ' : ''}${s1 > PUFF_FRAC ? `vanishes at ${(s1 * 100).toFixed(0)} %` : ''} of its size - fade it with puffEnv`);
  }
  try {   // source lint: cyclic particles in the kits / story the set uses that do not go through the registry
    const setSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/videos', process.env.SF_STORY ?? '', 'set.tsx'), 'utf8');
    const files = [...setSrc.matchAll(/from '([^']+)'/g)].map((m) => m[1]).filter((m) => m.startsWith('.'))
      .map((m) => path.resolve(process.cwd(), 'src/videos', process.env.SF_STORY ?? '', m) + '.tsx').filter((p) => fs.existsSync(p));
    for (const fl of files) fs.readFileSync(fl, 'utf8').split('\n').forEach((ln, n) => {
      if (/%\s*1\)/.test(ln) && /<mesh/.test(ln) && !/puffEnv|_PUFF|particle\(/.test(ln) && /scale=\{[^}]*u\b/.test(ln))
        add('PUFFLINT', 0, `${path.basename(fl)}:${n + 1}`, 'a recycled particle scales with its cycle phase without the particles registry'); });
  } catch { /* no set.tsx path: skip the lint */ }
  return out;
}

if (process.argv[1]?.includes('check_factory')) {
  const l = factoryChecks(); for (const i of l) console.log(i.kind.padEnd(10), `f${i.f}`.padEnd(6), i.key.padEnd(22), i.msg);
  console.log(`\n${l.length} factory issues · max head turn ${STATS.gaze.toFixed(1)} deg/frame · max hand pop ${(STATS.limb * 100).toFixed(1)} % · max stride error ${(STATS.pace * 100).toFixed(0)} %`);
}
