import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as B} from './timeline';
import {BOARD, CAL, CLOCK, DIAL, MODEL, MX, MY, PANEL, WATCH} from './layout';

// Physical bounds of the instruments and the two scales of the globe.
export const PROPS: Props = {
  earth: [[MX, MY, 0], [1.936, 1.932, 1.642]],
  cutaway: [[MX, MY, 0], [1.931, 1.931, 0.45]],
  clock: [CLOCK, [0.446, 0.538, 0.117]],
  controls: [[MX, MY + PANEL, 0.59], [0.87, 0.296, 0.15]],
  dial: [DIAL, [1.074, 1.074, 0.25]],
  calendar: [CAL, [0.201, 0.277, 0.105]],
  board: [BOARD, [0.54, 0.44, 0.16]],
  toy: [MODEL, [0.393, 0.378, 0.136]],
  stopwatch: [WATCH, [0.265, 0.319, 0.072]],
};
// Local composition centres for following a small part of a larger subject.
const pt = (x: number, y: number, z: number, r: number) => 'pos:' + [x, y, z, r].join(',');
const globe = (y: number, r: number, x = 0) => pt(MX + x, MY + y, 0, r);
const follow = (r: number, y = 0.7, x = 0) => ['youngman', pt(x, y, 0, r)];
const wide = {arc: 1.5, push: 1.014, sy: 0.238, dof: 4};
const plunge = {arc: 1, push: 1.014, sy: 0.175, dof: 7, track: 4};

