import {FPS, S, T, TOTAL, shotAt, cl, ease, type V3} from '../../engine/core/clock';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SUN, EARTH, SHOPPER, LEAF, ORIGIN, RADIUS, Y} from './layout';
import {MOOD} from './look';

export {TOTAL, shotAt};
const street = new Set(['unaware', 'glint', 'wait', 'dark', 'freeze', 'leaf', 'past']);
export const sceneOf = (f: number) => street.has(shotAt(f).name) ? 'street' : 'space';
export const w = (beat: string, word: string, n = 1) => Math.round(T(beat, word, n) * FPS);
const progress = (f: number, a: number, b: number) => cl((f - a) / (b - a));
const ramp = (f: number, a: number, b: number) => ease(progress(f, a, b));

type Target = V3 | 'cam';
function gz(f: number, keys: [number, Target][], length = 13) {
  let i = 0;
  while (i + 1 < keys.length && f >= keys[i + 1][0]) i++;
  const [at, gaze] = keys[i];
  return i ? {gaze, gaze0: keys[i - 1][1], gk: cl((f - at) / length)} : {gaze};
}

// Resolve each word once, including the two separate কোটি cues.
const cue = {
  vanish: w('vanish', 'উধাও'), minutes: w('unaware', 'মিনিট'), blink: w('unaware', 'টেরই'),
  fact: w('unaware', 'fact'), launch: w('flight', 'আলো'), arrive: w('flight', 'লাগে'),
  hit: w('glint', 'রোদ'), settle: w('glint', 'পুরোনো'), imagine: w('wait', 'করুন'),
  normal: w('wait', 'normal'), moon: w('moon', 'নিভে'), out: w('moon', 'যাবে'),
  incident: w('reflection', 'Sun-এর'), reflect: w('reflection', 'ফিরিয়ে'),
  stars: w('reflection', 'থাকবে'), alone: w('reflection', 'শুধু'),
  lost: w('pull', 'হারিয়ে'), gone: w('pull', 'যাবে'),
  fall: w('freeze', 'নামতে'), weeks: w('freeze', 'কয়েক'), ice: w('freeze', 'প্রাণঘাতী'),
  process: w('leaf', 'photosynthesis'), stop: w('leaf', 'বন্ধ'),
  steady: w('relief', 'উধাও'), again: w('relief', 'না'),
  early: w('years', 'এখনও'), lap1: w('years', 'কোটি'), lap2: w('years', 'কোটি', 2),
  year: w('years', 'বছর'), light: w('past', 'রোদে'), remember: w('past', 'মনে'),
  you: w('past', 'আপনি'), past: w('past', 'অতীতকে'), smile: w('past', 'দেখছেন'),
};

export function photon(u: number): V3 {
  // At the end of this chord the point meets Earth's near, sunlit hemisphere.
  const x = SUN[0] + 1.32;
  return [x + (EARTH[0] - 0.72 - x) * u, Y + 0.29 - 0.54 * u, 0.74];
}

function shopper(f: number, name: string): PersonP {
  const start = S(name);
  const near: V3 = [SHOPPER[0] - 0.12, LEAF[1], SHOPPER[2] + 0.5];
  const tip: V3 = [LEAF[0] - 0.27, LEAF[1] - 0.08, LEAF[2]];
  const poses: Parameters<typeof seq>[1] = [[start, 'idle', 'proud']];
  const gaze: [number, Target][] = [[start, near]];
  if (name === 'unaware') {
    gaze.push([cue.minutes - 7, LEAF], [cue.fact - 12, tip]);
    poses.push([cue.blink - 3, 'idle', 'closed'], [cue.blink + 3, 'idle', 'smug']);
  } else if (name === 'glint') {
    gaze.push([cue.hit + 3, LEAF]);
    poses.push([cue.settle - 6, 'idle', 'smug']);
  } else {
    gaze.push([cue.light - 13, LEAF], [cue.remember, tip], [cue.you, near]);
    poses.push([cue.remember - 5, 'idle', 'neutral'], [cue.smile - 11, 'idle', 'happy']);
  }
  return {who: 'grandma', view: 'front', dir: 1, p: SHOPPER, seed: 37,
    ...seq(f, poses), ...gz(f, gaze)};
}

