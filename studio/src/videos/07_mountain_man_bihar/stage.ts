// STAGE - "07_mountain_man_bihar": who / what is where per frame. Identity timeline: frame f = voice time f / 30.
// Every motion is timed from S(beat) / wi(word index) (BEATSYNC); every location change is a camera cut (sceneOf, TAKESTART:
// every beat starts its own take and stays in one place).
// People are generic kit cartoons only: 'dashrath' (white vest + dhoti, from lalbihari; 'dashrathm' / 'dashratho' = the same
// man with greying / grey hair), 'falguni' (saree, from patni), 'chacha' (the goat buyer), gramin1-6 (villagers). The real
// names appear only as text tags; "Mountain Man" only as text on a roadside board.
// Non-graphic: no blood or wound ever; the fall is told by the dropped water pot and her pained face.
import {TOTAL, shotAt, S} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS_REAL} from './timeline';
import {HOOK_P, WORK, VOW_P, MOCK, DAILY0, DAILY1, YEARS_P, FIELD_P, WALK_W0, WALK_W1, POT_LATE, POT_LOVE, PATH_END, PASS_WALK, PASS_SIDE, SELLER, BUYER,
  TOWN_WALK, plugFront, type V3} from './layout';
export {TOTAL, shotAt};

/** story fx (numbers only: a text fx would count as a jump for BEATSYNC) */
export type Fx = {
  cut: number; crack: number;                       // the slot through the ridge 0..1, the first crack line on the rock face 0..1
  work: number;                                     // frames since the first swing, negative before the tools appear
  dust: number;                                     // 1 = chips + dust at each strike
  hookHam: number;                                  // [hook] the hammer lands in his hand 0..1
  pot: number; potX: number; potY: number; potZ: number; potR: number;   // the brass water pot (0 hidden): position + roll
  tagD: number; tagF: number;                       // name tags DASHRATH MANJHI / FALGUNI DEVI pop 0..1
  townSign: number;                                 // [town] the TOWN -> sign pop
  goatK: number; coins: number; tHam: number; tChi: number;   // [goats] goats led to the buyer 0..1, coin bundle, hammer / chisel in his hands
  bihar: number; gaya: number; gehl: number;        // map: BIHAR card, GAYA card + pin, GEHLAUR label
  route: number; routeOp: number; k55: number; green: number; k15: number;   // map: red route drawn 0..1, its opacity, 55 KM card, green line 0..1, 15 KM card
  y60: number; y82: number; arrow: number;          // map: 1960 / 1982 cards, the arrow sweep 0..1
  count: number; countK: number;                    // [years] the counter board value (0 = blank, 1, 10, 22) and its pop
  sun: number;                                      // [daily] [years] the sun's run across the sky 0..1 (0 = none)
  c110: number; board: number;                      // [path] 110 m card, [title] MOUNTAIN MAN board
  hamRest: number; pathHam: number;                 // [hammer] the worn hammer on the rock, [path] the hammer at the old man's side
  glow: number;                                     // warm light at the far end of the cut 0..1
};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: Fx};

const F = (s: number) => Math.round(s * 30);
/** frame at which word number i of the script starts (index into WORDS_REAL; the word is written in the comment) */
const wi = (i: number) => F(WORDS_REAL[i][1]);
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
/** a card pop: 0 before the frame, up to 1 over 9 frames */
const card = (f: number, at: number) => k01(f, at - 1, at + 8);
const head = (p: V3, y = 1.1): V3 => [p[0], y, p[2]];

const BEAT_SCENE: Record<string, string> = {hook: 'ridge', mountain: 'ridge', place: 'map', town: 'village', detour: 'map', wife: 'ridge', late: 'ridge',
  vow: 'ridge', goats: 'village', start: 'ridge', mock: 'ridge', daily: 'ridge', years: 'ridge', dates: 'map', path: 'pass', shorter: 'map',
  title: 'pass', hammer: 'pass', love: 'ridge'};
/** the location at frame f (TAKESTART: every location change is a camera cut; every beat starts a take) */
export const sceneOf = (f: number) => BEAT_SCENE[shotAt(f).name];

const DS = 3.7, FS_ = 5.2, G1 = 6.3, G2 = 7.1, G3 = 8.4, G4 = 9.6, G5 = 10.2, G6 = 11.7, CH = 12.8;   // fixed seeds (SEED)
const RIDGE_HI: V3 = [0, 14, -14];   // the top of the ridge (eye-lines up)
const FACE_PT: V3 = [0, 0.9, -8];    // the rock face in the slot

