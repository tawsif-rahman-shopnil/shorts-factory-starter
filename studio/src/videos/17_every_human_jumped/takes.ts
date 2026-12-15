import {K, type Props, type Take, type Kick, type Whip, type Flash} from '../../engine/camera/takes_api';
import {SHOT_REAL as B, T} from '../../engine/core/clock';
import {ballR, contactY, CY, DECK, lensR, lensZ, markY, markZ, modelPoint, MX,
  postX, postY, postZ, quayZ, R, scaleY, signs, waterY} from './layout';

const pt = (x: number, y: number, z: number, radius: number) => 'pos:' + [x, y, z, radius].join(',');
const model = (x: number, y: number, z: number, radius: number) => pt(MX + x, y, z, radius);
const dial = (radius: number) => model(0, markY, lensZ, radius);
const icon = (i: number) => [[postX - 0.61, signs[i], postZ + 0.096], [0.64, 0.252, 0.09]] as Props[string];
export const PROPS: Props = {
  earth: [modelPoint(0, CY, 0), [R, R, R]],
  index: [modelPoint(0, markY, markZ + 0.044), [0.294, 0.125, 0.063]],
  glass: [modelPoint(0, markY, lensZ), [lensR, lensR, 0.052]],
  scales: [modelPoint(0, scaleY - 0.59, 0), [2.13, 1.42, 0.82]],
  lamp: [modelPoint(0, waterY + 0.846, quayZ), [0.19, 0.714, 0.19]],
  globe: [[postX, postY, postZ], ballR], bread: icon(0), water: icon(1), bus: icon(2),
};
const portrait = (at: number) => K(at, 'woman', 'MCU', -3, 4, 41,
  {sy: -0.114, arc: 3, push: 1.036, dof: 12});
const row = ['man', 'woman', 'grandma'];