export function stage(f: number) {
  const {name, lf, t} = shotAt(f), room = sceneOf(f);
  const people: PersonP[] = [];
  const fx = {
    name, room, lf, t, night: MOOD(f), turn: -0.62 + 0.0055 * lf,
    sun: 1, travel: 0, next: 0, sweep: 0, gleam: 0, approach: 0, minutes: 0,
    moon: 1, incident: 0, reflected: 0, rays: 1, gravity: 0, angle: 0,
    earth: EARTH, mercury: 1, frost: 0, feed: 0, energy: 0, flow: 0, laps: 0,
  };
  switch (name) {
    case 'vanish':
      fx.travel = progress(f, S('vanish'), S('unaware') - 1);
      fx.sun = 1 - ramp(f, cue.vanish - 3, cue.vanish);
      break;
    case 'unaware': case 'glint': case 'past': {
      people.push(shopper(f, name));
      const land = name === 'past' ? cue.past : name === 'glint' ? cue.hit : S('unaware');
      const start = name === 'past' ? cue.you : S(name);
      fx.approach = name === 'unaware' ? 1 : ramp(f, start, land);
      const end = name === 'glint' ? cue.settle : land + 15;
      fx.gleam = ramp(f, land - 3, land + 2) * (1 - 0.68 * ramp(f, land + 3, end));
      if (name === 'past') fx.minutes = 8;
      break;
    }
    case 'flight':
      fx.travel = fx.sweep = ramp(f, cue.launch - 5, cue.arrive);
      break;
    case 'wait':
      fx.minutes = 8 * ramp(f, cue.imagine - 10, cue.normal);
      break;
    case 'dark':
      fx.minutes = 8;
      break;
    case 'moon':
      fx.moon = 1 - ramp(f, cue.moon, cue.out + 5);
      break;
    case 'reflection':
      fx.incident = ramp(f, cue.incident - 3, cue.reflect);
      fx.reflected = ramp(f, cue.reflect, cue.stars);
      fx.rays = 1 - ramp(f, cue.stars, cue.alone + 2);
      fx.moon = 0.1 + 0.9 * ramp(f, cue.reflect - 3, cue.reflect + 3) * fx.rays;
      fx.sun = fx.rays;
      break;
    case 'pull': case 'tangent': {
      // One continuous trajectory. At the top of the arc the derivative is
      // horizontal, with the same speed on the two sides of the release.
      const dt = f - S('tangent'), omega = 0.013;
      if (dt < 0) {
        fx.angle = 0.61 * Math.expm1(dt * omega / 0.61);
        fx.earth = [RADIUS * Math.sin(fx.angle), ORIGIN[1] + RADIUS * Math.cos(fx.angle), 0];
        fx.sweep = ramp(f, S('pull'), cue.lost);
        fx.gravity = 1 - ramp(f, cue.lost, cue.gone);
      } else {
        fx.earth = [RADIUS * omega * dt, ORIGIN[1] + RADIUS, 0];
      }
      fx.turn = -0.36 + dt * 0.006;
      break;
    }
    case 'freeze': case 'leaf':
      fx.minutes = 8;
      fx.mercury = 1 - 0.33 * ramp(f, cue.fall - 7, cue.weeks + 8)
        - 0.67 * ramp(f, cue.weeks - 8, cue.ice + 7);
      fx.frost = 0.16 * ramp(f, cue.fall, cue.weeks + 10) + 0.84 * ramp(f, cue.weeks, cue.ice + 14);
      if (name === 'leaf') {
        fx.feed = ramp(f, cue.process - 16, cue.process);
        fx.energy = fx.feed * (1 - ramp(f, cue.stop - 4, cue.stop));
        fx.flow = (Math.min(f, cue.stop) - S('leaf')) / 38;
      }
      break;
    case 'relief':
      fx.travel = progress(f, S('relief'), cue.steady + 20);
      fx.next = ramp(f, cue.again, S('years') + 2);
      break;
    case 'years': {
      // Ease up to the first lap, then match the repeated word with quick revolutions.
      fx.laps = 0.19 * t + 0.81 * ramp(f, S('years') - 8, cue.lap1 + 2)
        + ramp(f, cue.early + 4, cue.year + 3) + ramp(f, cue.lap2 + 5, S('past'));
      break;
    }
  }
  return {
    people, cars: [] as CarP[], meters: [] as MeterP[], carts: [] as CartP[],
    things: {} as Things, extra: [] as string[], clock: 10 + fx.minutes / 60, nStoryCars: 0, fx,
  };
}
export type Stage = ReturnType<typeof stage>;
export type Fx = Stage['fx'];