/** cut depth over the story: a crack only until [years], then 0.2 / 0.6 / 0.95 on its three counts, open from [path] on */
const cutAt = (f: number, b: string) => {
  if (['path', 'shorter', 'title', 'hammer', 'love'].includes(b)) return 1;
  if (b !== 'years') return 0;
  return 0.2 * ease(k01(f, wi(82), wi(82) + 14)) + 0.4 * ease(k01(f, wi(85), wi(85) + 16)) + 0.35 * ease(k01(f, wi(89), wi(89) + 16));   // এক / দশ / 22
};

export function stage(f: number): Stage {
  const P: PersonP[] = [], b = shotAt(f).name;
  const fx: Fx = {cut: cutAt(f, b), crack: 0, work: -1, dust: 0, hookHam: 0, pot: 0, potX: 0, potY: 0, potZ: 0, potR: 0,
    tagD: 0, tagF: 0, townSign: 0, goatK: 0, coins: 0, tHam: 0, tChi: 0, bihar: 0, gaya: 0, gehl: 0, route: 0, routeOp: 1, k55: 0, green: 0, k15: 0,
    y60: 0, y82: 0, arrow: 0, count: 0, countK: 0, sun: 0, c110: 0, board: 0, hamRest: 0, pathHam: 0, glow: 0};
  const add = (who: PersonP['who'], p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who, p, ...seq(f, list), ...o});
  if (['start', 'mock', 'daily', 'years'].includes(b)) fx.crack = 1;
  if (['path', 'title', 'love'].includes(b)) fx.glow = 1;

  switch (b) {
    // ---------------- the ridge ----------------
    case 'hook': {           // a lone man on the track, then the hammer lands in his hand
      fx.hookHam = card(f, wi(3));   // হাতুড়ি
      add('dashrath', HOOK_P, [[S('hook'), 'idle', 'neutral']], {seed: DS, gaze: [HOOK_P[0], 4, -8]});
      break;
    }
    case 'mountain': {       // crane up over his shoulder to the giant ridge; the path runs into the rock and stops
      fx.hookHam = 1;
      add('dashrath', HOOK_P, [[S('mountain'), 'idle', 'neutral'], [wi(10) - 4, 'idle', 'worried']], {seed: DS, view: 'back', ...gz(f, [[0, [HOOK_P[0], 4, -8]], [wi(6), RIDGE_HI]])});   // পাহাড়, / আটকে
      break;
    }
    case 'wife': {           // Dashrath in the field; his wife comes along the rocky path with a water pot, slips on "আহত", the pot drops and rolls
      const a = S('wife'), sl = wi(40);   // আহত
      fx.tagD = card(f, a) * (1 - card(f, wi(34) - 8));
      fx.tagF = card(f, wi(35)) * (1 - card(f, wi(38)));
      add('dashrath', FIELD_P, [[a, 'idle', 'neutral']], {seed: DS, ...gz(f, [[0, [FIELD_P[0] - 1, 0.2, FIELD_P[2] + 1]], [a + 40, [FIELD_P[0] - 3, 0.6, FIELD_P[2] + 2]]])});
      const p = lin(f, a, sl, WALK_W0, WALK_W1), walking = f < sl;
      add('falguni', p, [[a, 'walk', 'neutral'], [sl, 'slump', 'worried'], [sl + 16, 'tired', 'sad']],
        walking ? {seed: FS_, pace: speed(a, sl, WALK_W0, WALK_W1) / 0.61} : {seed: FS_, ...gz(f, [[sl, [POT_LATE[0], 0.2, POT_LATE[2]]]])});
      // the pot: on her head while she walks; on the slip it drops forward and rolls to a stop in the dust (no blood, no wound)
      const u = k01(f, sl, sl + 10), r = ease(k01(f, sl + 8, sl + 30));
      fx.pot = 1;
      if (f < sl) { fx.potX = p[0]; fx.potY = 1.36; fx.potZ = p[2]; fx.potR = 0; }
      else { fx.potX = WALK_W1[0] - 0.4 * u - 0.6 * r; fx.potY = 1.36 + (POT_LATE[1] - 1.36) * u * u; fx.potZ = WALK_W1[2] + 0.2 * u + 0.3 * r; fx.potR = 0.9 * u + 4.5 * r; }
      break;
    }
    case 'late': {           // dusk: the long track round the hill, the town light far out of reach; the pot lying still
      fx.pot = 1; fx.potX = POT_LATE[0]; fx.potY = POT_LATE[1]; fx.potZ = POT_LATE[2]; fx.potR = 5.4;
      break;
    }
    case 'vow': {            // low evening sun: he faces the rock, sad -> angry; eye-line up the ridge on "প্রতিজ্ঞা"; palm on the rock on "আটকাবে"
      const pr = wi(51), at = wi(58);   // প্রতিজ্ঞা / আটকাবে
      add('dashrath', VOW_P, [[S('vow'), 'idle', 'sad'], [pr - 2, 'idle', 'angry'], [at - 4, 'point', 'angry']],
        {seed: DS, ...gz(f, [[0, FACE_PT], [pr, RIDGE_HI], [at - 4, [VOW_P[0], 0.9, -8]]], 12)});
      break;
    }
    case 'start': {          // in profile at the rock face, chisel set; the first strike lands on "ভাঙতে"
      const hit = wi(71);
      fx.work = f - (hit - 14); fx.dust = 1; fx.crack = k01(f, hit, hit + 6);
      add('dashrath', WORK, [[S('start') - 9, 'present', 'angry'], [hit + 10, 'present', 'closed']], {seed: DS, view: 'side', dir: 1, gaze: FACE_PT});
      break;
    }
    case 'mock': {           // three villagers laugh at him; one taps his own head; he keeps working in the background, small
      const h = wi(75), pg = wi(76);   // হাসল। / পাগল
      fx.work = f - S('mock'); fx.dust = 1;
      add('dashrath', WORK, [[S('mock') - 9, 'present', 'closed']], {seed: DS, view: 'side', dir: 1, gaze: FACE_PT, bg: true});
      // Let the two outer villagers fold their arms before the push to the middle villager.
      add('gramin1', MOCK[0], [[S('mock'), 'idle', 'smirk'], [h, 'cheer', 'grin'], [pg - 14, 'cross', 'grin']], {seed: G1, ...gz(f, [[0, head(WORK, 0.8)], [h, head(MOCK[1])]])});
      add('gramin2', MOCK[1], [[S('mock'), 'cross', 'smug'], [h + 3, 'cheer', 'grin'], [pg - 2, 'think', 'smirk']], {seed: G2, ...gz(f, [[0, head(WORK, 0.8)], [h + 3, head(MOCK[0])], [pg, 'cam']])});
      add('gramin4', MOCK[2], [[S('mock'), 'idle', 'smirk'], [h + 5, 'cheer', 'grin'], [pg - 12, 'cross', 'grin']], {seed: G4, ...gz(f, [[0, head(WORK, 0.8)], [h + 5, head(MOCK[1])]])});
      break;
    }
    case 'daily': {          // the same framing, the sun races across the sky: he walks in from the village path and strikes again
      const a = S('daily'), e = wi(81);   // থাকলেন।
      const p = lin(f, a, e, DAILY0, DAILY1);
      fx.sun = k01(f, a, S('years')); fx.work = f - (e + 8); fx.dust = 1;
      add('dashrath', p, [[a, 'walk', 'neutral'], [e, 'present', 'closed']],
        {seed: DS, view: 'side', dir: 1, pace: speed(a, e, DAILY0, DAILY1) / 0.61, gaze: FACE_PT});
      break;
    }
    case 'years': {          // locked-off time-lapse: the counter flips 1 / 10 / 22, the slot deepens, his hair greys a step at a time
      const one = wi(82), ten = wi(85), tw = wi(89);   // এক / দশ / 22
      fx.count = f < ten ? 1 : f < tw ? 10 : 22; fx.countK = card(f, one);
      fx.sun = ((f - S('years')) / 70) % 1;   // the sun runs across the sky again and again (fast days; position only, no flicker)
      const who: PersonP['who'] = f < ten ? 'dashrath' : f < tw ? 'dashrathm' : 'dashratho';
      add(who, YEARS_P, [[S('years'), 'tired', 'tired']], {seed: DS, gaze: [0, 1.2, plugFront(fx.cut)]});
      break;
    }
    // ---------------- the cut (the finished pass) ----------------
    case 'path': {           // travel through the finished cut toward the bright far end; 110 m on the path; the old man at the far end
      fx.c110 = card(f, wi(98)); fx.pathHam = 1;   // 110
      add('dashratho', PATH_END, [[S('path'), 'idle', 'neutral'], [wi(103) - 3, 'proud', 'proud']], {seed: DS, gaze: 'cam'});   // বানালেন।
      break;
    }
    case 'title': {          // villagers walk out through the cut; he stands proud at the side; MOUNTAIN MAN board on "Mountain"
      const a = S('title'), e = S('hammer');
      fx.board = card(f, wi(116));   // Mountain
      add('dashratho', PASS_SIDE, [[a, 'proud', 'proud']], {seed: DS, ...gz(f, [[0, [0, 1.1, -12]], [wi(116), 'cam']])});
      (['gramin3', 'gramin5', 'gramin6'] as PersonP['who'][]).forEach((who, i) => { const [p0, p1] = PASS_WALK[i];
        add(who, lin(f, a, e, p0, p1), [[a, 'walk', 'happy']], {seed: [G3, G5, G6][i], pace: speed(a, e, p0, p1) / 0.61}); });
      break;
    }
    case 'hammer': {         // close on the worn hammer resting on a rock
      fx.hamRest = 1;
      break;
    }
    case 'love': {           // golden light: the straight cut through the ridge; the old water pot set on a rock at its mouth
      fx.pot = 1; [fx.potX, fx.potY, fx.potZ] = POT_LOVE;
      break;
    }
    // ---------------- the village ----------------
    case 'town': {           // villagers set out on the path; the TOWN -> sign on "শহরে"
      const a = S('town'), e = S('detour');
      fx.townSign = card(f, wi(21));   // শহরে
      (['gramin3', 'gramin5', 'gramin6'] as PersonP['who'][]).forEach((who, i) => { const [p0, p1] = TOWN_WALK[i];
        add(who, lin(f, a, e, p0, p1), [[a, 'walk', 'neutral']], {seed: [G3, G5, G6][i], pace: speed(a, e, p0, p1) / 0.61}); });
      break;
    }
    case 'goats': {          // he hands the goats' rope to the buyer, gets a small cloth of coins; then hammer and chisel in his hands
      const g = wi(61), s = wi(62), h = wi(65), c = wi(67);   // ছাগল / বিক্রি / হাতুড়ি / ছেনি
      // Keep both goats between the two men until the coins have changed hands.
      fx.goatK = 0.15 * ease(k01(f, g, s + 12)) + 0.85 * ease(k01(f, h - 14, h + 6));
      fx.coins = card(f, s + 4) * (1 - k01(f, h - 12, h - 5));
      fx.tHam = card(f, h); fx.tChi = card(f, c);
      add('dashrath', SELLER, [[S('goats'), 'idle', 'sad'], [g - 2, 'present', 'sad'], [s + 10, 'idle', 'sad'], [h - 8, 'present', 'neutral']],
        {seed: DS, ...gz(f, [[0, head(BUYER)], [h - 8, [SELLER[0], 0.75, SELLER[2] + 0.4]]])});
      add('chacha', BUYER, [[S('goats'), 'idle', 'smirk'], [s - 2, 'present', 'smirk'], [s + 12, 'cross', 'smug']], {seed: CH, ...gz(f, [[0, head(SELLER)], [g + 8, [BUYER[0] - 0.8, 0.3, BUYER[2] + 0.6]]])});
      break;
    }
    // ---------------- the map ----------------
    case 'place': {          // BIHAR, then GAYA with a pin, then the village dot: GEHLAUR
      fx.bihar = card(f, S('place')) * (1 - card(f, wi(14) - 10));
      fx.gaya = card(f, wi(14)); fx.gehl = card(f, wi(17));   // Gaya / Gehlaur।
      break;
    }
    case 'detour': {         // the red dotted route draws itself all the way round the end of the ridge; 55 KM lands
      fx.gehl = 1; fx.route = ease(k01(f, wi(26) - 6, wi(29))); fx.k55 = card(f, wi(30));   // ঘুরে / প্রায় / 55
      break;
    }
    case 'dates': {          // 1960, the arrow sweeps, 1982
      fx.gehl = 1; fx.y60 = card(f, wi(91)); fx.arrow = ease(k01(f, wi(92) - 4, wi(93))); fx.y82 = card(f, wi(93));   // 1960 / থেকে / 1982,
      break;
    }
    case 'shorter': {        // the long red 55 KM route; it fades and the short green line through the ridge draws; 15 KM
      const n = wi(107);   // নেমে
      fx.gehl = 1; fx.route = 1; fx.k55 = card(f, S('shorter')) * (1 - k01(f, n, n + 12)); fx.routeOp = 1 - 0.75 * k01(f, n, n + 12);
      fx.green = ease(k01(f, n, n + 18)); fx.k15 = card(f, wi(110));   // 15
      break;
    }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
void TOTAL;
