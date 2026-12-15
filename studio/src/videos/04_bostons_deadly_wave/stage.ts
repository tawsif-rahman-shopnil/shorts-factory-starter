// STAGE - "04_bostons_deadly_wave": who / what is where per frame. Identity timeline: frame f = voice time f / 30.
// Every motion is timed from S(beat) / w(beat, word) (BEATSYNC); every location change is a camera cut (sceneOf, TAKESTART).
// No real person is named in the script. Everyone is a generic kit cartoon (the engine has no 'nurse' / 'banker' / 'oldman' /
// 'paperboy' looks, so: walkers = woman, magee, shopper2, kid, shopper, preacher; the runner = youngman; the worker = man;
// the nurse = aud2; the inspector = boss; summer = youngman, shopper, kid, youngwoman). The horse is the street kit's cartoon horse.
import {TOTAL, shotAt, T, S} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {TANK, TANK_R, HOOK_WX, WALK_A0, WALK_A1, WALK_B0, WALK_B1, HORSE_P, TANK_PPL, BANG_PPL, RUN0, RUN_V, MAN_T, HORSE_T,
  NURSE, HURT, STRETCHER, SUM_A0, SUM_A1, SUM_B0, SUM_B1, SNIFF0, SNIFF1, DRAWING, INSPECTOR, LENS, CLOCK_P, type V3} from './layout';
export {TOTAL, shotAt};

/** story fx (numbers only: a text fx would count as a jump for BEATSYNC) */
export type Fx = {
  tank: number;                                   // 1 = the tank stands (0 = gone: the summer street)
  rv0: number; rv1: number; rv2: number;          // the three rivets: 0 in place, 0..1 flying off, 1 gone
  leak: number;                                   // molasses trickling from the rivet holes 0..1
  panel: number;                                  // cutaway panels open 0..1 ([tank])
  door: number;                                   // the torn wall opens 0..1 ([burst] on)
  fill: number;                                   // molasses level inside 0..1
  wave: number; wx: number; wh: number;           // the wave: shown, base front x, height
  flood: number; f0: number;                      // flood depth (0 = none) and its west edge x
  bend: number; house: number;                    // the railway sags 0..1, the wooden house tips 0..1
  c1919: number; cJan: number; cBos: number; c50: number; c50x: number; c21: number; c150: number;   // text cards (pop 0..1)
  boot: number; bootY: number; strand: number;    // the boot close-up: shown, lift 0..1, strands stretched 0..1
  stretcher: number; smell: number; drip: number;  // [toll] stretcher shown, [today] smell lines 0..1, [ending] the drop
  ladle: number; label: number; pour: number; lblW: number; lblM: number;   // studio: ladle lift, MOLASSES label, the two glasses
  draw: number; lens: number; stamp: number;      // office: drawing 0 plain / 1 thin plates + crack, magnifier sway, NOT TESTED stamp
  horseBob: number;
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
/** constant-speed walk between two points over frames a..b (standing at the ends); pace = speed / 0.61 (PACE) */
const lin = (f: number, a: number, b: number, p0: V3, p1: V3): V3 => { const u = k01(f, a, b); return [p0[0] + (p1[0] - p0[0]) * u, 0, p0[2] + (p1[2] - p0[2]) * u]; };
const speed = (a: number, b: number, p0: V3, p1: V3) => Math.hypot(p1[0] - p0[0], p1[2] - p0[2]) / ((b - a) / 30);
/** a card pop: 0 before the word, up to 1 over 9 frames */
const card = (f: number, at: number) => k01(f, at - 1, at + 8);
const head = (p: V3, y = 1.45): V3 => [p[0], y, p[2]];
/** piecewise-linear curve over absolute frames */
const curve = (f: number, keys: [number, number][]) => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (f <= keys[i][0]) { const [a, x] = keys[i - 1], [b, y] = keys[i]; return x + (y - x) * (f - a) / Math.max(1e-6, b - a); }
  return keys[keys.length - 1][1];
};

