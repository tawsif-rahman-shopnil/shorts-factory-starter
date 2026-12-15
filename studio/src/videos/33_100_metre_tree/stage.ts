import {S, TOTAL, shotAt, ease} from '../../engine/core/clock';
import type {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {rooms, w, type Beat} from './layout';

export {TOTAL, shotAt};
export const sceneOf = (f: number) => rooms[shotAt(f).name as Beat];

export type Motion = {
  beat: Beat; heart: number; pump: number; crossHeart: number; crossPump: number;
  trace: number; vein: number; gleam: number; breeze: number; sun: number;
  pores: number; vapour: number; escape: number; rise: number; flow: number;
};
export type Stage = {
  people: PersonP[]; carts: CartP[]; cars: CarP[]; meters: MeterP[]; things: Things;
  extra: string[]; clock: number; nStoryCars: number; fx: Motion;
};

export function stage(f: number): Stage {
  const {name, t} = shotAt(f), beat = name as Beat;
  const start = S(beat);
  const at = (word: string, n = 1) => w(beat, word, n);
  const go = (a: number, b: number) => ease((f - a) / (b - a));
  const pulse = (a: number, b: number, c: number) => go(a, b) - go(b, c);
  const fx: Motion = {
    beat, heart: 0, pump: 0, crossHeart: 0, crossPump: 0,
    trace: 0, vein: 0, gleam: 0, breeze: 0, sun: 0,
    pores: 0, vapour: 0, escape: 0, rise: 0, flow: 0,
  };
  switch (beat) {
    case 'height':
      fx.breeze = 0.025 * Math.sin(t * Math.PI * 3);
      fx.gleam = pulse(at('100') - 4, at('metre-এরও'), at('লম্বা'));
      break;
    case 'nopump': {
      const first = at('নেই'), second = at('নেই', 2);
      fx.heart = go(at('কোনো') - 8, at('heart') + 2);
      fx.pump = go(at('কোনো', 2) - 6, at('pump') + 2);
      fx.crossHeart = go(first - 3, first + 7);
      fx.crossPump = go(second - 3, second + 7);
      break;
    }
    case 'route': {
      const root = at('শিকড়'), climb = at('জল') - 5, twig = at('মগডালের') + 6;
      // The short first section bends under the soil before the long vertical ascent.
      fx.trace = 0.215 * go(root, climb) + 0.785 * go(climb, twig);
      fx.vein = go(twig - 2, at('পাতায়') + 5);
      fx.gleam = pulse(twig, at('পাতায়') + 6, at('কীভাবে') + 16);
      break;
    }
    case 'pores':
      fx.vein = 1 - go(start, at('পাতায়'));
      fx.pores = go(at('পাতায়') + 3, at('লাখো') + 2);
      break;
    case 'vapour':
      fx.sun = go(start - 8, at('সেখান') + 9);
      fx.vapour = go(at('জল') - 7, S('replace') + 4);
      fx.gleam = pulse(start, at('সেখান') + 6, at('বাষ্প'));
      break;
    case 'replace':
      fx.escape = go(at('উড়ে') - 4, at('তার') + 8);
      fx.rise = go(at('উঠে') - 6, at('আসে') + 12);
      fx.gleam = pulse(at('তার', 2), at('জায়গা') + 5, S('cohesion'));
      break;
    case 'cohesion':
      fx.rise = 0.65 * go(at('জলের'), at('শক্ত')) + 0.35 * go(at('করে'), at('শিকলের') + 9);
      fx.gleam = pulse(at('একে'), at('শক্ত') + 4, at('রাখে'));
      break;
    case 'vessels':
      fx.trace = go(at('শিকড়') - 4, at('পাতা') + 5);
      fx.vein = go(at('পাতা'), at('পর্যন্ত') + 5);
      fx.gleam = pulse(at('পাতা'), at('পর্যন্ত') + 5, S('column'));
      break;
    case 'column':
      fx.rise = 0.42 * t + 0.58 * go(at('তার'), at('শিকল') + 15);
      fx.gleam = pulse(at('জলের'), at('অটুট'), S('pull'));
      break;
    case 'pull':
      fx.sun = 1;
      fx.escape = go(at('জল'), at('আর') + 8);
      fx.vapour = go(at('উড়ছে'), at('টান') + 12);
      fx.rise = go(at('টান') - 4, at('উঠছে') + 9);
      fx.gleam = pulse(at('খেয়ে'), at('ওপরে', 2) + 8, S('straws'));
      break;
    case 'straws':
      fx.flow = 0.14 * go(start, at('আকাশ')) + 0.86 * go(at('যেন') - 3, at('নিচ্ছে') + 17);
      break;
    case 'canopy': {
      const sun = at('রোদ'), wind = at('বাতাস'), finish = at('তোলে', 2);
      fx.trace = 1;
      fx.sun = go(sun - 6, sun + 10);
      fx.gleam = pulse(sun - 6, sun + 4, wind + 8);
      fx.breeze = -0.12 * pulse(wind - 4, wind + 10, at('টেনে'))
        + 0.052 * pulse(wind + 10, at('টেনে'), TOTAL - 1);
      fx.vein = go(at('তাকে') - 4, finish + 5);
      fx.vapour = go(wind, TOTAL + 1);
      break;
    }
  }
  return {fx, people: [], carts: [], cars: [], meters: [], things: {}, extra: [], clock: 10, nStoryCars: 0};
}
