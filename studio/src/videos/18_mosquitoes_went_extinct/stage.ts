import {cl, ease, FPS, S, shotAt, T, TOTAL, type V3} from '../../engine/core/clock';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CartP} from '../../engine/kits/grocery/store';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import {blooms, deskZ, lip, modelY, modelZ, windowSun} from './layout';

export {shotAt, TOTAL};
export function sceneOf(f: number) {
  switch (shotAt(f).name) {
    case 'dawn': case 'miss': case 'rethink': return 'window';
    case 'larvae': return 'shallows';
    case 'predators': case 'pollen': case 'ready': return 'bank';
    default: return 'bench';
  }
}

// Round once on the absolute clock, including words in the middle of a sentence.
const w = (beat: string, word: string, n = 1) => Math.round(T(beat, word, n) * FPS);
const c = {
  insect: w('dawn', 'মশা'), vanish: w('dawn', 'উধাও'),
  miss: w('miss', 'মিস'), fact: w('miss', 'আগে'),
  malaria: w('spread', 'malaria'), dengue: w('spread', 'dengue-সহ'), spread: w('spread', 'ছড়ায়'),
  year: w('loss', 'বছর'), loss: w('loss', 'মারা'),
  unfold: w('species', '3,000-এরও'), rows: w('species', 'species'),
  few: w('few', 'অল্প'), cluster: w('few', 'কয়েকটাই'), arm: w('few', 'মানুষকে'),
  touch: w('female', 'কামড়ায়'), female: w('female', 'স্ত্রী'), imagine: w('female', 'এবার'),
  fold: w('gone', 'উধাও'), less: w('gone', 'কমে'),
  saved: w('lives', 'বাঁচতে'), turn: w('lives', 'অন্য'), side: w('lives', 'দিকটা'),
  larva: w('larvae', 'লার্ভা'), fish: w('larvae', 'মাছ'), meal: w('larvae', 'খাবার'),
  bird: w('predators', 'পাখি'), frog: w('predators', 'ব্যাঙ'), catch: w('predators', 'খায়'),
  next: w('predators', 'কিছু'), sip: w('pollen', 'রস'), cross: w('pollen', 'pollination-এও'),
  brush: w('pollen', 'সাহায্য'), pollen: w('pollen', 'করে'),
  doubt: w('debate', 'একমত'), disagree: w('debate', 'নন'), present: w('debate', 'কেউ'),
  space: w('outcomes', 'জায়গা'), other: w('outcomes', 'বলেন'), effect: w('outcomes', 'প্রভাব'),
  deep: w('outcomes', 'গভীর'), hate: w('rethink', 'ঘৃণা'), lower: w('rethink', 'করি'),
  gaze: w('ready', 'আমরা'), end: w('ready', 'তৈরি'),
};
const gz = (f: number, at: number, gaze0: V3, gaze: V3, span = 14) =>
  ({gaze0, gaze, gk: cl((f - at) / span)});

function cast(f: number, name: string): PersonP[] {
  const start = S(name);
  const sun: V3 = [windowSun[0] + 0.34, windowSun[1], windowSun[2]];
  const sketch: V3 = [-0.37, 0.8, -0.48];
  const observer: PersonP = {who: 'youngwoman', p: [-0.18, 0, deskZ], seed: 31, dir: 1, view: 'front'};
  if (name === 'miss') return [{...observer, ...gz(f, c.fact - 9, sun, sketch),
    ...seq(f, [[start - 14, 'wave', 'surprised'], [c.miss - 5, 'idle', 'happy'],
      [c.fact - 6, 'slump', 'neutral']], 10)}];
  if (name === 'rethink') return [{...observer, ...gz(f, c.lower - 1, sketch, sun, 16),
    ...seq(f, [[start - 10, 'slump', 'neutral'], [c.hate - 5, 'slump', 'angry'],
      [c.lower + 2, 'idle', 'worried']], 8)}];
  if (name === 'debate') {
    const l: V3 = [-0.335, 0, deskZ], r: V3 = [0.335, 0, deskZ];
    const diagram: V3 = [0, modelY, modelZ];
    return [
      {who: 'expert', p: l, seed: 67, dir: 1, view: 'front',
        ...gz(f, c.doubt - 6, diagram, [r[0] + 0.3, 1.1, r[2]]),
        ...seq(f, [[start - 16, 'think', 'neutral'], [c.doubt - 4, 'think', 'worried'],
          [c.present - 6, 'idle', 'neutral']], 8)},
      {who: 'hdoctor', p: r, seed: 84, dir: -1, view: 'front',
        ...gz(f, c.doubt + 3, diagram, [l[0] - 0.3, 1.1, l[2]]),
        ...seq(f, [[start - 10, 'idle', 'neutral'], [c.doubt + 3, 'cross', 'surprised'],
          [c.disagree - 3, 'cross', 'worried']], 8)},
    ];
  }
  return [];
}

