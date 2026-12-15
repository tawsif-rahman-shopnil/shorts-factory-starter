// STAGE - "05_miss_unsinkable_woman": who / what is where per frame. Identity timeline: frame f = voice time f / 30.
// Every motion is timed from S(beat) / w(beat, word) (BEATSYNC); every location change is a camera cut on a beat (sceneOf).
// Violet Jessop is named in the script; she is shown ONLY as a generic kit cartoon (looks 'violet' = stewardess, 'violetn' =
// nurse), never a likeness. Ships carry their names as painted text. Everyone else is a generic kit cartoon:
// the sailor = man, the officer = cop, passengers = woman / grandma / kid / shopper2 / youngman / magee, the patient = man.
// Nothing graphic: [toll] is an empty sea with debris, [hit] is a cartoon bonk with stars.
import {TOTAL, shotAt, T, S} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {D2R, X_D, X_T, CONTACT, warAt, W_RY, W_HOLD, TWIN_O, TWIN_T, ICE_X0, ICE_X1, LB, LB_SHIP, WARSEA, MINE, JB, SB, TEA, MODELS, UV,
  BEDS, BED_Z, X_W, type V3} from './layout';
export {TOTAL, shotAt};

/** one ship: k 0 liner / 1 hospital ship / 2 warship; name index (NAMES in set.tsx); nk name paint 0..1; lit = portholes glow */
export type ShipF = {k: number; x: number; y: number; z: number; ry: number; pitch: number; roll: number; name: number; nk: number; dent: number; scrape: number; lit: number; smoke: number};
/** one lifeboat: position, yaw, oar phase (rad), painted number shown */
export type BoatF = {x: number; z: number; ry: number; row: number; num: number};
/** story fx (numbers only: a text fx would count as a jump for BEATSYNC) */
export type Fx = {
  sky: number; dawn: number; flow: number;          // sea sky 0 day / 1 night / 2 haze; dawn glow 0..1; water drift (m/s, the ships sail)
  ships: ShipF[]; boats: BoatF[];
  ice: number; chunks: number; mist: number;        // the iceberg shown, ice chunks falling 0..1, frost mist 0..1
  debris: number; c1500: number;                    // [toll]
  spray: number; blast: number; splash: number;     // ram spray 0..1 (life), the mine's water column 0..1, Violet's splash 0..1
  mine: number;                                     // the sea mine shown ([minec])
  year: number; yk: number;                         // TITLE: which year card (1 1911, 2 1912, 3 1916), pop 0..1
  m: number[]; ic: number[];                        // TITLE: the three ship models (pop), their accident icons (pop)
  tag: number; cup: number; cal: number; suit: number; sx: number; sz: number;   // DECK: name tag pop, cup on the table, calendar years, suitcase shown at (sx, sz)
  hull: number; fin: number; stars: number;         // UNDER: hull x offset, the keel fin depth 0..1, bonk stars 0..1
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
/** a card pop: 0 before the word, up to 1 over 9 frames */
const card = (f: number, at: number) => k01(f, at - 1, at + 8);
/** piecewise-linear curve over absolute frames */
const curve = (f: number, keys: [number, number][]) => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (f <= keys[i][0]) { const [a, x] = keys[i - 1], [b, y] = keys[i]; return x + (y - x) * (f - a) / Math.max(1e-6, b - a); }
  return keys[keys.length - 1][1];
};
const ship = (o: Partial<ShipF>): ShipF => ({k: 0, x: 0, y: 0, z: 0, ry: 0, pitch: 0, roll: 0, name: 0, nk: 1, dent: 0, scrape: 0, lit: 0, smoke: 0, ...o});
const boat = (o: Partial<BoatF>): BoatF => ({x: 0, z: 0, ry: 0, row: 0, num: 0, ...o});
/** a point in a boat's frame (dx along the boat, dz across) */
const inBoat = (b: BoatF, dx: number, dz: number, y = 0): V3 => [b.x + dx * Math.cos(b.ry) + dz * Math.sin(b.ry), y, b.z - dx * Math.sin(b.ry) + dz * Math.cos(b.ry)];

const BEAT_SCENE: Record<string, string> = {hook: 'sea', intro: 'deck', olympic: 'title', olysea: 'sea', hawke: 'sea', crash1: 'sea', safe: 'deck',
  titanic: 'title', twins: 'sea', iceberg: 'sea', toll: 'sea', lifeboat: 'sea', war: 'title', warsea: 'sea', britannic: 'ward', hship: 'sea',
  mine: 'sea', minec: 'sea', sinkb: 'sea', jump: 'sea', hit: 'under', surface: 'sea', three: 'title', twist: 'deck', ending: 'deck'};
