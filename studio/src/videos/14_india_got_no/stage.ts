import {FPS, S, T, TOTAL, cl, ease, shotAt, type V3} from '../../engine/core/clock';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {BOWL, BUBBLE, CAL, EAVE, FARMER, QUEUE, RIDGE, TAP, X, Z} from './layout';

export {TOTAL, shotAt};
const room: Record<string, string> = {
  june: 'porch', share: 'chart', season: 'chart', lifeline: 'paddy', imagine: 'porch',
  july: 'paddy', farmers: 'ridge', august: 'river', power: 'powerhouse', queue: 'road',
  september: 'stall', pump: 'section', reality: 'porch', weak: 'paddy', soaked: 'porch', meal: 'porch',
};
export const sceneOf = (f: number) => room[shotAt(f).name];
export const w = (beat: string, word: string) => Math.round(T(beat, word) * FPS);
const cue = {
  june: w('june', 'June'), but: w('june', 'কিন্তু'), clouds: w('june', 'মেঘ'),
  year: w('share', 'সারা'), share: w('share', 'তিন-চতুর্থাংশ'),
  sep: w('season', 'September-এর'), monsoon: w('season', 'monsoon-এ'),
  roots: w('lifeline', 'lifeline'), dream: w('imagine', 'কল্পনা'), dry: w('imagine', 'এক'),
  plant: w('farmers', 'চাষ'), sky: w('farmers', 'আকাশের'), wait: w('farmers', 'তাকিয়ে'),
  river: w('august', 'নদী'), dam: w('august', 'Dam-এ'), low: w('august', 'কম'),
  power: w('power', 'power'), less: w('power', 'কমছে'), out: w('power', 'load-shedding'),
  back: w('queue', 'পেছনে'), price: w('september', 'দাম'), up: w('september', 'আকাশছোঁয়া'),
  below: w('pump', 'নিচের'), quick: w('pump', 'দ্রুত'),
  real: w('reality', 'কল্পনা'), first: w('reality', 'Monsoon'), drip: w('reality', 'কিন্তু'),
  weak: w('weak', 'monsoon-এর'), drought: w('weak', 'খরার'),
  palm: w('soaked', 'বৃষ্টিতে'), cheek: w('soaked', 'ভিজলে'), frown: w('soaked', 'বিরক্ত'),
  soften: w('meal', 'না'), look: w('meal', 'ওই'), field: w('meal', 'গোটা'),
};
const ramp = (f: number, a: number, b: number) => ease((f - a) / (b - a));
type Gaze = [number, V3];
function gz(f: number, keys: Gaze[], frames = 12) {
  let i = 0;
  while (i + 1 < keys.length && f >= keys[i + 1][0]) i++;
  const [at, gaze] = keys[i];
  return i ? {gaze, gaze0: keys[i - 1][1], gk: cl((f - at) / frames)} : {gaze};
}

function porch(f: number, name: string): PersonP {
  const start = S(name), palm: V3 = [X + 0.52, 0.64, Z];
  const sky: V3 = [X + 2.6, 4.5, -9];
  const poses: Parameters<typeof seq>[1] = [];
  const eyes: Gaze[] = [];
  switch (name) {
    case 'june':
      poses.push([start - 16, 'present', 'neutral'], [cue.but - 2, 'present', 'surprised'],
        [cue.clouds + 9, 'present', 'worried']);
      eyes.push([start, palm], [cue.june - 7, CAL], [cue.but - 5, sky]);
      break;
    case 'imagine':
      poses.push([start, 'idle', 'neutral'], [cue.dream - 5, 'think', 'worried']);
      eyes.push([start, palm], [cue.dream, BUBBLE]);
      break;
    case 'reality':
      poses.push([start - 16, 'think', 'worried'], [cue.real, 'idle', 'neutral'],
        [cue.first - 3, 'idle', 'surprised'], [cue.first + 19, 'idle', 'happy']);
      eyes.push([start, BUBBLE], [cue.real, CAL], [cue.first - 8, EAVE], [cue.drip - 9, palm]);
      break;
    case 'soaked':
      poses.push([start - 16, 'present', 'neutral'], [cue.palm - 2, 'present', 'surprised'],
        [cue.frown - 3, 'present', 'angry']);
      eyes.push([start, palm], [cue.cheek - 5, EAVE]);
      break;
    case 'meal':
      poses.push([start - 16, 'present', 'angry'], [cue.soften, 'idle', 'happy'],
        [cue.look - 5, 'idle', 'proud']);
      eyes.push([start, EAVE], [cue.look - 10, sky], [cue.field - 6, BOWL]);
      break;
  }
  const pose = seq(f, poses, 8);
  // The hand is already extended on both cuts. Changing brows mustn't restart the reach.
  if (pose.act === 'present') pose.lf = f - poses[0][0];
  return {who: 'gramin3', p: FARMER, seed: 37, view: 'front', ...pose, ...gz(f, eyes)};
}

