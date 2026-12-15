import {K, type Take, type Kick, type Whip, type Flash, type Props, type Move} from '../../engine/camera/takes_api';
import {T, SHOT_REAL as R, type V3} from '../../engine/core/clock';
import {BED, BOWL, BUBBLE, BUNDLE, CAL, CHART, DAM, EAVE, PANEL, ROOTS, STALL, TAP, WELL, X, Z} from './layout';

const offset = (p: V3, dx: number, dy: number, dz = 0): V3 => [p[0] + dx, p[1] + dy, p[2] + dz];
const aim = (x: number, y: number, z: number, r: number) => 'pos:' + [x, y, z, r].join(',');
// For a word key the travel ends at the word, including when the first syllable is very short.
const land = (dur: number, move: Move = 'dolly') => ({lead: dur, dur, move});
const palm = ['hand:gramin3', aim(X + 0.49, 0.66, Z + 0.08, 0.15)];
const porch = ['gramin3', 'hand:gramin3', 'prop:calendar'];
const trio = ['gramin1', 'gramin3', 'gramin2'];
const line = ['prop:tap', 'gramin5', 'gramin6', 'patni', 'chacha', 'gramin4'];
const gauge = offset(PANEL, -0.48, 0.02, 0.05);

export const PROPS: Props = {
  calendar: [CAL, [0.227, 0.25, 0.058]],
  chart: [CHART, [0.59, 0.68, 0.054]],
  bands: [offset(CHART, 0, 0.095), [0.55, 0.484, 0.06]],
  june: [offset(CHART, -0.27, -0.42), [0.32, 0.16, 0.058]],
  months: [offset(CHART, 0, -0.42), [0.556, 0.16, 0.058]],
  roots: [offset(ROOTS, 0, 0.097), [0.28, 0.154, 0.16]],
  thought: [BUBBLE, [0.66, 0.46, 0.03]],
  seedlings: [BUNDLE, [0.32, 0.27, 0.2]],
  stain: [[DAM, 2.02, 0.05], [1.53, 0.49, 0.12]],
  gauge: [gauge, [0.398, 0.35, 0.06]],
  panel: [PANEL, [1.02, 0.52, 0.1]],
  houses: [offset(PANEL, 0.452, -0.04), [0.52, 0.32, 0.093]],
  tap: [TAP, [0.272, 0.29, 0.2]],
  tank: [offset(TAP, -0.41, 0.51, -0.32), [0.76, 0.76, 0.72]],
  vegetables: [offset(STALL, -0.652, 0.21), [0.32, 0.22, 0.245]],
  dal: [offset(STALL, 0, 0.23), [0.292, 0.239, 0.23]],
  grain: [offset(STALL, 0.63, 0.23), [0.292, 0.239, 0.23]],
  tag: [offset(STALL, 0, 1.002, -0.058), [0.468, 0.38, 0.1]],
  pump: [[WELL, 4.34, 0.15], [0.57, 0.41, 0.22]],
  waterline: [[WELL, 2.87, 0.1], [0.76, 0.7, 0.182]],
  intake: [[WELL, 1.52, 0.109], [0.62, 0.77, 0.18]],
  drip: [EAVE, [0.325, 0.24, 0.11]],
  rice: [BOWL, [0.269, 0.176, 0.232]],
};
export const TAKES: Take[] = [
  {name: 'june', why: 'An empty palm, a lifting page and a tilt up to the clear sky.', keys: [
    K(R.june, palm, 'MCU', -4, 9, 39, {arc: -2, push: 1.018, sy: 0.09}),
    K(T('june', 'June'), porch, 'CU', -7, 3, 39, {...land(0.72), sy: 0.07, arc: -5, push: 1.016}),
    K(T('june', 'মেঘ'), 'gramin3', 'MS', -23, -14, 41, {...land(0.55, 'arc'), sy: -0.205, sx: -0.19, arc: -4, push: 1.038})]},
  {name: 'share', why: 'Read the annual column, then follow the blue fill to the third rule.', keys: [
    K(R.share, 'prop:chart', 'MS', 9, 5, 39, {sy: 0.23, push: 1.054, arc: -5}),
    K(T('share', 'বৃষ্টির'), 'prop:bands', 'CU', 1, 0, 37, {...land(1.35), sy: 0.15, arc: -3, push: 1.018})]},
  {name: 'season', why: 'Travel with the month bracket and widen to connect it to the share.', keys: [
    K(R.season, 'prop:june', 'CU', -5, 2, 38, {arc: 2, push: 1.008, sy: 0.14}),
    K(T('season', 'September-এর'), 'prop:months', 'CU', 2, 3, 38, {...land(0.62), arc: 3, sy: 0.14, push: 1.008}),
    K(T('season', 'monsoon-এ'), 'prop:chart', 'MCU', 3, 1, 39, {...land(0.77), sy: 0.18, arc: -6, push: 1.021})]},
  {name: 'lifeline', why: 'Ride the moving edge of the irrigation water to the green roots.', keys: [
    K(R.lifeline, aim(BED, 0.04, 6.76, 0.54), 'MCU', 9, 49, 42, {arc: -6, push: 1.06, sy: 0.08}),
    K(T('lifeline', 'lifeline'), 'prop:roots', 'MCU', -13, 33, 40, {...land(1.73), sy: 0.055, arc: -8, push: 1.043})]},
  {name: 'imagine', why: 'The thought fills the same vertical shape as the channel in the paddy.', keys: [
    K(R.imagine, ['gramin3', 'prop:thought'], 'CU', 2, 3, 38, {arc: -3, sy: 0.16, push: 1.03}),
    K(T('imagine', 'বছর'), 'prop:thought', 'CU', 0, 1, 38, {...land(0.76), arc: 0, sy: 0.08, push: 1.025}),
    K(T('imagine', 'নেই'), aim(BUBBLE[0], BUBBLE[1], BUBBLE[2], 0.157), 'CU', 0, 0, 38, {...land(0.84, 'arc'), sy: -0.1, arc: 0, push: 1.045})]},
  {name: 'july', why: 'Match the fork in the crack, find the tied plants and reveal the bare rows.', keys: [
    K(R.july, aim(BED, 0.02, 6.4, 0.236), 'MCU', 3, 62, 43, {arc: 4, push: 1.055}),
    K(T('july', 'কাঠ'), aim(BED, 0.04, 5.34, 0.35), 'MCU', 10, 41, 39, {...land(1.41), arc: -2, push: 1.013}),
    K(T('july', 'ধান'), 'prop:seedlings', 'MCU', -6, 16, 37, {...land(0.74), arc: -4, sy: 0.065, push: 1.013}),
    K(T('july', 'না'), 'prop:seedlings', 'WS', -16, 34, 43, {...land(0.84), arc: -4, sy: 0.31, push: 0.967})]},
  {name: 'farmers', why: 'A wide wait on the ridge, then back to her as the eyes lift.', keys: [
    K(R.farmers, 'gramin3', 'MCU', 9, 5, 39, {arc: -4, push: 1.022}),
    K(T('farmers', 'বৃষ্টির'), trio, 'FS', 3, 8, 42, {...land(1.22), sy: 0.28, arc: -13, push: 1.014}),
    K(T('farmers', 'আকাশের'), trio, 'CU', -13, -2, 41, {...land(0.82, 'arc'), sy: 0.03, arc: 6, push: 1.012}),
    K(T('farmers', 'আছেন'), 'gramin3', 'MS', -4, -12, 42, {...land(1.16, 'arc'), sy: -0.35, arc: 7, push: 1.029})]},
  {name: 'august', why: 'Leave the shrinking river, skim the banks and tilt down the exposed dam.', keys: [
    K(R.august, aim(DAM, 0.12, 7.38, 1.53), 'MCU', 8, 48, 41, {arc: -6, push: 1.039}),
    K(T('august', 'শুকিয়ে'), aim(DAM, 0.24, 4.81, 1.49), 'MCU', -4, 33, 42, {...land(0.98), arc: -4, push: 1.022}),
    K(T('august', 'Dam-এ'), 'prop:stain', 'MS', -9, 10, 39, {...land(0.87), arc: 3, sy: 0.115, push: 1.025}),
    K(T('august', 'কম'), aim(DAM, 0.44, 1.04, 1.07), 'CU', 5, 27, 41, {...land(0.83), arc: 3, push: 1.018, sy: 0.08})]},
  {name: 'power', why: 'One connected dial and circuit, from the falling needle to the last lit window.', keys: [
    K(R.power, 'prop:panel', 'MCU', -9, 5, 40, {arc: 6, sy: 0.04, push: 1.045}),
    K(T('power', 'কমছে'), 'prop:gauge', 'MCU', 0, 1, 36, {...land(0.78), sy: 0.09, arc: 2, push: 1.041}),
    K(T('power', 'load-shedding'), 'prop:houses', 'MS', 5, 1, 37, {...land(0.74), sy: 0.18, arc: -9, push: 1.072})]},
  {name: 'queue', why: 'Over the rear tap to five buckets receding along the road.', keys: [
    K(R.queue, ['prop:tank', 'prop:tap'], 'MCU', 29, 8, 38, {arc: 3, sx: 0.22, sy: 0.093, push: 1.018}),
    K(T('queue', 'tanker-এর'), 'prop:tap', 'MS', 35, 6, 39, {...land(0.56), sy: 0.16, arc: -3, push: 1.014}),
    K(T('queue', 'লাইন'), line, 'FS', 18, 16, 44, {...land(T('queue', 'লাইন') - T('queue', 'পেছনে'), 'arc'), sy: 0.22, arc: -4, push: 1.012})]},
  {name: 'september', why: 'Three spoken ingredients share one climbing rupee tag.', keys: [
    K(R.september, ['prop:vegetables', 'prop:dal', 'prop:grain'], 'MCU', 7, 12, 40, {arc: -6, sy: 0.025, push: 1.035}),
    K(T('september', 'সবজি'), 'prop:vegetables', 'MS', -6, 23, 38, {...land(0.92), arc: 2, sy: 0.16, push: 1.012}),
    K(T('september', 'ডাল'), 'prop:dal', 'MS', 0, 25, 38, {...land(0.46), arc: 2, sy: 0.16, push: 1.012}),
    K(T('september', 'চাল'), 'prop:grain', 'MS', 5, 25, 38, {...land(0.53), arc: 3, sy: 0.16, push: 1.012}),
    K(T('september', 'দাম'), 'prop:tag', 'WS', 2, 6, 39, {...land(1.01), sy: 0.48, arc: -5, push: 1.064})]},
  {name: 'pump', why: 'Descend with the intake and keep the historic waterline above the falling seam.', keys: [
    K(R.pump, 'prop:pump', 'MS', -9, 8, 41, {arc: 4, sy: 0.09, push: 1.035}),
    K(T('pump', 'জল'), 'prop:waterline', 'MCU', -3, 2, 39, {...land(0.77), arc: 8, sy: 0.07, push: 1.038}),
    K(T('pump', 'দ্রুত'), aim(WELL, 2.46, 0.12, 0.77), 'MS', 3, 0, 38, {...land(1.14), arc: -3, sy: 0.18, push: 1.022}),
    K(T('pump', 'হচ্ছে'), 'prop:intake', 'MS', -5, -3, 39, {...land(0.66), sy: 0.09, arc: -3, push: 1.032})]},
  {name: 'reality', why: 'Fold the dry thought back into the porch and follow the first runoff.', keys: [
    K(R.reality, ['gramin3', 'prop:thought'], 'CU', 2, 3, 38, {sy: 0.16, arc: -4, push: 1.024}),
    K(T('reality', 'Monsoon'), ['gramin3', 'prop:drip'], 'MS', -7, -2, 41, {...land(0.96), sy: 0.18, arc: -4, push: 1.015}),
    K(T('reality', 'কিন্তু'), aim(X + 0.23, 1.48, Z + 0.29, 0.47), 'MS', -7, -2, 39, {...land(0.61), sy: 0.27, arc: 2, push: 1.022}),
    K(R.weak, aim(X + 0.3, 0.79, Z + 0.29, 0.436), 'MS', -3, 4, 39, {...land(R.weak - T('reality', 'কিন্তু')), sy: 0.06, arc: 0, push: 1.01})]},
  {name: 'weak', why: 'Stay low over the intermittent rings, tracking the long crack through surviving shoots.', keys: [
    K(R.weak, aim(BED, 0.1, 6.28, 0.48), 'MCU', -14, 43, 41, {arc: 8, push: 1.041}),
    K(T('weak', 'খরার'), aim(BED + 0.016, 0.045, 5.4, 0.442), 'MCU', 7, 49, 40, {...land(1.63), arc: 5, push: 1.016}),
    K(T('weak', 'ঝলক'), aim(BED, 0.056, 4.55, 0.303), 'MCU', -10, 37, 40,
      {...land(T('weak', 'ঝলক') - T('weak', 'খরার'), 'arc'), sy: 0.045, arc: -6, push: 1.051})]},
  {name: 'soaked', why: 'Same hand, now catching rain. Move in on the pinched brows.', keys: [
    K(R.soaked, palm, 'MCU', -4, 9, 39, {arc: -2, push: 1.018, sy: 0.09}),
    K(T('soaked', 'বৃষ্টিতে'), ['gramin3', 'hand:gramin3'], 'MCU', -7, 3, 39, {...land(0.78), sy: 0.139, arc: -3, push: 1.011}),
    K(T('soaked', 'বিরক্ত'), 'gramin3', 'MCU', -12, 0, 40, {...land(0.68, 'arc'), sy: -0.086, arc: -4, push: 1.052})]},
  {name: 'meal', why: 'From her softened face across the raincloud, then down into the steam.', keys: [
    K(R.meal, 'gramin3', 'CU', -13, 1, 39, {sy: 0.014, arc: 4, push: 1.012}),
    K(T('meal', 'মেঘগুলো'), aim(X + 1.23, 1.34, Z, 0.36), 'MCU', -11, -12, 41, {...land(0.59), sy: 0.08, arc: -2, push: 1.014, dof: 2}),
    K(T('meal', 'পেট'), 'prop:rice', 'MCU', 9, 17, 38, {...land(0.96, 'arc'), sy: -0.065, arc: 7, push: 1.039})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