/** the location at frame f (TAKESTART: every location change is a camera cut, and every beat here starts a take) */
export const sceneOf = (f: number) => BEAT_SCENE[shotAt(f).name];
export const NIGHT = new Set(['hook', 'iceberg', 'toll', 'lifeboat']);

// seeds (one per person; blinks and glances never re-roll)
const VIO = 3.1, MAN = 4.7, WOM = 5.3, GRA = 6.9, KID = 8.2, SH2 = 9.4, YM = 10.6, MAG = 11.8, COP = 13.2, PAT = 14.4;
// the warship run in [hawke] / [crash1]: s metres along its heading (40 = the ram touches)
const IMPACT = () => w('crash1', 'ধাক্কা') + 1;
const warS = (f: number) => curve(f, [[S('hawke'), 24], [w('hawke', 'HMS') - 6, W_HOLD - 0.5], [w('hawke', 'HMS') + 10, W_HOLD], [IMPACT() - 12, W_HOLD + 0.6], [IMPACT(), 40],
  [IMPACT() + 10, 38.8], [w('crash1', 'বাঁচল'), 38], [S('safe'), 38]]);
// Britannic bow-down pitch over [sinkb] .. [surface] (deg)
const BRIT_PITCH = (f: number) => curve(f, [[S('sinkb'), 0], [w('sinkb', 'ডুবতে'), -2], [S('jump'), -6], [S('hit'), -9]]);

