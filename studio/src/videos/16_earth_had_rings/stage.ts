import {cl, ease, FPS, S, shotAt, T, TOTAL, type V3} from '../../engine/core/clock';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {arch, PAPER, SCIENTIST, TANK, VIEWER, WINTER_VIEWER} from './layout';
import {skyLight} from './look';

export {TOTAL, shotAt};
export function sceneOf(f: number) {
  switch (shotAt(f).name) {
    case 'whatif': case 'plane': case 'north': case 'obstacle': return 'orbit';
    case 'thread': return 'zenith';
    case 'fragments': case 'detour': return 'belt';
    case 'scientist': case 'ancient': case 'uncertain': return 'study';
    default: return 'roof';
  }
}

const w = (beat: string, word: string) => Math.round(T(beat, word) * FPS);
const cue = {
  deck: w('rooftop', 'ছাদে'), stand: w('rooftop', 'দাঁড়িয়ে'), sky: w('rooftop', 'আকাশ'),
  shine: w('span', 'ঝকঝকে'), ring: w('span', 'ring'), only: w('span', 'শুধুই'), imagine: w('span', 'কল্পনা'),
  saturn: w('whatif', 'Saturn-এর'), around: w('whatif', 'থাকত'),
  equator: w('plane', 'equator-এর'), above: w('plane', 'ওপরে'),
  overhead: w('thread', 'মাথার'), narrow: w('thread', 'সরু'),
  india: w('north', 'India'), bangladesh: w('north', 'Bangladesh'),
  south: w('bridge', 'দক্ষিণ'), bridge: w('bridge', 'সেতুর'),
  sun: w('night', 'Sun-এর'), falls: w('night', 'পড়ত'), whole: w('night', 'পুরো'),
  shadow: w('shadow', 'ছায়া'), places: w('shadow', 'জায়গায়'),
  months: w('winter', 'মাস'), people: w('winter', 'মানুষ'), cold: w('winter', 'ঠান্ডা'),
  space: w('obstacle', 'space'), hard: w('obstacle', 'কঠিন'),
  stone: w('fragments', 'পাথর'), ice: w('fragments', 'বরফের'),
  avoid: w('detour', 'এড়িয়ে'), beyond: w('detour', 'বেরোতে'),
  scientist: w('scientist', 'scientist'), think: w('scientist', 'মনে'),
  arc: w('ancient', 'ring'), could: w('ancient', 'থাকতে'), maybe: w('ancient', 'পারে'),
  sure: w('uncertain', 'নিশ্চিত'), no: w('uncertain', 'নয়'),
  perhaps: w('missed', 'হয়তো'), miss: w('missed', 'মিস'),
};
function gz(f: number, at: number, gaze0: V3, gaze: V3) {
  return {gaze0, gaze, gk: cl((f - at) / 15)};
}

