import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, T, type V3} from '../../engine/core/clock';
import {BOARD, BODY, BOOK, CABIN, DIAL, LAB, PORT, shift, SKIN, SKY} from './layout';

const corner = shift(BOARD, PORT, PORT, 0.05);
const gauge = shift(LAB, ...DIAL);
const port: [V3, V3] = [shift(CABIN, 0, 0, 0.07), [0.71, 0.77, 0.11]];
export const PROPS: Props = {
  port,
  stripe: [shift(SKY, 2.19, 0.08, 0.58), [1.01, 0.36, 0.13]],
  comet: [shift(SKY, 0, 0.39), [5.14, 1.31, 4.15]],
  nose: [shift(SKY, 3.69, 0.2, 0.34), [1.53, 0.8, 0.41]],
  cover: [shift(BOOK, 0.84, 0.052), [0.79, 0.025, 1.02]],
  leaves: [shift(BOOK, 0, 0.065), [1.66, 0.09, 1.08]],
  hull: [shift(LAB, BODY[0] - 1, BODY[1], BODY[2] + 0.41), [1.34, 0.53, 0.14]],
  dial: [gauge, [0.535, 0.535, 0.095]],
  tear: [shift(SKIN, 1.25, 0.85, 0.048), [0.59, 0.35, 0.052]],
  tip: [shift(SKIN, 0.68, 0.62, 0.045), [0.32, 0.29, 0.05]],
  opening: [shift(SKIN, 0.09, 0.055, 0.044), [0.82, 0.76, 0.06]],
  sample: [shift(BOARD, 0.66, 0.57, 0.04), [0.92, 0.64, 0.11]],
  section: [shift(BOARD, 0, 0, 0.045), [1.27, 1.21, 0.14]],
  surround: [shift(BOARD, 0, 0, 0.055), [0.88, 0.9, 0.07]],
  corner: [shift(corner, 0.12, 0.12), [0.39, 0.36, 0.075]],
  split: [shift(corner, 0.55, 0.23), [0.8, 0.4, 0.075]],
  curve: [shift(BOARD, 0.52, 0.52, 0.055), [0.39, 0.36, 0.07]],
};
const position = (p: V3, radius: number) => 'pos:' + [...p, radius].join(',');
const land = (dur: number, lead = dur) => ({move: 'arc' as const, dur, lead});
const seat = (at: number) => K(at, 'prop:port', 'MS', -12, 4, 46,
  {sy: 0.25, sx: -0.085, arc: 3, push: 1.025, dof: 7});
const rim = (at: number, dur: number) => K(at, 'prop:port', 'CU', -1, 1, 39,
  {...land(dur), sy: 0.20, arc: 1.5, push: 1.015, dof: 6});

