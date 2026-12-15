// STAGE - "08_only_person_confirmed": who / what is where per frame. Identity timeline: frame f = voice time f / 30.
// Every motion is timed from S(beat) / w(beat, word) (BEATSYNC); every location change is a camera cut (sceneOf, TAKESTART):
// every beat starts its own take; [strike] cuts from space to the house roof on "আঘাত" and [ending] from space to the living room on
// "এসে" - both mid-beat cuts are takes that start on exactly that word (cutF below = the camera's cut frame).
// People are generic kit cartoons only: 'annh' (a 1950s housewife from shopper, no likeness), 'landlady' (bun, glasses),
// 'hdoctor' (white coat). The real name appears only as text (name tag, report sheet).
// Non-graphic: the hit is a cartoon bonk with stars; the bruise is only a blue patch on the doctor's clipboard diagram.
import {TOTAL, shotAt, T, S} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {ANN_SIT, HIP, RADIO_H, RADIO, HOLE, ROCK_R, ROCK_FLOOR, ROCK_CASE, ROCK_PORCH, DOC_P, CLIP, SP, ANN_P, LADY_P, ANN_0, LADY_0, PTABLE, X_S,
  type V3} from './layout';
export {TOTAL, shotAt};

/** story fx (numbers only: a text fx would count as a jump for BEATSYNC) */
export type Fx = {
  rock: number; rx: number; ry: number; rz: number; spin: number;   // the stone: shown 0..1 (scale), world position, tumble angle
  trail: number; tx: number; ty: number;                            // its glowing trail 0..1 and the trail direction (unit, x / y)
  hole: number; shaft: number; dust: number;                        // ceiling hole open 0..1, daylight shaft 0..1, plaster dust life 0..1 (0 = none)
  dent: number; dustR: number;                                      // radio lid dented 0..1, radio dust life 0..1
  blanket: number;                                                  // 0 folded on the sofa arm, 1 over her lap
  snore: number;                                                    // snore Zs shown 0..1
  stars: number;                                                    // bonk stars 0..1
  ice: number; clip: number; bruise: number;                        // ice pack shown, clipboard shown, blue patch on the diagram 0..1
  name: number; kg: number; met: number; first: number;             // text cards (pop 0..1)
  stampY: number; proof: number;                                    // the stamp's height above the sheet 0..1, PROOF mark 0..1
  cal: number; usa: number; roof: number;                           // house: calendar card, AMERICA card, white hit glow on the roof
  msign: number;                                                    // museum sign lights up 0..1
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
const lin = (f: number, a: number, b: number, p0: V3, p1: V3): V3 => { const u = k01(f, a, b); return [p0[0] + (p1[0] - p0[0]) * u, 0, p0[2] + (p1[2] - p0[2]) * u]; };
const speed = (a: number, b: number, p0: V3, p1: V3) => Math.hypot(p1[0] - p0[0], p1[2] - p0[2]) / ((b - a) / 30);
/** a card pop: 0 before the word, up to 1 over 9 frames */
const card = (f: number, at: number) => k01(f, at - 1, at + 8);
const head = (p: V3, y = 1.15): V3 => [p[0], y, p[2]];
const mix = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];

/** the two mid-beat cuts (location changes) */
export const STRIKE_CUT = () => cutF(T('strike', 'আঘাত'));
export const END_CUT = () => cutF(T('ending', 'এসে'));
const BEAT_SCENE: Record<string, string> = {hook: 'living', strike: 'space', date: 'house', sofa: 'living', hole: 'living', fall: 'living', hit: 'living',
  rock: 'living', space: 'space', bruise: 'living', fine: 'living', proof: 'living', fight: 'house', landlady: 'house', ann: 'house', museum: 'museum', ending: 'space'};
/** the location at frame f (TAKESTART: every location change is a camera cut) */
export const sceneOf = (f: number) => {
  const b = shotAt(f).name;
  if (b === 'strike' && f >= STRIKE_CUT()) return 'house';
  if (b === 'ending' && f >= END_CUT()) return 'living';
  return BEAT_SCENE[b];
};

const ANN = 4.3, LADY = 7.7, DOC = 6.2;   // fixed seeds (SEED)
const LAP: V3 = [ANN_SIT[0] + 0.1, 0.5, ANN_SIT[2] + 0.5];
const ROCK_TOP_RADIO: V3 = [RADIO[0] - 0.1, RADIO_H + ROCK_R * 0.8 - 0.03, RADIO[2] + 0.02];
const LIVING_AFTER = ['fall', 'hit', 'rock', 'bruise', 'fine', 'proof', 'ending'];