export function stage(f: number) {
  const {name, lf, t} = shotAt(f);
  const ramp = (a: number, b: number) => ease((f - a) / (b - a));
  const people: PersonP[] = [];
  const viewer: PersonP = {who: 'gramin3', p: VIEWER, view: 'front', dir: 1, seed: 53};
  const fx = {
    name, room: sceneOf(f), lf, t, sky: skyLight(f), silver: 1, reflection: 0.7,
    shine: 0, cloud: 0, beam: 0, cast: 0, page: 0,
    turn: -0.86 + 0.004 * lf, sweep: 1, guide: 0, india: 0, bangladesh: 0, route: 0,
    overhead: 0, drift: 0, flightX: 0, flightY: 0, pitch: 0, pencil: 0, query: 0,
  };
  switch (name) {
    case 'rooftop':
      fx.silver = 0.16 + 0.84 * ramp(S(name), cue.sky);
      fx.reflection = ramp(S(name) - 5, cue.stand + 10);
      people.push({...viewer, ...seq(f, [[S(name), 'idle', 'neutral'], [cue.deck - 5, 'think', 'surprised']], 10),
        ...gz(f, cue.deck - 9, TANK, arch(1.02))});
      break;
    case 'span':
      fx.shine = ramp(cue.shine - 10, cue.ring + 23);
      fx.cloud = ramp(cue.only - 6, cue.imagine + 15);
      break;
    case 'whatif':
      fx.sweep = ramp(cue.saturn - 2, cue.around + 5);
      fx.turn = -0.53 + 0.006 * lf;
      break;
    case 'plane':
      fx.guide = ramp(cue.equator - 13, cue.above - 5);
      break;
    case 'thread':
      fx.overhead = ramp(cue.overhead, cue.narrow + 9);
      break;
    case 'north':
      fx.turn = -58 * Math.PI / 180;
      fx.guide = 1;
      fx.india = ramp(cue.india - 5, cue.india + 6);
      fx.bangladesh = ramp(cue.bangladesh - 5, cue.bangladesh + 6);
      break;
    case 'bridge':
      fx.shine = ramp(cue.south + 9, cue.bridge + 19);
      break;
    case 'night':
      fx.shine = ramp(cue.sun - 2, cue.whole + 12);
      fx.beam = ramp(cue.sun - 3, cue.falls) * (1 - ramp(cue.falls + 5, cue.whole + 18));
      fx.silver = 0.36 + 0.64 * ramp(cue.sun, cue.falls + 15);
      fx.reflection = fx.sky;
      break;
    case 'shadow':
      fx.cast = 0.62 * ramp(S(name) - 12, cue.shadow + 12)
        + 0.38 * ramp(cue.shadow - 18, cue.places + 29);
      break;
    case 'winter':
      fx.page = 3 * cl((f - S(name)) / (cue.months + 6 - S(name)));
      fx.silver = 0.17;
      people.push({...viewer, p: WINTER_VIEWER, ...seq(f, [[S(name), 'idle', 'neutral'], [cue.people, 'slump', 'worried'],
        [cue.cold - 4, 'cross', 'tired']], 10), ...gz(f, cue.people + 12, [WINTER_VIEWER[0] + 0.68, 1.13, 6.35], TANK)});
      break;
    case 'obstacle':
      fx.route = ramp(cue.space, cue.hard);
      break;
    case 'fragments':
      fx.flightX = -0.38 + 0.79 * t;
      fx.flightY = 0.046 * Math.sin(t * Math.PI);
      fx.pitch = 0.1 * Math.cos(t * Math.PI);
      fx.drift = 1.82 * t + 0.83 * ramp(cue.stone - 14, cue.ice + 6);
      break;
    case 'detour': {
      // Pitch follows the slope of the climb and levels out above the outer edge.
      const up = cl((f - cue.avoid + 13) / (cue.beyond - cue.avoid + 24));
      fx.flightX = -1.18 + lf * 0.054;
      fx.flightY = 1.58 * ease(up);
      fx.pitch = Math.atan2(1.58 * 6 * up * (1 - up), 0.054 * (cue.beyond - cue.avoid + 24));
      fx.drift = 0.24 * t;
      break;
    }
    case 'scientist':
      people.push({who: 'gramin2', p: SCIENTIST, seed: 91, view: 'front', dir: 1,
        ...seq(f, [[S(name), 'idle', 'neutral'], [cue.scientist - 12, 'think', 'worried'],
          [cue.think - 8, 'slump', 'neutral']], 8),
        ...gz(f, cue.think - 18, [-0.94, 1.23, -0.72], PAPER)});
      break;
    case 'ancient':
      fx.pencil = 0.72 * ramp(cue.arc - 7, cue.could + 16) + 0.28 * ramp(cue.could + 11, cue.maybe + 5);
      break;
    case 'uncertain':
      fx.pencil = 1;
      fx.query = ramp(cue.sure - 1, cue.no);
      break;
    case 'missed':
      fx.silver = 1 - ramp(cue.perhaps, cue.miss);
      fx.reflection = 1;
      people.push({...viewer, ...seq(f, [[S(name), 'think', 'surprised'], [cue.perhaps, 'idle', 'sad'],
        [cue.miss + 1, 'idle', 'happy']], 11), ...gz(f, cue.perhaps + 8, arch(1.02), [VIEWER[0] + 0.22, 1.4, 0.14])});
      break;
  }
  return {fx, people, carts: [] as CartP[], cars: [] as CarP[], meters: [] as MeterP[],
    extra: [] as string[], things: {} as Things, clock: 0, nStoryCars: 0};
}
export type Stage = ReturnType<typeof stage>;
export type Fx = Stage['fx'];