const BEAT_SCENE: Record<string, string> = {hook: 'street', syrup: 'studio', place: 'street', tank: 'street', bang: 'street', burst: 'street',
  wave: 'street', speed: 'street', buildings: 'street', trapped: 'street', sticky: 'studio', stuck: 'street', toll: 'street',
  probe: 'office', untested: 'office', smell: 'summer', today: 'summer', ending: 'street'};
/** the location at frame f (TAKESTART: every location change is a camera cut, and every beat here starts a take) */
export const sceneOf = (f: number) => BEAT_SCENE[shotAt(f).name];

// ---- the wave: one front over [burst] .. [speed] (absolute frames), so it never jumps between beats ----
const BURST_AT = () => w('burst', 'ফেটে');
export const waveX = (f: number) => curve(f, [[BURST_AT(), TANK[0] - TANK_R], [S('wave'), 31.8], [w('wave', 'ছুটে') - 3, 27.5], [S('speed'), 17], [S('buildings'), -6]]);   // [speed]: it chases the runner but never swallows him or the 50 card (stills)
export const waveH = (f: number) => curve(f, [[BURST_AT(), 0.4], [BURST_AT() + 20, 7.5], [S('wave'), 9], [w('wave', 'ছুটে'), 10], [S('speed'), 7.5], [F(35.2), 5.2], [S('buildings'), 3.5]]);
/** the runner in [speed]: runs -x until the wave front reaches him, then he is stuck */
const RUN_T0 = () => S('speed');
const runX = (f: number) => RUN0[0] - RUN_V * (f - RUN_T0()) / 30;
export const RUN_MEET = (() => { let f = 0; return () => { if (f) return f; for (let q = S('speed'); q < S('buildings'); q++) if (waveX(q) <= runX(q)) { f = q; break; } return f || S('buildings'); }; })();

const SHOPPER = 3.3, WOMAN = 5.1, MAGEE = 6.7, KID = 8.2, SHOP2 = 9.6, PREACHER = 10.4, RUNNER = 12.8, MAN = 14.3, NURSE_S = 15.7, BOSS = 17.1, YW = 18.6, YM = 19.9;
// flood depths kept >= 5 mm off every flat kit top (curb 0.18, bins 0.80, house base 0.12, tank plinth 0.14): COPLANAR; waist-deep on ~1.15 m kit characters
const FLOOD = 0.44, FLOOD_LOW = 0.128;
const TANK_LOOK: V3 = [TANK[0], 9, TANK[2]];

