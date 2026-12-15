import {cl, ease, FPS, S, shotAt, T, TOTAL, type V3} from '../../engine/core/clock';
import type {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {lab, rooms, screen, type Beat, type Room} from './layout';

export {TOTAL, shotAt};
export const sceneOf = (f: number) => rooms[shotAt(f).name as Beat];

export type Fx = {
  beat: Beat; room: Room;
  stipple: number; pointer: number; ink: number; zoom: number;
  separate: number; rust: number; cross: number; years: number;
  orbit: number; copy: number; question: number; label: number;
  chill: number; water: number; deposit: number; glint: number;
  known: number; extraTime: number; route: number; contour: number; ripple: number;
};
export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number; fx: Fx;
};
const w = (beat: Beat, word: string, n = 1) => Math.round(FPS * T(beat, word, n));
const red = w('textbook', 'লাল'), paint = w('textbook', 'মরচে');
const date = w('study', '2025'), patch = w('study', 'study');
const breakUp = w('dust', 'অন্যরকম'), grain = w('dust', 'ধুলোয়');
const metal = w('oxide', 'iron'), coating = w('oxide', 'oxide'), rust = w('oxide', 'মরচে');
const mineral = w('hematite', 'hematite'), powder = w('hematite', 'শুকনো');
const drop = w('dry', 'জল'), without = w('dry', 'ছাড়াই'), millions = w('dry', 'কোটি', 2);
const team = w('spacecraft', 'scientist-রা'), probe = w('spacecraft', 'spacecraft-এর'), data = w('spacecraft', 'data');
const imitation = w('replica', 'নকল'), match = w('replica', 'মিলিয়ে');
const colour = w('candidate', 'লাল'), maybe = w('candidate', 'সম্ভবত'), name = w('candidate', 'ferrihydrite-এর');
const forms = w('coldwater', 'হয়'), cold = w('coldwater', 'ঠান্ডা'), wet = w('coldwater', 'জলের');
const settled = w('basin', 'হচ্ছিল'), possible = w('basin', 'হয়তো'), shore = w('basin', 'জল');
const prior = w('longer', 'ভাবতাম'), more = w('longer', 'বেশি'), time = w('longer', 'সময়');
const soil = w('sample', 'মাটি'), earth = w('sample', 'পৃথিবীতে'), test = w('sample', 'পরীক্ষা');
const old = w('redpage', 'পুরোনো'), story = w('redpage', 'গল্প');
const splash = w('wetmars', 'ভেজা'), mars = w('wetmars', 'Mars-এর');

function gz(f: number, a: number, b: number, gaze0: V3, gaze: V3) {
  return {gaze0, gaze, gk: cl((f - a) / (b - a))};
}

export function stage(f: number): Stage {
  const beat = shotAt(f).name as Beat, room = rooms[beat], start = S(beat);
  const people: PersonP[] = [];
  const over = (a: number, b: number) => ease((f - a) / (b - a));
  const fx: Fx = {
    beat, room, stipple: 1, pointer: 0, ink: 0, zoom: 0, separate: 1, rust: 0, cross: 0, years: 0,
    orbit: 0, copy: 0, question: 0, label: 0, chill: 0, water: 0, deposit: 0, glint: 0,
    known: 0, extraTime: 0, route: 0, contour: 0, ripple: 0,
  };
  switch (beat) {
    case 'textbook':
      fx.stipple = over(red - 14, red + 6);
      fx.pointer = over(red + 7, paint);
      break;
    case 'study':
      fx.ink = over(date - 9, date + 16);
      fx.zoom = over(patch - 30, patch);
      break;
    case 'dust':
      fx.separate = over(start, breakUp + 7);
      fx.zoom = over(breakUp + 8, grain);
      break;
    case 'oxide':
      fx.ink = over(start, metal + 7);
      fx.pointer = over(metal + 8, coating);
      fx.rust = over(coating - 16, rust + 5);
      break;
    case 'hematite':
      fx.pointer = over(start + 12, mineral);
      fx.ink = over(mineral - 12, mineral + 5);
      fx.zoom = over(mineral + 7, powder + 14);
      break;
    case 'dry':
      fx.cross = over(drop - 11, without + 3);
      fx.years = 0.54 * over(without, millions + 3) + 0.46 * over(millions + 3, S('spacecraft') - 12);
      break;
    case 'spacecraft': {
      const symbol = screen(-0.205, -0.076);
      fx.orbit = 0.15 * over(team, probe - 6) + 0.85 * over(probe - 6, data);
      people.push(
        {who: 'expert', seed: 67, p: lab(-0.934, 0, -0.137), view: 'front', dir: 1,
          act: 'idle', expr: 'neutral', ...gz(f, team - 5, data, symbol, screen(0.324, 0.135))},
        {who: 'hdoctor', seed: 173, p: lab(0.934, 0, -0.137), view: 'front', dir: 1,
          act: 'idle', expr: 'neutral', ...gz(f, start + 9, team, screen(0.15, -0.1), symbol)},
      );
      break;
    }
    case 'replica':
      fx.orbit = 1;
      fx.copy = over(imitation + 8, match + 4);
      break;
    case 'candidate':
      fx.stipple = over(start, colour);
      fx.question = over(maybe - 26, maybe);
      fx.label = over(maybe + 1, name);
      break;
    case 'coldwater':
      fx.deposit = over(start, forms);
      fx.chill = over(forms - 11, cold);
      fx.water = over(forms - 4, wet);
      fx.glint = over(wet - 5, S('basin') - 3);
      break;
    case 'basin':
      fx.deposit = over(start, settled + 9);
      fx.water = over(possible - 12, shore);
      fx.glint = over(shore - 5, S('longer') - 6);
      break;
    case 'longer':
      fx.known = over(start - 6, prior + 11);
      fx.extraTime = over(more - 13, time + 10);
      break;
    case 'sample':
      fx.route = 0.68 * over(soil - 6, earth + 4) + 0.32 * over(earth + 5, test);
      break;
    case 'redpage':
      fx.pointer = 1;
      fx.contour = over(old - 5, story + 12);
      break;
    case 'wetmars':
      fx.contour = 1;
      fx.water = over(start, splash + 6);
      fx.ripple = over(splash - 4, TOTAL - 1);
      fx.glint = over(splash + 5, mars + 10);
      fx.question = over(mars - 23, mars);
      break;
  }
  return {people, fx, carts: [], cars: [], meters: [], extra: [], things: {}, clock: 0, nStoryCars: 0};
}
