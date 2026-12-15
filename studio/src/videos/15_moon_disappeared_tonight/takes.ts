import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as B, T, type V3} from '../../engine/core/clock';
import {ARM, CRAB, DIAL, GLOBE, LUNA, ORB, PHOTO, POST, R, ROOF, SHORE, Y} from './layout';

// Each B key snaps to S(beat). In-take keys travel relative to the spoken word.
const pt = (x: number, y: number, z: number, r: number) => 'pos:' + [x, y, z, r].join(',');
const deck = (x: number, y: number, z: number, r: number) => pt(ROOF + x, y, z, r);
const rock = (x: number, y: number, z: number, r: number) => pt(CRAB[0] + x, CRAB[1] + y, CRAB[2] + z, r);
export const PROPS: Props = {
  moon: [LUNA, 0.505], guardian: [ORB, 0.505],
  frame: [PHOTO, [0.331, 0.416, 0.058]], cradle: [[-ARM, Y, 0.038], 0.184],
  marks: [POST, [0.371, 0.5, 0.38]], globe: [GLOBE, R * 1.065],
  seasons: [DIAL, [0.315, 0.315, 0.068]],
  rule: [[0, 1.021, 0.1], [0.717, 0.349, 0.25]],
};
const glance = (at: number) => K(at, ['kid', deck(0.265, 0.904, 0.3, 0.27)], 'CU', 0, 0, 42,
  {arc: 0.95, push: 1.011, sy: 0.055, dof: 2});
// Travel sideways first so the cap clears the left edge before the upward tilt.
const follow = (at: number) => K(at, deck(0.625, 0.884, 0.3, 0.49), 'CU', 0, 0, 41,
  {move: 'dolly', lead: 0.75, dur: 0.74, sy: 0.075, arc: 0, push: 1.003, dof: 2});
const lift = (at: number) => K(at, deck(0.5, 1.88, -2.9, 0.825), 'CU', 2, -2, 38,
  {move: 'arc', lead: 0.08, dur: 0.88, push: 1.021, arc: -1, sy: 0.18, dof: 1});
const axis = pt(-0.248, 1.289, 0, 0.827);