export function stage(f: number): Stage {
  const P: PersonP[] = [], b = shotAt(f).name, extra: string[] = [], things: Things = {};
  const fx: Fx = {tank: 1, rv0: 0, rv1: 0, rv2: 0, leak: 0, panel: 0, door: 0, fill: 1, wave: 0, wx: 0, wh: 0, flood: 0, f0: -46, bend: 0, house: 0,
    c1919: 0, cJan: 0, cBos: 0, c50: 0, c50x: 0, c21: 0, c150: 0, boot: 0, bootY: 0, strand: 0, stretcher: 0, smell: 0, drip: 0,
    ladle: 0, label: 0, pour: 0, lblW: 0, lblM: 0, draw: 0, lens: 0, stamp: 0, horseBob: 0};
  const add = (who: PersonP['who'], p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who, p, ...seq(f, list), ...o});
  let clock = 11.97;
  // the aftermath (every street beat after the burst): rivets gone, wall torn open, level down
  const after = (fill: number) => { fx.rv0 = fx.rv1 = fx.rv2 = 1; fx.door = 1; fx.fill = fill; clock = 12.2; };

  switch (b) {
    case 'hook': {   // flash-forward: the quiet street, then a brown wave rears over the roofs; "1919" first
      const ts = w('hook', 'tsunami'), wat = w('hook', 'জল');
      fx.c1919 = f < wat - 6 ? card(f, 0) : Math.max(0, 1 - (f - (wat - 6)) / 8);
      fx.wave = 1; fx.wx = HOOK_WX; fx.wh = 1.5 + 14.5 * ease(k01(f, ts - 24, ts + 10));
      break;
    }
    case 'place': {   // the calm street before: people in coats, a cart horse; "15 JANUARY", "BOSTON"
      clock = 11.9;
      fx.cJan = card(f, w('place', '15')); fx.cBos = card(f, w('place', 'Boston'));
      const a = S('place'), e = S('tank');
      const pa = lin(f, a, e, WALK_A0, WALK_A1), pb = lin(f, a, e, WALK_B0, WALK_B1);
      add('woman', pa, [[a, 'walk', 'happy']], {seed: WOMAN, pace: speed(a, e, WALK_A0, WALK_A1) / 0.61, gaze: head(pb)});
      add('magee', pb, [[a, 'walk', 'neutral']], {seed: MAGEE, pace: speed(a, e, WALK_B0, WALK_B1) / 0.61, gaze: [pb[0] - 4, 1.5, pb[2] + 1]});
      add('shopper2', [13.8, 0, 20.4], [[a, 'idle', 'neutral']], {seed: SHOP2, gaze: [HORSE_P[0], 1.2, HORSE_P[2]]});
      things.horse = {p: HORSE_P, dir: -1, bob: 0.015 * Math.sin(f * 0.18)};
      break;
    }
    case 'tank': {   // the giant tank over the street; tiny people beside it; the cutaway shows it brim-full
      clock = 11.95;
      fx.panel = ease(k01(f, w('tank', 'লক্ষ', 1) - 2, w('tank', 'লক্ষ', 1) + 14));
      add('shopper', TANK_PPL[0], [[S('tank'), 'idle', 'neutral'], [w('tank', 'বিশাল'), 'idle', 'surprised']], {seed: SHOPPER, ...gz(f, [[0, [TANK_PPL[1][0], 1.5, TANK_PPL[1][2]]], [w('tank', 'বিশাল') - 6, TANK_LOOK]])});
      add('preacher', TANK_PPL[1], [[S('tank'), 'idle', 'neutral']], {seed: PREACHER, ...gz(f, [[0, head(TANK_PPL[0])], [w('tank', 'বিশাল'), TANK_LOOK]])});
      // no horse here: it stood next to the camera and its head clipped into the frame edge (stills)
      break;
    }
    case 'bang': {   // noon by the street clock; a loud bang - they freeze and turn to the tank
      clock = 12.0;
      const bang = w('bang', 'আওয়াজ');
      add('woman', BANG_PPL[0], [[S('bang'), 'talk', 'happy'], [bang, 'idle', 'surprised']], {seed: WOMAN, talk: f < bang, ...gz(f, [[0, head(BANG_PPL[1], 1.0)], [bang + 1, TANK_LOOK]])});
      add('kid', BANG_PPL[1], [[S('bang'), 'idle', 'happy'], [bang + 2, 'idle', 'surprised']], {seed: KID, ...gz(f, [[0, head(BANG_PPL[0])], [bang + 3, TANK_LOOK]])});
      add('shopper2', BANG_PPL[2], [[S('bang'), 'idle', 'neutral'], [bang + 1, 'idle', 'worried']], {seed: SHOP2, ...gz(f, [[0, head(BANG_PPL[0])], [bang + 2, TANK_LOOK]])});
      break;
    }
    case 'burst': {   // rivets pop one after another, then the whole tank splits open
      clock = 12.05;
      const r = [w('burst', 'rivet'), w('burst', 'একে', 2), w('burst', 'যাচ্ছিল')], fk = w('burst', 'ফেটে');
      fx.rv0 = k01(f, r[0], r[0] + 34); fx.rv1 = k01(f, r[1], r[1] + 34); fx.rv2 = k01(f, r[2], r[2] + 34);
      fx.leak = ease(k01(f, r[0] + 4, r[2] + 34));
      fx.door = ease(k01(f, fk - 1, fk + 11)); fx.fill = 1 - 0.55 * k01(f, fk, fk + 120);
      if (f >= fk) { fx.wave = 1; fx.wx = waveX(f); fx.wh = waveH(f); fx.flood = FLOOD * k01(f, fk, fk + 20); fx.f0 = fx.wx; }
      break;
    }
    case 'wave': case 'speed': {   // the brown wall rolls down the street; it overtakes a running man ("50 km/h")
      after(Math.max(0.2, 0.45 - 0.25 * k01(f, S('wave'), S('buildings'))));
      fx.wave = 1; fx.wx = waveX(f); fx.wh = waveH(f); fx.flood = FLOOD; fx.f0 = fx.wx;
      if (b === 'speed') {
        const a = RUN_T0(), m = RUN_MEET(), x = runX(Math.min(f, m)), p: V3 = [x, 0, RUN0[2]];
        fx.c50 = card(f, w('speed', '50')); fx.c50x = x;
        add('youngman', p, [[a, 'walk', 'worried'], [m, 'idle', 'surprised']], {seed: RUNNER, pace: RUN_V / 0.61,
          ...gz(f, [[0, [x + 4, 1.6, p[2] + 1]], [m - 10, [x + 3, 2.6, p[2] + 2]]])});
      }
      break;
    }
    case 'buildings': {   // the wooden house tips over, the railway bends
      after(0.3); fx.flood = FLOOD;
      fx.house = ease(k01(f, w('buildings', 'ভেঙে') - 2, w('buildings', 'ভেঙে') + 16));
      fx.bend = ease(k01(f, w('buildings', 'বেঁকে') - 2, w('buildings', 'বেঁকে') + 14));
      break;
    }
    case 'trapped': {   // a man and a horse stuck waist-deep in the flood, struggling slowly
      after(0.28); fx.flood = FLOOD; fx.house = 1; fx.bend = 1;
      add('man', MAN_T, [[S('trapped'), 'tired', 'worried'], [S('trapped') + 40, 'pull', 'tired'], [S('trapped') + 64, 'tired', 'worried']],
        {seed: MAN, ...gz(f, [[0, [HORSE_T[0], 1.2, HORSE_T[2]]], [S('trapped') + 50, 'cam']], 10)});
      things.horse = {p: HORSE_T, dir: -1, bob: 0.06 * Math.sin((f - S('trapped')) * 0.16)};
      break;
    }
    case 'stuck': {   // closer on the worker: he strains to pull free, then sinks back, exhausted, on "অসম্ভব" (stills: the boot close-up did not read)
      after(0.26); fx.flood = FLOOD; fx.house = 1; fx.bend = 1;
      const no = w('stuck', 'অসম্ভব');
      add('man', MAN_T, [[S('stuck'), 'pull', 'worried'], [no - 4, 'tired', 'tired']], {seed: MAN, ...gz(f, [[0, [MAN_T[0] - 2, 0.9, MAN_T[2]]], [no - 2, 'cam']], 10)});
      things.horse = {p: HORSE_T, dir: -1, bob: 0.06 * Math.sin((f - S('trapped')) * 0.16)};
      break;
    }
    case 'toll': {   // the ruined street from above: 21, then 150; a nurse helps a hurt man to a stretcher
      after(0.22); fx.flood = FLOOD_LOW; fx.house = 1; fx.bend = 1; fx.stretcher = 1;
      fx.c21 = card(f, w('toll', '21')); fx.c150 = card(f, w('toll', '150'));
      add('aud2', NURSE, [[S('toll'), 'idle', 'worried']], {seed: NURSE_S, gaze: head(HURT, 1.3)});
      add('shopper2', HURT, [[S('toll'), 'slump', 'tired']], {seed: SHOP2, gaze: [STRETCHER[0], 0.3, STRETCHER[2]]});
      break;
    }
    case 'ending': {   // callback: a single drop from the torn tank; pull back to the empty broken tank
      after(0.06); fx.flood = FLOOD_LOW; fx.house = 1; fx.bend = 1; fx.drip = 1; clock = 12.5;
      break;
    }
    // ---------------- the summer street (years later: cleaned, the tank gone) ----------------
    case 'smell': {
      fx.tank = 0; clock = 4.3;
      const a = S('smell'), e = S('today');
      const pa = lin(f, a, e, SUM_A0, SUM_A1), pb = lin(f, a, e, SUM_B0, SUM_B1);
      add('youngman', pa, [[a, 'walk', 'happy']], {seed: YM, pace: speed(a, e, SUM_A0, SUM_A1) / 0.61, gaze: head(pb, 1.4)});
      add('shopper', pb, [[a, 'walk', 'happy']], {seed: SHOPPER, pace: speed(a, e, SUM_B0, SUM_B1) / 0.61, gaze: head(pa, 1.5)});
      add('kid', [14.2, 0, 20.4], [[a, 'idle', 'happy']], {seed: KID, gaze: head(pa, 1.4)});
      break;
    }
    case 'today': {
      fx.tank = 0; clock = 4.4;
      const a = S('today'), e = w('today', 'এলাকায়'), sn = w('today', 'মিষ্টি', 1);
      fx.smell = ease(k01(f, w('today', 'গন্ধ') - 4, w('today', 'গন্ধ') + 20));
      const p = lin(f, a, e, SNIFF0, SNIFF1);
      add('youngwoman', p, [[a, 'walk', 'happy'], [e, 'idle', 'happy'], [sn, 'idle', 'closed']], {seed: YW, pace: speed(a, e, SNIFF0, SNIFF1) / 0.61,
        ...gz(f, [[0, [p[0] - 4, 1.5, p[2] + 1]], [sn - 6, [SNIFF1[0] - 1.5, 3.2, SNIFF1[2] + 2.5]]], 12)});
      break;
    }
    // ---------------- studio ----------------
    case 'syrup': {   // a ladle lifts thick molasses that drips back into the barrel; the label lands on "molasses"
      fx.tank = 0;
      fx.ladle = ease(k01(f, S('syrup') + 4, w('syrup', 'ঘন') + 6));
      fx.label = card(f, w('syrup', 'molasses'));
      break;
    }
    case 'sticky': {   // water pours fast, molasses barely oozes
      fx.tank = 0;
      fx.pour = k01(f, S('sticky') + 3, S('stuck'));
      fx.lblW = card(f, S('sticky') + 4); fx.lblM = card(f, w('sticky', 'molasses'));
      break;
    }
    // ---------------- office ----------------
    case 'probe': {   // the inspector over the tank drawing: thin plates and a crack
      fx.tank = 0;
      fx.draw = f >= w('probe', 'দুর্বলভাবে') ? 1 : 0; fx.lens = (f - S('probe')) / 30;
      add('boss', INSPECTOR, [[S('probe'), 'idle', 'neutral'], [S('probe') + 20, 'point', 'neutral'], [w('probe', 'দুর্বলভাবে') - 26, 'think', 'worried']],   // LIMBPOP: the gesture ends before the camera leaves him
        {seed: BOSS, ...gz(f, [[0, [DRAWING[0], DRAWING[1], DRAWING[2]]], [w('probe', 'দুর্বলভাবে') + 2, [LENS[0], LENS[1], LENS[2]]]])});
      break;
    }
    case 'untested': {   // the checklist: TEST [ ] - stamped NOT TESTED
      fx.tank = 0; fx.draw = 1;
      fx.stamp = card(f, w('untested', 'হয়নি'));
      break;
    }
  }
  fx.horseBob = things.horse?.bob ?? 0;
  void CLOCK_P;
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things, clock, nStoryCars: 0, fx};
}
