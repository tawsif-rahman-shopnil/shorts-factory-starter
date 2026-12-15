import {cl, ease, FPS, S, shotAt, T, TOTAL, type V3} from '../../engine/core/clock';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {BODY, DIAL, LAB, rooms, shift, type Beat, type Room} from './layout';

export {TOTAL, shotAt};
export const sceneOf = (f: number) => rooms[shotAt(f).name as Beat];
export type Fx = {
  beat: Beat; room: Room; lf: number; drift: number; bank: number; part: number;
  jetX: number; jetY: number; split: number; fall: number;
  pageA: number; pageB: number; lossA: number; lossB: number;
  pressure: number; fracture: number; spread: number;
};
export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number; fx: Fx;
};

// T is bounded to one beat. Round the absolute word start just once, like the captions.
const w = (beat: Beat, word: string) => Math.round(FPS * T(beat, word));
const tip = w('square', 'তারপর'), snap = w('breakup', 'ভেঙে'), sprint = w('comet', 'দ্রুত');
const leaf = w('losses', 'কয়েক'), pair = w('losses', 'দুটো');
const firstLoss = w('losses', 'ভেঙে'), secondLoss = w('losses', 'পড়ল');
const watch = w('tank', 'একটা'), study = w('tank', 'Comet-কে'), wide = w('tank', 'tank-এ');
const pump = w('gauge', 'চাপ'), test = w('gauge', 'test'), flight = w('gauge', 'প্রতিটা');
const peak = w('gauge', 'flight-এ'), relax = w('gauge', 'হয়'), rip = w('rupture', 'ফেটে');
const fatigue = w('fatigue', 'fatigue'), cycle = w('fatigue', 'প্রতিটা');
const inside = w('flex', 'চাপে'), swell = w('flex', 'ফোলে'), returnTrip = w('flex', 'নামার'), small = w('flex', 'ছোট');
const stress = w('stress', 'চাপ'), focus = w('stress', 'জায়গায়');
const pause = w('crack', 'তারপর'), run = w('crack', 'crack');
const flow = w('oval', 'চারদিকে'), even = w('oval', 'ছড়িয়ে');
const crossing = w('clouds', 'মেঘ'), part = w('memory', 'কঠিন'), cost = w('memory', 'দাম');

function gz(f: number, start: number, length: number, gaze0: V3, gaze: V3) {
  return {gaze0, gaze, gk: cl((f - start) / length)};
}
function engineers(f: number): PersonP[] {
  const shell = shift(LAB, ...BODY), dial = shift(LAB, ...DIAL);
  return [
    {who: 'expert', p: shift(LAB, -4.77, 0, 1.34), view: 'front', seed: 221,
      ...seq(f, [[S('tank'), 'idle', 'neutral'], [study - 10, 'think', 'worried'], [wide - 13, 'idle', 'worried']], 10),
      ...gz(f, watch - 16, 23, shift(LAB, -4.3, 1, 1.3), shell)},
    {who: 'man', p: shift(LAB, -3.92, 0, 1.47), view: 'front', seed: 222,
      ...seq(f, [[S('tank'), 'idle', 'neutral'], [watch, 'cross', 'neutral'], [wide - 13, 'idle', 'neutral']], 10),
      ...gz(f, watch - 25, 16, shift(LAB, -4.77, 1.1, 1.34), dial)},
  ];
}

