import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as B} from './timeline';
import {Y, R, X, Z, WATCH, TEA, EYE, LAMP, COAST} from './layout';
import {blockX, branch, leafTravel, w} from './stage';

// A named box encloses a physical prop. Point targets below are centres of travelling compositions.
export const PROPS: Props = {
  tea: [[X + TEA[0] + 0.02, TEA[1] + 0.105, Z + TEA[2]], [0.225, 0.115, 0.19]],
  earth: [[0, Y, 0], [3.78, 4.56, 4.44]],
  dial: [WATCH, [1.38, 1.64, 0.3]],
  house: [[0, Y + R + 0.76, 0], [0.88, 0.74, 0.7]],
  spiral: [EYE, [0.87, 0.85, 0.36]],
  beacon: [[LAMP[0], LAMP[1] + 0.84, LAMP[2]], [0.4, 0.86, 0.39]],
};
const pt = (x: number, y: number, z: number, r: number) => 'pos:' + [x, y, z, r].join(',');
const teaEdge = pt(-0.84, 0.93, TEA[2], 0.21);
const smallWorld = pt(-0.46, -0.33, 0, 2.25);
const wholeArc = pt(0, -1.12, 0, 3.54);
const dialAndWorld = pt(0, 6.78, 0, 3.93);
const streetAndCar = ['woman', 'car:0'];
const treeEnd = branch + leafTravel + 5.36;