export const TAKES: Take[] = [
  {name: 'square', why: 'Look up from the seat and meet all four corners as the horizon banks.', keys: [
    seat(R.square), rim(T('square', 'চৌকো'), 1.16)]},
  {name: 'breakup', why: 'Stay broadside for the break, then follow the two falling sections to the cloud bank.', keys: [
    K(R.breakup, 'prop:comet', 'CU', 9, 9, 47, {arc: -6, sy: 0.22, push: 1.009, dof: 3}),
    K(T('breakup', 'ভেঙে'), position(shift(SKY, 0, -1.48), 5.97), 'CU', 3, 6, 49,
      {...land(1.8, 0.04), sy: 0.12, arc: -4, crane: -3, push: 0.98, dof: 3})]},
  {name: 'debut', why: 'Retrace the unbroken stripe and swing out to reveal the swept wings.', keys: [
    K(R.debut, 'prop:stripe', 'MCU', 12, 5, 43, {sy: 0.10, arc: -8, push: 1.045, dof: 8}),
    K(T('debut', 'দুনিয়ার'), 'prop:comet', 'MCU', 13, 16, 45,
      {...land(1.32, 0.18), arc: 10, crane: 5, sx: 0.045, sy: 0.14, push: 0.99, dof: 3})]},
  {name: 'comet', why: 'Track the cockpit as the jet draws ahead of the near clouds.', keys: [
    K(R.comet, 'prop:nose', 'MS', 31, 7, 41, {sy: 0.22, sx: -0.09, arc: -7, push: 1.056, dof: 6}),
    K(T('comet', 'দ্রুত'), position(shift(SKY, 1.92, 0.33), 3.59), 'MCU', 17, 13, 43,
      {...land(1.24, 0.38), arc: 6, sy: 0.13, push: 0.975, dof: 4}),
    K(T('comet', 'ভবিষ্যতের'), position(shift(SKY, 0.69, 0.6), 5.52), 'CU', 30, 17, 46,
      {...land(1.2, 0.34), arc: 3, sx: 0.032, sy: 0.12, push: 1.016, dof: 3})]},
  {name: 'losses', why: 'Follow two leaves over the binding. Hold both illustrated losses in one frame.', keys: [
    K(R.losses, 'prop:cover', 'CU', -6, 61, 44, {sy: 0.18, arc: 4, crane: 7, push: 1.016, dof: 6}),
    K(T('losses', 'দুটো'), 'prop:leaves', 'MCU', 3, 71, 42,
      {...land(1.68), arc: -3, crane: 5, sy: 0.1, push: 1.057, dof: 4})]},
  {name: 'tank', why: 'Pull past the submerged windows, pause on the observers, then show the entire tank.', keys: [
    K(R.tank, 'prop:hull', 'MCU', 4, 3, 46, {sy: 0.16, arc: -2, push: 0.97, dof: 5}),
    K(T('tank', 'Engineer-রা'), ['expert', 'man', 'prop:dial'], 'FS', 2, 8, 44,
      {...land(1.31, 0.15), sy: 0.32, arc: -6, push: 0.969, dof: 5}),
    K(T('tank', 'tank-এ'), ['expert', 'man', position(shift(LAB, 1.15, 1.74, 0.12), 4.3)], 'FS', -9, 11, 46,
      {...land(1.63), move: 'dolly', arc: 4, sy: 0.34, push: 0.985, dof: 3})]},
  {name: 'gauge', why: 'Come straight onto the dial for the last complete pressure cycle.', keys: [
    K(R.gauge, 'prop:dial', 'MS', 12, 6, 41, {sy: 0.25, arc: -4, push: 1.028, dof: 11}),
    K(T('gauge', 'প্রতিটা'), 'prop:dial', 'CU', 1, 1, 38,
      {...land(1.26), sy: 0.18, arc: -3, push: 1.015, dof: 13})]},
  {name: 'rupture', why: 'The tear stays in the sheet while the camera runs back along it.', keys: [
    K(R.rupture, 'prop:tear', 'MCU', 7, 5, 38, {sy: 0.12, arc: -7, push: 1.035, dof: 4}),
    K(T('rupture', 'crack'), 'prop:tip', 'CU', -4, 2, 40,
      {...land(1.03, 0.56), sy: 0.13, arc: -2, push: 1.024, dof: 3})]},
  {name: 'origin', why: 'Reveal the whole opening and then isolate the fine end precisely at the corner.', keys: [
    K(R.origin, 'prop:tip', 'MCU', 4, 1, 42, {sy: 0.1, arc: -1, push: 0.955, dof: 4}),
    K(T('origin', 'চৌকো'), 'prop:opening', 'MS', 1, 1, 41, {...land(1.08), sy: 0.24, arc: -2, push: 1.01, dof: 4}),
    K(T('origin', 'কোণ'), 'prop:tip', 'MCU', 0, 0, 38, {...land(0.83), sy: 0.13, arc: 1, push: 1.017, dof: 4})]},
  {name: 'fatigue', why: 'Keep the same notch in view as successively longer tears survive each release.', keys: [
    K(R.fatigue, 'prop:corner', 'CU', 0, 0, 38, {sy: 0.15, arc: -1, push: 0.965, dof: 3}),
    K(T('fatigue', 'fatigue'), 'prop:sample', 'CU', -6, 8, 41, {...land(1.03, 0.08), arc: 5, sy: 0.17, push: 1, dof: 3}),
    K(T('fatigue', 'প্রতিটা'), 'prop:corner', 'MS', 0, 1, 39, {...land(1.14, 0.57), sy: 0.23, arc: 1, push: 1.026, dof: 3})]},
  {name: 'flex', why: 'Compare the moving fuselage wall to a fixed circular reference.', keys: [
    K(R.flex, 'prop:section', 'MS', -7, 6, 42, {sy: 0.23, arc: 3, push: 1.031, dof: 3}),
    K(T('flex', 'ফোলে'), 'prop:section', 'CU', 0, 0, 40, {...land(1.3), sy: 0.18, arc: 0, push: 1.014, dof: 3}),
    K(T('flex', 'ছোট'), 'prop:section', 'MCU', 1, 1, 41, {...land(0.88), sy: 0.15, arc: 2, push: 0.98, dof: 3})]},
  {name: 'stress', why: 'Track the pressure contours as they crowd against a single square corner.', keys: [
    K(R.stress, 'prop:surround', 'CU', 0, 0, 40, {sy: 0.19, arc: 0, push: 1.017, dof: 3}),
    K(T('stress', 'জায়গায়'), 'prop:corner', 'MCU', 0, 0, 39,
      {...land(1.11), sy: 0.14, arc: 0, push: 1.038, dof: 3})]},
  {name: 'crack', why: 'The rapid pulses subside, then a single dark line runs out through the metal.', keys: [
    K(R.crack, 'prop:corner', 'CU', 0, 0, 39, {sy: 0.14, arc: 0, push: 1.022, dof: 3}),
    K(T('crack', 'crack'), 'prop:split', 'CU', 1, 1, 40, {...land(0.93, 0.16), sy: 0.15, arc: -1, push: 0.98, dof: 3})]},
  {name: 'oval', why: 'Match the old hot spot and follow the new contours all the way around.', keys: [
    K(R.oval, 'prop:curve', 'CU', 0, 0, 39, {sy: 0.14, arc: 0, push: 0.95, dof: 3}),
    K(T('oval', 'চারদিকে'), 'prop:surround', 'CU', 0, 0, 40, {...land(1.59, 1.02), sy: 0.19, arc: 0, push: 1.017, dof: 3})]},
  {name: 'clouds', why: 'Carry the oval into the cabin. Hold the plain sill low while the cloud crosses.', keys: [
    K(R.clouds, 'prop:port', 'MS', 0, 0, 40, {sy: 0.27, arc: -2, push: 1.027, dof: 6}),
    rim(T('clouds', 'মেঘ'), 1.18)]},
  {name: 'memory', why: 'Repeat the first seat move at the same height and hold the intact oval to the end.', keys: [
    seat(R.memory), rim(T('memory', 'গোল'), 0.99)]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
