// STAGE - "02_17_year_old": who / what is where per frame. Identity timeline: frame f = voice time f / 30.
// Every motion is timed from S(beat) / w(beat, word) (BEATSYNC); every location change is a camera cut (sceneOf, TAKESTART).
// People are generic kit cartoons only: the girl = 'youngwoman', her father = 'aud3', the woodcutters = 'man' + 'rancher'.
import {TOTAL, shotAt, T, S} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {GS, CANOPY, WAKE, FIGHT, STREAM_Z, DESK, MAP, GIRL_M, BOAT, HUT, LOG, X_J, X_R, LINE_CUT, type V3} from './layout';
export {TOTAL, shotAt};

/** story fx (numbers only: a text fx would count as a jump for BEATSYNC) */
export type Fx = {
  plane: number; date: number; glow: number; bolt: number; brk: number;   // sky: plane shown, date card opacity, cloud lightning, bolt, breakup 0..1
  stream: number; alt: number; altK: number;                              // sky: falling cloud stream on, "3 KM" bar pop, its marker 0..1
  board: number; dark: number; lit: number;                               // "92" board: number pop, icons gone dark 0..1, the last one glowing
  seatX: number; seatY: number; seatZ: number; seatR: number;             // the airline seat (follows the girl while she sits in it)
  burst: number; rain: number; bugs: number; map: number; day10: number;  // canopy leaves, rain, insects, father's map steps 0-3, "DAY 10" card
};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: Fx};

const F = (s: number) => Math.round(s * 30);
/** frame at which word n of `word` in beat `shot` starts */
const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
const k01 = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a)));
const ease = (t: number) => t * t * (3 - 2 * t);
type Act = Parameters<typeof seq>[1];
type Gz = V3 | 'cam';
/** eye-lines: [frame, target] keys; a new target is turned to over `n` frames instead of snapping (GAZESNAP) */
const gz = (f: number, keys: [number, Gz][], n = 8): {gaze: Gz; gaze0?: Gz; gk?: number} => {
  let i = 0; while (i + 1 < keys.length && keys[i + 1][0] <= f) i++;
  const [k0, tg] = keys[i]; return i === 0 || f - k0 >= n ? {gaze: tg} : {gaze: tg, gaze0: keys[i - 1][1], gk: (f - k0) / n};
};
/** constant-speed walk between two points over frames a..b (then standing at the end point); speed in m/s for pace = speed / 0.61 */
const lin = (f: number, a: number, b: number, p0: V3, p1: V3): V3 => { const u = k01(f, a, b); return [p0[0] + (p1[0] - p0[0]) * u, 0, p0[2] + (p1[2] - p0[2]) * u]; };
const speed = (a: number, b: number, p0: V3, p1: V3) => Math.hypot(p1[0] - p0[0], p1[2] - p0[2]) / ((b - a) / 30);
/** quick lightning pulse (rise 2 frames, decay 8), max 0.4 so it never reads as a jump */
const pulse = (f: number, at: number[]) => { let v = 0; for (const a of at) { const d = f - a; if (d >= -2 && d < 0) v = Math.max(v, 0.2 * (d + 3) / 2); else if (d >= 0 && d < 14) v = Math.max(v, 0.4 * Math.exp(-d / 4)); } return v; };

const BEAT_SCENE: Record<string, string> = {storm: 'sky', bolt: 'sky', fall: 'sky', alone: 'sky', canopy: 'canopy', wake: 'jungle', hurt: 'jungle', n92: 'sky', fight: 'jungle',
  father: 'memory', advice: 'memory', stream: 'jungle', days: 'jungle', boat: 'river', rescue: 'river', line: 'sky'};
/** the location at frame f (TAKESTART: every location change is a camera cut) */
export const sceneOf = (f: number) => { const b = shotAt(f).name; return b === 'line' && f >= LINE_CUT - 0.5 ? 'jungle' : BEAT_SCENE[b]; };

