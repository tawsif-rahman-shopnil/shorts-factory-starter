import {K, type Take, type Props, type Kick, type Whip, type Flash} from '../../engine/camera/takes_api';
import {SHOT_REAL as B, T} from '../../engine/core/clock';
import {ARCH_Z, BELT, CALENDAR, COMPASS, EARTH, FLIGHT_Y, GROUND, ORBIT, OUTER,
  PALMS, PAPER, QUESTION, ROOF, STREET} from './layout';

const pt = (x: number, y: number, z: number, r: number) => 'pos:' + [x, y, z, r].join(',');
const roof = (x: number, y: number, z: number, r: number) => pt(ROOF + x, y, z, r);
const globe = (x: number, y: number, z: number, r: number) => pt(ORBIT + x, EARTH[1] + y, z, r);
const flight = (x: number, y: number, r: number) => pt(BELT + x, FLIGHT_Y + y, 0.35, r);
const sheet = (x: number, z: number, r: number) => pt(x, PAPER[1], PAPER[2] + z, r);

export const PROPS: Props = {
  rings: [EARTH, [OUTER, 1.49, OUTER]],
  south: [COMPASS, [0.217, 0.217, 0.02]],
  calendar: [[CALENDAR[0], CALENDAR[1] + 0.27, CALENDAR[2]], [0.455, 0.647, 0.656]],
  sketch: [PAPER, [0.796, 0.025, 0.493]],
  question: [QUESTION, [0.161, 0.021, 0.164]],
};

// B starts each take on its beat frame. All subsequent moves are cued by a word.
const opening = (at: number) => K(at, ['gramin3', roof(-0.11, 1.05, 0.25, 0.781)], 'CU', 0, -6, 46,
  {sy: -0.108, arc: 1, push: 1.032, dof: 2});
const span = roof(0, 2.54, ARCH_Z, 4.21);

