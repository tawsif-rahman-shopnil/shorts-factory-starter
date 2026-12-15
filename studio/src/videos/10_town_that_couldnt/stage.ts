// STAGE - "10_town_that_couldnt": who / what is where per frame. Identity timeline: frame f = voice time f / 30.
// Every motion is timed from S(beat) / w(beat, word) (BEATSYNC); every location change is a camera cut (sceneOf, TAKESTART).
// One mid-beat cut: [cure2] goes from the council hall to the square on "stage" (a take starts on exactly that word: STAGE_CUT).
// People are generic kit cartoons only: 'troffea' (a 1518 townswoman, the hero red shoes; her name is only text), two doctors,
// three councillors, two musicians, the expert and six townsfolk; the big crowd is small set geometry (set.tsx minis).
// Suffering stays cartoon and non-graphic: sagging, tired faces, a dust puff at her feet.
import {TOTAL, shotAt, T, S} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Who} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {C, TS, SIT, FOLK, CNC_SQ, MUS1, MUS2, DOC1, DOC2, TR0, TR1, CNC, CH_DIR, CH_P1, CH_GAP, STOPS, EXPERT, BOARD, WELL, type V3} from './layout';
export {TOTAL, shotAt};

/** story fx (numbers only: a text fx would count as a jump for BEATSYNC) */
export type Fx = {
  yr: number;                                   // [hook] the 1518 sign pops
  july: number; pin: number; stras: number; france: number;   // [city] map cards; pin 0 = high above .. 1 = in the map
  name: number; door: number;                   // [troffea] FRAU TROFFEA tag, her door 0 shut .. 1 open
  mini: number; mdance: number; msag: number;   // the little crowd: share shown 0..1, dance bounce, sag
  sack: number; sackOn: number;                 // [joined] the dropped sack: 0 in his hand .. 1 on the cobbles
  tally: number; scroll: number;                // [joined] the 10 card, [hundreds] the record scroll unrolling
  stage: number;                                // the wooden stage: 0 not there .. 1 built (stays)
  play: number;                                 // musicians' drum + pipe shown
  c500: number; shoes: number; tap: number;     // [ending] 500 card, the red shoes on the stage edge, their one tap 0..1
  b1: number; b2: number; b3: number;           // [hysteria] chalk: empty bread basket, cloud over houses, MASS HYSTERIA
  dust: number;                                 // one-shot dust puff at her feet (life 0..1)
};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: Fx};

const F = (s: number) => Math.round(s * 30);
/** frame at which word n of `word` in beat `shot` starts */
export const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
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
/** one-shot life 0..1 over n frames from s (0 before, held at 1 = spent after) */
const life = (f: number, s: number, n: number) => (f < s ? 0 : Math.min(1, Math.max(1e-3, (f - s) / n)));
const head = (p: V3, y = 1.0): V3 => [p[0], p[1] + y, p[2]];

/** the mid-beat cut of [cure2]: the council hall -> the square on "stage" */
export const STAGE_CUT = () => cutF(T('cure2', 'stage'));
const BEAT_SCENE: Record<string, string> = {hook: 'square', cure: 'lane', city: 'map', troffea: 'lane', nomusic: 'square', hours: 'square', joined: 'square',
  hundreds: 'square', tired: 'square', nostop: 'square', officials: 'hall', cure2: 'hall', musicians: 'square', worse: 'square', chapel: 'chapel', stops: 'chapel',
  why: 'square', hysteria: 'study', ending: 'square'};
/** the location at frame f (TAKESTART: every location change is a camera cut) */
export const sceneOf = (f: number) => {
  const b = shotAt(f).name;
  if (b === 'cure2' && f >= STAGE_CUT()) return 'square';
  return BEAT_SCENE[b];
};

const TROFFEA = 2.9;   // fixed seeds (SEED)
const SEEDS: Record<string, number> = {doc1: 7.1, doc2: 7.9, cnc1: 8.3, cnc2: 8.9, cnc3: 9.4, mus1: 10.2, mus2: 10.8, expert: 11.5};

