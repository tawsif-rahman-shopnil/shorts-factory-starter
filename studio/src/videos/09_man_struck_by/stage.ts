// STAGE - "09_man_struck_by": who / what is where per frame. Identity timeline: frame f = voice time f / 30.
// Every motion is timed from S(beat) / w(beat, word) (BEATSYNC); every location change is a camera cut (sceneOf, TAKESTART).
// One mid-beat cut: [ending] goes from the storm sky to the calm lake on "আর" (a take starts on exactly that word: END_CUT).
// People are generic kit cartoons only: 'ranger' (a park ranger from rancher, no likeness; 'rangerh' = the same man with his hat
// knocked off in [hair]), a crowd of tiny picnickers in [hook], visitors in [hat]. The real name is only text (name tag, certificate).
// Every strike is a cartoon: a bolt, one soft flash, smoke puffs, a spark. Nothing graphic.
import {TOTAL, shotAt, T, S} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Who} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {X_MD, X_TW, X_SK, CROWD, TREE_MD, RANGER_TW, BOOT_TW, TW_APEX, YR_TW, LANE_Z, JEEP_V, JEEP_X0, SEAT_Y, RP, TC, SH0, SH1, BK0, BK1, CL0, CL1,
  YR_TR, RANGER_LK, ROD_TIP, YR_LK, VISITORS, HAT_C, type V3} from './layout';
export {TOTAL, shotAt};

/** story fx (numbers only: a text fx would count as a jump for BEATSYNC) */
export type Fx = {
  bolt: number; b0x: number; b0y: number; b0z: number; b1x: number; b1y: number; b1z: number; bseed: number;   // the strike: envelope 0..1, from p0 (sky) to p1
  smoke: number; smx: number; smy: number; smz: number;   // one-shot smoke burst life 0..1 (0 = none) at a world point
  head: number;                                           // smoke burst at the ranger's head (life 0..1) - placed by the set from his rig
  brows: number;                                          // two eyebrow smoke curls (life 0..1)
  tuft: number;                                           // his frizzed hair smokes (0..1, recycled puffs)
  year: number; yi: number; yx: number; yy: number; yz: number;   // year card pop 0..1, which year (1..7), where
  name: number; usa: number;                              // ROY SULLIVAN, AMERICA cards
  s1: number; s2: number; s3: number; s4: number; s5: number; s6: number; s7: number;   // counter-board slots lit 0..1
  tease: number;                                          // [seven]: all slots flash at once, then dark again
  seven: number;                                          // the big 7 card
  hat: number;                                            // [hair]: the hat flies off (0 on his head .. 1 landed on the porch)
  bucket: number; bover: number; splash: number;           // bucket 0 by the door / 1 in his hand; tipped over his head 0..1; splash life
  cloud: number; cx: number;                              // the little cloud that follows him: shown, x
  jeep: number; jx: number; spin: number;                 // the ranger jeep: shown, x, wheel turn
  zig: number;                                            // [foot]: the glow running down the tower to his boot (0..1 travel, 0 = none)
  nail: number;                                           // [foot]: the tiny toenail spark flying off (life 0..1)
  rod: number; fish: number;                              // [fishing]: rod line glow 0..1, a fish leaps (life 0..1)
  seal: number; icons: number;                            // certificate: gold seal stamp 0..1, bolt icons glow 0..1
  e1: number; e2: number; e3: number; e4: number; e5: number; e6: number; e7: number;   // [ending]: the fan of seven bolts
  sunset: number;                                         // the lake at sunset (the ending)
  tree: number;                                           // [hook]: the struck tree smokes (life 0..1)
};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: Fx};