export const TAKES: Take[] = [
  {name: 'hook', why: 'Keep the tea level while her entire street sweeps along the horizon.', keys: [
    K(B.hook, ['woman', teaEdge], 'CU', 10, 14, 38, {arc: -4, push: 1.02, sy: 0.08, dof: 12}),
    K(T('hook', '1,600'), smallWorld, 'CU', 2, 10, 42, {move: 'dolly', lead: T('hook', '1,600') - T('hook', 'আপনি'), dur: 0.89, sy: -0.015, arc: -3, push: 0.987, dof: 4}),
    K(T('hook', 'বেশি'), wholeArc, 'FS', -2, 11, 41, {move: 'dolly', lead: 0.94, dur: 1.02, arc: 5, crane: 2, push: 1.02, sy: 0.14, dof: 3}),
  ]},
  {name: 'unfelt', why: 'Rise from the still surface of the tea to her blink.', keys: [
    K(B.unfelt, ['woman', 'prop:tea'], 'CU', 26, 26, 39, {arc: -4, push: 1.013, sy: 0.03, dof: 14}),
    K(T('unfelt', 'না'), 'woman', 'MS', 14, 9, 39, {move: 'arc', lead: 0.81, dur: 0.78, sy: -0.1, sx: -0.25, arc: 3, push: 1.018}),
    K(T('unfelt', 'fact'), 'woman', 'MCU', 15, 5, 37, {move: 'arc', lead: 0.58, dur: 0.74, sx: -0.09, sy: -0.15, arc: -5, push: 1.04}),
  ]},
  {name: 'axis', why: 'Begin above the pins and descend to the gold equator.', keys: [
    K(B.axis, 'prop:earth', 'FS', -9, 14, 36, {arc: 7, crane: -4, push: 1.014, sy: 0.22, dof: 3}),
    K(T('axis', 'equator-এ'), pt(-0.41, Y + 0.15, 2.82, 2.28), 'CU', -6, 6, 39, {move: 'arc', lead: 0.57, dur: 1.02, arc: 8, push: 1.052, sy: 0.01, dof: 6}),
  ]},
  {name: 'speed', why: 'Catch the orange roof at the stationary pointer, then follow it past the ticks.', keys: [
    K(B.speed, pt(-0.23, Y + 0.21, 3.81, 1.67), 'CU', -8, 9, 36, {arc: 9, push: 1.027, sy: 0.06, dof: 8}),
    K(T('speed', '1,670'), pt(0.91, Y + 0.34, 3.68, 1.56), 'CU', 10, 6, 37, {move: 'arc', lead: 0.02, dur: 1.23, arc: 11, push: 1.01, dof: 6}),
    K(T('speed', 'কিলোমিটার'), pt(2.54, Y + 0.29, 2.85, 1.88), 'CU', 35, 11, 36, {move: 'arc', lead: 0.5, dur: 1.14, arc: 8, push: 1.02, dof: 6}),
  ]},
  {name: 'imagine', why: 'A violet ring closes. Visit the dial and return as the world stops.', keys: [
    K(B.imagine, dialAndWorld, 'FS', -3, 3, 38, {arc: 3, push: 1.033, sy: 0.15, dof: 3}),
    K(T('imagine', 'এক'), 'prop:dial', 'CU', 2, 3, 36, {move: 'dolly', lead: 0.82, dur: 0.86, arc: -3, push: 1.026, sy: 0.1, dof: 9}),
    K(T('imagine', 'থেমে'), dialAndWorld, 'FS', 0, 2, 39, {move: 'dolly', lead: 1.13, dur: 1.09, arc: 1, push: 1.035, sy: 0.18, dof: 3}),
  ]},
  {name: 'tangent', why: 'Hold the roof on the crown of the arc and open space to its right.', keys: [
    K(B.tangent, 'prop:house', 'MS', -10, 6, 38, {arc: 9, push: 1.035, sy: 0.12, dof: 8}),
    K(T('tangent', 'physics'), pt(1.56, Y + R + 0.11, 0, 2.29), 'CU', 0, 3, 36, {move: 'dolly', lead: 0.58, dur: 0.96, arc: 2, push: 0.99, sy: 0.08, dof: 4}),
  ]},
  {name: 'slip', why: 'Follow the woman and the painted curb stripe, then let the stripe fall behind.', keys: [
    K(B.slip, 'woman', 'FS', 2, 6, 33, {arc: -3, sx: -0.11, sy: 0.16, settle: [0.18, 1.3], push: 0.944, track: 6}),
    K(T('slip', 'আপনি'), ['woman', pt(X, 0.08, Z + 0.8, 0.21)], 'MS', 3, 11, 38, {move: 'dolly', lead: 0.83, dur: 1.1, sy: 0.19, arc: -3, push: 1.018, track: 6}),
  ]},
  {name: 'block', why: 'Widen in spoken order and track the four objects as a single group.', keys: [
    K(B.block, 'woman', 'MS', 4, 7, 40, {arc: -4, sx: -0.15, sy: -0.13, push: 1.006, track: 4}),
    K(T('block', 'বাড়ি'), ['woman', pt(blockX(w('block', 'বাড়ি')) + 2.15, 1.28, Z - 1.32, 1.45)], 'CU', -3, 6, 41, {move: 'dolly', lead: 0.75, dur: 0.72, sy: 0.04, arc: 0, push: 1, track: 4}),
    K(T('block', 'গাড়ি'), streetAndCar, 'CU', 0, 6, 42, {move: 'dolly', lead: 0.36, dur: 0.46, sy: 0.07, arc: 0, push: 1, track: 4}),
    K(T('block', 'গাছ'), streetAndCar, 'MS', 0, 6, 42, {move: 'dolly', lead: 0.37, dur: 0.52, sy: 0.19, sx: -0.145, arc: 0, push: 1.01, track: 4, dof: 6}),
    K(T('block', 'একই'), streetAndCar, 'MS', -1, 4, 38, {move: 'arc', lead: 0.58, dur: 0.92, sy: 0.19, sx: -0.15, arc: 2, push: 1.018, track: 4, dof: 6}),
  ]},
  {name: 'gust', why: 'Ride the one gold leaf out into a broad current.', keys: [
    K(B.gust, pt(branch, 2.31, Z - 0.37, 0.62), 'CU', -4, 4, 37, {arc: 2, push: 1.01, dof: 14}),
    K(T('gust', 'যাবে'), pt(branch + 0.83, 2.3, Z - 0.37, 0.88), 'CU', 0, 3, 39, {move: 'dolly', lead: 0.39, dur: 0.49, arc: 0, push: 1, dof: 13}),
    K(T('gust', 'বাতাসও'), pt(branch + leafTravel + 3.96, 2.35, Z - 0.37, 1.49), 'CU', 0, 2, 39, {move: 'dolly', lead: 0.56, dur: 2.12, arc: 0, push: 1, dof: 11}),
    K(T('gust', 'ঝড়'), pt(treeEnd, 2.4, Z - 0.37, 2.84), 'CU', 3, 5, 42, {move: 'dolly', lead: 0.7, dur: 0.94, arc: 2, push: 1.02, dof: 7}),
  ]},
  {name: 'storm', why: 'Pull away from the eye until the new wind dwarfs the spiral.', keys: [
    K(B.storm, 'prop:spiral', 'MS', -11, 10, 36, {arc: 7, push: 1.05, sy: 0.22, dof: 6}),
    K(T('storm', 'বহুগুণ'), pt(0.33, Y + 0.78, 2.9, 3.07), 'CU', 4, 8, 41, {move: 'dolly', lead: 0.44, dur: 0.98, arc: 6, push: 0.99, sy: 0.08, dof: 4}),
  ]},
  {name: 'wave', why: 'Skim toward the beacon. Tilt up with the breaking crest.', keys: [
    K(B.wave, pt(COAST - 1.92, 0.69, 0.65, 1.36), 'CU', -8, 7, 41, {arc: 4, push: 1.02, sy: 0.04, dof: 8}),
    K(T('wave', 'তীরের'), [pt(COAST - 1.37, 0.61, 0, 1.36), 'prop:beacon'], 'CU', -4, 5, 42, {move: 'dolly', lead: 0.92, dur: 1.04, arc: 3, push: 1.02, sy: 0.03, dof: 6}),
    K(T('wave', 'ঢেউ'), [pt(COAST - 0.85, 2.82, 0, 2.62), 'prop:beacon'], 'CU', 1, 1, 39, {move: 'dolly', lead: 1.04, dur: 1.13, arc: 2, push: 1.01, sy: 0.09, dof: 4}),
  ]},
  {name: 'tick', why: 'The curl becomes the dial. Only one division elapses.', keys: [
    K(B.tick, 'prop:dial', 'CU', -4, 1, 36, {arc: 5, push: 1.028, sy: 0.12, dof: 9}),
    K(T('tick', 'দুনিয়া'), dialAndWorld, 'FS', 1, 3, 39, {move: 'dolly', lead: 0, dur: 1.31, arc: 4, crane: -3, push: 1.04, sy: 0.16, dof: 3}),
  ]},
  {name: 'relief', why: 'An intact street rolls right through the index and keeps going.', keys: [
    K(B.relief, 'prop:earth', 'FS', -12, 9, 36, {arc: 7, push: 1.01, sy: 0.24, dof: 3}),
    K(T('relief', 'পারে'), pt(0, Y + 0.32, 3.66, 2.22), 'CU', -3, 6, 38, {move: 'arc', lead: 1.12, dur: 1.06, arc: 8, push: 1.043, dof: 6}),
    K(T('relief', 'শক্তিই'), pt(1.86, Y + 0.35, 3.22, 2.62), 'CU', 20, 8, 40, {move: 'arc', lead: 1.43, dur: 1.75, arc: 12, push: 1.007, dof: 6}),
  ]},
  {name: 'stuck', why: 'Keep his partner on the left and follow his shoulders down.', keys: [
    K(B.stuck, ['man', 'prop:tea'], 'CU', -5, 11, 39, {arc: 4, push: 1.022, sy: 0.11, sx: -0.11, settle: [0.026, 0.45]}),
    K(T('stuck', 'জীবন'), 'man', 'MCU', -14, 6, 39, {move: 'arc', lead: 0.64, dur: 0.94, arc: 6, sx: 0.12, sy: -0.15, push: 1.05}),
  ]},
  {name: 'reply', why: 'Match the table, widen on the number, then drift back to the raised brows.', keys: [
    K(B.reply, ['woman', 'man'], 'CU', -18, 10, 39, {arc: 13, push: 1.019, sy: 0.1, dof: 12}),
    K(T('reply', 'হাজার'), wholeArc, 'CU', 2, 11, 40, {move: 'dolly', lead: 0.82, dur: 0.9, arc: 3, push: 1.022, sy: -0.02, dof: 3}),
    K(T('reply', 'ছুটছেন'), pt(0.54, 0.09, 0, 1.88), 'CU', 5, 8, 39, {move: 'dolly', lead: 0.76, dur: 0.93, arc: 3, push: 1.04, sy: -0.01, dof: 5}),
  ]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
