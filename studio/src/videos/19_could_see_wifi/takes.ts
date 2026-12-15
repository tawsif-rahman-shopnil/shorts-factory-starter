import {K, type Flash, type Kick, type Props, type Take, type Whip} from '../../engine/camera/takes_api';
import {SHOT_REAL as B, T, type V3} from '../../engine/core/clock';
import {AERIAL, CROSS, GPS, LAMP, MAST, NEIGHBOUR, PANEL, PHONE, PHONE_TOP,
  RADIO, ROUTER, SAT, STREET, TV} from './layout';

const pt = (x: number, y: number, z: number, r: number) => 'pos:' + [x, y, z, r].join(',');
const above = ([x, y, z]: V3, h: number): V3 => [x, y + h, z];
const routerBox: V3 = [0.268, AERIAL / 2, 0.172];

export const PROPS: Props = {
  router: [above(ROUTER, AERIAL / 2), routerBox],
  lamp: [[LAMP[0] - 0.13, LAMP[1] + 0.403, LAMP[2]], [0.341, 0.405, 0.226]],
  phone: [above(PHONE, PHONE_TOP / 2), [0.103, PHONE_TOP / 2, 0.048]],
  radio: [above(RADIO, 0.169), [0.236, 0.17, 0.142]],
  television: [above(TV, 0.297), [0.266, 0.299, 0.141]],
  navigation: [above(GPS, PHONE_TOP / 2), [0.103, PHONE_TOP / 2, 0.048]],
  neighbour: [above(NEIGHBOUR, AERIAL / 2), routerBox],
  panels: [PANEL, [0.737, 0.63, 0.35]],
  satellite: [SAT, [1.15, 0.67, 0.45]],
};