export function stage(f: number): Stage {
  const shot = shotAt(f), beat = shot.name as Beat, {lf, len} = shot;
  const fx: Fx = {beat, room: rooms[beat], lf, drift: 0, bank: 0, part: 0, jetX: 0, jetY: 0,
    split: 0, fall: 0, pageA: 0, pageB: 0, lossA: 0, lossB: 0, pressure: 0, fracture: 0, spread: 0};
  const over = (a: number, b: number) => ease((f - a) / (b - a));
  const pulse = (a: number, b: number, c: number) => over(a, b) - over(b, c);
  switch (beat) {
    case 'square':
      fx.drift = (lf - 0.49 * len) * 0.022;
      fx.bank = -0.24 * over(tip, S('breakup'));
      break;
    case 'breakup': {
      const after = Math.max(0, f - snap);
      fx.drift = lf * 0.083;
      fx.jetX = -0.18 + 0.009 * lf;
      fx.jetY = 0.045 * Math.sin(lf * 0.06);
      fx.bank = -0.045 - 0.038 * over(S(beat), snap);
      fx.split = over(snap, snap + 38);
      // Keep the horizontal momentum of each piece as it drops behind the bank.
      fx.fall = 0.00255 * after * after;
      break;
    }
    case 'debut':
      fx.drift = 0.079 * lf;
      fx.jetY = 0.048 * Math.sin(lf * 0.04);
      fx.bank = 0.025 + 0.043 * over(S(beat), S('comet'));
      break;
    case 'comet': {
      // Integrate a short, smooth speed ramp so the clouds never reverse.
      const n = Math.max(0, f - sprint), t = Math.min(18, n);
      fx.drift = lf * 0.063 + 0.165 * (t * t / 36 + n - t);
      const lead = over(sprint, S('losses'));
      fx.jetX = 0.79 * lead;
      fx.jetY = 0.06 * Math.sin(lf * 0.056) + 0.42 * lead;
      fx.bank = 0.046 + 0.073 * lead;
      break;
    }
    case 'losses':
      fx.pageA = over(leaf - 11, pair - 14);
      fx.pageB = over(leaf + 3, pair);
      fx.lossA = over(firstLoss, firstLoss + 14);
      fx.lossB = over(secondLoss, secondLoss + 14);
      break;
    case 'tank':
      fx.pressure = 0.12 * over(study, wide);
      break;
    case 'gauge':
      fx.pressure = 0.12 + 0.82 * (pulse(S(beat), pump, test - 7) + pulse(test - 7, test + 5, flight - 4)
        + pulse(flight, peak, relax + 11)) + 0.78 * over(relax + 12, S('rupture'));
      break;
    case 'rupture':
    case 'origin':
      fx.fracture = over(rip, rip + 21);
      fx.drift = (f - S('rupture')) * 0.003;
      break;
    case 'fatigue': {
      // Elastic strain returns to zero. Each cycle leaves a longer permanent fissure.
      const a = S(beat), b = fatigue + 22;
      fx.pressure = pulse(a, fatigue + 4, b) + pulse(b, b + 16, cycle) + pulse(cycle, cycle + 13, S('flex'));
      fx.fracture = 0.045 + 0.115 * over(a, fatigue + 5) + 0.14 * over(b, b + 17) + 0.19 * over(cycle, cycle + 14);
      break;
    }
    case 'flex':
      fx.pressure = over(inside, swell) - over(returnTrip, small);
      break;
    case 'stress':
      fx.pressure = 0.14 + 0.86 * over(stress - 10, focus);
      break;
    case 'crack':
      fx.pressure = (0.56 + 0.44 * Math.cos(lf * Math.PI / 6) * (1 - over(pause - 8, pause + 7))
        + 0.44 * over(pause, run)) * (1 - 0.96 * over(run, run + 16));
      fx.fracture = over(run, run + 22);
      break;
    case 'oval':
      fx.spread = 0.065 + 0.935 * over(flow - 9, even + 9);
      fx.pressure = 0.64 + 0.36 * over(flow - 18, even);
      break;
    case 'clouds':
      fx.drift = (f - crossing) * 0.026;
      break;
    case 'memory':
      fx.drift = (f - part) * 0.009;
      fx.part = over(part, cost + 12);
      break;
  }
  return {fx, people: beat === 'tank' ? engineers(f) : [], cars: [], meters: [], carts: [], extra: [],
    things: {}, clock: 0, nStoryCars: 0};
}