const F = (s: number) => Math.round(s * 30);
/** frame at which word n of `word` in beat `shot` starts */
const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
/** the camera's cut frame for a take starting at real time t (camera.ts CUTS) */
export const cutF = (t: number) => Math.ceil(t * 30 - 1e-6);
const k01 = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a)));
const ease = (t: number) => t * t * (3 - 2 * t);
type Act = Parameters<typeof seq>[1];
type Gz = V3 | 'cam';
/** eye-lines: [frame, target] keys; a new target is turned to over `n` frames instead of snapping (GAZESNAP) */
const gz = (f: number, keys: [number, Gz][], n = 10): {gaze: Gz; gaze0?: Gz; gk?: number} => {
  let i = 0; while (i + 1 < keys.length && keys[i + 1][0] <= f) i++;
  const [k0, tg] = keys[i]; return i === 0 || f - k0 >= n ? {gaze: tg} : {gaze: tg, gaze0: keys[i - 1][1], gk: (f - k0) / n};
};
/** constant-speed walk between two points over frames a..b (standing at the ends); pace = speed / 0.61 (PACE) */
const lin = (f: number, a: number, b: number, p0: V3, p1: V3): V3 => { const u = k01(f, a, b); return [p0[0] + (p1[0] - p0[0]) * u, p0[1], p0[2] + (p1[2] - p0[2]) * u]; };
const speed = (a: number, b: number, p0: V3, p1: V3) => Math.hypot(p1[0] - p0[0], p1[2] - p0[2]) / ((b - a) / 30);
/** a card pop: 0 before the word, up to 1 over 9 frames */
const card = (f: number, at: number) => k01(f, at - 1, at + 8);
/** a strike envelope: one bright frame-pair, then a soft decay (no strobe) */
const env = (f: number, s: number) => { const d = f - s; return d < 0 || d > 16 ? 0 : d < 2 ? 1 : Math.exp(-(d - 1) / 3); };
/** one-shot life 0..1 over n frames from s (0 before, held at 1 = spent after: no jump back to 0 inside the beat) */
const life = (f: number, s: number, n: number) => (f < s ? 0 : Math.min(1, Math.max(1e-3, (f - s) / n)));
const head = (p: V3, y = 1.12): V3 => [p[0], p[1] + y, p[2]];
const up = (p: V3, dy = 4, dz = 1.5): V3 => [p[0] + 0.4, p[1] + dy, p[2] + dz];

/** the mid-beat cut of [ending]: the storm sky -> the calm lake on "আর" */
export const END_CUT = () => cutF(T('ending', 'আর'));
const BEAT_SCENE: Record<string, string> = {hook: 'meadow', seven: 'trail', ranger: 'trail', tower: 'tower', foot: 'tower', car: 'road', brows: 'road',
  shoulder: 'trail', hair: 'trail', fear: 'trail', bucket: 'trail', fifth: 'trail', cloud: 'trail', sixth: 'trail', fishing: 'lake', survived: 'trail',
  record: 'exhibit', title: 'exhibit', hat: 'exhibit', ending: 'sky'};
/** the location at frame f (TAKESTART: every location change is a camera cut) */
export const sceneOf = (f: number) => {
  const b = shotAt(f).name;
  if (b === 'ending' && f >= END_CUT()) return 'lake';
  return BEAT_SCENE[b];
};

const RANGER = 3.7;   // fixed seed (SEED)
/** the strike frames 1..7 (the counter board lights one slot per strike, for good) */
const STRIKES = () => [w('foot', 'বাজ'), w('car', 'দ্বিতীয়বার'), w('shoulder', 'তৃতীয়বার'), w('hair', 'চতুর্থবার'), w('fifth', 'পঞ্চমবার'), w('sixth', 'ষষ্ঠবার'), w('fishing', 'সময়')];
/** the jeep's x on the road (it drives through [car] and [brows]) */
export const jeepX = (f: number) => JEEP_X0 + JEEP_V * (f - S('car')) / 30;
/** where the ranger sits in the jeep (driver's side, -z) */
export const driverP = (f: number): V3 => [jeepX(f) - 0.25, SEAT_Y, LANE_Z - 0.38];

