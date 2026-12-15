import {cl, ease, S, shotAt, TOTAL, W, type V3} from '../../engine/core/clock';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {COACH_FLOOR} from '../../engine/kits/japan/japanData';
import {cabX, L, postZ, station, tailLength, windowZ, type Railway, type Room} from './layout';

export {shotAt, TOTAL};
export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[];
  meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: Railway;
};
const platform = new Set(['hook', 'white', 'passenger', 'question', 'watch', 'marked', 'clear', 'missing']);
function roomOf(beat: string): Room {
  return platform.has(beat) ? 'platform' : beat === 'driver' ? 'cab' : 'line';
}
export const sceneOf = (f: number) => roomOf(shotAt(f).name);
const w = (beat: string, word: string) => S(beat) + W(beat, word);
function gz(f: number, start: number, length: number, gaze0: V3, gaze: V3) {
  return {gaze0, gaze, gk: cl((f - start) / length)};
}

// Work in metres per frame. Integrate both speeds from one release point.
// The rear coasts, so even across the change of tracking car the tree stays put.
const open = w('split', 'খুলে'), decouple = open - 4;
const rest = w('rear', 'গেল'), speed = 0.28;
const roll = (f: number) => {
  const t = Math.min(f, rest) - decouple;
  return speed * (t - Math.max(0, t) ** 2 / (2 * (rest - decouple)));
};
export const treeAt = speed * (S('front') - decouple) + 5;
const stranded = roll(rest) - tailLength;
const brake = w('stop', 'থামানো') - 8, halt = w('stop', 'হয়') + 11;
export const clearance = 16.8;
function remaining(f: number) {
  const n = halt - brake, t = Math.max(0, halt - Math.max(brake, f));
  return 0.24 * (Math.max(0, brake - f) + t * t / (2 * n));
}
const pulse = w('lamp', 'দপদপ');
const lift = (f: number, at: number, r: number) => ease(1 - Math.abs(f - at) / r);
const postPass = (n: number) => 1.44 - n * 0.034;

export function stage(f: number): Stage {
  const {name: beat, lf, len} = shotAt(f), people: PersonP[] = [];
  const [px, , pz] = station;
  const fx: Railway = {room: roomOf(beat), beat, night: beat === 'lamp' || beat === 'guard',
    travel: 0, tail: 0, front: tailLength, post: 0, release: 0, glow: 0};
  switch (beat) {
    case 'hook':
    case 'white':
      fx.post = -12 - lf * 0.15;
      break;
    case 'passenger': {
      fx.post = -8 - lf * 0.16;
      fx.tail = -L / 2;
      const glance = W(beat, 'প্রাণ');
      people.push({who: 'gramin2', p: [px, COACH_FLOOR, pz + windowZ], seed: 217,
        sit: true, view: 'front', ...seq(lf, [[0, 'slump', 'neutral'],
          [glance - 8, 'idle', 'surprised'], [W(beat, 'পারে'), 'idle', 'proud']], 10),
        ...gz(lf, glance - 10, 14, [px - 0.62, 0.86, pz + 2], [px + 0.47, 2.1, pz + 2.5])});
      break;
    }
    case 'question': {
      fx.post = -2.1;
      fx.tail = 0.115 * (lf - W(beat, 'কিন্তু'));
      const why = W(beat, 'কেন');
      people.push({who: 'gramin3', seed: 212, p: [px, 0, pz + 2.82], view: 'front',
        ...seq(lf, [[0, 'idle', 'neutral'], [W(beat, 'ভেবেছেন'), 'think', 'neutral'],
          [why - 3, 'think', 'smirk'], [len - 19, 'idle', 'smirk']], 8),
        ...gz(lf, W(beat, 'দেখেছেন'), 42, [px - 2.2, 1.3, pz], [px + 2.5, 1.5, pz])});
      break;
    }
    case 'watch': {
      const last = W(beat, 'শেষটা');
      fx.tail = -0.64 + (lf - last) * 0.145;
      const eyes = gz(lf, last - 17, 26, [px - 2.9, 1.3, pz], [px + 3.5, 1.4, pz]);
      people.push({who: 'babu', seed: 219, p: [px - 0.64, 0, pz + postZ + 0.35], view: 'front',
        ...seq(lf, [[0, 'idle', 'neutral'], [W(beat, 'staff'), 'cross', 'neutral'],
          [last - 5, 'lookSide', 'proud']], 10),
        // Continue into profile without swapping the face card mid-take.
        ...eyes, turn: -0.55 + 1.42 * ease(eyes.gk)});
      break;
    }
    case 'marked':
    case 'missing':
      fx.post = postPass(lf);
      break;
    case 'clear':
      fx.tail = -postPass(S('clear') - S('marked')) + 0.19 * lf;
      break;
    case 'last':
      fx.travel = lf * 0.205;
      break;
    case 'running': {
      const run = S('split') - S('running'), t = run - lf;
      fx.travel = (f - decouple) * speed + 0.065 * t * t / run;
      fx.tail = -tailLength;
      fx.front = 0;
      break;
    }
    case 'split':
    case 'front': {
      const lead = speed * (f - decouple), rear = roll(f);
      fx.travel = beat === 'split' ? (lead + rear) / 2 : lead;
      fx.front = lead - fx.travel;
      fx.tail = rear - tailLength - fx.travel;
      fx.release = ease((f - open + 7) / 10);
      break;
    }
    case 'rear':
    case 'stranded':
      fx.travel = roll(f) - tailLength;
      fx.release = 1;
      break;
    case 'driver':
      fx.travel = speed * lf;
      people.push({who: 'gramin1', p: [cabX, 0, 0], seed: 211, sit: true, view: 'side', dir: 1,
        ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [cabX + 8, 1.24, 0]});
      break;
    case 'stop':
      fx.tail = clearance + remaining(f);
      fx.travel = stranded - fx.tail;
      fx.following = -L;
      fx.release = 1;
      break;
    case 'letters':
    case 'vehicle':
    case 'lamp':
    case 'guard':
      fx.travel = 0.173 * (f - S('letters'));
      if (fx.night) {
        fx.glow = beat === 'lamp'
          ? 0.12 + 0.32 * ease((f - w('lamp', 'জ্বলে')) / 18)
            + 0.56 * (lift(f, pulse + 1, 10) + lift(f, pulse + 20, 10))
          : 0.76 + 0.21 * Math.cos((f - pulse) * Math.PI / 13);
      }
      break;
  }
  if (fx.room === 'platform') {
    fx.front = beat === 'missing' ? 0 : fx.tail + tailLength;
    fx.travel = -fx.post;
  }
  return {people, fx, extra: [], carts: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0};
}