export function stage(f: number): Stage {
  const P: PersonP[] = [], b = shotAt(f).name, t = f / 30;
  const fx: Fx = {sky: 0, dawn: 0, flow: 0, ships: [], boats: [], ice: 0, chunks: 0, mist: 0, debris: 0, c1500: 0, spray: 0, blast: 0, splash: 0, mine: 0,
    year: 0, yk: 0, m: [0, 0, 0], ic: [0, 0, 0], tag: 0, cup: 0, cal: 0, suit: 0, sx: 0, sz: 0, hull: 0, fin: 0, stars: 0};
  const add = (who: PersonP['who'], p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who, p, ...seq(f, list), ...o});
  if (NIGHT.has(b)) fx.sky = 1;

  switch (b) {
    // ======================= SEA =======================
    case 'hook': {   // night: TITANIC bow-down, portholes glowing; Violet watches from a lifeboat in the foreground
      const dub = w('hook', 'ডুবতে'), big = w('hook', 'সবচেয়ে');
      fx.ships = [ship({x: 6, z: -44, name: 1, lit: 1, pitch: -(9 + 9 * ease(k01(f, dub - 4, dub + 50))), y: -1.2 - 0.9 * k01(f, dub - 4, dub + 120)})];
      const B = boat({x: -1.2, z: 6, ry: 0.35, row: 0.6 * Math.sin(t * 1.3)}); fx.boats = [B];
      add('violet', inBoat(B, -0.2, 0), [[0, 'idle', 'sad'], [big - 2, 'idle', 'smirk']], {sit: true, seed: VIO, ...gz(f, [[0, [6, 4, -44]], [big - 14, 'cam']], 30)});   // a slow look round (the ship is behind her)
      add('man', inBoat(B, 1.05, 0), [[0, 'pull', 'tired']], {sit: true, seed: MAN, gaze: [6, 3, -44]});
      add('grandma', inBoat(B, -1.15, 0), [[0, 'idle', 'worried']], {sit: true, seed: GRA, gaze: [6, 3, -44]});
      break;
    }
    case 'olysea': {   // 1911, a bright day: OLYMPIC sails; the camera trucks along the hull to her name
      fx.flow = 4; fx.ships = [ship({name: 0, smoke: 1})];
      break;
    }
    case 'hawke': case 'crash1': {   // the grey warship comes alongside and its ram bow strikes the liner's side
      const s = warS(f), p = warAt(s), hit = k01(f, IMPACT(), IMPACT() + 4);   // ramps over 4 frames (no one-frame jump near the cut)
      fx.flow = 1.5;
      fx.ships = [ship({name: 0, dent: hit, smoke: 1, roll: hit > 0 ? -2.2 * hit * Math.exp(-(f - IMPACT()) / 14) * Math.cos((f - IMPACT()) * 0.35) : 0}),
        ship({k: 2, x: p[0], z: p[2], ry: W_RY, name: 3, smoke: 1})];
      if (b === 'crash1') fx.spray = f >= IMPACT() ? k01(f, IMPACT(), IMPACT() + 40) : 0;
      void CONTACT;
      break;
    }
    case 'twins': {   // 1912, harbour-calm: OLYMPIC (left) and her new sister (right); her name is painted on "Titanic"
      fx.ships = [ship({x: TWIN_O[0], z: TWIN_O[2], name: 0}), ship({x: TWIN_T[0], z: TWIN_T[2], name: 1, nk: k01(f, w('twins', 'Titanic') - 2, w('twins', 'Titanic') + 10)})];
      break;
    }
    case 'iceberg': {   // night: the berg looms; the liner's bow scrapes along it; ice chunks fall; frost mist on the black water
      const hitF = w('iceberg', 'ধাক্কা'), cold = w('iceberg', 'হিমশীতল');
      const x = ICE_X0 + (ICE_X1 - ICE_X0) * k01(f, S('iceberg'), S('toll'));
      fx.flow = 0.6; fx.ice = 1;
      fx.ships = [ship({x, name: 1, lit: 1, smoke: 1, scrape: k01(f, hitF, hitF + 60), roll: f >= hitF ? 1.2 * Math.sin((f - hitF) * 0.25) * Math.exp(-(f - hitF) / 25) : 0})];
      fx.chunks = f >= hitF ? 1 : 0; fx.mist = ease(k01(f, cold - 6, cold + 20));
      break;
    }
    case 'toll': {   // the empty night sea where the ship was: floating deck chairs and debris; "1,500+"
      fx.debris = 1; fx.c1500 = card(f, w('toll', '1,500-এরও'));
      break;
    }
    case 'lifeboat': {   // boat 16 in the dark, the liner far behind; push to the number; she rows away as dawn comes up
      const live = w('lifeboat', 'বেঁচে');
      fx.dawn = ease(k01(f, live - 4, S('war')));
      fx.ships = [ship({x: LB_SHIP[0], z: LB_SHIP[2], ry: 0.25, name: 1, lit: 1, pitch: -14, y: -2.2})];
      const B = boat({x: LB[0] - 0.9 * Math.max(0, (f - live) / 30), z: LB[2], ry: 0, row: 0.7 * Math.sin(t * 2.2), num: 1}); fx.boats = [B];
      add('violet', inBoat(B, -0.25, 0), [[S('lifeboat'), 'idle', 'worried'], [live, 'idle', 'happy']], {sit: true, seed: VIO, ...gz(f, [[0, [LB_SHIP[0], 3, LB_SHIP[2]]], [live + 2, 'cam']], 10)});
      add('man', inBoat(B, 1.0, 0), [[S('lifeboat'), 'pull', 'tired']], {sit: true, seed: MAN, gaze: inBoat(B, -0.25, 0, 1.1)});
      add('woman', inBoat(B, -1.25, 0), [[S('lifeboat'), 'idle', 'worried']], {sit: true, seed: WOM, gaze: [LB_SHIP[0], 3, LB_SHIP[2]]});
      break;
    }
    case 'warsea': {   // 1916, war: a hazy grey sea, a warship silhouette with smoke on the horizon
      fx.sky = 2; fx.flow = 0.8;
      fx.ships = [ship({k: 2, x: WARSEA[0], z: WARSEA[2], ry: 0.25, name: 3, nk: 0, smoke: 1}), ship({k: 2, x: WARSEA[0] - 46, z: WARSEA[2] - 30, ry: 0.1, name: 3, nk: 0, smoke: 1})];
      break;
    }
    case 'hship': case 'mine': case 'minec': case 'sinkb': case 'jump': case 'surface': {   // the white hospital ship BRITANNIC
      fx.sky = 2;
      const pitch = b === 'hship' || b === 'mine' || b === 'minec' ? 0 : BRIT_PITCH(f), roll = b === 'hship' || b === 'mine' || b === 'minec' ? 0 : 0.6 * pitch;
      fx.ships = [ship({k: 1, name: 2, smoke: 1, pitch, roll, y: b === 'hship' ? 0 : pitch * 0.12})];
      if (b === 'hship') fx.flow = 3;
      if (b === 'mine') { const bo = w('mine', 'বিস্ফোরণ'); fx.blast = f >= bo ? k01(f, bo, bo + 75) : 0; }
      if (b === 'minec') { fx.ships = []; fx.mine = 1; }
      if (b === 'jump') {   // a lifeboat by the stern; Violet stands, then leaps into the sea on "লাফ"
        const B = boat({x: JB[0], z: JB[2], ry: 0.15, row: 0.15 * Math.sin(t * 1.5)}); fx.boats = [B];
        // the leap: an 18-frame arc out over the water, then she sinks (every step < 0.3 m per frame: POP)
        const lp = w('jump', 'লাফ'), u = k01(f, lp - 2, lp + 16), dive = k01(f, lp + 16, lp + 40), base = inBoat(B, -0.2, 0);
        const acts: Act = [[S('jump'), 'idle', 'worried'], [lp - 14, 'idle', 'surprised'], [lp - 2, 'cheer', 'surprised']], eye = gz(f, [[0, [0, 6, 0]], [lp - 16, 'cam']], 10);
        if (f < lp - 2) add('violetn', base, acts, {seed: VIO, ...eye});
        else add('violetn', [base[0], 0.9 * Math.sin(Math.PI * u) - 4.2 * dive, base[2] + 2.0 * u], acts, {sit: true, seed: VIO, ...eye});
        fx.splash = f >= lp + 15 ? k01(f, lp + 15, lp + 55) : 0;
        add('man', inBoat(B, 1.05, 0), [[S('jump'), 'pull', 'worried']], {sit: true, seed: MAN, ...gz(f, [[0, inBoat(B, -0.2, 0, 1.1)], [lp + 4, inBoat(B, -0.2, 2.2, 0.2)]], 10)});
        add('shopper2', inBoat(B, -1.2, 0), [[S('jump'), 'idle', 'worried']], {sit: true, seed: SH2, ...gz(f, [[0, [-20, 5, 0]], [lp + 4, inBoat(B, -0.2, 2.2, 0.2)]], 10)});
      }
      if (b === 'surface') {   // she bobs up beside the rescue boat; the sailor reaches for her; she smiles on "বেঁচে"
        fx.ships[0].x = -30; fx.ships[0].z = -55;
        const B = boat({x: SB[0], z: SB[2], ry: 0.2, row: 0}); fx.boats = [B];
        const live = w('surface', 'বেঁচে'), bob = 0.05 * Math.sin(t * 2.4);
        add('violetn', inBoat(B, 0.2, 1.55, -0.78 + bob), [[S('surface'), 'idle', 'tired'], [live, 'idle', 'happy']], {sit: true, seed: VIO, ...gz(f, [[0, inBoat(B, 0.6, 0.3, 1.2)], [live, 'cam']], 10)});
        add('man', inBoat(B, 0.75, 0.25), [[S('surface'), 'pull', 'worried'], [live, 'idle', 'happy']], {seed: MAN, gaze: inBoat(B, 0.2, 1.55, 0.5)});
      }
      break;
    }
    // ======================= DECK =======================
    case 'intro': {   // a warm day on deck: Violet in her stewardess cap and apron walks to a passenger's table and sets a cup down
      const a = S('intro'), e = w('intro', 'কাজ') - 8, p0: V3 = [X_D - 4.6, 0, 1.2], p1: V3 = [X_D - 0.75, 0, 1.0];
      const u = k01(f, a, e), p: V3 = [p0[0] + (p1[0] - p0[0]) * u, 0, p0[2] + (p1[2] - p0[2]) * u];
      const v = Math.hypot(p1[0] - p0[0], p1[2] - p0[2]) / ((e - a) / 30);
      fx.tag = card(f, a) * (1 - ease(k01(f, e - 6, e + 3))); fx.cup = f >= w('intro', 'কাজ') + 4 ? 1 : 0;
      add('violet', p, [[a, 'walk', 'happy'], [e, 'idle', 'happy'], [e + 6, 'present', 'happy']], {seed: VIO, pace: v / 0.61, ...gz(f, [[0, [p1[0] + 3, 1.2, p1[2]]], [e, [TEA[0] + 0.75, 1.0, TEA[2] - 0.35]], [w('intro', 'করতেন') + 4, 'cam']], 10)});
      add('youngman', [TEA[0] + 0.85, 0, TEA[2] - 0.4], [[a, 'idle', 'happy']], {sit: true, seed: YM, gaze: [p[0], 1.1, p[2]]});
      break;
    }
    case 'safe': {   // cut-in: Violet at the rail, safe - a relieved breath
      add('violet', [X_D + 6, 0, 3.55], [[S('safe'), 'idle', 'closed'], [S('safe') + 14, 'idle', 'happy']], {seed: VIO, ...gz(f, [[0, [X_D + 2, 1.6, 12]], [S('safe') + 10, 'cam']], 10)});
      break;
    }
    case 'twist': {   // golden day: Violet, back in uniform, walks the deck of yet another liner with a suitcase; turns and smiles
      const a = S('twist') + 2, e = w('twist', 'পরেও'), p0: V3 = [X_D - 6.5, 0, 1.4], p1: V3 = [X_D - 3.4, 0, 1.4];
      const u = k01(f, a, e), p: V3 = [p0[0] + (p1[0] - p0[0]) * u, 0, p0[2]];
      const v = (p1[0] - p0[0]) / ((e - a) / 30), sm = w('twist', 'ছাড়েননি');
      fx.suit = 1; fx.sx = p[0] + 0.27; fx.sz = p[2] + 0.12;
      add('violet', p, [[S('twist'), 'idle', 'happy'], [a, 'walk', 'happy'], [e, 'idle', 'smirk'], [sm, 'idle', 'grin']], {seed: VIO, pace: v / 0.61, ...gz(f, [[0, [p1[0] + 4, 1.3, p1[2]]], [sm - 4, 'cam']], 10)});
      break;
    }
    case 'ending': {   // she serves tea for years (the calendar flips); the camera rises to the lifebuoy: MISS UNSINKABLE
      fx.cal = 5 * ease(k01(f, w('ending', 'বছর'), w('ending', 'গেছেন') + 10)); fx.cup = 1;
      add('violet', [X_D + 1.25, 0, 0.75], [[S('ending'), 'present', 'happy'], [S('ending') + 50, 'idle', 'happy']], {seed: VIO, ...gz(f, [[0, [TEA[0] - 0.75, 1.0, TEA[2] - 0.3]], [w('ending', 'লোকে'), 'cam']], 10)});
      add('magee', [TEA[0] - 0.85, 0, TEA[2] - 0.35], [[S('ending'), 'idle', 'happy']], {sit: true, seed: MAG, gaze: [X_D + 1.25, 1.1, 0.75]});
      break;
    }
    // ======================= WARD =======================
    case 'britannic': {   // the hospital-ship ward: Violet, now a nurse, tucks a blanket on a patient's bed
      const nurse = w('britannic', 'nurse');
      add('violetn', [BEDS[2] - 0.95, 0, BED_Z + 0.55], [[S('britannic'), 'idle', 'happy'], [nurse - 6, 'push', 'happy'], [nurse + 24, 'idle', 'happy']], {seed: VIO, ...gz(f, [[0, [BEDS[2], 0.9, BED_Z]], [nurse + 30, 'cam']], 10)});
      add('man', [BEDS[2] + 0.05, 0.1, BED_Z - 0.35], [[S('britannic'), 'idle', 'happy']], {sit: true, seed: PAT, gaze: [BEDS[2] - 0.95, 1.1, BED_Z + 0.55]});
      void X_W;
      break;
    }
    // ======================= TITLE =======================
    case 'olympic': fx.year = 1; fx.yk = card(f, S('olympic')); break;
    case 'titanic': fx.year = 2; fx.yk = card(f, S('titanic')); break;
    case 'war': fx.year = 3; fx.yk = card(f, S('war')); break;
    case 'three': {   // three little sister ships light up; an accident icon over each; one small Violet in front
      const t1 = w('three', 'তিনটে', 1), t2 = w('three', 'তিনটে', 2), on = w('three', 'একজনই');
      fx.m = [card(f, t1), card(f, w('three', 'sister')), card(f, w('three', 'ship'))];
      fx.ic = [card(f, t2 + 4), card(f, t2 + 12), card(f, t2 + 20)];
      add('violet', [MODELS[1][0], 0, 5.6], [[S('three'), 'idle', 'neutral'], [on, 'idle', 'proud']], {seed: VIO, ...gz(f, [[0, [X_T, 1.2, 0]], [on, 'cam']], 10)});
      break;
    }
    // ======================= UNDER =======================
    case 'hit': {   // under water: the dark hull slides overhead; on "আঘাত" its keel catches her head - a soft flash and cartoon stars
      const hk = w('hit', 'আঘাত');
      fx.hull = -18 + 9 * (f - S('hit')) / 30;
      fx.fin = ease(k01(f, hk - 14, hk)) * (1 - ease(k01(f, hk + 6, hk + 26)));
      fx.stars = f >= hk ? 1 : 0;
      add('violetn', UV, [[S('hit'), 'idle', 'worried'], [hk, 'idle', 'surprised'], [hk + 20, 'idle', 'tired']], {sit: true, seed: VIO, ...gz(f, [[0, [UV[0] - 3, 7, 0]], [hk - 30, [UV[0] + 2, 6, 0]], [hk + 22, 'cam']], 10)});
      break;
    }
  }
  void D2R; void MINE; void COP; void KID;
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 12, nStoryCars: 0, fx};
}