export const TAKES: Take[] = [
  {name: 'missing', why: 'Leave the three stars in place through the pause after the disappearance.', keys: [
    glance(B.missing), follow(T('missing', 'দিকে')), lift(T('missing', 'তাকালেন')),
    K(T('missing', 'নেই'), deck(0.5, 1.88, -2.9, 0.705), 'CU', 1, 0, 37,
      {move: 'dolly', lead: 0.41, dur: 0.92, sy: 0.18, arc: -2, push: 1.017, dof: 1}),
  ]},
  {name: 'model', why: 'Match the hole in the sky to the empty cradle and expose the pivot below it.', keys: [
    K(B.model, 'prop:cradle', 'MS', -4, 3, 37, {sy: 0.24, push: 1.014, arc: 4, dof: 8}),
    K(T('model', 'science'), pt(-0.25, 1.105, 0, 0.775), 'CU', 3, 11, 39,
      {move: 'arc', lead: 0.38, dur: 1.08, sy: 0.17, arc: 7, push: 1.022, dof: 8}),
    K(T('model', 'হবে'), pt(-0.206, 1.066, 0.17, 0.734), 'CU', 13, 21, 37,
      {move: 'arc', lead: 0.55, dur: 1.02, sy: 0.15, push: 1.016, arc: 4, dof: 7}),
  ]},
  {name: 'dark', why: 'Follow the long shadow to its source while the one amber window stays bright.', keys: [
    K(B.dark, deck(-1.45, 0.125, 0.17, 0.726), 'CU', 12, 33, 45,
      {arc: -6, crane: -5, push: 1.02, sy: 0.056, dof: 7}),
    K(T('dark', 'বেশি'), deck(-0.965, 0.91, -1.18, 1.052), 'CU', -1, 14, 42,
      {move: 'arc', lead: 0.87, dur: 1.02, sy: 0.105, arc: -4, crane: -3, push: 1.033, dof: 4}),
  ]},
  {name: 'print', why: 'Leave the bright print to the left and find the same tank under a blank sky.', keys: [
    K(B.print, 'prop:frame', 'MCU', -5, 3, 39, {sy: 0.194, arc: 5, push: 1.024, dof: 12}),
    K(T('print', 'শেষ'), deck(-0.89, 1.223, -1.054, 0.98), 'CU', 2, 0, 40,
      {move: 'dolly', lead: 1.14, dur: 1.16, arc: -4, sy: 0.201, push: 1.018, dof: 2}),
  ]},
  {name: 'ocean', why: 'Establish the full stain first, then the channel between the gauge and the light.', keys: [
    K(B.ocean, 'prop:marks', 'MS', -10, 7, 38, {arc: 5, push: 1.015, sy: 0.245, dof: 9}),
    K(T('ocean', 'সমুদ্র'), pt(SHORE + 0.23, 1.32, 0, 1.128), 'CU', -3, 6, 41,
      {move: 'dolly', lead: 0.94, dur: 1.05, sy: 0.097, arc: 5, push: 0.979, dof: 3}),
  ]},
  {name: 'pull', why: 'Rise far enough to see both ends of the blue ellipse on the lunar line.', keys: [
    K(B.pull, pt(-0.261, 1.142, 0, 0.759), 'CU', -13, 16, 41,
      {arc: 5, push: 1.022, sy: 0.15, dof: 7}),
    K(T('pull', 'gravity'), pt(-0.203, Y, 0, 0.849), 'CU', -1, 51, 39,
      {move: 'arc', lead: 1.41, dur: 1.42, arc: 6, crane: 8, push: 1.019, sy: 0.14, dof: 5}),
  ]},
  {name: 'range', why: 'Hold both fixed old lines against the much shorter excursion.', keys: [
    K(B.range, pt(POST[0], 1.103, 0, 0.596), 'CU', 4, 8, 40,
      {arc: -4, push: 1.033, sy: 0.108, dof: 6}),
    // Keep the lens above the highest tide as it moves in on the two marks.
    K(T('range', 'ছোট'), 'prop:marks', 'MCU', 0, 13, 37,
      {move: 'dolly', lead: 0.86, dur: 0.86, arc: -3, push: 0.982, sy: 0.19, dof: 10}),
  ]},
  {name: 'solar', why: 'Open up along the same diameter from the vacant ring to the amber Sun.', keys: [
    K(B.solar, pt(-0.353, Y, 0, 0.682), 'CU', -6, 31, 40,
      {arc: 2, sy: 0.15, push: 1.002, dof: 6}),
    K(T('solar', 'Sun-এর'), pt(0.072, Y, 0, 1.077), 'CU', 1, 49, 39,
      {move: 'arc', lead: 0.16, dur: 0.77, arc: 5, crane: 8, sy: 0.16, push: 1.013, dof: 5}),
  ]},
  {name: 'pool', why: 'Track the extending pincer, then reveal the dry slope left between it and the foam.', keys: [
    K(B.pool, rock(0.043, 0.169, -0.067, 0.615), 'CU', -11, 26, 39,
      {arc: 4, push: 1.019, sy: 0.14, dof: 9}),
    K(T('pool', 'প্রাণী'), rock(0.038, 0.18, 0, 0.388), 'CU', -3, 14, 37,
      {move: 'arc', lead: 0.57, dur: 0.8, arc: 5, push: 1.018, sy: 0.16, dof: 10}),
    K(T('pool', 'নির্ভর'), rock(0.153, 0.146, 0, 0.47), 'CU', 6, 21, 38,
      {move: 'arc', lead: 0.91, dur: 0.97, arc: 4, sy: 0.18, push: 1.012, dof: 7}),
    K(T('pool', 'বিপদে'), rock(0.176, -0.024, -0.074, 0.945), 'CU', 12, 42, 42,
      {move: 'arc', lead: 0.17, dur: 1.08, arc: -7, crane: 7, push: 0.985, sy: 0.18, dof: 5}),
  ]},
  {name: 'lean', why: 'Keep the plumb line and the full brass scale beside the turning map.', keys: [
    K(B.lean, ['prop:globe', pt(0.292, 1.362, 0, 0.366)], 'CU', -13, 9, 39,
      {arc: 7, push: 1.006, sy: 0.135, dof: 9}),
    K(T('lean', 'গভীর'), pt(0.08, 1.268, 0, 0.524), 'CU', -3, 6, 38,
      {move: 'arc', lead: 0.81, dur: 0.85, arc: 4, push: 0.978, sy: 0.146, dof: 8}),
    K(T('lean', 'হেলে'), pt(0.057, 1.236, 0, 0.595), 'CU', 1, 1, 36,
      {move: 'dolly', lead: 0.88, dur: 0.88, arc: 2, sy: 0.174, push: 1.01, dof: 8}),
  ]},
  {name: 'study', why: 'Pull back along the scientist’s eyeline to include Earth beyond the Moon.', keys: [
    K(B.study, ['landlady', pt(-0.753, Y, 0.09, 0.181)], 'CU', 5, 6, 38,
      {arc: -5, push: 1.016, sy: 0.216, dof: 7}),
    K(T('study', 'চাঁদ'), ['landlady', 'prop:globe'], 'CU', 1, 7, 39,
      {move: 'dolly', lead: 1.06, dur: 1.075, arc: -3, sy: 0.215, push: 1.01, dof: 7}),
  ]},
  {name: 'steady', why: 'The continents move past the axle but the tip holds the same engraved mark.', keys: [
    K(B.steady, axis, 'CU', -5, 5, 39, {sy: 0.209, arc: 2, push: 1.009, dof: 6}),
    K(T('steady', 'স্থির'), pt(-0.204, 1.445, 0, 0.802), 'CU', -1, 1, 37,
      {move: 'arc', lead: 0.79, dur: 0.83, sy: 0.197, arc: 3, push: 1.012, dof: 7}),
    K(T('steady', 'সাহায্য'), pt(-0.185, 1.322, 0.04, 0.851), 'CU', 2, 4, 39,
      {move: 'arc', lead: 0.14, dur: 1.06, sy: 0.15, arc: 4, push: 1.009, dof: 8}),
  ]},
  {name: 'ages', why: 'Repeat the composition with the cradle bare, then follow the pole away from the mark.', keys: [
    K(B.ages, axis, 'CU', 6, 5, 39, {sy: 0.18, arc: -4, push: 1.006, dof: 7}),
    K(T('ages', 'লক্ষ', 2), pt(-0.1, 1.31, 0, 0.76), 'CU', 1, 3, 37,
      {move: 'arc', lead: 0.57, dur: 0.95, arc: -3, push: 1.005, sy: 0.176, dof: 8}),
    K(T('ages', 'বদলে'), pt(-0.118, 1.285, 0, 0.815), 'CU', -1, 1, 39,
      {move: 'arc', lead: 0.94, dur: 1.1, sy: 0.177, push: 1.012, arc: 3, dof: 7}),
  ]},
  {name: 'seasons', why: 'One sweep at a constant rate across four changing lengths.', keys: [
    K(B.seasons, 'prop:seasons', 'MS', -14, 12, 39, {sy: 0.239, arc: 6, push: 1.024, dof: 11}),
    K(T('seasons', 'এলোমেলো'), 'prop:seasons', 'CU', 0, 1, 37,
      {move: 'arc', lead: 0.95, dur: 0.98, arc: 5, push: 1.008, sy: 0.166, dof: 11}),
  ]},
  {name: 'relief', why: 'Catch the light on the tank and trace it up to the restored triangle.', keys: [
    K(B.relief, deck(-1.015, 1.368, -1.168, 0.53), 'CU', 7, 3, 39,
      {arc: -3, sy: 0.126, push: 1.012, dof: 6}),
    K(T('relief', 'চাঁদ'), deck(0.5, 1.88, -2.9, 0.886), 'CU', 1, -3, 40,
      {move: 'dolly', lead: 0.82, dur: 0.96, sy: 0.19, push: 1.042, arc: -4, dof: 1}),
  ]},
  {name: 'distance', why: 'Follow one calendar leaf to the magnified scale and count four equal intervals.', keys: [
    K(B.distance, pt(-0.012, 1.314, -0.11, 0.765), 'CU', -6, 6, 40,
      {arc: 5, push: 1.015, sy: 0.098, dof: 7}),
    K(T('distance', '4'), pt(-0.009, 1.081, 0.075, 0.907), 'CU', -1, 7, 38,
      {move: 'arc', lead: 0.54, dur: 0.81, sy: 0.119, arc: 3, push: 1.012, dof: 8}),
    K(T('distance', 'করে'), 'prop:rule', 'CU', 0, 2, 36,
      {move: 'dolly', lead: 0.35, dur: 0.76, arc: -2, sy: 0.156, push: 1.007, dof: 8}),
  ]},
  {name: 'lookup', why: 'Return to the same patch of sky with the child smiling.', keys: [
    glance(B.lookup), follow(T('lookup', 'আকাশে')), lift(T('lookup', 'তাকান')),
    K(T('lookup', 'চাঁদ'), 'prop:moon', 'MS', 1, 0, 37,
      {move: 'dolly', lead: 0.33, dur: 0.37, sy: 0.27, arc: -1, push: 1, dof: 1}),
  ]},
  {name: 'guardian', why: 'Match the last lunar disc exactly and reveal the blue world below it.', keys: [
    K(B.guardian, 'prop:guardian', 'MS', 0, 0, 37,
      {settle: [0, 0.01], sy: 0.27, arc: -1, push: 1.009, dof: 1}),
    K(T('guardian', 'সে'), pt(ORB[0] + 0.29, ORB[1] - 2.29, 0, 2.743), 'CU', -1, 1, 39,
      {move: 'dolly', lead: 0.09, dur: 1.335, arc: 4, sy: 0.251, push: 1.011, dof: 1}),
  ]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