export function stage(f: number): Stage {
  const P: PersonP[] = [], b = shotAt(f).name;
  const fx: Fx = {bolt: 0, b0x: 0, b0y: 0, b0z: 0, b1x: 0, b1y: 0, b1z: 0, bseed: 1, smoke: 0, smx: 0, smy: 0, smz: 0, head: 0, brows: 0, tuft: 0,
    year: 0, yi: 1, yx: 0, yy: 0, yz: 0, name: 0, usa: 0, s1: 0, s2: 0, s3: 0, s4: 0, s5: 0, s6: 0, s7: 0, tease: 0, seven: 0, hat: 0,
    bucket: 0, bover: 0, splash: 0, cloud: 0, cx: 0, jeep: 0, jx: 0, spin: 0, zig: 0, nail: 0, rod: 0, fish: 0, seal: 0, icons: 0,
    e1: 0, e2: 0, e3: 0, e4: 0, e5: 0, e6: 0, e7: 0, sunset: 0, tree: 0};
  // the counter board: each slot lights on its strike and stays lit
  const SK = STRIKES(); const lit = SK.map((s) => ease(k01(f, s, s + 8)));
  [fx.s1, fx.s2, fx.s3, fx.s4, fx.s5, fx.s6, fx.s7] = lit;
  const add = (who: Who, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who, p, ...seq(f, list), ...o});
  const ranger = (p: V3, list: Act, o: Partial<PersonP> = {}) => add('ranger', p, list, {seed: RANGER, ...o});
  const strike = (s: number, p0: V3, p1: V3, seed: number) => { fx.bolt = env(f, s); fx.b0x = p0[0]; fx.b0y = p0[1]; fx.b0z = p0[2]; fx.b1x = p1[0]; fx.b1y = p1[1]; fx.b1z = p1[2]; fx.bseed = seed; };
  const year = (i: number, at: number, p: V3) => { fx.year = card(f, at); fx.yi = i; fx.yx = p[0]; fx.yy = p[1]; fx.yz = p[2]; };
  const smokeAt = (s: number, p: V3, n = 40) => { fx.smoke = life(f, s, n); fx.smx = p[0]; fx.smy = p[1]; fx.smz = p[2]; };

  switch (b) {
    // ---------------- the meadow: tiny odds ----------------
    case 'hook': {   // a crowd of tiny picnickers under the storm; a bolt drops on the far lone tree on "বাজ"; on "কম।" they shrug and carry on
      const z = w('hook', 'বাজ'), k = w('hook', 'কম');
      strike(z, [TREE_MD[0] - 0.6, 30, TREE_MD[2]], [TREE_MD[0], 6.2, TREE_MD[2]], 11);
      fx.tree = life(f, z + 1, 80);
      CROWD.forEach(([who, x, zz, seed], i) => add(who as Who, [X_MD + x, 0, zz], [[S('hook'), 'idle', 'happy'], [k - 2 + (i % 3), 'shrug', 'smirk'], [k + 34 + (i % 4), 'idle', 'happy']],
        {seed, gaze: i % 2 ? [X_MD + x - 1.2, 1.0, zz + 0.4] : [X_MD + x + 1.2, 1.0, zz - 0.3]}));
      break;
    }
    // ---------------- the ranger ----------------
    case 'seven': {  // alone on the path: a bolt hits him on "বাজ" (smoke puff); on "সাতবার।" all seven slots flash, then dark
      const z = w('seven', 'বাজ'), s7 = w('seven', 'সাতবার');
      strike(z, up(TC, 13, 0.8), head(TC, 1.42), 21); fx.head = life(f, z + 1, 40);
      fx.tease = f < s7 ? 0 : ease(k01(f, s7, s7 + 5)) * (1 - ease(k01(f, s7 + 16, s7 + 26)));
      ranger(TC, [[S('seven'), 'idle', 'neutral'], [z, 'flex', 'shock'], [z + 26, 'idle', 'surprised']], gz(f, [[0, 'cam'], [z + 26, 'cam']]));
      break;
    }
    case 'ranger': { // ROY SULLIVAN on "Roy"; AMERICA on "America-র" over the SHENANDOAH NATIONAL PARK sign; badge on "ranger।"
      const r = w('ranger', 'Roy'), a = w('ranger', 'America-র'), g = w('ranger', 'ranger');
      fx.name = card(f, r); fx.usa = card(f, a);
      ranger(RP, [[S('ranger'), 'idle', 'happy'], [r + 2, 'wave', 'happy'], [r + 30, 'idle', 'happy'], [g - 2, 'proud', 'proud']], {gaze: 'cam'});
      break;
    }
    // ---------------- 1942: the watchtower ----------------
    case 'tower': {  // 1942 on "1942:"; up on the fire tower he watches the storm roll in
      year(1, w('tower', '1942'), YR_TW);
      ranger(RANGER_TW, [[S('tower'), 'idle', 'neutral'], [w('tower', 'ছিলেন') - 4, 'idle', 'worried']], {inCar: true, ...gz(f, [[0, [X_TW + 3, 11, -14]], [w('tower', 'watchtower-এ'), 'cam']], 12)});
      break;
    }
    case 'foot': {   // the bolt hits the cabin roof on "বাজ"; a glow runs down to his boot on "পা" and out; a toenail spark pings off on "নখ"
      const z = S('foot'), p = w('foot', 'পা'), o = w('foot', 'বেরিয়ে'), n = w('foot', 'নখ');
      strike(z, [X_TW - 0.8, 26, -0.6], [X_TW, TW_APEX, 0], 31);
      fx.zig = f < z + 2 ? 0 : f < p ? 0.5 * k01(f, z + 2, p) : f < o + 10 ? 0.5 + 0.5 * k01(f, p, o + 10) : 0;
      smokeAt(p + 2, BOOT_TW, 50); fx.nail = life(f, n, 26);
      ranger(RANGER_TW, [[z, 'flex', 'shock'], [z + 30, 'idle', 'surprised'], [n - 2, 'bounce', 'shock'], [n + 30, 'idle', 'worried']], {inCar: true, gaze: 'cam'});
      break;
    }
    // ---------------- 1969: the jeep ----------------
    case 'car':      // 1969 floats over the jeep; the bolt hits it on "দ্বিতীয়বার।"
    case 'brows': {  // through the windscreen: his eyebrows puff into smoke curls on "ভুরু"
      const jx = jeepX(f); fx.jeep = 1; fx.jx = jx; fx.spin = (f - S('car')) / 30 * JEEP_V / 0.36;
      if (b === 'car') {
        const z = w('car', 'দ্বিতীয়বার');
        year(2, w('car', '1969'), [jx + 0.6, 2.75, LANE_Z]);
        strike(z, [jx + 1.2, 18, LANE_Z - 0.5], [jx + 0.3, 1.05, LANE_Z], 41); smokeAt(z + 1, [jx + 0.4, 1.1, LANE_Z], 46);
        ranger(driverP(f), [[S('car'), 'push', 'happy'], [z, 'push', 'shock'], [z + 24, 'push', 'worried']], {inCar: true, sit: true, gaze: [jx + 6, 1.3, LANE_Z - 0.4]});
      } else {
        const v = w('brows', 'ভুরু'); fx.brows = life(f, v, 40);
        ranger(driverP(f), [[S('brows'), 'push', 'neutral'], [v, 'push', 'shock'], [v + 34, 'push', 'worried']], {inCar: true, sit: true, gaze: 'cam'});
      }
      break;
    }
    // ---------------- 1970, 1972: the station ----------------
    case 'shoulder': {   // 1970; he walks the path; the bolt hits on "তৃতীয়বার।"; his shoulder smokes and he pats it out on "কাঁধ"
      const a = S('shoulder') + 4, z = w('shoulder', 'তৃতীয়বার'), e = z - 6, k = w('shoulder', 'কাঁধ');
      year(3, w('shoulder', '1970'), YR_TR.shoulder);
      strike(z, up(SH1, 13, 0.6), [SH1[0] + 0.16, 1.02, SH1[2]], 51); smokeAt(z + 1, [SH1[0] + 0.18, 1.02, SH1[2] + 0.05], 48);
      ranger(lin(f, a, e, SH0, SH1), [[S('shoulder'), 'walk', 'neutral'], [e, 'idle', 'neutral'], [z, 'flex', 'shock'], [k, 'pull', 'worried'], [k + 30, 'idle', 'worried']],
        {pace: speed(a, e, SH0, SH1) / 0.61, gaze: 'cam'});
      break;
    }
    case 'hair': {   // 1972; on the porch: the bolt on "চতুর্থবার।" knocks his hat off; his hair is a smoking frizzed tuft on "চুল"
      const z = w('hair', 'চতুর্থবার'), c = w('hair', 'চুল');
      year(4, w('hair', '1972'), YR_TR.hair);
      strike(z, up(RP, 13, 0.9), head(RP, 1.46), 61);
      fx.hat = f < z ? 0 : ease(k01(f, z, z + 22)); fx.tuft = f < z ? 0 : 1;
      const list: Act = [[S('hair'), 'idle', 'neutral'], [z, 'flex', 'shock'], [c - 2, 'shrug', 'sad'], [c + 30, 'idle', 'tired']];
      if (f < z) ranger(RP, list, {gaze: 'cam'}); else add('rangerh', RP, list, {seed: RANGER, gaze: 'cam'});
      break;
    }
    case 'fear': {   // he glances up at the sky on "ভয়" - worried
      const v = w('fear', 'ভয়');
      ranger(RP, [[S('fear'), 'idle', 'worried'], [v, 'cross', 'worried']], gz(f, [[0, 'cam'], [v - 4, [RP[0] + 0.6, 6, RP[2] + 2.5]]], 12));
      break;
    }
    case 'bucket': { // he picks up the bucket by the door on "বালতি" and walks off with it on "জল"
      const k = w('bucket', 'বালতি'), a = k + 14, e = S('fifth') - 10;
      fx.bucket = ease(k01(f, k - 2, k + 10));
      ranger(lin(f, a, e, BK0, BK1), [[S('bucket'), 'idle', 'worried'], [a, 'walk', 'neutral'], [e, 'idle', 'neutral']],
        {pace: speed(a, e, BK0, BK1) / 0.61, ...gz(f, [[0, 'cam'], [k - 10, [BK0[0] + 0.5, 0.2, BK0[2] - 0.6]], [a, 'cam']], 10)});
      break;
    }
    case 'fifth': {  // 1973; the bolt on "পঞ্চমবার।"; he tips the bucket over his own head - splash
      const z = w('fifth', 'পঞ্চমবার');
      year(5, w('fifth', '1973'), YR_TR.fifth);
      strike(z, up(BK1, 13, 0.8), head(BK1, 1.46), 71); fx.head = life(f, z + 1, 30);
      fx.bucket = 1; fx.bover = ease(k01(f, z + 10, z + 22)) * (1 - ease(k01(f, z + 38, z + 50))); fx.splash = life(f, z + 20, 34);
      ranger(BK1, [[S('fifth'), 'idle', 'neutral'], [z, 'flex', 'shock'], [z + 10, 'cheer', 'closed'], [z + 46, 'idle', 'tired']], {gaze: 'cam'});
      break;
    }
    case 'cloud': {  // a little dark cloud hangs over him; he walks left, it drifts after him on "মেঘ"; he stops and looks up on "পিছু"
      const a = S('cloud') + 8, e = w('cloud', 'পিছু') - 4, p = lin(f, a, e, CL0, CL1);
      fx.bucket = 1; fx.cloud = 1;
      const lag = (q: number) => lin(q, a + 10, e + 14, CL0, CL1)[0]; fx.cx = lag(f);
      ranger(p, [[S('cloud'), 'idle', 'worried'], [a, 'walk', 'worried'], [e, 'idle', 'worried']],
        {pace: speed(a, e, CL0, CL1) / 0.61, ...gz(f, [[0, 'cam'], [e, [CL1[0] + 0.1, 3.6, CL1[2] + 0.4]]], 12)});
      break;
    }
    case 'sixth': {  // 1976; the bolt on "ষষ্ঠবার।"; a smoke puff, he stands blinking, bucket in hand
      const z = w('sixth', 'ষষ্ঠবার');
      year(6, w('sixth', '1976'), YR_TR.sixth);
      strike(z, up(CL1, 13, 0.8), head(CL1, 1.46), 81); fx.head = life(f, z + 1, 44); fx.bucket = 1;
      ranger(CL1, [[S('sixth'), 'idle', 'worried'], [z, 'flex', 'shock'], [z + 24, 'idle', 'tired']], {gaze: 'cam'});
      break;
    }
    // ---------------- 1977: the lake ----------------
    case 'fishing': {    // 1977; he fishes from the dock; the bolt lands on the rod on "সময়।" - the line glows, a fish leaps
      const z = w('fishing', 'সময়');
      year(7, w('fishing', '1977'), YR_LK);
      strike(z, [ROD_TIP[0] + 0.8, 16, ROD_TIP[2] - 0.4], ROD_TIP, 91); fx.rod = env(f, z); fx.fish = life(f, z + 3, 30);
      ranger(RANGER_LK, [[S('fishing'), 'idle', 'happy'], [z, 'flex', 'shock'], [z + 24, 'idle', 'surprised']], {sit: true, ...gz(f, [[0, [ROD_TIP[0] + 0.3, 0.3, ROD_TIP[2] + 0.8]], [z + 6, 'cam']], 10)});
      break;
    }
    // ---------------- seven times, seven survivals ----------------
    case 'survived': {   // the board, all seven lit; a big 7 on "সাতবার"; pull back to him: grin and thumbs-up on "বেঁচে"
      const s7 = w('survived', 'সাতবার'), v = w('survived', 'বেঁচে');
      fx.seven = card(f, s7);
      ranger([RP[0] + 0.75, 0, RP[2]], [[S('survived'), 'idle', 'happy'], [v - 2, 'cheer', 'grin'], [v + 34, 'idle', 'happy']], {gaze: 'cam'});
      break;
    }
    // ---------------- the record ----------------
    case 'record': break;
    case 'title': {  // the bolt icons glow on "বেশিবার"; the gold seal stamps on "মানে।"
      fx.icons = card(f, w('title', 'বেশিবার')); fx.seal = card(f, w('title', 'মানে'));
      break;
    }
    case 'hat': {    // the scorched hat in its glass case; visitors look at it
      fx.seal = 1; fx.icons = 1;
      VISITORS.forEach(([who, p, seed]) => add(who as Who, p, [[S('hat'), 'idle', 'happy']], {seed, gaze: [HAT_C[0], HAT_C[1] + 0.15, HAT_C[2]]}));
      break;
    }
    // ---------------- the sky loses ----------------
    case 'ending': { // seven bolts fan out of the clouds on "সাতবার" (one soft flash each); cut on "আর" to the calm lake at sunset
      const s = w('ending', 'সাতবার'), c = END_CUT();
      if (f < c) { const E = [0, 1, 2, 3, 4, 5, 6].map((i) => env(f, s + i * 6)); [fx.e1, fx.e2, fx.e3, fx.e4, fx.e5, fx.e6, fx.e7] = E; }
      else fx.sunset = 1;
      // he sits on the dock for the whole beat (far off, unseen from the sky), so the lake take finds him from its first frame
      ranger(RANGER_LK, [[S('ending'), 'idle', 'happy']], {sit: true, gaze: 'cam'});
      void X_SK;
      break;
    }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