export const TAKES: Take[] = [
  {name: 'rooftop', why: 'Catch the reflection, push to her brows and lift into the silver curve.', keys: [
    opening(B.rooftop),
    K(T('rooftop', 'দাঁড়িয়ে'), 'gramin3', 'MCU', 2, -6, 44,
      {move: 'dolly', lead: 0.86, dur: 0.9, sy: -0.18, push: 1.011, arc: 1, dof: 3}),
    K(T('rooftop', 'আকাশ'), ['gramin3', roof(0.413, 1.06, 0.25, 0.777)], 'CU', 1, -11, 48,
      {move: 'arc', lead: 0.95, dur: 0.98, sy: -0.175, push: 0.983, arc: 2, dof: 1}),
  ]},
  {name: 'span', why: 'See both feet of the arch before the thought bubble closes around the sky.', keys: [
    K(B.span, span, 'CU', -1, 0, 44, {sy: 0.04, arc: 2, push: 1.015, dof: 1}),
    K(T('span', 'কল্পনা'), roof(0, 2.27, ARCH_Z, 5.57), 'CU', 0, 0, 44,
      {move: 'dolly', lead: 0.71, dur: 1.14, sy: 0.013, arc: 0, push: 0.992, dof: 1}),
  ]},
  {name: 'whatif', why: 'Match the circle to Earth, then make space for the far side of the ring.', keys: [
    K(B.whatif, globe(0, 0, 0, 1.56), 'CU', -6, 19, 39,
      {settle: [0, 0.01], sy: 0.048, arc: 4, push: 1.014, dof: 2}),
    K(T('whatif', 'Saturn-এর'), 'prop:rings', 'CU', 2, 28, 41,
      {move: 'arc', lead: 0.3, dur: 0.9, sy: 0.101, arc: 9, crane: 4, push: 1.023, dof: 2}),
    K(T('whatif', 'তাহলে'), globe(0, 0, 0, 2.94), 'CU', 15, 23, 38,
      {move: 'arc', lead: 0.72, dur: 0.86, sy: 0.113, arc: 4, push: 1.009, dof: 2}),
  ]},
  {name: 'plane', why: 'Come down to the coral equator and keep the ends of the ring level.', keys: [
    K(B.plane, 'prop:rings', 'CU', -9, 17, 37, {sy: 0.097, arc: 6, crane: -3, push: 1.02, dof: 2}),
    K(T('plane', 'equator-এর'), globe(0, 0, 0, 2.19), 'CU', 0, 11, 38,
      {move: 'arc', lead: 0.91, dur: 0.93, sy: 0.112, arc: 2, push: 1.017, dof: 1}),
    K(T('plane', 'ওপরে'), globe(0, 0, 0, 2.94), 'CU', 3, 6.2, 38,
      {move: 'arc', lead: 0.81, dur: 0.97, sy: 0.112, arc: 4, crane: -0.42, push: 0.986, dof: 1}),
  ]},
  {name: 'thread', why: 'Tilt straight up between palm crowns. Only the edge is visible overhead.', keys: [
    K(B.thread, pt(PALMS, 7.46, -5.85, 2.07), 'CU', -4, -47, 52,
      {sy: -0.1, arc: 5, crane: -6, push: 1.017, dof: 2}),
    K(T('thread', 'মাথার'), pt(PALMS, 10.5, -3.21, 2.37), 'CU', 1, -70, 51,
      {move: 'dolly', lead: 0.97, dur: 1.09, sy: -0.04, arc: 2, crane: -4, push: 1.01, dof: 2}),
    K(T('thread', 'সরু'), pt(PALMS, 14, -0.35, 2.88), 'CU', 2, -86, 49,
      {move: 'dolly', lead: 0.83, dur: 0.99, sy: 0.12, arc: 4, crane: -2.8, push: 1.032, dof: 1}),
  ]},
  {name: 'north', why: 'Resolve both lights on the coast, then include the line below them.', keys: [
    K(B.north, globe(-0.056, 0.476, 1.2, 0.703), 'CU', -3, 21, 38,
      {sy: 0.143, arc: 4, push: 1.021, dof: 3}),
    K(T('north', 'Bangladesh'), globe(0.027, 0.425, 1.21, 0.552), 'CU', 3, 19, 37,
      {move: 'arc', lead: 0.53, dur: 0.72, arc: 3, sy: 0.075, push: 1.017, dof: 2}),
    K(T('north', 'উত্তরে'), globe(0, 0.08, 0, 1.79), 'CU', 1, 10, 39,
      {move: 'dolly', lead: 1.19, dur: 1.23, arc: -3, sy: 0.132, push: 0.973, dof: 1}),
  ]},
  {name: 'bridge', why: 'Leave the south marker and follow the band all the way to both roofs.', keys: [
    K(B.bridge, 'prop:south', 'MS', -10, 15, 42, {sy: 0.18, arc: 8, crane: -9, push: 1.036, dof: 6}),
    K(T('bridge', 'দক্ষিণ'), roof(0.57, 3.52, ARCH_Z, 2.09), 'CU', 2, -5, 45,
      {move: 'dolly', lead: 0.43, dur: 1.08, sy: 0.14, arc: 2, push: 1.009, dof: 1}),
    K(T('bridge', 'সেতুর'), span, 'CU', 2, 0, 44,
      {move: 'dolly', lead: 1.11, dur: 1.21, sy: 0.035, arc: -4, push: 0.984, dof: 1}),
  ]},
  {name: 'night', why: 'Track the sunbeam over the crown, then see its light reach the tank.', keys: [
    K(B.night, roof(-2.26, 3.36, ARCH_Z, 1.69), 'CU', -4, -6, 43,
      {sy: 0.104, arc: 3, push: 1.023, dof: 1}),
    K(T('night', 'পড়ত'), roof(1.21, 3.84, ARCH_Z, 2.34), 'CU', 1, -6, 43,
      {move: 'dolly', lead: 0.43, dur: 1.35, sy: 0.078, arc: 1, push: 0.976, dof: 1}),
    K(T('night', 'আলোয়'), roof(-0.55, 2.31, ARCH_Z, 3.92), 'CU', 0, 0, 45,
      {move: 'dolly', lead: 1.13, dur: 1.13, sy: 0.025, arc: -2, push: 1.028, dof: 1}),
  ]},
  {name: 'shadow', why: 'Move from the upper storeys down the advancing shade to the street.', keys: [
    // Follow the shade from just above the small rooftop block (top at y = 1.423).
    K(B.shadow, roof(-1.27, 1.43, STREET - 1, 3.66), 'CU', -18, 55, 40,
      {sy: 0.035, arc: 9, crane: 3, push: 1.03, dof: 2}),
    K(T('shadow', 'ছায়া'), roof(-0.14, GROUND, STREET + 2.13, 2.67), 'CU', 0, 66, 42,
      {move: 'arc', lead: 1.04, dur: 1.1, sy: 0.077, arc: 6, crane: 4, push: 1.022, dof: 2}),
    K(T('shadow', 'কিছু'), roof(0.75, -0.3, STREET + 0.06, 3.84), 'CU', 9, 61, 41,
      {move: 'arc', lead: 0.69, dur: 0.96, sy: 0.059, arc: 4, push: 0.975, dof: 2}),
  ]},
  {name: 'winter', why: 'Let the calendar turn, slide across the shade and close on folded arms.', keys: [
    K(B.winter, 'prop:calendar', 'MS', 5, 2, 41, {sy: 0.226, arc: -3, push: 1.011, dof: 6}),
    K(T('winter', 'মানুষ'), 'gramin3', 'MS', 1, 1, 41,
      {move: 'dolly', lead: 0.53, dur: 0.97, sy: -0.109, arc: -4, push: 1.012, dof: 4}),
    K(T('winter', 'ঠান্ডা'), 'arms:gramin3', 'MCU', -6, 3, 39,
      {move: 'dolly', lead: 0.69, dur: 0.98, sy: 0.249, arc: 4, push: 1.058, dof: 4}),
  ]},
  {name: 'obstacle', why: 'Follow the dotted route out of the atmosphere until the inner edge stops it.', keys: [
    K(B.obstacle, globe(0.62, 0, 0, 2.31), 'CU', -4, 31, 40,
      {sy: 0.09, arc: 5, crane: 5, push: 1.033, dof: 2}),
    K(T('obstacle', 'কঠিন'), globe(1.893, 0, 0, 0.88), 'CU', 6, 46, 39,
      {move: 'arc', lead: 1.22, dur: 1.24, sy: 0.141, arc: 5, push: 1.017, dof: 2}),
  ]},
  {name: 'fragments', why: 'Keep the red craft clear as rock and ice pass in separate lanes behind it.', keys: [
    K(B.fragments, flight(-0.17, 0, 1.12), 'CU', -3, 1, 42,
      {sy: 0.088, arc: 3, push: 1.038, dof: 2}),
    K(T('fragments', 'পাথর'), flight(0.09, 0.128, 0.967), 'CU', 1, 0, 40,
      {move: 'dolly', lead: 0.69, dur: 0.77, sy: 0.118, arc: 1, push: 1.014, dof: 2}),
    K(T('fragments', 'বরফের'), flight(0.319, -0.16, 1.086), 'CU', 4, -2, 41,
      {move: 'arc', lead: 0.44, dur: 0.65, sy: 0.145, arc: 2, push: 0.98, dof: 2}),
  ]},
  {name: 'detour', why: 'Open the frame above the belt and move with the climb into clear sky.', keys: [
    K(B.detour, flight(-0.79, 0.36, 2.41), 'CU', 0, 1, 41,
      {sy: 0.082, arc: 1, push: 1.013, dof: 1}),
    K(T('detour', 'এড়িয়ে'), flight(0.65, 1.09, 2.35), 'CU', 2, 2, 40,
      {move: 'dolly', lead: 0.42, dur: 0.8, sy: 0.116, arc: 2, push: 1.02, dof: 2}),
    K(T('detour', 'বেরোতে'), flight(3.34, 1.54, 2.05), 'CU', 4, 0, 39,
      {move: 'dolly', lead: -0.12, dur: 1.75, sy: 0.071, arc: 3, push: 1.018, dof: 2}),
  ]},
  {name: 'scientist', why: 'Push toward the glasses, then follow the downward glance to the open pages.', keys: [
    K(B.scientist, 'gramin2', 'MS', -3, 6, 40, {sy: -0.115, arc: 4, push: 1.022, dof: 7}),
    K(T('scientist', 'scientist'), 'gramin2', 'MCU', 4, 5, 38,
      {move: 'arc', lead: 0.87, dur: 0.92, sy: -0.188, arc: 2, push: 1.035, dof: 9}),
    K(T('scientist', 'মনে'), ['gramin2', sheet(0, 0, 0.832)], 'CU', 1, 31, 40,
      {move: 'arc', lead: 0.21, dur: 0.99, sy: 0.19, arc: -3, crane: 3, push: 1.008, dof: 3}),
  ]},
  {name: 'ancient', why: 'Look down on cream paper as the orbit curls around the old map.', keys: [
    K(B.ancient, 'prop:sketch', 'CU', -7, 84, 39, {sy: 0.1, arc: 5, crane: 4, push: 1.036, dof: 4}),
    K(T('ancient', 'Earth-এরও'), sheet(-0.087, 0, 0.479), 'CU', 1, 88, 40,
      {move: 'arc', lead: 0.68, dur: 0.73, sy: 0.084, arc: 1, push: 1.012, dof: 3}),
    K(T('ancient', 'ring'), sheet(0, 0, 0.714), 'CU', 0, 89, 39,
      {move: 'dolly', lead: 0.17, dur: 0.69, sy: 0.111, arc: -3, push: 0.984, dof: 3}),
  ]},
  {name: 'uncertain', why: 'The last pencil marks break at the question. Follow the curve back to the sky.', keys: [
    K(B.uncertain, sheet(0.313, -0.106, 0.398), 'CU', -6, 84, 40,
      {sy: 0.095, arc: 3, push: 1.021, dof: 3}),
    K(T('uncertain', 'নিশ্চিত'), 'prop:question', 'MS', -1, 88, 39,
      {move: 'arc', lead: 0.18, dur: 0.81, sy: 0.21, arc: 4, push: 1.019, dof: 4}),
    K(T('uncertain', 'সুন্দর'), sheet(0.282, -0.098, 0.451), 'CU', 4, 87, 40,
      {move: 'dolly', lead: 0.53, dur: 1.03, sy: 0.32, arc: 3, push: 1.02, dof: 3}),
  ]},
  {name: 'missed', why: 'Revisit the first view. Let ordinary stars take the place of the ring.', keys: [
    opening(B.missed),
    K(T('missed', 'মিস'), 'gramin3', 'MCU', 1, -5, 45,
      {move: 'dolly', lead: 0.86, dur: 1.55, sy: -0.195, arc: 3, push: 1.03, dof: 3}),
  ]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