export function stage(f: number): Stage {
  const P: PersonP[] = [], b = shotAt(f).name, t = f / 30;
  const fx: Fx = {rock: 0, rx: SP[0], ry: SP[1], rz: SP[2], spin: t * 0.6, trail: 0, tx: 1, ty: 0, hole: LIVING_AFTER.includes(b) ? 1 : 0, shaft: 0, dust: 0,
    dent: ['hit', 'rock', 'bruise', 'fine', 'proof', 'ending'].includes(b) ? 1 : 0, dustR: 0, blanket: 1, snore: 0, stars: 0, ice: 0, clip: 0, bruise: 0,
    name: 0, kg: 0, met: 0, first: 0, stampY: 1, proof: 0, cal: 0, usa: 0, roof: 0, msign: 0};
  fx.shaft = fx.hole;
  const add = (who: PersonP['who'], p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who, p, ...seq(f, list), ...o});
  const sitAnn = (list: Act, o: Partial<PersonP> = {}) => add('annh', ANN_SIT, list, {sit: true, seed: ANN, ...o});
  const setRock = (p: V3, k = 1) => { fx.rock = k; fx.rx = p[0]; fx.ry = p[1]; fx.rz = p[2]; };
  const docHead = head(DOC_P, 1.2), annHead = head(ANN_SIT, 0.95), clipPt: V3 = [CLIP[0], CLIP[1], CLIP[2]];

  switch (b) {
    // ---------------- the living room, before ----------------
    case 'hook': {   // warm sleepy afternoon: she dozes on the sofa under the blanket; snore Zs on "ঘুমোচ্ছিলেন"
      fx.snore = k01(f, w('hook', 'ঘুমোচ্ছিলেন') - 20, w('hook', 'ঘুমোচ্ছিলেন'));
      sitAnn([[S('hook'), 'tired', 'closed']], {gaze: LAP});
      break;
    }
    case 'sofa': {   // ANN HODGES tag; she pulls the blanket up on "কম্বল" and settles to sleep on "ঘুমোচ্ছিলেন"
      const k = w('sofa', 'কম্বল'), z = w('sofa', 'ঘুমোচ্ছিলেন');
      fx.name = card(f, w('sofa', 'Ann')); fx.blanket = ease(k01(f, k, k + 14)); fx.snore = k01(f, z + 4, z + 16);
      sitAnn([[S('sofa'), 'idle', 'tired'], [k - 2, 'pull', 'tired'], [k + 16, 'tired', 'tired'], [z, 'tired', 'closed']], gz(f, [[0, 'cam'], [k - 4, LAP]]));
      break;
    }
    // ---------------- the house, a calm autumn day ----------------
    case 'date': {   // 30 NOVEMBER 1954 on "30"; AMERICA on "America।" (SYLACAUGA is the street sign, always there)
      fx.cal = card(f, w('date', '30')); fx.usa = card(f, w('date', 'America।'));
      break;
    }
    // ---------------- the stone comes in ----------------
    case 'hole': {   // the ceiling bursts on "হঠাৎ" (dust), daylight through the jagged hole; the black stone drops in on "কালো"
      const h = S('hole'), k = w('hole', 'কালো');
      fx.hole = ease(k01(f, h, h + 3)); fx.shaft = fx.hole; fx.dust = f >= h ? k01(f, h, h + 42) : 0;
      setRock(mix([HOLE[0], HOLE[1] + 0.35, HOLE[2]], [HOLE[0], 2.15, HOLE[2]], ease(k01(f, k, k + 18))), ease(k01(f, k - 2, k + 4)));
      sitAnn([[S('hole'), 'tired', 'closed']], {gaze: LAP});
      break;
    }
    case 'fall': {   // slow-motion: the stone hangs in the air, 4 KG; it smashes into the radio's top on "radio-তে"
      const r = w('fall', 'radio-তে'), r0 = r - 7, air: V3 = [HOLE[0] - 0.05, 1.7, HOLE[2] - 0.08];
      fx.kg = card(f, w('fall', '4')) * (1 - k01(f, r0 - 6, r0));
      const p = f < r0 ? mix([HOLE[0], 2.15, HOLE[2]], air, ease(k01(f, S('fall'), r0))) : mix(air, ROCK_TOP_RADIO, k01(f, r0, r) ** 2);
      setRock(p); fx.spin = 0.4 * t;
      fx.dent = ease(k01(f, r, r + 3)); fx.dustR = f >= r ? k01(f, r, r + 36) : 0;
      sitAnn([[S('fall'), 'tired', 'closed']], {gaze: LAP});
      break;
    }
    case 'hit': {    // it bounces off the radio in an arc on "লাফিয়ে" and thumps her side on "কোমরে": bonk stars; she jolts awake
      const b0 = w('hit', 'লাফিয়ে'), b1 = w('hit', 'কোমরে');
      let p: V3 = ROCK_TOP_RADIO;
      if (f >= b0 && f < b1) { const u = k01(f, b0, b1); p = mix(ROCK_TOP_RADIO, HIP, u); p[1] += 0.75 * 4 * u * (1 - u); }
      else if (f >= b1) { const u = k01(f, b1, b1 + 12); p = mix(HIP, ROCK_FLOOR, u); p[1] += 0.18 * 4 * u * (1 - u); }
      setRock(p); fx.spin = f >= b0 ? 0.4 * t + 2.5 * k01(f, b0, b1 + 12) : 0.4 * t;
      fx.stars = card(f, b1) * (1 - k01(f, b1 + 34, b1 + 44));
      sitAnn([[S('hit'), 'tired', 'closed'], [b1, 'flex', 'shock'], [b1 + 30, 'idle', 'surprised']],
        gz(f, [[0, LAP], [b1, [HIP[0] + 0.3, 0.5, HIP[2] + 0.4]], [b1 + 14, [ROCK_FLOOR[0], ROCK_FLOOR[1], ROCK_FLOOR[2]]]], 8));
      break;
    }
    case 'rock': {   // the stone on the rug; METEORITE on "meteorite"
      setRock(ROCK_FLOOR); fx.spin = 0.4 * t; fx.met = card(f, w('rock', 'meteorite'));
      sitAnn([[S('rock'), 'idle', 'surprised']], {gaze: [ROCK_FLOOR[0], ROCK_FLOOR[1], ROCK_FLOOR[2]]});
      break;
    }
    // ---------------- after: the doctor, the record ----------------
    case 'bruise': { // the doctor holds up the clipboard diagram; the blue patch blooms on its hip on "নীল"; ice pack on her side
      const n = w('bruise', 'নীল');
      setRock(ROCK_FLOOR); fx.spin = 0.4 * t; fx.clip = 1; fx.ice = 1; fx.bruise = ease(k01(f, n, n + 12));
      sitAnn([[S('bruise'), 'tired', 'sad']], gz(f, [[0, docHead], [n - 6, clipPt]]));
      add('hdoctor', DOC_P, [[S('bruise'), 'present', 'neutral']], {seed: DOC, ...gz(f, [[0, annHead], [n - 8, clipPt]])});
      break;
    }
    case 'fine': {   // thumbs-up on "সুস্থ": she sits up and smiles; 1ST glows over the room on "প্রথম"
      const s = w('fine', 'সুস্থ');
      setRock(ROCK_FLOOR); fx.spin = 0.4 * t; fx.clip = 1; fx.bruise = 1; fx.ice = 1; fx.first = card(f, w('fine', 'প্রথম'));
      sitAnn([[S('fine'), 'tired', 'worried'], [s, 'proud', 'happy']], gz(f, [[0, docHead], [w('fine', 'তিনিই'), 'cam']]));
      add('hdoctor', DOC_P, [[S('fine'), 'idle', 'neutral'], [s - 2, 'cheer', 'happy'], [s + 26, 'idle', 'happy']], {seed: DOC, gaze: annHead});
      break;
    }
    case 'proof': {  // the report sheet with her name; a red PROOF stamp thumps down on "প্রমাণ"
      const p = w('proof', 'প্রমাণ');
      setRock(ROCK_FLOOR); fx.spin = 0.4 * t;
      fx.stampY = f < p ? 1 - ease(k01(f, p - 9, p)) : ease(k01(f, p + 4, p + 14)); fx.proof = k01(f, p, p + 2);
      break;
    }
    // ---------------- the porch ----------------
    case 'fight': {  // the stone on the porch table; the two women step in from left and right, face to face on "লড়াই"
      const a = S('fight') + 6, e = w('fight', 'লড়াই') - 3, pa = lin(f, a, e, ANN_0, ANN_P), pl = lin(f, a, e, LADY_0, LADY_P);
      setRock(ROCK_PORCH); fx.spin = 0;
      add('annh', pa, [[S('fight'), 'walk', 'neutral'], [e, 'idle', 'worried']], {seed: ANN, pace: speed(a, e, ANN_0, ANN_P) / 0.61, gaze: head(LADY_P)});
      add('landlady', pl, [[S('fight'), 'walk', 'neutral'], [e, 'idle', 'angry']], {seed: LADY, pace: speed(a, e, LADY_0, LADY_P) / 0.61, gaze: head(ANN_P)});
      break;
    }
    case 'landlady': {   // she points down at the lawn on "জমিতে", reaches for the stone on "আমার।" (the stone slides her way)
      const j = w('landlady', 'জমিতে'), m = w('landlady', 'আমার', 2), rk: V3 = [PTABLE[0] + 0.1, 0.75, PTABLE[2]];
      setRock([ROCK_PORCH[0] + 0.16 * ease(k01(f, m + 4, m + 14)), ROCK_PORCH[1], ROCK_PORCH[2]]); fx.spin = 0;
      add('landlady', LADY_P, [[S('landlady'), 'talk', 'angry'], [j - 2, 'point', 'angry'], [j + 26, 'talk', 'smug'], [m, 'pull', 'smug']],
        {seed: LADY, talk: true, pointUp: false, ...gz(f, [[0, head(ANN_P)], [j, [LADY_P[0] + 0.3, 0, LADY_P[2] + 1.6]], [j + 24, head(ANN_P)], [m - 2, rk]])});
      add('annh', ANN_P, [[S('landlady'), 'cross', 'worried']], {seed: ANN, gaze: head(LADY_P)});
      break;
    }
    case 'ann': {    // she taps her sore side on "গায়ে" and pulls the stone back to her on "আমার।"
      const g = w('ann', 'গায়ে'), m = w('ann', 'আমার', 2), rk: V3 = [PTABLE[0] - 0.1, 0.75, PTABLE[2]];
      setRock([ROCK_PORCH[0] + 0.16 - 0.32 * ease(k01(f, m + 4, m + 14)), ROCK_PORCH[1], ROCK_PORCH[2]]); fx.spin = 0;
      add('annh', ANN_P, [[S('ann'), 'talk', 'angry'], [g - 2, 'flex', 'angry'], [g + 24, 'talk', 'angry'], [m, 'pull', 'proud']],
        {seed: ANN, talk: true, ...gz(f, [[0, head(LADY_P)], [m - 2, rk], [m + 16, head(LADY_P)]])});
      add('landlady', LADY_P, [[S('ann'), 'cross', 'smug'], [m + 6, 'idle', 'angry']], {seed: LADY, gaze: head(ANN_P)});
      break;
    }
    // ---------------- the museum ----------------
    case 'museum': { // MUSEUM lights up on "museum-কে"; the stone rests in its glass case
      setRock(ROCK_CASE); fx.spin = 0; fx.msign = card(f, w('museum', 'museum-কে'));
      break;
    }
    // ---------------- space ----------------
    case 'strike': { // a glowing stone streaks past the Earth toward the ground; cut to the house roof from above: a white hit on "আঘাত"
      const c = STRIKE_CUT();
      if (f < c) {
        const u = k01(f, S('strike'), c), p0: V3 = [X_S + 3.2, SP[1] + 3.0, 0.4], p1: V3 = [X_S - 1.8, SP[1] - 2.2, 0.4];
        setRock(mix(p0, p1, u)); fx.spin = 3 * t; fx.trail = 1; const d = Math.hypot(p0[0] - p1[0], p0[1] - p1[1]); fx.tx = (p0[0] - p1[0]) / d; fx.ty = (p0[1] - p1[1]) / d;
      } else { fx.roof = 1 - ease(k01(f, c, c + 26)); }
      break;
    }
    case 'space': {  // a fragment of space, billions of years old: it drifts among the stars; the Earth's limb below
      const u = k01(f, S('space'), S('bruise'));
      setRock([SP[0] + 0.5 - 1.0 * u, SP[1] + 0.12 * Math.sin(t * 0.9), SP[2]]); fx.spin = 0.5 * t; fx.trail = 0.25; fx.tx = 1; fx.ty = 0;
      break;
    }
    case 'ending': { // it tumbles past the stars and the Earth; cut on "এসে" to the empty sofa under the hole of light
      const c = END_CUT();
      if (f < c) {
        const u = k01(f, S('ending'), c), p0: V3 = [X_S + 2.2, SP[1] + 0.9, 0.2], p1: V3 = [X_S - 1.6, SP[1] - 0.5, 0.2];
        setRock(mix(p0, p1, u)); fx.spin = 1.2 * t; fx.trail = 0.6; const d = Math.hypot(p0[0] - p1[0], p0[1] - p1[1]); fx.tx = (p0[0] - p1[0]) / d; fx.ty = (p0[1] - p1[1]) / d;
      } else { fx.blanket = 0; }
      break;
    }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