export function stage(f: number) {
  const {name, lf, t} = shotAt(f);
  const people: PersonP[] = [];
  const fx = {
    room: sceneOf(f), name, lf, t, corner: 0, share: 0, bracket: 0, bubble: 0,
    wet: false, rain: 0, stream: 0, rootAge: 0, river: 1, reservoir: 1,
    needle: 0, outage: 0, arrow: 0, table: 0, flow: 0, runoff: 0, palm: 0, cheek: 0,
  };
  if (fx.room === 'porch') people.push(porch(f, name));
  switch (name) {
    case 'june':
      fx.corner = ramp(f, cue.june - 9, cue.june + 1) * (1 - ramp(f, cue.june + 4, cue.but));
      break;
    case 'share':
      fx.share = ramp(f, cue.year, cue.share);
      break;
    case 'season':
      fx.share = 1;
      fx.bracket = 0.08 + 0.92 * ramp(f, S('season'), cue.sep + 5);
      break;
    case 'lifeline':
      fx.wet = true;
      fx.rain = 1;
      fx.stream = ramp(f, S('lifeline') - 8, cue.roots - 3);
      fx.rootAge = f - cue.roots;
      break;
    case 'imagine':
      fx.bubble = ramp(f, cue.dream - 7, cue.dry - 9);
      break;
    case 'farmers': {
      const [x, , z] = RIDGE;
      const cast = ['gramin3', 'gramin1', 'gramin2'] as const;
      cast.forEach((who, i) => {
        const dx = [0, -0.92, 0.99][i], at = cue.sky - 7 + i * 3;
        people.push({who, p: [x + dx, 0, z - [0, 0.23, 0.4][i]], seed: 37 + i * 9, view: 'front',
          ...seq(f, [[S(name), 'slump', 'sad'], [at, 'idle', 'worried'],
            [cue.wait + 6 + i, 'idle', 'sad']], 10),
          ...gz(f, [[S(name), [x + dx - 0.52, 0, z + 0.7]], [cue.plant - 12, [x, 0.2, z + 0.7]],
            [at, [x + 3.5, 5, z - 2]]])});
      });
      break;
    }
    case 'august':
      fx.river = 1 - 0.74 * ramp(f, cue.river - 17, cue.dam);
      fx.reservoir = 1 - ramp(f, cue.river, cue.low);
      break;
    case 'power':
      fx.needle = ramp(f, cue.power - 8, cue.less + 12);
      fx.outage = 3 * ramp(f, cue.out, S('queue') - 8);
      break;
    case 'queue':
      (['gramin5', 'gramin6', 'patni', 'chacha', 'gramin4'] as const).forEach((who, i) => {
        const p = QUEUE[i];
        people.push({who, p, view: 'front', seed: 81 + i * 7,
          ...seq(f, [[S(name), 'idle', i % 2 ? 'sad' : 'worried'],
            [cue.back + i * 3, 'slump', i % 2 ? 'tired' : 'sad']], 12),
          ...gz(f, [[S(name), [p[0] + 0.1, 0.1, p[2] + 0.39]], [cue.back - 6 + i * 4, TAP]])});
      });
      break;
    case 'september':
      fx.arrow = ramp(f, cue.price - 5, cue.up + 3);
      break;
    case 'pump': {
      const fast = Math.max(0, f - cue.quick);
      fx.table = 2.77 - 0.43 * ramp(f, cue.below, cue.quick) - 0.96 * ramp(f, cue.quick, S('reality') - 3);
      // Integrate the faster flow so there is no phase jump when the pump speeds up.
      fx.flow = lf / 76 + (fast < 12 ? fast * fast / 24 : fast - 6) / 30;
      break;
    }
    case 'reality':
      fx.bubble = 1 - ramp(f, cue.real - 9, cue.real + 7);
      fx.wet = true;
      fx.rain = ramp(f, cue.first - 3, cue.first + 14);
      fx.runoff = cl((f - cue.drip + 10) / 21);
      break;
    case 'weak':
      fx.rain = 0.36 - 0.18 * ramp(f, cue.weak, cue.drought);
      break;
    case 'soaked': case 'meal':
      fx.wet = true;
      fx.rain = 1;
      fx.palm = f - cue.palm;
      fx.cheek = f - cue.cheek;
      break;
  }
  return {people, fx, carts: [] as CartP[], cars: [] as CarP[], meters: [] as MeterP[],
    things: {} as Things, extra: [] as string[], clock: 11, nStoryCars: 0};
}
export type Stage = ReturnType<typeof stage>;
export type Fx = Stage['fx'];
