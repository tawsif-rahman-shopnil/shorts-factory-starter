// The same clock drives the cut, action and framing, including the tail of the last word.
import {S, T, TOTAL, shotAt, cl, ease, type V3} from '../../engine/core/clock';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {X, Z, R, TEA, LADY, FRIEND, AUTO, TREE} from './layout';
export {TOTAL, shotAt};

export const sceneOf = (f: number) => {
  switch (shotAt(f).name) {
    case 'unfelt': case 'slip': case 'block': case 'gust': case 'stuck': return 'street';
    case 'wave': return 'coast';
    default: return 'globe';
  }
};
export const w = (beat: string, word: string) => Math.round(T(beat, word) * 30);
const ramp = (f: number, a: number, b: number) => ease((f - a) / (b - a));
type Target = V3 | 'cam';
function gz(f: number, keys: [number, Target][], span = 11) {
  let i = 0;
  while (i + 1 < keys.length && f >= keys[i + 1][0]) i++;
  const [at, gaze] = keys[i];
  return i ? {gaze, gaze0: keys[i - 1][1], gk: cl((f - at) / span)} : {gaze};
}

// Cache the spoken cues. The camera samples stage() many times per frame.
const cue = {
  turn: w('hook', 'ঘুরছেন'), blink: w('unfelt', 'না'), fact: w('unfelt', 'fact'),
  pole: w('axis', 'axis-এ'), belt: w('axis', 'equator-এ'), pass: w('speed', '1,670'),
  violet: w('imagine', 'কল্পনা'), stop: w('imagine', 'থেমে'), line: w('tangent', 'physics'),
  halt: w('slip', 'থামল'), slide: w('slip', 'আপনি'), equal: w('block', 'একই'),
  wind: w('gust', 'বাতাসও'), gale: w('gust', 'ঝড়'), spin: w('storm', 'ঘূর্ণিঝড়ের'),
  band: w('storm', 'বহুগুণ'), shore: w('wave', 'তীরের'), tall: w('wave', 'বিশাল'),
  crest: w('wave', 'ঢেউ'), tick: w('tick', 'দুনিয়া'), through: w('relief', 'না'),
  sigh: w('stuck', 'জীবন'), down: w('stuck', 'থেমে'), smile: w('reply', 'বলুন'),
  reveal: w('reply', 'হাজার'), up: w('reply', 'ছুটছেন'),
};
const drift = 0.025;
const streetX = (f: number) => X + (f - cue.halt) * drift;
export const blockX = (f: number) => streetX(S('block')) + (f - S('block')) * 0.052;
export const branch = blockX(S('gust')) + TREE + 0.74;
export const leafTravel = 5.1;