// ---- walks (constant speed, pace = speed / 0.61: PACE) ----
const ST0: V3 = [X_J - 10, 0, STREAM_Z + 1.15], ST1: V3 = [X_J - 14.6, 0, STREAM_Z + 1.15];   // along the stream, downstream (-x)
const BK0: V3 = [X_R - 5.8, 0, -1.6], BK1: V3 = [X_R - 4.6, 0, -3.2];                         // onto the river bank
const WM0: V3 = [X_R + 8.0, 0, 2.4], WM1: V3 = [X_R + 4.3, 0, 1.6];                           // woodcutter 1
const WR0: V3 = [X_R + 8.6, 0, 0.9], WR1: V3 = [X_R + 4.9, 0, 0.5];                           // woodcutter 2
const GIRL_SEED = 17.3;

export function stage(f: number): Stage {
  const P: PersonP[] = [], b = shotAt(f).name, sc = sceneOf(f), extra: string[] = [];
  const fx: Fx = {plane: 0, date: 0, glow: 0, bolt: 0, brk: 0, stream: 0, alt: 0, altK: 0, board: 0, dark: 0, lit: 0,
    seatX: WAKE[0], seatY: 0, seatZ: WAKE[2], seatR: 0.25, burst: 0, rain: 0, bugs: 0, map: 0, day10: 0};
  const add = (who: PersonP['who'], p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who, p, ...seq(f, list), ...o});
  const seatAt = (p: V3, r = 0) => { fx.seatX = p[0]; fx.seatY = p[1]; fx.seatZ = p[2]; fx.seatR = r; };

  if (sc === 'sky') {
    if (b === 'storm' || b === 'bolt') {   // the plane in the storm; lightning; it breaks apart on "bhenge"
      fx.plane = 1;
      fx.date = b === 'storm' ? 1 - k01(f, w('storm', 'Peru-র') - 8, w('storm', 'Peru-র') + 4) : 0;
      fx.glow = pulse(f, b === 'storm' ? [F(1.1), F(3.3), F(4.6)] : [w('bolt', 'পড়ে…') + 2, w('bolt', 'মাঝ-আকাশেই') + 3]);
      if (b === 'bolt') { const a = S('bolt'); fx.bolt = f < a + 6 ? 1 : Math.max(0, 1 - (f - a - 6) / 10); fx.glow = Math.max(fx.glow, 0.4 * fx.bolt);
        fx.brk = ease(k01(f, w('bolt', 'ভেঙে') - 2, w('bolt', 'ভেঙে') + 22)); }
      seatAt(GS);
    } else if (b === 'n92') {   // the "92" board: the number pops, the icons go dark, one stays lit
      fx.board = k01(f, w('n92', '92') - 2, w('n92', '92') + 7);
      fx.dark = ease(k01(f, w('n92', 'জন।'), w('n92', 'বাঁচল') + 6));
      fx.lit = k01(f, w('n92', 'বাঁচল') - 2, w('n92', 'বাঁচল') + 8);
      seatAt(GS);
    } else {   // fall / alone / line (first half): strapped in her seat, falling through the storm (the clouds stream up past her)
      fx.stream = 1; seatAt(GS);
      if (b === 'fall') { fx.alt = k01(f, w('fall', '3') - 3, w('fall', '3') + 6); fx.altK = ease(k01(f, w('fall', 'কিলোমিটার'), w('fall', 'থাকে।') + 8)); }
      const list: Act = b === 'fall' ? [[S('fall'), 'idle', 'shock'], [w('fall', 'বাঁধা') - 2, 'slump', 'worried'], [w('fall', 'প্রায়') - 2, 'idle', 'shock']]
        : b === 'alone' ? [[S('alone'), 'slump', 'worried'], [w('alone', 'হাওয়া।') - 2, 'idle', 'closed']]
        : [[S('line'), 'idle', 'closed']];
      add('youngwoman', GS, list, {sit: true, seed: GIRL_SEED, ...gz(f, b === 'fall' ? [[0, [GS[0] + 1, GS[1] - 6, GS[2] + 2]], [w('fall', 'প্রায়'), 'cam']] : [[0, [GS[0] - 2, GS[1] - 4, GS[2] + 3]]])});
    }
  } else if (sc === 'canopy') {   // the seat drops onto the Amazon treetops (lands on "ghon"), leaves burst
    const a = S('canopy'), land = w('canopy', 'ঘন'), y = CANOPY[1] + 0.29 * Math.max(0, land - f);   // constant 0.29 m/frame (POP: < 0.3 m a frame), drops in from above the frame
    const p: V3 = [CANOPY[0], y, CANOPY[2]];
    add('youngwoman', p, [[a, 'idle', 'shock'], [land, 'slump', 'closed']], {sit: true, seed: GIRL_SEED, gaze: [p[0] + 1, p[1] - 3, p[2] + 2]});
    seatAt(p, 0.25); fx.burst = k01(f, land, land + 26);
  } else if (sc === 'jungle') {
    if (b === 'wake' || b === 'hurt') {   // the forest floor: she comes to in her seat - alive; collarbone, swollen eye, a lost shoe
      const list: Act = b === 'wake' ? [[S('wake'), 'slump', 'closed'], [w('wake', 'জ্ঞান'), 'slump', 'tired'], [w('wake', 'দেখল,') - 2, 'idle', 'surprised'], [w('wake', 'বেঁচে'), 'idle', 'happy']]
        : [[S('hurt'), 'cross', 'sad'], [w('hurt', 'চোখ') - 3, 'idle', 'wink'], [w('hurt', 'জুতো') - 4, 'slump', 'sad']];
      const keys: [number, Gz][] = b === 'wake' ? [[0, [WAKE[0] + 2.5, 0.6, WAKE[2] + 3]], [w('wake', 'দেখল,'), [WAKE[0] - 2, 1.8, WAKE[2] + 3]], [w('wake', 'বেঁচে'), 'cam']]
        : [[0, 'cam'], [w('hurt', 'জুতো') - 4, [WAKE[0] + 0.4, 0, WAKE[2] + 1.6]]];
      add('youngwoman', WAKE, list, {sit: true, seed: GIRL_SEED, ...gz(f, keys)});
      seatAt(WAKE, 0.25);
    } else if (b === 'fight') {   // she stands, small in the huge jungle: the real fight begins
      add('youngwoman', FIGHT, [[S('fight'), 'idle', 'worried'], [w('fight', 'আসল') - 2, 'proud', 'tired']], {seed: GIRL_SEED, ...gz(f, [[0, [FIGHT[0] - 6, 1.4, FIGHT[2] - 9]], [w('fight', 'আসল'), 'cam']])});
      seatAt(WAKE, 0.25);
    } else if (b === 'stream' || b === 'days') {   // she follows the stream downhill; insects, rain, hunger, day after day
      const a = S('stream'), stop = w('days', 'খিদে…'), p = lin(f, a, stop, ST0, ST1);
      add('youngwoman', p, [[a, 'walk', 'tired'], [stop, 'tired', 'sad'], [w('days', 'দিনের'), 'slump', 'tired']],
        {seed: GIRL_SEED, pace: speed(a, stop, ST0, ST1) / 0.61, ...gz(f, [[a, [p[0] - 4, 0.4, STREAM_Z]], [w('days', 'দিনের') + 6, 'cam']])});   // eyes down the stream, ahead of her
      if (b === 'days') { fx.bugs = k01(f, S('days') - 2, S('days') + 8); fx.rain = k01(f, w('days', 'বৃষ্টি,') - 3, w('days', 'বৃষ্টি,') + 9); }
      seatAt(WAKE, 0.25);
    } else {   // line (second half): she stands by the water - the line that saved her
      const p: V3 = [X_J - 15.2, 0, STREAM_Z + 1.25];
      add('youngwoman', p, [[LINE_CUT, 'idle', 'neutral'], [w('line', 'লাইন।') - 2, 'proud', 'happy']], {seed: GIRL_SEED, ...gz(f, [[0, [p[0] - 2, 0.2, STREAM_Z]], [w('line', 'বলা'), 'cam']])});
      seatAt(WAKE, 0.25);
    }
  } else if (sc === 'memory') {   // flashback: her father (a biologist) at his desk teaches her: find water, follow it down, find people
    extra.push('sepia');
    const DAD: V3 = [DESK[0], 0, DESK[2] - 0.74], GIRL = GIRL_M;
    const mapPt: V3 = [MAP[0], MAP[1], MAP[2] + 0.3];
    const dad: Act = b === 'father' ? [[S('father'), 'idle', 'happy'], [w('father', 'একটা') - 2, 'talk', 'happy']]
      : [[S('advice'), 'talk', 'neutral'], [w('advice', 'জল') - 4, 'point', 'neutral']];
    add('aud3', DAD, dad, {sit: true, seed: 5.5, talk: true, ...gz(f, b === 'father' ? [[0, [GIRL[0], 1.3, GIRL[2]]]] : [[0, [GIRL[0], 1.3, GIRL[2]]], [w('advice', 'জল') - 4, mapPt]])});
    add('youngwoman', GIRL, b === 'father' ? [[S('father'), 'idle', 'happy']] : [[S('advice'), 'idle', 'neutral'], [w('advice', 'পাওয়া') - 2, 'idle', 'surprised']],
      {seed: GIRL_SEED, ...gz(f, b === 'father' ? [[0, [DAD[0], 1.2, DAD[2]]]] : [[0, [DAD[0], 1.2, DAD[2]]], [w('advice', 'জল') + 4, mapPt], [w('advice', 'পাওয়া'), 'cam']])});
    fx.map = b === 'father' ? 0 : f < w('advice', 'জল') ? 0 : f < w('advice', 'নিচের') ? 1 : f < w('advice', 'নিচে') ? 2 : 3;
  } else if (sc === 'river') {
    if (b === 'boat') {   // day 10: she reaches a riverbank - a boat, and a hut
      fx.day10 = k01(f, S('boat'), S('boat') + 9);
      const a = S('boat') - 20, stop = w('boat', 'নৌকো'), p = lin(f, a, stop, BK0, BK1);
      add('youngwoman', p, [[a, 'walk', 'tired'], [stop, 'idle', 'surprised'], [w('boat', 'পেল।') - 2, 'idle', 'happy']],
        {seed: GIRL_SEED, pace: speed(a, stop, BK0, BK1) / 0.61, ...gz(f, [[a, [BOAT[0], 0.5, BOAT[2]]], [w('boat', 'কুঁড়েঘর'), [HUT[0], 1.4, HUT[2]]]])});
    } else {   // next day: woodcutters come back to the hut and find her; they help her
      const a = S('rescue') - 4, stop = w('rescue', 'উদ্ধার');
      add('youngwoman', LOG, [[S('rescue'), 'slump', 'tired'], [w('rescue', 'তাকে') - 2, 'idle', 'surprised'], [w('rescue', 'উদ্ধার') + 4, 'idle', 'happy']],
        {sit: true, seed: GIRL_SEED, ...gz(f, [[0, [WM1[0], 1.4, WM1[2]]]])});
      const pm = lin(f, a, stop, WM0, WM1), pr = lin(f, a, stop, WR0, WR1), g = {gaze: [LOG[0], 0.9, LOG[2]] as V3};
      add('man', pm, [[a, 'walk', 'surprised'], [stop, 'present', 'happy']], {seed: 3.7, pace: speed(a, stop, WM0, WM1) / 0.61, ...g});
      add('rancher', pr, [[a, 'walk', 'worried'], [stop, 'talk', 'happy']], {seed: 8.1, pace: speed(a, stop, WR0, WR1) / 0.61, ...g});
    }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