export function stage(f: number): Stage {
  const P: PersonP[] = [], b = shotAt(f).name;
  const fx: Fx = {yr: 0, july: 0, pin: 0, stras: 0, france: 0, name: 0, door: 0, mini: 0, mdance: 0, msag: 0, sack: 0, sackOn: 0, tally: 0, scroll: 0,
    stage: 0, play: 0, c500: 0, shoes: 0, tap: 0, b1: 0, b2: 0, b3: 0, dust: 0};
  const extra: string[] = [];
  const add = (who: Who, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who, p, ...seq(f, list), seed: SEEDS[who], ...o});
  const troffea = (p: V3, list: Act, o: Partial<PersonP> = {}) => add('troffea', p, list, {seed: TROFFEA, ...o});
  const tf: V3 = head(TS, 0.9);
  /** the six townsfolk round the dance floor: `acts(i)` gives each one's list */
  const folk = (acts: (i: number) => Act, o: (i: number) => Partial<PersonP> = () => ({})) =>
    FOLK.forEach(([who, x, z, seed], i) => add(who as Who, [C[0] + x, 0, C[2] + z], acts(i), {seed, gaze: tf, ...o(i)}));
  // the stage, once built, stays in the square
  const sc = STAGE_CUT();
  fx.stage = f < sc ? 0 : ease(k01(f, sc + 2, sc + 22));

  switch (b) {
    // ---------------- 1518: the square starts dancing ----------------
    case 'hook': {   // the 1518 sign on "1518"; on "নাচতে" the whole square breaks into dance
      const d = w('hook', 'নাচতে');
      fx.yr = card(f, S('hook') + 1); fx.mini = 0.4; fx.mdance = ease(k01(f, d, d + 12));
      troffea(TS, [[S('hook'), 'idle', 'neutral'], [d, 'bounce', 'happy']], {gaze: 'cam'});
      folk((i) => [[S('hook'), 'idle', 'neutral'], [d + 2 + i * 2, 'bounce', i % 2 ? 'happy' : 'grin']], () => ({gaze: 'cam'}));
      break;
    }
    case 'cure': {   // two doctors in the lane: they stroke their chins on "ডাক্তারদের", then point the way: "আরও নাচো।"
      const d = w('cure', 'ডাক্তারদের'), a = w('cure', 'আরও');
      const sq: V3 = [DOC1[0] - 4, 1.0, DOC1[2] + 0.5];
      add('doc1', DOC1, [[S('cure'), 'idle', 'neutral'], [d, 'think', 'smug'], [a - 2, 'point', 'proud']], gz(f, [[0, 'cam'], [d, sq]], 10));
      add('doc2', DOC2, [[S('cure'), 'idle', 'neutral'], [d + 4, 'think', 'smirk'], [a, 'present', 'happy']], gz(f, [[0, 'cam'], [d + 4, DOC1]], 10));
      break;
    }
    case 'city': {   // the map: JULY 1518 on "July"; the pin drops on "Strasbourg"; FRANCE on "France-এ।"
      fx.july = card(f, w('city', 'July')); const s = w('city', 'Strasbourg');
      fx.pin = ease(k01(f, s - 2, s + 8)); fx.stras = card(f, s + 6); fx.france = card(f, w('city', 'France-এ'));
      break;
    }
    case 'troffea': {   // her door opens; FRAU TROFFEA on "Frau"; she walks into the street on "রাস্তায়"; she starts dancing on "নাচতে"
      const a = w('troffea', 'মহিলা') - 2, e = w('troffea', 'বেরিয়ে') + 4, d = w('troffea', 'নাচতে');
      // She is already on the threshold at the cut. Start past her bonnet and finish the swing before she walks.
      fx.door = 0.85 + 0.15 * ease(k01(f, S('troffea'), S('troffea') + 10));
      fx.name = card(f, w('troffea', 'Frau'));
      const along: V3 = [TR1[0] + (TR1[0] - TR0[0]) * 3, 1.0, TR1[2] + (TR1[2] - TR0[2]) * 3];
      troffea(lin(f, a, e, TR0, TR1), [[S('troffea'), 'idle', 'neutral'], [a, 'walk', 'neutral'], [e, 'idle', 'surprised'], [d, 'bounce', 'happy']],
        {pace: speed(a, e, TR0, TR1) / 0.61, ...gz(f, [[0, 'cam'], [a - 10, along], [e, 'cam']], 10)});
      break;
    }
    // ---------------- alone, then joined ----------------
    case 'nomusic': {   // she dances alone by the well; two neighbours stand puzzled at the edge
      troffea(TS, [[S('nomusic'), 'bounce', 'happy']], {gaze: 'cam'});
      add('tw5', [C[0] - 5.4, 0, C[2] - 4.5], [[S('nomusic'), 'idle', 'worried']], {seed: 5.3, gaze: tf});
      add('tw6', [C[0] + 3.3, 0, C[2] - 3.0], [[S('nomusic'), 'cross', 'surprised']], {seed: 6.7, gaze: tf});
      break;
    }
    case 'hours': {   // locked-off: she keeps dancing while the sun swings round (shadows sweep) and a night passes on "দিনের"
      extra.push('sunsweep');
      troffea(TS, [[S('hours'), 'bounce', 'happy'], [w('hours', 'দিনের'), 'bounce', 'tired']], {gaze: 'cam'});
      break;
    }
    case 'joined': {   // a man drops his sack and joins on "আরেকজন"; ten on "দশজন।"; dozens on "ডজন।"
      const o = w('joined', 'আরেকজন'), t = w('joined', 'দশজন'), z = w('joined', 'ডজন');
      fx.sack = ease(k01(f, o, o + 8)); fx.sackOn = 1; fx.tally = card(f, t);
      fx.mini = 0.04 * ease(k01(f, t, t + 10)) + 0.3 * ease(k01(f, z, z + 18)); fx.mdance = 1;
      troffea(TS, [[S('joined'), 'bounce', 'tired']], {gaze: 'cam'});
      folk((i) => i === 0 ? [[S('joined'), 'idle', 'surprised'], [o + 4, 'bounce', 'happy']] : [[S('joined'), 'idle', 'surprised'], [t + (i - 1) * 3, 'bounce', i % 2 ? 'happy' : 'grin']],
        (i) => (i === 0 ? {gaze: 'cam'} : {}));
      break;
    }
    case 'hundreds': {  // the record scroll unrolls on "record"; the square fills with hundreds of dancers on "শত"
      const r = w('hundreds', 'record'), s = w('hundreds', 'শত');
      fx.scroll = ease(k01(f, r - 2, r + 14)); fx.mini = 0.34 + 0.66 * ease(k01(f, s, s + 30)); fx.mdance = 1;
      troffea(TS, [[S('hundreds'), 'bounce', 'tired']], {gaze: 'cam'});
      folk((i) => [[S('hundreds'), 'bounce', i % 2 ? 'happy' : 'tired']]);
      break;
    }
    case 'tired': {     // exhausted: she sits on the well rim, the dancers sag; close on her feet on "পা" (a dust puff)
      const p = w('tired', 'পা'); fx.mini = 1; fx.mdance = 0.45; fx.msag = 1; fx.dust = life(f, p + 2, 36);
      troffea(SIT, [[S('tired'), 'tired', 'tired']], {sit: true, gaze: 'cam'});
      const sag = w('tired', 'ক্লান্ত');
      folk((i) => [[S('tired'), i === 1 || i === 3 ? 'bounce' : 'tired', 'tired'], [sag + i * 2, i % 2 ? 'slump' : 'tired', 'tired']]);
      break;
    }
    case 'nostop': {    // she can't stop: on "থামতে" she bounces again, worried
      const s = w('nostop', 'থামতে'); fx.mini = 1; fx.mdance = 0.8; fx.msag = 0.5;
      troffea([SIT[0], 0, SIT[2] + 0.3], [[S('nostop'), 'tired', 'tired'], [s, 'bounce', 'worried']], {gaze: 'cam'});
      folk((i) => [[S('nostop'), 'bounce', i % 2 ? 'worried' : 'tired']]);
      break;
    }
    // ---------------- the council ----------------
    case 'officials': { // three councillors at the long table on "কর্তারা"; one rubs his head on "ভাবলেন,"
      const k = w('officials', 'কর্তারা'), v = w('officials', 'ভাবলেন');
      add('cnc1', CNC[0], [[S('officials'), 'idle', 'worried'], [v, 'think', 'worried']], gz(f, [[0, 'cam'], [k, head(CNC[1], 0.95)], [v, 'cam']], 10));
      add('cnc2', CNC[1], [[S('officials'), 'cross', 'neutral']], gz(f, [[0, 'cam'], [k + 6, head(CNC[0], 0.95)]], 10));
      add('cnc3', CNC[2], [[S('officials'), 'idle', 'worried']], gz(f, [[0, 'cam'], [k + 10, head(CNC[1], 0.95)]], 10));
      break;
    }
    case 'cure2': {     // the hall: one lifts a finger, proud, on "নেচেই"; cut on "stage" to the square: the stage rises
      if (f < sc) {
        const n = w('cure2', 'নেচেই');
        add('cnc1', CNC[0], [[S('cure2'), 'idle', 'neutral']], {gaze: head(CNC[1], 0.95)});
        add('cnc2', CNC[1], [[S('cure2'), 'idle', 'neutral'], [n - 2, 'eureka', 'proud']], {gaze: 'cam'});
        add('cnc3', CNC[2], [[S('cure2'), 'idle', 'surprised']], {gaze: head(CNC[1], 0.95)});
      } else {
        fx.mini = 1; fx.mdance = 0.8;
        troffea(TS, [[sc, 'bounce', 'tired']], {gaze: 'cam'});
        folk((i) => [[sc, 'bounce', i % 2 ? 'tired' : 'happy']]);
      }
      break;
    }
    case 'musicians': { // drummer and piper on the stage play on "musician"; the crowd dances harder on "নাচে।"
      const n = w('musicians', 'নাচে'); fx.play = 1; fx.mini = 1; fx.mdance = 0.8 + 0.6 * ease(k01(f, n - 4, n + 8));
      add('mus1', MUS1, [[S('musicians'), 'flex', 'happy']], {inCar: true, gaze: 'cam'});
      add('mus2', MUS2, [[S('musicians'), 'think', 'happy']], {inCar: true, gaze: [MUS1[0], MUS1[1] + 1, MUS1[2] + 0.4]});
      troffea(TS, [[S('musicians'), 'bounce', 'tired']], {gaze: 'cam'});
      // The near dancers lower their hands before the pullback, then join in on the last word.
      const lower = w('musicians', 'যাতে') - 16;
      folk((i) => i === 1 || i === 3
        ? [[S('musicians'), 'bounce', 'tired'], [lower, 'tired', 'tired'], [n, 'bounce', 'grin']]
        : [[S('musicians'), 'bounce', i % 2 ? 'tired' : 'grin']]);
      break;
    }
    case 'worse': {     // the crowd swells and sags; before the hall the councillors are shocked on "খারাপ"
      const k = w('worse', 'খারাপ'); fx.play = 1; fx.mini = 1; fx.mdance = 1.1; fx.msag = 0.3 + 0.5 * ease(k01(f, k - 6, k + 20));
      troffea(TS, [[S('worse'), 'bounce', 'tired']], {gaze: 'cam'});
      folk((i) => [[S('worse'), i % 2 ? 'bounce' : 'tired', 'tired']]);
      ['cnc1', 'cnc2', 'cnc3'].forEach((who, i) => add(who as Who, CNC_SQ[i], [[S('worse'), 'idle', 'worried'], [k - 2 + i * 2, i === 1 ? 'shrug' : 'cross', 'shock']], {gaze: C}));
      break;
    }
    // ---------------- the chapel ----------------
    case 'chapel': {    // a slow line of tired dancers walks up the path to the chapel on "ধর্মীয়"
      const a = S('chapel') + 2, e = S('stops') + 40;
      const d = 0.62 * (e - a) / 30;   // 0.62 m/s
      const who: Who[] = ['tw2', 'troffea', 'tw1', 'tw4', 'tw3'];
      who.forEach((wh, i) => {
        const p1: V3 = [CH_P1[0] - CH_DIR[0] * CH_GAP * i, 0, CH_P1[2] - CH_DIR[2] * CH_GAP * i];
        const p0: V3 = [p1[0] - CH_DIR[0] * d, 0, p1[2] - CH_DIR[2] * d];
        const p = lin(f, a, e, p0, p1);
        add(wh, p, [[S('chapel'), 'walk', 'tired']], {seed: wh === 'troffea' ? TROFFEA : 20 + i, pace: speed(a, e, p0, p1) / 0.61, gaze: [p[0] + CH_DIR[0] * 3, 1.0, p[2] + CH_DIR[2] * 3]});
      });
      break;
    }
    case 'stops': {     // they slow and stop one by one on "ধীরে"; her red shoes go still last, on "থামে।"
      const s = w('stops', 'ধীরে'), e = w('stops', 'থামে');
      const who: Who[] = ['tw2', 'tw1', 'troffea', 'tw4', 'tw3'];
      who.forEach((wh, i) => {
        const stop = wh === 'troffea' ? e : s + [0, 10, 0, 18, 26][i];
        add(wh, STOPS[i], [[S('stops'), 'bounce', 'tired'], [stop, 'idle', 'tired'], [stop + 24, 'idle', 'closed']], {seed: wh === 'troffea' ? TROFFEA : 30 + i, gaze: 'cam'});
      });
      break;
    }
    // ---------------- no answer ----------------
    case 'why': break;   // the square empty at dusk, the stage abandoned
    case 'hysteria': {  // the expert at the chalkboard: basket on "খিদে", cloud on "ভয়", MASS HYSTERIA on "mass"
      const e = w('hysteria', 'expert'), h = w('hysteria', 'খিদে'), v = w('hysteria', 'ভয়'), m = w('hysteria', 'mass');
      fx.b1 = card(f, h); fx.b2 = card(f, v); fx.b3 = ease(k01(f, m - 2, m + 16));
      const bd: V3 = [BOARD[0], BOARD[1], BOARD[2]];
      add('expert', EXPERT, [[S('hysteria'), 'idle', 'neutral'], [e, 'present', 'smug'], [h - 4, 'point', 'neutral'], [m - 20, 'idle', 'smirk']],
        gz(f, [[0, 'cam'], [h - 6, bd], [m + 20, 'cam']], 10));
      break;
    }
    case 'ending': {    // the calm square today: the red shoes on the stage edge; 500 on "500"; one tiny tap on "নেচে"
      const n = w('ending', 'নেচে'); fx.shoes = 1; fx.c500 = card(f, w('ending', '500'));
      fx.tap = f < n ? 0 : f < n + 8 ? Math.sin(Math.PI * (f - n) / 8) : 0;
      break;
    }
  }
  if (b === 'nomusic' || b === 'hours') fx.mini = 0;
  void WELL;
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
