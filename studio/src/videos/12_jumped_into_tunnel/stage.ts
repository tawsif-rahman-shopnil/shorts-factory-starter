import {FPS, S, T, TOTAL, cl, ease, shotAt, type V3} from '../../engine/core/clock';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {BOARD, CAL, EXPERT, HALF, SHAFT, TOP} from './layout';
export {TOTAL, shotAt};

export function sceneOf(f: number) {
  switch (shotAt(f).name) {
    case 'jump': case 'faster': case 'speed': case 'twist': case 'through': case 'brake': return 'shaft';
    case 'surface': case 'uncaught': return 'far';
    case 'density': case 'result': return 'study';
    default: return 'model';
  }
}
const w = (beat: string, word: string, occurrence = 1) => Math.round(FPS * T(beat, word, occurrence));
const ramp = (f: number, a: number, b: number) => ease((f - a) / (b - a));
type Eye = V3 | 'cam';
function gz(f: number, keys: [number, Eye][], span = 12) {
  let i = 0;
  while (i + 1 < keys.length && keys[i + 1][0] <= f) i++;
  const [at, gaze] = keys[i];
  return i ? {gaze, gaze0: keys[i - 1][1], gk: cl((f - at) / span)} : {gaze};
}

const cue = {
  tip: w('hook', 'লাফ'), pull: w('hook', 'আর'), end: w('hook', 'প্রান্তে'),
  ask: w('question', 'প্রশ্ন'), open: w('tunnel', 'নিন'), earth: w('tunnel', 'Earth-এর'),
  line: w('tunnel', 'সোজা'),
  wind: w('conditions', 'নেই'), heat: w('conditions', 'নেই', 2),
  launch: w('jump', 'লাফ'), fall: w('jump', 'Gravity'), speed: w('faster', 'Speed'),
  fast: w('faster', 'বাড়ছে'), faster: w('faster', 'বাড়ছে', 2),
  dial: w('speed', 'speed'), tick: w('speed', '28,000'), past: w('speed', 'বেশি'),
  twist: w('twist', 'twist'), centre: w('twist', 'কেন্দ্রে'), gap: w('twist', 'পৌঁছে'),
  cross: S('through'), no: w('through', 'না'), coast: w('through', 'এগিয়ে'),
  reverse: w('brake', 'উল্টো'), slower: w('brake', 'ধীর'), light: w('surface', 'পৌঁছে'),
  stop: w('surface', 'থামবেন'), scientist: w('density', 'physicist'),
  layer: w('density', 'Earth-এর'), dense: w('density', 'density'),
  draw: w('result', 'করেছিলেন'), trip: w('result', 'যাত্রা'), answer: w('result', '38'),
  anyone: w('uncaught', 'কেউ'), catch: w('uncaught', 'ধরে'), empty: w('uncaught', 'না'),
  back: w('returning', 'আসবেন'),
};

// Cubic Hermite segments use metres travelled and metres per frame at each
// landmark. The same shaft passes the camera either side of the dial insert.
// Positive depth is down. At the centre the gold marks are level with his waist.
const depthKeys: [number, number, number][] = [
  [cue.launch, 0, -0.033], [cue.launch + 12, -0.225, 0], [cue.fall + 4, 0, 0.021],
  [S('faster'), 1.26, 0.016], [cue.speed, 1.96, 0.02],
  [cue.fast, 2.56, 0.031], [cue.faster, 2.99, 0.04],
  [S('speed'), 4.18, 0.044], [S('twist'), 11.95, 0.055],
  [cue.cross, HALF + 0.46, 0.069], [S('brake'), 25.21, 0.065],
  [cue.reverse, 27.94, 0.062], [cue.slower, 31.1, 0.051],
  [S('surface'), 33.12, 0.032], [cue.light, 34.91, 0.026],
  [cue.stop, 2 * HALF + 0.64, 0],
];
function depthAt(f: number) {
  if (f < cue.launch) return 0;
  for (let i = 1; i < depthKeys.length; i++) {
    const [a, y0, v0] = depthKeys[i - 1], [b, y1, v1] = depthKeys[i];
    if (f > b) continue;
    const u = (f - a) / (b - a);
    return y0 + (y1 - y0) * ease(u) + (b - a) * u * (1 - u) * (v0 * (1 - u) - v1 * u);
  }
  return depthKeys[depthKeys.length - 1][1];
}