export function stage(f: number) {
  const {name, lf, t} = shotAt(f), room = sceneOf(f);
  const people: PersonP[] = [], cars: CarP[] = [], things: Things = {};
  const fx = {
    name, room, t, lf, imagined: f >= S('imagine') && f < S('relief'),
    turn: 0, street: 0, curb: 0, pins: 0, belt: 0, rim: 0, tick: 0, line: 0,
    tree: 0, leaf: 0, air: 0, gale: 0, cyclone: 0, waveX: 0, rise: 0, debris: 0,
  };
  const woman = (x: number, z: number, action: Parameters<typeof seq>[1], gaze: [number, Target][]) =>
    people.push({who: 'woman', seed: 17, view: 'front', dir: 1, p: [x, 0, z], ...seq(f, action), ...gz(f, gaze)});
  const man = (x: number, z: number, action: Parameters<typeof seq>[1], gaze: [number, Target][]) =>
    people.push({who: 'man', seed: 29, view: 'front', dir: -1, p: [x, 0, z], ...seq(f, action, 9), ...gz(f, gaze, 14)});

  switch (name) {
    case 'hook': case 'unfelt': case 'stuck': case 'reply': {
      const duet = name === 'stuck' || name === 'reply';
      // The enlarged street stays level. Its centre follows the eastward travel of the surface.
      if (name === 'hook') fx.turn = -0.23 + 0.00155 * lf + 0.245 * ramp(f, cue.turn - 19, cue.turn + 30);
      if (name === 'reply') fx.turn = -0.18 + 0.0014 * lf + 0.00225 * Math.max(0, f - cue.reveal + 15);
      const u = fx.street = room === 'street' ? X : R * Math.sin(fx.turn);
      const z = room === 'street' ? Z : 0;
      const cup: V3 = [u + TEA[0], TEA[1] + 0.18, z + TEA[2]];
      // A small lift uses the bare kit tabletop without playing cards.
      things.table = {p: [u, 0, z], chairs: [], lift: 0.003};
      if (duet) {
        woman(u + LADY, z, [[S('stuck'), 'idle', 'neutral'], [cue.smile - 3, 'idle', 'happy'], [cue.reveal, 'idle', 'proud']],
          [[S('stuck'), cup], [cue.smile - 7, [u + FRIEND, 1.2, z]]]);
        man(u + FRIEND, z, [[S('stuck'), 'idle', 'worried'], [cue.sigh - 3, 'slump', 'sad'],
          [cue.reveal - 10, 'idle', 'neutral'], [cue.up - 5, 'idle', 'surprised']],
          [[S('stuck'), [u + LADY, 1.2, z]], [cue.down - 6, cup], [cue.smile, [u + LADY, 1.2, z]], [cue.up - 6, 'cam']]);
      } else {
        woman(u + LADY, z, [[S('hook'), 'idle', 'neutral'], [cue.blink - 3, 'idle', 'closed'],
          [cue.blink + 6, 'idle', 'neutral'], [cue.fact - 4, 'idle', 'smirk']], [[S('hook'), cup], [cue.fact - 10, 'cam']]);
      }
      break;
    }
    case 'axis':
      fx.pins = 0.55 + 0.45 * ramp(f, S('axis'), cue.pole);
      fx.belt = ramp(f, cue.belt - 18, cue.belt + 2);
      fx.turn = -1.94 + 0.0148 * lf;
      break;
    case 'speed':
      fx.belt = fx.pins = 1;
      fx.turn = (f - cue.pass) * 0.0102;
      break;
    case 'imagine': {
      fx.rim = ramp(f, cue.violet - 5, cue.violet + 15);
      fx.belt = 1;
      // Constant angular velocity, then a short brake to the fixed index mark.
      const dt = f - cue.stop;
      fx.turn = 0.018 * (dt < -3 ? dt : dt < 3 ? -((3 - dt) ** 2) / 12 : 0);
      break;
    }
    case 'tangent':
      fx.rim = 1;
      fx.line = ramp(f, cue.line - 1, cue.line + 32);
      break;
    case 'slip': {
      const x = fx.street = streetX(f);
      fx.curb = streetX(Math.min(f, cue.halt)) - X;
      woman(x, Z, [[S('slip'), 'idle', 'neutral'], [cue.halt, 'idle', 'surprised'], [cue.slide - 4, 'slump', 'worried']],
        [[S('slip'), [x + 1, 1.1, Z]], [cue.halt + 4, [X, 0, Z + 0.76]]]);
      break;
    }
    case 'block': {
      const x = fx.street = blockX(f);
      fx.tree = x + TREE;
      woman(x, Z, [[S('block'), 'slump', 'worried'], [S('block') + 8, 'idle', 'surprised']],
        [[S('block'), [X, 0, Z + 0.76]], [S('block') + 5, [x + 2, 1, Z - 1.2]]]);
      cars.push({p: [x + AUTO, 0, Z + 2.32], ry: 0, col: '#b8372b'});
      fx.air = ramp(f, cue.equal - 10, cue.equal + 8);
      break;
    }
    case 'gust':
      fx.tree = blockX(f) + TREE;
      fx.leaf = ramp(f, cue.wind - 18, cue.gale - 21);
      fx.air = ramp(f, cue.wind - 6, cue.wind + 8);
      fx.gale = ramp(f, cue.gale - 22, cue.gale);
      break;
    case 'storm':
      fx.cyclone = -0.004 * lf - 0.043 * Math.max(0, f - cue.spin + 5);
      fx.air = ramp(f, cue.band - 9, cue.band + 8);
      break;
    case 'wave':
      fx.waveX = -2.25 + 1.42 * ramp(f, S('wave'), cue.shore + 14) + 1.52 * t;
      fx.rise = ramp(f, cue.tall - 14, cue.crest + 7);
      break;
    case 'tick':
      fx.rim = 1;
      fx.tick = ramp(f, S('tick'), cue.tick);
      fx.debris = ramp(f, cue.tick, S('relief'));
      break;
    case 'relief':
      fx.turn = (f - cue.through) * 0.0084;
      break;
  }
  return {people, cars, meters: [] as MeterP[], carts: [] as CartP[], things, extra: [] as string[],
    clock: 9, nStoryCars: cars.length, fx};
}
export type Stage = ReturnType<typeof stage>;
export type Fx = Stage['fx'];
