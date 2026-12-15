import {K, type Take, type Props, type Kick, type Whip, type Flash} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, T} from '../../engine/core/clock';
import {lab, LOBE, MARK, model} from './layout';

// The first K uses the generated beat time. The camera resolves it to the
// first actual frame of shotAt, including beats between two frame times.
const land = (dur: number, lead = dur) => ({move: 'arc' as const, dur, lead});
export const PROPS: Props = {
  profile: [model(0, 1.095, 0.055), [0.36, 0.385, 0.067]],
  folds: [model(...LOBE), [0.126, 0.098, 0.042]],
  figure: [model(0.035, 0.879, 0.066), [0.423, 0.62, 0.093]],
  path: [model(-0.013, 0.762, 0.081), [0.302, 0.246, 0.065]],
  forecast: [model(0.077, MARK[1], 0.087), [0.157, 0.124, 0.048]],
  stitch: [[0.055, 0.613, 0.041], [0.15, 0.108, 0.043]],
  approach: [[-0.022, 0.552, 0.05], [0.174, 0.135, 0.07]],
  gap: [[0.133, 0.562, 0.065], [0.172, 0.145, 0.059]],
  apparatus: [lab(0.396, 0.551, 0.154), [0.373, 0.272, 0.183]],
  lever: [lab(0.292, 0.449, 0.192), [0.266, 0.172, 0.13]],
  pair: [lab(0.145, 0.47, 0.158), [0.258, 0.18, 0.139]],
  pad: [lab(0.136, 0.495, 0.147), [0.228, 0.169, 0.141]],
};

const opening = (at: number) => K(at, 'youngman', 'MCU', -7, 5, 40,
  {sy: 0.028, arc: 5, push: 1.048, dof: 17});
const both = ['youngman', 'youngwoman'];
const bench = ['youngman', 'prop:apparatus'];

