import {cl, ease, FPS, S, shotAt, T, TOTAL, type V3} from '../../engine/core/clock';
import {CART_K, LOOKS} from '../../engine/chars/charparts';
import {seq, type ActName, type PersonP} from '../../engine/chars/rig';
import type {Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {cabinX, capSeat, coSeat, corridor, crew2At, crew3At, hangarP, rooms, stewardAt, waist, wardX,
  yokeL, yokeR, type Beat} from './layout';

export {TOTAL, shotAt};
export const sceneOf = (f: number) => rooms[shotAt(f).name as Beat];

// ---- the cast: generic kit cartoons in airline uniforms (never a likeness of the real crew)
const NAVY = '#203858', SHIRT = '#fff8eb', GOLD = '#ecad46', TROUSER = '#192941';
LOOKS.youngman = {...LOOKS.youngman, hat: undefined, outfit: 'suit', main: NAVY, second: SHIRT, accent: GOLD, pants: TROUSER, shoe: '#211f29'};   // captain
LOOKS.shopper2 = {...LOOKS.shopper2, hat: undefined, mustache: false, outfit: 'suit', main: NAVY, second: SHIRT, accent: GOLD, pants: TROUSER, shoe: '#211f29'};   // co-pilot
LOOKS.man = {...LOOKS.man, hat: undefined, outfit: 'vest', main: '#2b2f3a', second: '#f6f4ee', accent: '#8a2434', pants: '#2b2f3a', bigArms: false, wide: 1.08};   // steward
LOOKS.youngwoman = {...LOOKS.youngwoman, outfit: 'dress', main: '#26324e', second: '#f4ead6', accent: '#c8202a', dots: undefined};   // cabin crew
LOOKS.official = {...LOOKS.official, main: '#26324e', second: '#f4f6fa', accent: '#c8202a', pants: '#26324e'};   // cabin crew
LOOKS.tw1 = {...LOOKS.tw1, main: '#4f6f8f', second: '#37506a', accent: '#f2b234', hatCol: '#37506a'};   // mechanic
for (const w of ['woman', 'shopper', 'magee'] as const) LOOKS[w] = {...LOOKS[w], hat: undefined};

// Absolute frame of a spoken word (the same rounding as the captions).
const w = (beat: Beat, word: string, n = 1) => Math.round(FPS * T(beat, word, n));
export const cue = {
  height: w('blowout', '17,000'), glass: w('blowout', 'কাঁচ'), burst: w('blowout', 'উড়ে'),
  you: w('empty', 'আপনি'), doWhat: w('empty', 'করবেন'),
  june: w('date', 'June'), england: w('date', 'England-এর'),
  ba: S('route'), brum: w('route', 'Birmingham'), spain: w('route', 'Spain-এর'), malaga: w('route', 'Malaga'),
  n87: w('souls', '87'), bang: w('souls', 'বিকট'),
  loose: w('glass', 'খুলে'), gone: w('glass', 'উড়ে'),
  tim: w('pulled', 'Tim'), pull: w('pulled', 'টেনে'), took: w('pulled', 'নিল'),
  only: w('legs', 'শুধু'), inside: w('legs', 'ভেতরে'),
  nigel: w('grab', 'Nigel'), leap: w('grab', 'লাফিয়ে'), waist: w('grab', 'কোমর'), lock: w('grab', 'জাপটে'),
  bone: w('cold', 'হাড়কাঁপানো'), tug1: w('cold', 'টানছে', 1), tug2: w('cold', 'টানছে', 2),
  numb: w('numb', 'অবশ'),
  two: w('more', 'দুজন'), hold: w('more', 'ধরে'),
  dead: w('hope', 'বেঁচে'), still: w('hope', 'তবু'), never: w('hope', 'ছাড়লেন'),
  engine: w('engine', 'engine-এ'), body: w('engine', 'শরীরটা'),
  alastair: w('copilot', 'Alastair'), down: w('copilot', 'নামিয়ে'),
  safe: w('runway', 'নিরাপদ'), landing: w('runway', 'landing'),
  alive: w('alive', 'বেঁচে'), bones: w('alive', 'হাড়'),
  but: w('frostbite', 'কিন্তু'), lived: w('frostbite', 'বেঁচে'),
  five: S('back'), again: S('flying'),
  why: w('why', 'কারণটা'), fitted: w('why', 'লাগানো'), screen: w('why', 'windscreen'),
  n84: w('screws', '84টাই'), wrong: w('screws', 'ভুল'),
  co: w('saved', 'co-pilot'),
  hands: w('hands', 'হাত'), never2: w('hands', 'ছাড়েনি'),
};

const r = (f: number, a: number, b: number) => ease((f - a) / (b - a));
/** hands of a rig person on a world point (applyGrip solves the arms); k = grip weight */
const grip = (t: V3, k = 1) => ({p: [t[0] + 0.3 * t[1], 0, t[2]] as V3, ry: 0, sc: t[1] / CART_K, k});
const lerpV = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const dist = (a: V3, b: V3) => Math.hypot(b[0] - a[0], b[2] - a[2]);

/** a walk at constant speed from `a` to `b` (frames, absolute), with pace = speed / 0.61 (PACE) */
function walker(f: number, beat: Beat, a: number, b: number, from: V3, to: V3, rest: ActName = 'idle', expr: Expr = 'worried') {
  const pace = dist(from, to) / ((b - a) / FPS) / 0.61, s0 = S(beat);
  const p = lerpV(from, to, cl((f - a) / (b - a)));
  return {p, pace, ...seq(f - s0, [[0, 'idle', expr], [a - s0, 'walk', expr], [b - s0, rest, expr]], 4)};
}

/** where the hands lock on the captain: the waist slides toward the frame on each tug, the steward's grip slips on "অবশ" */
export function waistAt(slide: number, slip = 0): V3 {
  return [waist[0], waist[1] + 0.03 * slide - 0.06 * slip, waist[2] - 0.07 * slide];
}

function crew(f: number, beat: Beat, fx: Fx): PersonP[] {
  const hold = waistAt(fx.slide, fx.slip);
  const stew: V3 = [stewardAt[0] + 0.12, 0.62, stewardAt[2] + 0.06];   // the steward's back, for crew 2
  const c2: V3 = [crew2At[0] + 0.1, 0.6, crew2At[2] + 0.1];              // crew 2's back, for crew 3
  const expr = (a: Expr, b: Expr, at: number): Expr => (f < at ? a : b);
  const steward = (extra: Partial<PersonP>): PersonP => ({who: 'man', p: stewardAt, view: 'side', dir: 1, seed: 41,
    act: 'idle', expr: 'worried', hold: grip(hold), ...extra});
  switch (beat) {
    case 'grab': {
      const run = walker(f, beat, S('grab') + 3, cue.leap - 2, corridor(3.25), stewardAt, 'idle', 'angry');
      return [{who: 'man', view: 'side', dir: 1, seed: 41, ...run, hold: grip(hold, r(f, cue.leap, cue.lock + 4))}];
    }
    case 'cold': case 'numb':
      return [steward({expr: beat === 'numb' ? 'tired' : 'angry', sweat: beat === 'numb'})];
    case 'more': {
      // the two crew stand behind the steward (revealed by the pull back) and lock on as he says "ধরে"
      const k = r(f, cue.hold - 6, cue.hold + 6);
      return [steward({expr: 'tired'}),
        {who: 'youngwoman', p: crew2At, view: 'side', dir: 1, seed: 42, act: 'idle', expr: 'worried', hold: grip(stew, k)},
        {who: 'official', p: crew3At, view: 'side', dir: 1, seed: 43, act: 'idle', expr: 'worried', hold: grip(c2, k)}];
    }
    case 'hope': case 'hands':
      return [steward({expr: beat === 'hope' ? expr('worried', 'sad', cue.dead) : 'tired'}),
        {who: 'youngwoman', p: crew2At, view: 'side', dir: 1, seed: 42, act: 'idle',
          expr: beat === 'hope' ? expr(expr('worried', 'sad', cue.dead), 'angry', cue.still) : 'worried', hold: grip(stew)},
        {who: 'official', p: crew3At, view: 'side', dir: 1, seed: 43, act: 'idle',
          expr: beat === 'hope' ? expr('sad', 'angry', cue.still) : 'worried', hold: grip(c2)}];
  }
  return [];
}

// Seated passengers face the aisle camera (rows face -z, toward the cockpit).
const PAX: [PersonP['who'], number, number, Expr][] = [
  ['woman', -1.05, 0.95, 'neutral'], ['magee', -0.5, 0.95, 'neutral'], ['grandma', 0.5, 0.95, 'happy'],
  ['kid', 1.05, 0.95, 'happy'], ['shopper', -0.5, 1.9, 'neutral'], ['aud2', 0.5, 1.9, 'neutral'],
  ['jpm2', -1.05, 2.85, 'neutral'], ['tw4', 1.05, 2.85, 'neutral'],
];

function cast(f: number, beat: Beat, fx: Fx): PersonP[] {
  switch (beat) {
    case 'blowout': case 'glass':
      return [{who: 'youngman', p: capSeat, view: 'back', sit: true, seed: 31, act: 'idle', expr: 'neutral'},
        {who: 'shopper2', p: coSeat, view: 'back', sit: true, seed: 32, act: 'idle', expr: 'neutral'}];
    case 'pulled':
      return [{who: 'shopper2', p: coSeat, view: 'back', sit: true, seed: 32, act: 'idle', expr: 'worried'}];
    case 'empty': case 'copilot':
      return [{who: 'shopper2', p: coSeat, view: 'side', dir: 1, sit: true, seed: 32, act: 'idle',
        expr: beat === 'empty' ? 'shock' as Expr : 'angry', hold: grip(yokeR)}];
    case 'flying':
      return [{who: 'youngman', p: capSeat, view: 'side', dir: 1, sit: true, seed: 31, act: 'idle', expr: 'proud', hold: grip(yokeL)}];
    case 'souls':
      return PAX.map(([who, x, z, e], i) => ({who, p: [cabinX + x, 0, z] as V3, view: 'front', sit: true, seed: 50 + i,
        act: 'idle', ...seq(f - S('souls'), [[0, 'idle', e], [cue.bang - S('souls'), 'idle', 'surprised']], 4), gaze: 'cam' as const}));
    case 'alive': case 'frostbite':
      return [{who: 'youngman', p: [wardX, 0, 0], view: 'front', sit: true, seed: 31, act: 'slump',
        expr: beat === 'alive' ? (f < cue.alive ? 'tired' : 'neutral') : (f < cue.lived ? 'neutral' : 'happy'),
        gaze: 'cam'}];
    case 'why':
      return [{who: 'tw1', p: [hangarP[0] + 4.55, 0, hangarP[2] - 0.68], view: 'side', dir: -1, seed: 60, act: 'idle', expr: 'neutral',
        hold: grip([hangarP[0] + 4.8, 0.86 + 0.05 * Math.sin(f * 0.08), hangarP[2] - 0.4], 1)}];
  }
  return crew(f, beat, fx);
}

function motion(f: number, beat: Beat) {
  const a = S(beat), lf = f - a;
  const fx = {
    beat, room: rooms[beat], drift: lf * 0.01,
    paneL: 1, open: 1, papers: 1, body: 0, pull: 1, slide: 0, slip: 0, frost: 0.55, tilt: 0, belt: 1,
    jolt: 0, x: 0, height: 0, pitch: 0, spring: 0, spin: 0, noseSpin: 0, bank: 0,
    route: 0, brum: 0, malaga: 0, arrow: 0, engine: 0, red: 0, wrong: 0, flip: 0, melt: 0, lamp: 1,
  };
  switch (beat) {
    case 'blowout':
      fx.paneL = r(f, cue.burst - 1, cue.burst + 9);
      fx.open = r(f, cue.burst - 1, cue.burst + 5);
      fx.papers = cl((f - cue.burst) / 5);
      fx.frost = 0; fx.belt = 0;
      break;
    case 'glass':
      fx.paneL = 0.18 * r(f, cue.loose - 2, cue.loose + 6) + 0.82 * r(f, cue.gone - 1, cue.gone + 8);
      fx.open = r(f, cue.gone - 1, cue.gone + 5);
      fx.papers = cl((f - cue.gone) / 5);
      fx.frost = 0; fx.belt = 0;
      break;
    case 'empty':
      fx.body = 1; fx.frost = 0.12;
      break;
    case 'pulled':
      fx.body = 1; fx.pull = r(f, cue.pull - 4, cue.took + 12); fx.frost = 0.2;
      fx.papers = 1; fx.belt = r(f, cue.took, cue.took + 10);
      break;
    case 'legs': fx.body = 1; fx.frost = 0.3 + 0.1 * r(f, a, cue.inside); break;
    case 'grab': fx.body = 1; fx.frost = 0.4; break;
    case 'cold':
      fx.body = 1; fx.frost = 0.4 + 0.55 * r(f, cue.bone - 6, cue.bone + 30);
      fx.slide = 0.5 * r(f, cue.tug1 - 2, cue.tug1 + 10) + 0.5 * r(f, cue.tug2 - 2, cue.tug2 + 10);
      break;
    case 'numb': fx.body = 1; fx.frost = 0.95; fx.slide = 1; fx.slip = r(f, cue.numb - 3, cue.numb + 12); break;
    case 'more': case 'hope': fx.body = 1; fx.frost = 0.95; fx.slide = 1; fx.slip = 1; break;
    case 'copilot': fx.body = 1; fx.frost = 0.95; fx.slide = 1; fx.tilt = 0.06 * r(f, cue.down - 8, cue.down + 30); break;
    case 'hands': fx.body = 1; fx.frost = 0.95; fx.slide = 1; fx.slip = 1; fx.melt = r(f, a, TOTAL); break;
    case 'flying': fx.paneL = 0; fx.open = 0; fx.papers = 0; fx.frost = 0; fx.belt = 0; break;
    case 'souls': fx.jolt = Math.exp(-Math.max(0, f - cue.bang) / 6) * Math.sin(Math.max(0, f - cue.bang) * 1.9) * (f >= cue.bang ? 1 : 0); break;
    case 'date': fx.x = lf * 0.02; fx.bank = 0.03 * Math.sin(lf * 0.02); break;
    case 'saved': fx.x = lf * 0.02; break;
    case 'route':
      fx.brum = r(f, cue.brum - 4, cue.brum + 4);
      fx.route = r(f, cue.brum + 2, cue.malaga);
      fx.malaga = r(f, cue.malaga - 4, cue.malaga + 4);
      break;
    case 'engine':
      fx.arrow = r(f, cue.body - 6, cue.engine);
      fx.engine = r(f, cue.engine - 3, cue.engine + 4);
      break;
    case 'screws':
      fx.red = r(f, cue.n84 - 2, cue.n84 + 18);
      fx.wrong = r(f, cue.wrong - 6, cue.wrong + 8);
      break;
    case 'back': fx.flip = r(f, a + 2, a + 30); break;
    case 'runway': {
      const speed = 0.14, past = Math.max(0, f - cue.safe);
      fx.x = lf * speed;
      fx.height = 0.55 * (1 - r(f, a - 20, cue.safe));
      fx.pitch = 0.07 * (1 - r(f, cue.safe + 2, cue.landing + 6));
      fx.spring = 0.06 * (r(f, cue.safe, cue.safe + 5) - r(f, cue.safe + 5, cue.safe + 15));
      fx.spin = -speed * past / 0.265;
      fx.noseSpin = -speed * Math.max(0, f - cue.landing - 6) / 0.192;
      break;
    }
    case 'why': fx.lamp = 1; break;
  }
  return fx;
}

export type Fx = ReturnType<typeof motion>;
export function stage(f: number) {
  const beat = shotAt(f).name as Beat;
  const fx = motion(f, beat);
  return {people: cast(f, beat, fx), fx, extra: [] as string[],
    carts: [] as CartP[], cars: [] as CarP[], meters: [] as MeterP[], things: {} as Things,
    clock: 9, nStoryCars: 0};
}
export type Stage = ReturnType<typeof stage>;