// Each opening key snaps to a beat via the camera's span lookup. The other
// keys use the recording's actual word positions, including the two pauses.
export const TAKES: Take[] = [
  {name: 'hook', why: 'Start in the brim, pull out to a forest of hats, then catch the first gap under the shoes.', keys: [
    portrait(B.hook),
    K(T('hook', 'মানুষ'), pt(0, 0.78, -0.46, 2.98), 'CU', 0, 16, 46,
      {move: 'arc', lead: 0.7, dur: 1.36, sy: 0.047, arc: 3, crane: -3, push: 1.01, dof: 2}),
    K(T('hook', 'একটা'), pt(0, 0.8, 0, 1.79), 'CU', 2, 8, 40,
      {move: 'dolly', lead: 0.67, dur: 0.98, sy: 0.024, arc: -2, push: 1.018, dof: 4}),
  ]},
  {name: 'question', why: 'Match the row at the top of the jump. Back away until the brass cradle comes into view.', keys: [
    K(B.question, model(0, DECK + 0.23, 0.19, 0.354), 'CU', 0, 5, 40,
      {sy: 0.012, arc: 1, push: 1.012, dof: 6}),
    K(T('question', 'উঠবে'), 'prop:earth', 'CU', 0, 3, 38,
      {move: 'arc', lead: 0.96, dur: 1.25, sy: -0.025, arc: -4, push: 0.99, dof: 1}),
    K(T('question', 'মজার'), model(0.09, CY - 0.04, 0, 1.99), 'CU', 0, 9, 41,
      {move: 'dolly', lead: 0.49, dur: 1.01, sy: 0.084, arc: 5, push: 0.988, dof: 2}),
  ]},
  {name: 'test', why: 'Ride the right edge to the hinge. Follow the needle to the gold datum.', keys: [
    K(B.test, model(1.37, CY - 0.12, 0.26, 0.76), 'CU', 26, 9, 40,
      {sy: 0.13, arc: -5, crane: 2, push: 1.018, dof: 4}),
    K(T('test', 'চলুন'), model(0.66, markY + 0.19, markZ, 0.844), 'CU', 9, 6, 39,
      {move: 'arc', lead: 1.15, dur: 1.19, sy: 0.08, arc: -5, push: 1.008, dof: 3}),
    K(T('test', 'check'), 'prop:index', 'MS', 0, 0, 37,
      {move: 'dolly', lead: 0.76, dur: 0.86, sy: 0.115, arc: 0, push: 1.013, dof: 3}),
  ]},
  {name: 'gather', why: 'Crane across the lanes and settle back at the front as the gaps close.', keys: [
    // Approach from the right so the globe post stays left of the closing gap.
    K(B.gather, pt(0, 0.5, -2.77, 4.96), 'CU', 11, 49, 46,
      {arc: -5, crane: -4, sy: 0.092, push: 1.01, dof: 1}),
    K(T('gather', 'জড়ো'), pt(0.12, 0.67, -2.36, 3.87), 'CU', 5, 36, 45,
      {move: 'arc', lead: 1.45, dur: 1.54, sy: 0.084, arc: 4, push: 1.009, dof: 1}),
    K(T('gather', 'গোনা'), pt(0, 0.83, 0, 1.72), 'CU', 4, 9, 40,
      {move: 'arc', lead: 0.5, dur: 1.53, sy: 0.056, arc: -3, push: 1.02, dof: 3}),
  ]},
  {name: 'count', why: 'See the eyes, swing and knees in the same frame. Rise with the jump.', keys: [
    K(B.count, pt(0, 0.84, -0.09, 1.72), 'CU', -5, 11, 40,
      {sy: 0.04, arc: 5, crane: -3, push: 1.044, dof: 4}),
    K(T('count', '2'), row, 'FS', 1, 7, 38,
      {move: 'dolly', lead: 0.78, dur: 1.05, sy: 0.236, arc: 1, push: 1.019, dof: 5}),
    K(T('count', 'Jump'), pt(0, 1.21, 0, 1.18), 'CU', 2, 6, 38,
      {move: 'dolly', lead: 0.04, dur: 0.83, sy: 0.063, arc: -1, push: 1.022, dof: 4}),
  ]},
  {name: 'push', why: 'Isolate one shoe. The equal arrows grow out of the same contact patch.', keys: [
    K(B.push, model(-0.23, contactY + 0.27, 0.07, 1.55), 'CU', -12, 8, 41,
      {arc: 5, sy: 0.184, push: 1.031, dof: 3}),
    K(T('push', 'ধাক্কা'), model(0, contactY, 0.4, 0.823), 'CU', 1, 2, 37,
      {move: 'dolly', lead: 0.78, dur: 0.94, sy: 0.174, arc: 1, push: 1.014, dof: 3}),
    K(T('push', 'Newton-এর'), model(0, contactY, 0.45, 0.953), 'CU', 0, 0, 39,
      {move: 'arc', lead: 0.45, dur: 0.71, sy: 0.163, arc: -2, push: 1.012, dof: 2}),
  ]},
  {name: 'recoil', why: 'Tilt from the lifted soles to the sliding glass and let only its magnified reading move.', keys: [
    K(B.recoil, model(0, 3.55, 0.66, 0.52), 'CU', -3, 4, 38,
      {sy: 0.23, arc: 2, push: 0.98, dof: 3}),
    K(T('recoil', 'উল্টো'), 'prop:glass', 'MS', 0, 0, 38,
      {move: 'dolly', lead: 1.01, dur: 1.02, sy: 0.1, arc: 0, push: 1.006, dof: 2}),
    K(T('recoil', 'কতটা'), dial(0.163), 'CU', 0, 7, 37,
      {move: 'dolly', lead: 0.41, dur: 0.68, sy: 0.06, arc: 0, push: 1.02, dof: 1}),
  ]},
  {name: 'mass', why: 'Reveal the second pan before the tilt. Both loads clear the long caption.', keys: [
    K(B.mass, model(-1.29, scaleY - 0.83, 0, 0.92), 'CU', -6, 7, 39,
      {sy: 0.083, arc: 4, push: 1.011, dof: 3}),
    K(T('mass', 'মানুষের'), 'prop:scales', 'CU', 1, 6, 38,
      {move: 'dolly', lead: 1.05, dur: 1.1, sy: 0.223, arc: 3, crane: -1, push: 1.016, dof: 1}),
    K(T('mass', 'বেশি'), model(0, scaleY - 0.87, 0, 2.08), 'CU', 2, 4, 38,
      {move: 'arc', lead: 0.92, dur: 1.01, sy: 0.174, arc: -2, push: 1.003, dof: 1}),
  ]},
  {name: 'width', why: 'Keep the endpoints pinned as the cloud expands to a full atom and the gap dwindles.', keys: [
    K(B.width, dial(0.148), 'CU', 0, 0, 32, {sy: 0.056, arc: 0, push: 1.028, dof: 1}),
    K(T('width', 'atom-এর'), 'prop:glass', 'CU', 0, 0, 37,
      {move: 'dolly', lead: 0.31, dur: 1.22, sy: 0.153, arc: 0, push: 0.987, dof: 2}),
    K(T('width', 'কম'), dial(0.345), 'CU', 0, 0, 40,
      {move: 'dolly', lead: 0.39, dur: 0.78, sy: 0.162, arc: 2, push: 1.009, dof: 2}),
  ]},
  {name: 'landing', why: 'Keep the landing and the pointer in the same sight line until they meet.', keys: [
    K(B.landing, model(0, 3.55, 0.73, 0.532), 'CU', 3, 5, 39,
      {sy: 0.236, arc: -2, push: 0.987, dof: 3}),
    K(T('landing', 'নামার'), model(0, 3.39, 0.77, 0.505), 'CU', 0, 4, 33,
      {move: 'dolly', lead: 0.29, dur: 1.2, sy: 0.252, arc: 0, push: 1.006, dof: 1}),
    K(T('landing', 'নিজের'), 'prop:glass', 'MS', 0, 2, 38,
      {move: 'dolly', lead: 0.11, dur: 0.74, sy: 0.1, arc: 0, push: 1.009, dof: 2}),
  ]},
  {name: 'calm', why: 'Trace the straight post into its reflection. Only the light moves on the water.', keys: [
    K(B.calm, model(-0.25, waterY + 0.57, quayZ, 1.68), 'CU', -13, 18, 43,
      {sy: 0.079, arc: 6, push: 1.03, dof: 4}),
    K(T('calm', 'নেই'), 'prop:lamp', 'MCU', -4, 11, 39,
      {move: 'arc', lead: 0.79, dur: 0.97, sy: 0.035, arc: 4, push: 1, dof: 4}),
    K(T('calm', 'tsunami'), model(0, waterY - 0.61, quayZ, 0.932), 'CU', 2, 27, 39,
      {move: 'arc', lead: 0.42, dur: 0.97, sy: 0.21, arc: 4, push: 1.026, dof: 1}),
  ]},
  {name: 'turn', why: 'Relief gives way to a sideways glance. Follow the glance as far as the next pair of shoulders.', keys: [
    K(B.turn, 'woman', 'MS', 7, 4, 41, {sy: -0.036, arc: -5, push: 1.033, dof: 10}),
    K(T('turn', 'সমস্যা'), 'woman', 'MCU', 1, 3, 38,
      {move: 'dolly', lead: 0.47, dur: 0.71, sy: -0.112, arc: -3, push: 1.02, dof: 10}),
    K(T('turn', 'লাফের'), ['man', 'woman'], 'MS', -12, 8, 40,
      {move: 'arc', lead: 0.54, dur: 0.88, sy: 0.072, arc: -4, push: 1.028, dof: 6}),
  ]},
  {name: 'home', why: 'Repeat the opening. Climb high enough to see one gap in the rails for the entire street.', keys: [
    portrait(B.home),
    K(T('home', 'মানুষ'), pt(0, 0.79, -0.5, 2.98), 'CU', 0, 16, 46,
      {move: 'arc', lead: 0.54, dur: 1.29, sy: 0.048, arc: 3, crane: 3, push: 1.004, dof: 2}),
    K(T('home', 'বাড়ি'), pt(-0.56, 0.22, -2.12, 4.71), 'CU', -12, 51, 44,
      {move: 'arc', lead: 1.06, dur: 1.46, sy: 0.072, arc: -4, crane: 4, push: 1.023, dof: 1}),
  ]},
  {name: 'needs', why: 'Climb the three pictograms in spoken order, then see all the arrows pointing to one exit.', keys: [
    K(B.needs, 'prop:bread', 'CU', -2, -15, 34, {arc: 2, sy: -0.075, settle: [0, 0.1], push: 1.027, dof: 11}),
    K(T('needs', 'জল'), 'prop:water', 'CU', 0, -15, 34,
      {move: 'dolly', lead: 0.49, dur: 0.49, sy: -0.075, arc: 0, push: 1.019, dof: 10}),
    K(T('needs', 'transport'), 'prop:bus', 'CU', 0, -15, 34,
      {move: 'dolly', lead: 0.46, dur: 0.5, sy: -0.077, arc: 0, push: 1.019, dof: 9}),
    K(T('needs', 'transport'), pt(postX - 0.58, 2.86, postZ + 0.1, 0.918), 'CU', -6, -15, 40,
      {move: 'arc', lead: -0.31, dur: 0.96, sy: 0.003, arc: 3, push: 0.995, dof: 7}),
  ]},
  {name: 'payoff', why: 'Hold the Earth fixed. Reveal the hat directly below, let the row carry it left and catch the double take.', keys: [
    K(B.payoff, 'prop:globe', 'MCU', 10, -16, 33, {sy: 0.067, arc: 7, push: 1.017, dof: 10}),
    // Sweep the faces past the text baseline during the gap before সেই.
    K(T('payoff', 'সেই'), pt(0, 1.76, 0, 1.96), 'CU', 24, -2.9, 39,
      {move: 'arc', lead: 0.242, dur: 0.325, smooth: 3, sy: 0.067, arc: -3, push: 1.008, dof: 4}),
    K(T('payoff', 'নাড়িয়ে'), pt(-0.28, 1.06, 0, 1.32), 'CU', 7, 5, 40,
      {move: 'dolly', lead: 0.61, dur: 0.65, sy: 0.001, arc: -2, push: 1.007, dof: 5}),
    K(T('payoff', 'দেবে'), 'woman', 'MS', 2, 3, 40,
      {move: 'arc', lead: 0.25, dur: 0.49, sy: -0.069, arc: 0, push: 1, dof: 10}),
  ]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