export const TAKES: Take[] = [
  {name: 'try', why: 'Follow the strokes in, then leave time for his deadpan blink.', keys: [
    opening(R.try),
    K(T('try', 'কাতুকুতু'), 'prop:stitch', 'MCU', 5, 4, 36,
      {...land(0.92), sy: 0.297, arc: 3, push: 1.037, dof: 8}),
    K(T('try', 'করুন'), 'youngman', 'CU', -3, 2, 39, {...land(0.84), arc: -5, push: 1.026})]},
  {name: 'watch', why: 'A raised brow, then the eyes follow his hand into profile.', keys: [
    K(R.watch, 'youngman', 'CU', -11, 1, 38, {arc: 8, sy: -0.045, push: 1.037}),
    K(T('watch', 'brain'), 'youngman', 'MCU', 12, 6, 42,
      {...land(1.06), sx: -0.14, arc: 6, push: 1.055}),
    K(T('watch', 'রাখছে'), 'youngman', 'CU', 23, 3, 40,
      {...land(0.89), sx: -0.095, sy: -0.125, arc: 2, push: 1.013})]},
  {name: 'locate', why: 'Match the boater, pass the lifted brim and find the folded rear lobe.', keys: [
    K(R.locate, 'prop:profile', 'CU', 12, 3, 39, {sy: 0.099, arc: -8, push: 1.041}),
    K(T('locate', 'cerebellum'), 'prop:folds', 'MS', -5, 1, 35,
      {...land(1.29), sy: 0.16, arc: 6, push: 1.055, dof: 9})]},
  {name: 'move', why: 'Widen before the hinge turns. The teal pulse runs ahead of the fingertips.', keys: [
    K(R.move, 'prop:profile', 'CU', 2, 1, 38, {sy: 0.105, arc: 2, push: 0.977}),
    K(T('move', 'movement'), 'prop:figure', 'CU', 9, 4, 40,
      {...land(0.91), sy: 0.079, arc: -6, push: 1.011, dof: 10}),
    K(T('move', 'থেকেই'), 'prop:path', 'MCU', -5, 3, 36,
      {...land(1.11), sy: 0.157, arc: -3, push: 1.024, dof: 7})]},
  {name: 'forecast', why: 'Track the line into the empty circle, leaving the suspended hand at right.', keys: [
    K(R.forecast, 'prop:path', 'CU', 7, 6, 36, {sy: 0.21, arc: -5, push: 1.027, dof: 8}),
    K(T('forecast', 'অনুভূতি'), 'prop:forecast', 'MCU', 0, 1, 34,
      {...land(1.26), sy: 0.209, arc: -2, push: 1.038, dof: 6})]},
  {name: 'match', why: 'Match the circle onto the knitted vest and pull back to the calm face.', keys: [
    K(R.match, 'prop:stitch', 'CU', -2, 2, 35, {sy: 0.258, arc: -4, push: 1.009, dof: 8}),
    K(T('match', 'আঙুল'), 'prop:approach', 'CU', -9, 4, 38,
      {...land(0.77), sy: 0.242, arc: 5, push: 1.028, dof: 7}),
    K(T('match', 'লাগে'), 'prop:stitch', 'CU', 3, 2, 36,
      {...land(0.84), sy: 0.27, arc: 1, push: 1.01, dof: 8}),
    K(T('match', 'brain'), 'youngman', 'MCU', 6, 4, 42,
      {...land(1.03, 0.07), sy: 0.023, arc: 4, push: 1.056})]},
  {name: 'quiet', why: 'Nod on আমরাই. Watch the last small echo dwindle to a dot.', keys: [
    K(R.quiet, 'youngman', 'CU', 14, 2, 40, {arc: -10, sy: -0.036, push: 1.016}),
    K(T('quiet', 'অনুভূতিটা'), 'prop:stitch', 'CU', -6, 4, 35,
      {...land(0.98), sy: 0.297, arc: 6, push: 1.045, dof: 8})]},
  {name: 'friend', why: 'Let her step into the two-shot, then show daylight between hand and ring.', keys: [
    K(R.friend, 'youngman', 'CU', -6, 2, 40, {arc: 2, push: 0.981}),
    K(T('friend', 'কাতুকুতু'), both, 'CU', 4, 4, 42,
      {...land(0.87), arc: 4, sy: 0.205, push: 1.024}),
    K(T('friend', 'Brain'), 'prop:gap', 'MCU', 0, 6, 36,
      {...land(0.97), sy: 0.241, arc: -4, push: 1.038, dof: 8})]},
  {name: 'surprise', why: 'She changes altitude, brushes his side and gets a laugh.', keys: [
    K(R.surprise, 'prop:gap', 'CU', 7, 2, 36, {sy: 0.259, arc: -6, push: 0.981, dof: 9}),
    K(T('surprise', 'surprise-টাই'), both, 'CU', -7, 5, 41,
      {...land(0.87, 0.069), sy: 0.214, arc: 9, push: 1.036})]},
  {name: 'test', why: 'From the researcher checking the pad, track the handoff along the bench.', keys: [
    K(R.test, ['youngman', 'hdoctor'], 'CU', 11, 7, 42, {sy: 0.187, arc: -8, push: 1.035}),
    K(T('test', 'test-ও'), 'prop:lever', 'CU', -5, 13, 40,
      {...land(0.99), sy: 0.236, arc: 6, push: 1.02, dof: 7})]},
  {name: 'sync', why: 'The knob and cushion move in lockstep twice. Hold the two ends in view.', keys: [
    K(R.sync, bench, 'CU', -6, 8, 42, {sy: 0.174, arc: 4, push: 1.018, dof: 10}),
    K(T('sync', 'নিজেই'), 'prop:pair', 'CU', 2, 9, 38,
      {...land(0.82), sy: 0.274, arc: -3, push: 1.022, dof: 6}),
    K(T('sync', 'movement-এ'), bench, 'CU', -5, 7, 41,
      {...land(1.03, 0.03), sy: 0.17, arc: 4, push: 1.029, dof: 10})]},
  {name: 'delay', why: 'Same axis, tighter. Hold on the stopped lever until the pad finally moves.', keys: [
    K(R.delay, 'prop:pair', 'CU', -2, 9, 39, {sy: 0.279, arc: 5, push: 1.01, dof: 6}),
    K(T('delay', 'অনুভূতি'), bench, 'CU', 6, 6, 41,
      {...land(0.84, 0.54), sy: 0.176, arc: -5, push: 1.038, dof: 10})]},
  {name: 'miss', why: 'Replay the separation close enough to see the ring expire before contact.', keys: [
    K(R.miss, 'prop:pair', 'CU', 7, 11, 40, {sy: 0.26, arc: -4, push: 1.017, dof: 5}),
    K(T('miss', 'prediction'), 'prop:pad', 'CU', -11, 5, 36,
      {...land(1.14), sy: 0.278, arc: 5, push: 1.016, dof: 6})]},
  {name: 'callback', why: 'Repeat the first pose, reveal the friend and land on his eyes on অবাক.', keys: [
    opening(R.callback),
    K(T('callback', 'স্পর্শ'), 'youngman', 'CU', 3, 3, 40,
      {...land(0.81), arc: 3, push: 1.017}),
    K(T('callback', 'brain-এর'), both, 'CU', -3, 5, 42,
      {...land(0.91, 0.6), sy: 0.288, arc: -4, push: 1.01}),
    K(T('callback', 'অবাক'), 'youngman', 'CU', -4, 1, 38,
      {...land(0.58, 0.268), sx: 0.053, sy: -0.039, arc: 3, push: 1.057})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