export const TAKES: Take[] = [
  {name: 'hook', why: 'Tip into the hole, then back off the pole until both exits and the watch are in view.', keys: [
    K(B.hook, globe(1.829, 0.557, -0.138), 'CU', -7, 25, 38,
      {arc: 5, crane: -3, sy: 0.14, push: 1.029, dof: 9}),
    K(T('hook', 'আর'), globe(1.03, 1.167), 'CU', 1, 7, 38,
      {move: 'dolly', lead: 0.97, dur: 0.89, arc: -1, sy: 0.156, push: 1, dof: 5}),
    K(T('hook', '38'), ['prop:cutaway', 'prop:clock'], 'CU', 0, 1, 38,
      {...wide, move: 'dolly', lead: 0.765, dur: 0.775, sy: 0.223, arc: -2, crane: -2}),
    K(T('hook', 'অন্য'), globe(-0.125, 1.855, 0.069), 'CU', -2, -3, 37,
      {move: 'arc', lead: 1.18, dur: 1.15, arc: 3, sy: 0.217, push: 1.004, dof: 4}),
  ]},
  {name: 'question', why: 'Arc from green to violet as the question appears on the intact shell.', keys: [
    K(B.question, globe(1.168, 0.913), 'CU', -13, 21, 39,
      {arc: 5, crane: -3, sy: 0.026, push: 1.01, dof: 8}),
    K(T('question', 'একটা'), globe(-0.603, 1.685), 'CU', 9, -14, 38,
      {move: 'arc', lead: 1.31, dur: 1.24, arc: 2, sy: 0.15, push: 1, dof: 5}),
    K(T('question', 'প্রশ্ন'), 'prop:earth', 'MCU', 6, -7, 36,
      {...wide, move: 'arc', lead: 0.805, dur: 0.82, arc: -6, crane: 5, sy: 0.215, push: 1.042}),
  ]},
  {name: 'tunnel', why: 'Face the opening cover squarely. Follow the trace across the centre.', keys: [
    K(B.tunnel, 'prop:earth', 'MCU', -5, 6, 38, {...wide, arc: 5, crane: -6, push: 1.044}),
    K(T('tunnel', 'এপার-ওপার'), globe(0.18, 1.81), 'CU', 0, 0, 37,
      {...wide, move: 'dolly', lead: 0.69, dur: 0.72, arc: 0, sy: 0.148}),
    K(T('tunnel', 'সোজা'), 'prop:cutaway', 'CU', 0, 0, 36,
      {...wide, move: 'dolly', lead: 0.25, dur: 1.03, arc: 0, sy: 0.21}),
  ]},
  {name: 'conditions', why: 'Bring the two vetoes into focus, then disclose the stand they belong to.', keys: [
    K(B.conditions, 'prop:controls', 'MS', -13, 8, 36, {arc: 4, push: 1.025, sy: 0.167, dof: 7}),
    K(T('conditions', 'নেই'), 'prop:controls', 'CU', -5, 2, 36,
      {move: 'arc', lead: 0.394, dur: 0.47, arc: 9, push: 1.026, sy: 0.165, dof: 8}),
    K(T('conditions', 'কল্পনা'), globe(-0.41, 2.087), 'CU', 5, 9, 39,
      {...wide, move: 'dolly', lead: 0.785, dur: 0.81, arc: -3, sy: 0.181}),
  ]},
  {name: 'jump', why: 'Hold the two feet on the green lip, then tilt into the shaft with the jump.', keys: [
    K(B.jump, follow(1.252, 0.699, -0.367), 'CU', -8, 10, 40, {...plunge, arc: 6, crane: -3, sy: 0.145, push: 1.002}),
    K(T('jump', 'দিলেন'), follow(1.02, 0.64, -0.047), 'CU', 1, 7, 41,
      {...plunge, move: 'dolly', lead: 0.438, dur: 0.691, arc: 0, crane: -2, sy: 0.112}),
    K(T('jump', 'Gravity'), follow(0.788), 'CU', 0, 2, 36,
      {...plunge, move: 'dolly', lead: 0.12, dur: 0.82, arc: -3, crane: 1, push: 1.02}),
  ]},
  {name: 'faster', why: 'Stay by his shoulder as the wall divisions run faster, then open the sides.', keys: [
    K(B.faster, follow(0.791), 'CU', 3, 3, 38, {...plunge, arc: -5, push: 1.017}),
    K(T('faster', 'বাড়ছে'), follow(0.949), 'CU', -2, 2, 40,
      {...plunge, move: 'dolly', lead: 0.78, dur: 0.814, arc: 3, push: 1.037}),
  ]},
  {name: 'speed', why: 'Find the speedometer in the wall, close on the tick and give the needle room to pass it.', keys: [
    K(B.speed, 'prop:dial', 'MS', -10, 6, 40, {sy: 0.324, arc: 8, push: 1.043, dof: 9}),
    K(T('speed', 'speed'), 'prop:dial', 'MCU', 0, 3, 38,
      {move: 'arc', lead: 0.78, dur: 0.91, arc: 5, push: 1.026, sy: 0.244, dof: 7}),
    K(T('speed', '28,000'), 'prop:dial', 'CU', 3, 1, 36,
      {move: 'arc', lead: 0.898, dur: 0.89, arc: -5, push: 1.02, sy: 0.252, dof: 6}),
    K(T('speed', 'বেশি'), 'prop:dial', 'MCU', -3, 3, 37,
      {move: 'dolly', lead: 0.29, dur: 0.66, arc: -2, push: 1.018, sy: 0.244, dof: 6}),
  ]},
  {name: 'twist', why: 'Follow his glance down, then widen to let the two gold tips meet his waist.', keys: [
    K(B.twist, 'youngman', 'MS', -5, 11, 37,
      {arc: 6, crane: -4, push: 0.976, sx: -0.295, sy: 0.053, dof: 10}),
    K(T('twist', 'কেন্দ্রে'), follow(0.828, 0.574), 'CU', 1, 6, 39,
      {...plunge, move: 'dolly', lead: 1.08, dur: 1.02, arc: -1, sy: 0.105}),
    K(T('twist', 'আপনি'), follow(1.037, 0.61), 'CU', 0, 2, 39,
      {...plunge, move: 'dolly', lead: 0.678, dur: 0.716, arc: 0, sy: 0.101, push: 1}),
  ]},
  {name: 'through', why: 'Match the waist and the passing marks. Stay in profile for the glide.', keys: [
    K(B.through, follow(1.037, 0.61), 'CU', 0, 2, 39,
      {...plunge, arc: -2, sy: 0.101, settle: [0, 0.45], push: 1.011}),
    K(T('through', 'বেগের'), follow(0.76, 0.74), 'CU', -2, 3, 37,
      {...plunge, move: 'dolly', lead: 0.56, dur: 0.81, arc: 5, crane: -1, push: 1.018}),
  ]},
  {name: 'brake', why: 'Show the opposing pull beside him, then let the widening gaps register.', keys: [
    K(B.brake, follow(0.773), 'CU', 5, 4, 37, {...plunge, arc: -4, push: 1.014}),
    K(T('brake', 'উল্টো'), follow(1.039), 'CU', 1, 2, 39,
      {...plunge, move: 'dolly', lead: 0.81, dur: 0.83, arc: -4, sy: 0.142}),
    K(T('brake', 'ধীর'), follow(0.872), 'CU', -3, 2, 38,
      {...plunge, move: 'arc', lead: 0.564, dur: 1.123, arc: 4, sy: 0.128, push: 1.025}),
  ]},
  {name: 'surface', why: 'Look below his shoes for daylight and close on the instant of rest.', keys: [
    K(B.surface, follow(1.25, 0.398), 'CU', -3, 10, 38, {...plunge, sy: 0.322, arc: 4, push: 1.008}),
    K(T('surface', 'পৌঁছে'), follow(0.999, 0.516), 'CU', 1, 5, 37,
      {...plunge, move: 'dolly', lead: 0.8, dur: 0.89, arc: 2, sy: 0.212}),
    K(T('surface', 'থামবেন'), follow(0.972, 0.731), 'CU', 3, 2, 36,
      {...plunge, move: 'arc', lead: 0.941, dur: 0.963, arc: -4, sy: 0.151, push: 1.032}),
  ]},
  {name: 'density', why: 'Pull off the calendar to meet the physicist. Move with her pointer into the dense core.', keys: [
    K(B.density, 'prop:calendar', 'MS', 5, 4, 35, {arc: -5, push: 1.017, sy: 0.242, dof: 8}),
    K(T('density', 'physicist'), ['expert', 'prop:board', 'prop:calendar'], 'MCU', -5, 6, 40,
      {move: 'dolly', lead: 1.11, dur: 1.117, arc: 4, push: 1.017, sy: 0.2, dof: 6}),
    K(T('density', 'density'), ['expert', 'prop:board'], 'CU', -3, 3, 36,
      {move: 'arc', lead: 0.913, dur: 0.938, arc: 3, sy: 0.19, push: 1.012, dof: 6}),
  ]},
  {name: 'result', why: 'Trace the bench model once from green to violet and travel to the elapsed time.', keys: [
    K(B.result, pt(MODEL[0], MODEL[1] + 0.055, MODEL[2], 0.372), 'CU', -3, 5, 36,
      {arc: 3, crane: -3, push: 1.012, sy: 0.247, dof: 8}),
    K(T('result', 'যাত্রা'), 'prop:toy', 'CU', 0, 2, 37,
      {...wide, move: 'dolly', lead: 1.318, dur: 1.255, arc: 0, sy: 0.176}),
    K(T('result', '38'), 'prop:stopwatch', 'CU', 3, 3, 35,
      {move: 'dolly', lead: 0.752, dur: 0.767, arc: -5, sy: 0.215, push: 1.029, dof: 7}),
  ]},
  {name: 'uncaught', why: 'Revisit the blink, then widen past the reaching hands to two empty banks.', keys: [
    K(B.uncaught, follow(0.901, 0.731), 'CU', -1, 2, 36,
      {...plunge, arc: 3, push: 1.012, sy: 0.151, settle: [0, 0.45]}),
    K(T('uncaught', 'না'), follow(1.346, 0.713), 'CU', 2, 4, 40,
      {...plunge, move: 'dolly', lead: 0.311, dur: 0.784, arc: -3, sy: 0.153, push: 0.978}),
  ]},
  {name: 'returning', why: 'Match violet to violet, follow the uphill trip and reveal the first reversal.', keys: [
    K(B.returning, globe(-1.51, 0.654), 'CU', -3, -2, 37, {...plunge, arc: 2, sy: 0.091}),
    K(T('returning', 'পড়বেন'), globe(0.027, 1.481), 'CU', 0, 0, 39,
      {...wide, move: 'dolly', lead: 0.786, dur: 0.883, arc: 0, sy: 0.144}),
    K(T('returning', 'আসবেন'), globe(1.335, 0.908), 'CU', 2, 6, 36,
      {...plunge, move: 'dolly', lead: 1.014, dur: 0.931, arc: -1, sy: 0.068}),
    K(T('returning', 'বারবার'), 'prop:cutaway', 'CU', 0, 0, 37,
      {...wide, move: 'dolly', lead: 0.767, dur: 0.83, arc: -3, push: 1.015}),
  ]},
  {name: 'swing', why: 'Pick up the same oscillation at green. Reveal the full world without changing phase.', keys: [
    K(B.swing, globe(1.529, 0.535), 'CU', -3, 8, 36, {...plunge, arc: 1, sy: 0.14}),
    K(T('swing', 'সবচেয়ে'), globe(0.057, 0.794), 'CU', 0, 0, 37,
      {...plunge, move: 'dolly', lead: 0.648, dur: 0.741, arc: 0, sy: 0.134}),
    K(T('swing', 'বড়'), globe(-1.283, 0.792), 'CU', 0, -4, 37,
      {...plunge, move: 'dolly', lead: 0.333, dur: 0.511, arc: 0, sy: 0.211}),
    K(T('swing', 'Earth'), 'prop:cutaway', 'CU', 2, 2, 38,
      {...wide, move: 'dolly', lead: 0.864, dur: 0.872, arc: -4, push: 1.021}),
  ]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