// One half-cycle per crossing. The final two beats share the phase, even
// during the closing pull-back and the remaining voice tail.
const halfPeriod = (S('swing') - cue.back) / 2;
function oscillation(f: number) {
  const period = f < cue.back ? cue.back - S('returning') : halfPeriod;
  return TOP * Math.cos(Math.PI * (f - cue.back) / period);
}

export function stage(f: number) {
  const {name, lf, t} = shotAt(f), room = sceneOf(f);
  const people: PersonP[] = [];
  const fx = {
    name, room, lf, t, open: 1, question: 0, trace: 0, air: 0, heat: 0,
    pegX: 0, pegY: TOP, lean: 0, watch: 0, reading: 0, depth: 0,
    gravity: 0, needle: 0, chalk: 0, dots: 0, pointer: 0,
  };

  switch (name) {
    case 'hook': {
      const hop = ramp(f, cue.tip - 2, cue.tip + 19);
      const trip = cl((f - cue.tip - 14) / (cue.end - cue.tip - 14));
      fx.open = ramp(f, cue.tip + 12, cue.pull + 7);
      fx.pegX = -0.36 * (1 - hop);
      fx.lean = -0.38 * Math.sin(Math.PI * hop) - 0.09 * ramp(f, S('hook'), cue.tip) * (1 - hop);
      fx.pegY = TOP * Math.cos(trip * Math.PI) + 0.35 * (1 - ramp(f, cue.tip + 12, cue.pull))
        + 0.098 * Math.sin(Math.PI * hop);
      fx.watch = 38 * trip;
      break;
    }
    case 'question':
      fx.open = 0;
      fx.question = ramp(f, cue.ask - 18, cue.ask + 1);
      break;
    case 'tunnel':
      fx.open = ramp(f, cue.open - 4, cue.earth + 17);
      fx.trace = ramp(f, cue.line - 27, cue.line + 27);
      break;
    case 'conditions':
      fx.trace = 1;
      fx.air = ramp(f, cue.wind - 3, cue.wind + 8);
      fx.heat = ramp(f, cue.heat - 3, cue.heat + 8);
      break;
    case 'speed':
      fx.needle = 0.16 + 0.31 * ramp(f, S('speed') - 13, cue.dial + 2)
        + 0.53 * ramp(f, cue.dial - 7, cue.tick + 1) + 0.082 * ramp(f, cue.past - 8, cue.past + 5);
      break;
    case 'jump': case 'faster': case 'twist': case 'through': case 'brake':
    case 'surface': case 'uncaught': {
      // Track in the jumper's frame. His feet define y = 0, the layers translate
      // together, and the two lips always remain one diameter apart.
      const d = fx.depth = depthAt(f);
      const x = -0.105 - (SHAFT + 0.13) * (1 - ramp(f, cue.launch - 1, cue.fall + 1));
      const centreY = d - HALF;
      const pull = d - (HALF + 0.46);
      const magnitude = Math.min(1, Math.abs(pull) / 3.05);
      const reveal = pull <= 0 ? ramp(f, cue.fall - 5, cue.fall + 10)
        : 0.38 + 0.62 * ramp(f, cue.reverse - 24, cue.reverse);
      fx.gravity = Math.sign(pull) * magnitude * reveal;
      const right: V3 = [SHAFT, centreY, 0], left: V3 = [-SHAFT, centreY, 0];
      const rim: V3 = [SHAFT, d - HALF * 2, 0];
      const person: PersonP = {who: 'youngman', seed: 31, p: [x, 0, 0],
        dir: 1, view: name === 'through' ? 'side' : 'front'};
      const act = (poses: Parameters<typeof seq>[1], gaze: [number, Eye][], fade = 8) =>
        people.push({...person, ...seq(f, poses, fade), ...gz(f, gaze)});
      if (name === 'jump' || name === 'faster') {
        act([[S('jump'), 'idle', 'worried'], [cue.launch - 15, 'slump', 'worried'],
          [cue.launch - 2, 'cheer', 'surprised'], [cue.fall + 6, 'idle', 'worried'],
          [cue.speed - 6, 'cross', 'smirk'], [cue.fast - 4, 'idle', 'surprised'],
          [cue.faster, 'cheer', 'shock']],
        [[S('jump'), [0, 0, -0.2]], [cue.launch + 6, right], [cue.fall + 9, left],
          [cue.speed - 12, right], [cue.fast - 9, left], [cue.faster + 3, right]]);
      } else if (name === 'twist' || name === 'through' || name === 'brake') {
        act([[S('twist'), 'idle', 'surprised'], [cue.twist + 9, 'slump', 'worried'],
          [cue.centre + 3, 'idle', 'surprised'], [cue.no - 3, 'idle', 'shock'],
          [cue.coast - 5, 'idle', 'happy'], [S('brake') + 3, 'cross', 'proud'],
          [cue.reverse - 9, 'idle', 'worried'], [cue.slower - 8, 'slump', 'surprised'],
          [cue.slower + 18, 'idle', 'worried']],
        [[S('twist'), left], [cue.twist + 4, right], [cue.centre - 5, left],
          [cue.gap - 3, [0.12, centreY, 0]], [S('brake') + 2, left],
          [cue.reverse - 13, right], [cue.slower, [-0.51, -0.4, 0]]]);
      } else if (name === 'surface') {
        act([[S('surface'), 'idle', 'worried'], [cue.light - 8, 'idle', 'surprised'],
          [cue.stop + 7, 'idle', 'closed'], [cue.stop + 13, 'idle', 'neutral']],
        [[S('surface'), [-0.51, -0.4, 0]], [cue.light - 12, rim], [cue.stop + 10, [-SHAFT, 0.64, 0]]], 5);
      } else {
        act([[S('uncaught'), 'idle', 'neutral'], [cue.anyone - 2, 'idle', 'worried'],
          [cue.catch - 8, 'present', 'surprised'], [cue.empty + 19, 'idle', 'worried']],
        [[S('uncaught'), [-SHAFT, 0.64, 0]], [cue.anyone - 8, rim], [cue.empty + 5, [-SHAFT, 0.64, 0]]]);
      }
      break;
    }
    case 'density':
      fx.chalk = ramp(f, cue.layer + 4, cue.dense);
      fx.pointer = ramp(f, cue.layer + 1, cue.layer + 9) * (1 - ramp(f, cue.dense, cue.dense + 6));
      fx.dots = ramp(f, cue.dense - 11, cue.dense + 7);
      people.push({who: 'expert', seed: 47, p: EXPERT, dir: 1, view: 'front',
        ...seq(f, [[S('density'), 'think', 'neutral'], [cue.scientist - 7, 'idle', 'happy'],
          [cue.layer - 6, 'point', 'neutral'], [cue.dense + 2, 'idle', 'proud']], 8),
        ...gz(f, [[S('density'), CAL], [cue.scientist - 7, BOARD], [cue.layer + 4, [BOARD[0] - 0.23, BOARD[1], BOARD[2]]]])});
      break;
    case 'result':
      fx.chalk = fx.dots = 1;
      fx.trace = ramp(f, cue.draw - 6, cue.trip + 3);
      fx.watch = 38 * fx.trace;
      fx.reading = ramp(f, cue.answer - 9, cue.answer);
      break;
    case 'returning': case 'swing':
      fx.pegY = oscillation(f);
      break;
  }
  return {people, carts: [] as CartP[], extra: [] as string[], cars: [] as CarP[], meters: [] as MeterP[],
    things: {} as Things, nStoryCars: 0, clock: 0, fx};
}
export type Stage = ReturnType<typeof stage>;
export type Fx = Stage['fx'];
