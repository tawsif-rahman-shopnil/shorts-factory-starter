import {S, T, TOTAL, FPS, cl, ease, shotAt, type V3} from '../../engine/core/clock';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {CHILD, TEACHER, LUNA, GLOBE, TILT, cradle} from './layout';
import {wash} from './look';

export {TOTAL, shotAt};
const roof = new Set(['missing', 'dark', 'print', 'relief', 'lookup']);
const shore = new Set(['ocean', 'range', 'pool']);
export function sceneOf(f: number) {
  const {name} = shotAt(f);
  return roof.has(name) ? 'roof' : shore.has(name) ? 'shore' : name === 'guardian' ? 'orbit' : 'table';
}

const w = (beat: string, word: string, n = 1) => Math.round(T(beat, word, n) * FPS);
const ramp = (f: number, a: number, b: number) => ease((f - a) / (b - a));
const cue = {
  look: w('missing', 'আকাশের'), vanish: w('missing', 'আর'), gone: w('missing', 'নেই'),
  science: w('model', 'science'), ocean: w('ocean', 'সমুদ্র'),
  force: w('pull', 'gravity'), from: w('pull', 'থেকে'),
  tide: w('range', 'জোয়ার-ভাটা'), small: w('range', 'ছোট'),
  sun: w('solar', 'Sun-এর'), little: w('solar', 'সামান্য'),
  animal: w('pool', 'প্রাণী'), wave: w('pool', 'ঢেউয়ের'), need: w('pool', 'নির্ভর'),
  stop: w('pool', 'করে'), dry: w('pool', 'বিপদে'),
  earth: w('lean', 'Earth-এর'), lean: w('lean', 'হেলে'),
  considers: w('study', 'মনে'), moon: w('study', 'চাঁদ'), fixed: w('steady', 'স্থির'),
  without: w('ages', 'ছাড়া'), first: w('ages', 'লক্ষ'), second: w('ages', 'লক্ষ', 2),
  incline: w('ages', 'হেলে'), change: w('ages', 'বদলে'), possible: w('ages', 'পারে'),
  uneven: w('seasons', 'এলোমেলো'), stretch: w('seasons', 'পারে'),
  year: w('distance', 'বছর'), four: w('distance', '4'), unit: w('distance', 'centimetre'),
  away: w('distance', 'দূরে'), shift: w('distance', 'সরে'), end: w('distance', 'যাচ্ছে'),
  again: w('lookup', 'একবার'), sky: w('lookup', 'আকাশে'), watch: w('guardian', 'পাহারাদার'),
};
function gz(f: number, at: number, gaze0: V3, gaze: V3) {
  return {gaze0, gaze, gk: cl((f - at) / 15)};
}

function child(f: number, name: string): PersonP {
  const repeat = name === 'lookup', at = repeat ? cue.again : cue.look;
  return {who: 'kid', p: CHILD, seed: 43, dir: 1, view: 'front',
    ...seq(f, [[S(name), 'idle', repeat ? 'proud' : 'surprised'],
      [S(name) + 4, 'think', repeat ? 'happy' : 'surprised']], 9),
    ...gz(f, at - 15, [CHILD[0] + 0.13, 0.78, CHILD[2]], LUNA)};
}

export function stage(f: number) {
  const {name, lf, t} = shotAt(f);
  const people: PersonP[] = [];
  const fx = {
    name, lf, t, room: sceneOf(f), moon: 1, silver: 1, water: 1, reach: 0, droop: 0,
    mounted: false, angle: 0, bulge: 0, turn: -0.66 + lf * 0.012, tilt: TILT,
    mark: 0, sweep: 0, pointer: 0, stretch: 0, page: 0, slide: 0, scaleLight: 0,
  };
  switch (name) {
    case 'missing': case 'lookup':
      people.push(child(f, name));
      if (name === 'missing') fx.silver = fx.moon = 1 - ramp(f, cue.vanish, cue.gone);
      break;
    case 'dark': case 'print':
      fx.moon = 0;
      fx.silver = name === 'dark' ? wash(f) : 0;
      break;
    case 'model':
      fx.angle = 0.05 + 0.87 * ramp(f, cue.science - 8, S('dark') + 8);
      break;
    case 'ocean':
      fx.water = 0.62 + 0.74 * ramp(f, S(name) - 4, cue.ocean + 15)
        - 0.25 * ramp(f, cue.ocean + 15, S('pull') + 6);
      break;
    case 'pull':
      fx.mounted = true;
      fx.bulge = 0.166 * ramp(f, cue.force - 5, cue.from - 4);
      break;
    case 'range': {
      // Time-lapse. Both extrema remain between the two original witness marks.
      const phase = (f - cue.small) * Math.PI / (cue.small - cue.tide);
      fx.water = 1 + 0.124 * Math.cos(phase * 1.95);
      break;
    }
    case 'solar':
      fx.bulge = 0.044 + 0.015 * ramp(f, cue.sun, cue.little);
      break;
    case 'pool':
      fx.water = 0.893 + 0.204 * ramp(f, cue.animal, cue.stop)
        - 0.133 * ramp(f, cue.dry, S('lean') + 6);
      fx.reach = ramp(f, cue.wave - 8, cue.need + 11) - 0.35 * ramp(f, cue.dry + 4, S('lean'));
      fx.droop = ramp(f, cue.dry - 5, cue.dry + 22);
      break;
    case 'lean':
      fx.mark = ramp(f, cue.earth - 12, cue.lean);
      break;
    case 'study':
      fx.mounted = true;
      fx.angle = 0.12;
      // The kit's mustard, bespectacled bun silhouette plays the scientist.
      people.push({who: 'landlady', p: TEACHER, view: 'front', dir: 1, seed: 67,
        ...seq(f, [[S(name), 'idle', 'neutral'], [cue.considers - 7, 'idle', 'proud']]),
        ...gz(f, cue.moon - 21, cradle(fx.angle), GLOBE)});
      break;
    case 'steady':
      fx.mounted = true;
      fx.angle = -0.35 + 0.88 * t;
      fx.mark = ramp(f, cue.fixed - 9, cue.fixed);
      break;
    case 'ages': {
      fx.mark = 1;
      fx.angle = 0.53;
      const turns = ramp(f, cue.without, cue.second + 9) +
        3 * ramp(f, cue.first, cue.change + 9);
      fx.turn += turns * 2 * Math.PI;
      fx.sweep = ramp(f, cue.incline, cue.possible + 6);
      fx.tilt += 0.67 * fx.sweep;
      break;
    }
    case 'seasons':
      fx.pointer = -0.65 + 2.1 * Math.PI * t;
      fx.stretch = ramp(f, cue.uneven - 4, cue.stretch + 4);
      break;
    case 'distance':
      fx.page = ramp(f, cue.year - 3, cue.year + 15);
      fx.scaleLight = ramp(f, cue.four, cue.unit + 6);
      fx.slide = ramp(f, cue.away - 6, cue.shift) * 0.40 + 0.60 * ramp(f, cue.away, cue.end + 12);
      break;
    case 'guardian':
      fx.turn = -0.42 + 0.007 * (f - cue.watch);
      break;
  }
  return {
    people, fx, carts: [] as CartP[], cars: [] as CarP[], meters: [] as MeterP[],
    things: {} as Things, extra: [] as string[], clock: 0, nStoryCars: 0,
  };
}
export type Stage = ReturnType<typeof stage>;
export type Fx = Stage['fx'];