function motion(f: number) {
  const {name, lf, t} = shotAt(f);
  const r = (a: number, b: number) => ease((f - a) / (b - a));
  const fx = {
    room: sceneOf(f), name, lf, t, breeze: Math.sin((f - S('dawn')) * 0.061),
    centre: 1, vanish: 0, lower: 0, grip: 0, traces: [0, 0], tabs: [0, 0, 0, 0, 0, 0, 0],
    leaf: 0, fallen: [0, 0, 0], warm: 0, turn: 0, unfold: 1, lens: 0, path: 0, bite: 0, mark: 0, fold: 0,
    wriggle: 0, swim: 0, gulp: 0, ripple: 0, sky: 0, exit: 0, approach: 0, tongue: 0, eaten: 0,
    flight: 0, insect: [0, 0, 0] as V3, dust: 0, brush: 0, lift: 0, rotate: 0, replace: 0, tilt: 0, lookUp: 0,
  };
  switch (name) {
    case 'dawn':
      fx.centre = r(S(name), c.insect);
      fx.vanish = r(c.vanish - 2, c.vanish + 6);
      break;
    case 'miss':
      fx.lower = 0.45 - 0.33 * r(c.fact - 8, c.fact + 14);
      fx.grip = r(c.miss - 3, c.miss + 14);
      break;
    case 'spread':
      fx.traces = [r(S(name), c.malaria), r(c.malaria + 3, c.dengue)];
      fx.tabs = fx.tabs.map((_, i) => {
        const a = i === 1 ? c.malaria : i === 5 ? c.dengue : c.spread + Math.abs(i - 3) * 1.4;
        return r(a - 4, a + 7);
      });
      break;
    case 'loss':
      fx.leaf = r(c.year - 7, c.year + 12);
      fx.fallen = fx.fallen.map((_, i) => r(c.loss - 5 + i * 6, c.loss + 10 + i * 6));
      break;
    case 'species': fx.unfold = r(c.unfold - 4, c.rows - 7); break;
    case 'few':
      fx.lens = r(S(name) + 2, c.cluster);
      fx.path = r(c.few, c.arm + 13);
      break;
    case 'female':
      fx.lens = 1 - r(c.imagine, S('gone') - 3);
      fx.path = 1;
      fx.bite = r(c.touch - 3, c.touch + 8);
      fx.mark = r(c.female - 3, c.female + 7);
      break;
    case 'gone':
      fx.fold = r(c.fold - 2, c.fold + 15);
      fx.tabs = fx.tabs.map((_, i) => i === 1 || i === 5 ? 1 : 1 - r(c.less - 5, c.less + 12));
      break;
    case 'lives':
      fx.leaf = 1;
      fx.warm = r(c.saved - 10, c.saved + 10);
      fx.turn = r(c.turn - 8, c.side + 20);
      break;
    case 'larvae':
      fx.wriggle = r(c.larva - 9, c.meal);
      fx.swim = r(c.fish - 16, c.meal);
      fx.gulp = r(c.meal - 2, c.meal + 4);
      fx.ripple = r(c.meal, S('predators') + 1);
      break;
    case 'predators': {
      fx.sky = r(S(name) - 8, c.bird + 14);
      fx.exit = r(c.bird + 4, c.frog + 22);
      fx.approach = r(S(name) - 5, c.catch - 8);
      fx.tongue = r(c.catch - 6, c.catch) * (1 - r(c.catch, c.catch + 7));
      fx.eaten = r(c.catch, c.catch + 7);
      const u = fx.approach, v = fx.eaten;
      fx.insect = [(1 - v) * (-0.425 + 0.63 * u) + v * lip[0],
        (1 - v) * (1.42 - 0.35 * u + 0.055 * Math.sin(u * Math.PI * 2)) + v * lip[1], 0.08];
      fx.flight = r(c.next - 3, S('pollen') + 5);
      break;
    }
    case 'pollen': {
      const a = r(S(name) - 5, c.sip + 4), u = r(c.cross - 5, c.brush + 1);
      fx.flight = u;
      fx.dust = r(c.sip + 2, c.cross) * (1 - r(c.brush + 2, c.pollen + 9));
      fx.brush = r(c.brush, c.pollen + 10);
      // The proboscis ends at (+.44,-.31) of the insect's width.
      fx.insect = [blooms[0][0] - 0.22 * (1 - a) + 0.7 * u - 0.44 * 0.182,
        blooms[0][1] + 0.15 * (1 - a) + 0.10 * u + 0.235 * Math.sin(Math.PI * u) + 0.31 * 0.182, 0.115];
      break;
    }
    case 'debate':
      fx.grip = r(c.disagree - 13, c.present - 5);
      fx.lift = r(c.present - 5, S('outcomes') - 2);
      break;
    case 'outcomes':
      fx.lift = 1;
      fx.replace = r(S(name) + 2, c.space + 5);
      fx.rotate = r(c.other, c.effect + 9);
      fx.tilt = r(c.deep - 4, c.deep + 14);
      break;
    case 'rethink': fx.grip = 1; fx.lower = r(c.lower - 1, S('ready') - 7); break;
    case 'ready': fx.lookUp = r(c.gaze - 12, c.end - 15); break;
  }
  return fx;
}

export type Fx = ReturnType<typeof motion>;
export function stage(f: number) {
  const fx = motion(f);
  return {fx, people: cast(f, fx.name), carts: [] as CartP[], cars: [] as CarP[], meters: [] as MeterP[],
    extra: [] as string[], things: {} as Things, clock: 8, nStoryCars: 0};
}
export type Stage = ReturnType<typeof stage>;