const home = ['youngwoman', 'prop:router', 'prop:lamp'];
const gap = ['youngwoman', 'prop:router'];
const shelf = ['prop:radio', 'prop:television', 'prop:navigation'];
// The engine snaps the first SHOT_REAL key to the beat's S(name) frame.
// The closing pullback returns to the opening lens, height and centre.
export const TAKES: Take[] = [
  {name: 'gap', why: 'Push into empty air, then let the lens-wide arc resolve into a room of rings.', keys: [
    K(B.gap, home, 'CU', 0, 6, 41, {sy: 0.083, arc: 1, push: 1.004, settle: [0, 0.01], dof: 3}),
    K(T('gap', 'ফাঁকা'), gap, 'CU', -2, 4, 39,
      {move: 'dolly', lead: 0.66, dur: 0.79, arc: 3, sy: 0.087, push: 1.013, dof: 4}),
    K(T('gap', 'আলোয়'), home, 'CU', 4, 9, 42,
      {move: 'arc', lead: 0.49, dur: 0.82, arc: -5, crane: -3, sy: 0.081, push: 1.016, dof: 3}),
  ]},
  {name: 'radio', why: 'Ride the desk edge to the LED, then pick up one crest at the left aerial.', keys: [
    K(B.radio, pt(0.63, 1.032, -0.08, 0.634), 'CU', -17, 17, 39,
      {sy: 0.12, arc: 3, push: 1.008, dof: 4}),
    K(T('radio', 'WiFi'), 'prop:router', 'MS', -7, 9, 38,
      {move: 'arc', lead: 0.72, dur: 0.8, sy: 0.148, arc: 4, push: 1.014, dof: 5}),
    K(T('radio', 'radio'), pt(-0.052, 1.234, 0.032, 0.486), 'CU', 1, 4, 38,
      {move: 'dolly', lead: 0.53, dur: 0.91, sy: 0.082, arc: 4, push: 1.018, dof: 4}),
  ]},
  {name: 'light', why: 'Arc to the shade, then come level with the two different wavelengths.', keys: [
    K(B.light, pt(0.304, 1.312, -0.03, 0.666), 'CU', -14, 9, 40,
      {sy: 0.095, arc: 3, push: 1.007, dof: 3}),
    K(T('light', 'আলোর'), 'prop:lamp', 'MS', -5, 3, 41,
      {move: 'arc', lead: 0.33, dur: 0.69, sy: 0.195, arc: 3, push: 1.008, dof: 4}),
    K(T('light', 'electromagnetic'), pt(0.354, 1.322, -0.033, 0.811), 'CU', 7, 5, 40,
      {move: 'arc', lead: 0.78, dur: 0.87, arc: -3, sy: 0.066, push: 1.011, dof: 2}),
    K(T('light', 'চোখ'), ['prop:router', 'prop:lamp'], 'MCU', 1, 0.5, 39,
      {move: 'dolly', lead: 0.56, dur: 1.12, sy: 0.098, arc: -4, push: 1.024, dof: 3}),
  ]},
  {name: 'blink', why: 'Keep both cheeks in frame as the eyes open and catch a wave.', keys: [
    K(B.blink, 'youngwoman', 'MS', 5, 3, 39, {sy: -0.16, arc: -4, push: 1.021, dof: 8}),
    K(T('blink', 'চোখ'), 'youngwoman', 'CU', -3, 1, 37,
      {move: 'dolly', lead: 1.18, dur: 1.12, sy: -0.054, arc: 3, push: 1.006, dof: 7}),
    K(T('blink', 'পাচ্ছে'), 'youngwoman', 'MCU', -4, 1, 38,
      {move: 'arc', lead: 0.29, dur: 0.91, sy: -0.114, sx: 0.11, arc: -3, push: 1.011, dof: 6}),
  ]},
  {name: 'sun', why: 'Match the eye line to the two antennas against the little sun.', keys: [
    K(B.sun, pt(0.52, 1.059, -0.09, 0.609), 'CU', -14, 12, 40,
      {sy: 0.093, arc: 6, push: 1.018, dof: 4}),
    K(T('sun', 'জ্বলত'), 'prop:router', 'MS', -6, 6, 39,
      {move: 'arc', lead: 0.72, dur: 0.81, sy: 0.176, arc: 5, push: 1.009, dof: 4}),
    K(T('sun', 'সূর্যের'), 'prop:router', 'MCU', 0, 3, 38,
      {move: 'dolly', lead: 0.72, dur: 0.88, sy: 0.095, arc: 3, push: 1.009, dof: 2}),
  ]},
  {name: 'ripples', why: 'Rise above the source and truck right with the new circle.', keys: [
    K(B.ripples, 'prop:router', 'MS', 14, 27, 42, {sy: 0.153, crane: 8, arc: -7, push: 0.98, dof: 3}),
    K(T('ripples', 'পুকুরে'), pt(0.437, 1.02, 0.024, 1.051), 'CU', 2, 71, 41,
      {move: 'arc', lead: 1.39, dur: 1.53, sy: 0.052, crane: 7, arc: -4, push: 0.984, dof: 2}),
    K(T('ripples', 'হয়েছে'), pt(1.82, 1.038, 0.024, 1.377), 'CU', -6, 74, 42,
      {move: 'dolly', lead: 0.35, dur: 1.4, sy: 0.064, arc: -4, push: 0.981, dof: 2}),
  ]},
  {name: 'wall', why: 'Follow the advancing ring across the solid divider in one high cutaway.', keys: [
    K(B.wall, pt(1.992, 1.038, 0.024, 2.076), 'CU', -6, 72, 41,
      {sy: 0.061, arc: 4, push: 1.014, dof: 2}),
    K(T('wall', 'আটকাত'), pt(3.811, 1.03, 0.024, 1.542), 'CU', 3, 69, 41,
      {move: 'arc', lead: 0.88, dur: 1.03, arc: 3, sy: 0.101, push: 1.008, dof: 1}),
    K(T('wall', 'ঘরে'), pt(4.843, 1.01, 0.037, 1.698), 'CU', 7, 59, 40,
      {move: 'arc', lead: 0.86, dur: 1.01, sy: 0.089, arc: 1, push: 1.013, dof: 2}),
  ]},
  {name: 'faint', why: 'Come down to the transmitted wave, then let her eyes take over the tracking.', keys: [
    K(B.faint, pt(3.955, 1.093, -0.145, 0.348), 'CU', 14, 4, 39,
      {sy: 0.104, arc: -4, push: 1.014, dof: 4}),
    K(T('faint', 'দুর্বল'), pt(4.389, 1.07, -0.15, 0.364), 'CU', 6, 3, 39,
      {move: 'dolly', lead: 0.48, dur: 1.07, sy: 0.104, arc: -3, push: 0.98, dof: 4}),
    K(T('faint', 'নিজের'), ['youngwoman', pt(4.708, 1.042, -0.129, 0.238)], 'MCU', -2, 3, 40,
      {move: 'dolly', lead: 1.08, dur: 1.09, sy: 0.12, arc: -3, push: 1.014, dof: 4}),
    K(T('faint', 'চোখে'), 'youngwoman', 'MCU', -4, 2, 39,
      {move: 'arc', lead: 0.22, dur: 0.64, sy: -0.121, arc: -2, push: 1.016, dof: 7}),
  ]},
  {name: 'torch', why: 'Keep the phone dark and make space above it for the expanding fan.', keys: [
    K(B.torch, pt(PHONE[0], 0.955, PHONE[2], 0.306), 'CU', -15, 10, 39,
      {sy: 0.106, arc: 2, push: 1.01, dof: 4}),
    K(T('torch', 'phone'), ['prop:phone', pt(PHONE[0], 0.921, PHONE[2], 0.166)], 'MS', -7, 4, 39,
      {move: 'arc', lead: 0.4, dur: 0.57, sy: 0.193, arc: 6, push: 1.01, dof: 5}),
    K(T('torch', 'টর্চ'), pt(PHONE[0], 1.147, PHONE[2], 0.333), 'CU', 3, 2, 38,
      {move: 'dolly', lead: 0.94, dur: 0.97, sy: 0.102, arc: 3, push: 0.985, dof: 3}),
  ]},
  {name: 'mast', why: 'From the doorstep tilt past the cornice and settle on the paired panels.', keys: [
    K(B.mast, pt(STREET + 1.427, 1.417, 0.185, 1.052), 'CU', 20, 9, 43,
      {sy: 0.08, arc: -4, push: 1.013, dof: 3}),
    K(T('mast', 'আকাশ'), pt(STREET + 0.27, 5.58, 0.21, 2.183), 'CU', 5, -16, 44,
      {move: 'arc', lead: 0.98, dur: 1.12, arc: -1, sy: 0.057, push: 1.015, dof: 2}),
    K(T('mast', 'tower-এর'), 'prop:panels', 'MS', -8, -13, 41,
      {move: 'arc', lead: 0.89, dur: 0.96, sy: 0.137, arc: 6, crane: 4, push: 0.962, dof: 2}),
  ]},
  {name: 'crossing', why: 'Start on the sill. Pull past the car and catch the third source in the sky.', keys: [
    K(B.crossing, 'prop:neighbour', 'MS', -6, 6, 42, {sy: 0.168, arc: 3, push: 0.954, dof: 3}),
    K(T('crossing', 'গাড়ি'), ['car:0', 'prop:neighbour'], 'CU', 5, 7, 44,
      {move: 'arc', lead: 0.87, dur: 0.89, sy: 0.069, arc: 1, push: 0.998, dof: 2}),
    K(T('crossing', 'satellite'), ['prop:satellite', pt(STREET + 0.88, 7.29, 0, 2.16)], 'MCU', 1, -4, 43,
      {move: 'dolly', lead: 0.46, dur: 0.96, sy: 0.061, arc: -1, push: 0.99, dof: 2}),
    K(T('crossing', 'রঙিন'), pt(CROSS[0] - 0.33, CROSS[1] + 0.25, CROSS[2], 4.224), 'CU', -3, 0, 42,
      {move: 'dolly', lead: 1.07, dur: 1.18, sy: 0.141, arc: 4, push: 1.01, dof: 2}),
  ]},
  {name: 'night', why: 'Pull above the darkening windows with the roofline still drawn in colour.', keys: [
    K(B.night, pt(MAST[0], 5.716, -0.31, 5.399), 'CU', 12, 9, 42,
      {sy: 0.098, arc: -4, push: 0.97, dof: 1}),
    K(T('night', 'অন্ধকার'), pt(STREET + 0.49, 5.066, 0.13, 7.322), 'CU', 5, 12, 41,
      {move: 'arc', lead: 0.81, dur: 1.67, sy: 0.12, arc: -5, crane: 3, push: 0.952, dof: 1}),
  ]},
  {name: 'signals', why: 'From the router to the tuning dial, twin rods and navigation pin, then all at once.', keys: [
    K(B.signals, 'prop:router', 'MS', -6, 9, 40, {sy: 0.153, arc: 5, push: 0.957, dof: 4}),
    K(T('signals', 'WiFi'), pt(0.777, 1.069, -0.03, 0.666), 'CU', 6, 11, 42,
      {move: 'dolly', lead: 0.63, dur: 0.64, sy: 0.093, arc: 2, push: 0.99, dof: 3}),
    K(T('signals', 'Radio'), 'prop:radio', 'MS', 9, 8, 39,
      {move: 'arc', lead: 0.21, dur: 0.72, sy: 0.149, arc: -6, push: 1.025, dof: 5}),
    K(T('signals', 'TV'), 'prop:television', 'MS', 4, 6, 40,
      {move: 'dolly', lead: 0.87, dur: 0.9, sy: 0.184, arc: -4, push: 1.012, dof: 4}),
    K(T('signals', 'GPS'), ['prop:navigation', pt(GPS[0], 0.891, GPS[2], 0.166)], 'MS', -7, 4, 39,
      {move: 'arc', lead: 0.65, dur: 0.67, sy: 0.193, arc: 3, push: 0.987, dof: 3}),
    K(T('signals', 'সব'), shelf, 'CU', -2, 6, 41,
      {move: 'dolly', lead: 0.73, dur: 0.76, sy: 0.114, arc: 2, push: 0.989, dof: 2}),
  ]},
  {name: 'sea', why: 'Meet the swells at shoulder height. Ease back to the opening as she blinks.', keys: [
    K(B.sea, home, 'CU', 0, 6, 41, {sy: 0.083, arc: 1, push: 1.008, settle: [0, 0.01], dof: 3}),
    K(T('sea', 'সমুদ্রে'), gap, 'CU', 2, 3, 39,
      {move: 'dolly', lead: 0.96, dur: 1.07, sy: 0.132, arc: -3, push: 1.012, dof: 3}),
    K(T('sea', 'চোখ'), home, 'CU', -2, 6, 41,
      {move: 'dolly', lead: 1.47, dur: 1.54, sy: 0.083, arc: 2, push: 1, dof: 3}),
  ]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
