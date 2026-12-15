import {K, type Take, type Kick, type Whip, type Flash, type Props, type Setup} from '../../engine/camera/takes_api';
import {T, type V3} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {bankSun, bankX, blooms, frogX, modelY, modelZ, page, rise, tokens, waterX, windowSun} from './layout';

// Half-extents of the illustrations, including the raised pieces on each spread.
const pond = (x: number, y: number, z: number): V3 => [bankX + x, y, z];
const model = (lift: number, u: number, v: number): V3 => {
  const a = 1.17 - 0.62 * lift;
  return [u, modelY - rise * (1 - lift) + v * Math.cos(a) + 0.04 * Math.sin(a),
    modelZ - v * Math.sin(a) + 0.04 * Math.cos(a)];
};
export const PROPS: Props = {
  window: [windowSun, [0.327, 0.29, 0.038]],
  silhouette: [windowSun, [0.225, 0.218, 0.03]],
  fever: [page(0, 0.048, 0.06), [0.527, 0.061, 0.373]],
  mercury: [page(0, -0.061, 0.083), [0.445, 0.072, 0.23]],
  calendar: [[0, 0.973, -0.327], [0.227, 0.18, 0.047]],
  people: [[0, 0.878, 0.005], [0.553, 0.19, 0.35]],
  pondPage: [page(0, 0.041, 0.229), [0.365, 0.013, 0.361]],
  striped: [page(0, 0.055, 0.045), [0.106, 0.02, 0.107]],
  catalogue: [page(0, 0.055, 0.043), [0.492, 0.045, 0.323]],
  selection: [page(0, 0.055, 0.109), [0.321, 0.046, 0.255]],
  lens: [page(0, 0.055, 0.122), [0.225, 0.033, 0.225]],
  guide: [page(0, 0, 0.078), [0.732, 0.078, 0.484]],
  slots: [page(0, -0.052, 0.075), [0.578, 0.075, 0.355]],
  lowFever: [page(0, -0.303, 0.082), [0.48, 0.08, 0.13]],
  larva: [[waterX - 0.046, 1.736, 0], [0.227, 0.18, 0.048]],
  fish: [[waterX - 0.147, 1.535, 0.055], [0.388, 0.274, 0.059]],
  flight: [pond(-0.154, 1.475, 0.045), [0.485, 0.305, 0.07]],
  hunt: [pond(0, 1.028, 0.047), [0.388, 0.302, 0.078]],
  pad: [pond(frogX, 0.873, 0.039), [0.242, 0.184, 0.072]],
  nectar: [pond(blooms[0][0] - 0.06, blooms[0][1] + 0.072, 0.074), [0.263, 0.226, 0.069]],
  flowers: [pond(1.031, 1.226, 0.063), [0.548, 0.382, 0.083]],
  stigma: [pond(blooms[1][0] - 0.036, blooms[1][1] + 0.052, 0.086), [0.188, 0.177, 0.067]],
  cutout: [model(0, ...tokens[2]), [0.097, 0.07, 0.093]],
  flatWeb: [model(0, 0, 0), [0.414, 0.117, 0.218]],
  web: [model(1, 0, 0), [0.414, 0.218, 0.16]],
  socket: [model(1, -0.009, 0.014), [0.31, 0.141, 0.096]],
  sketch: [[-0.165, 0.777, -0.47], [0.229, 0.12, 0.066]],
  clearing: [pond(-0.049, 1.144, 0.03), [0.548, 0.487, 0.097]],
  sunshine: [bankSun, [0.435, 0.32, 0.053]],
};
const land = (dur: number): Partial<Setup> => ({move: 'arc', lead: dur, dur});
const close = {sy: 0.134, push: 1.028, dof: 9};
// Frame all three rows with the calendar, including the space the front row folds into.
const calendar = (at: number) => K(at, ['prop:calendar', 'prop:people'], 'CU', -4, 30, 36,
  {...close, sy: 0.07, arc: 4, push: 1.014});
const rows = (at: number, dur: number) => K(at, 'prop:people', 'MCU', 2, 49, 37,
  {...land(dur), sy: 0.11, arc: 4, push: 1.017, dof: 8});
export const TAKES: Take[] = [
  {name: 'dawn', why: 'Leave the morning disc in place when the insect vanishes.', keys: [
    K(R.dawn, 'prop:window', 'MS', -1, 0, 31, {...close, arc: 1, push: 1.054}),
    K(T('dawn', 'মশা'), 'prop:silhouette', 'CU', 0, 0, 30, {...land(0.87), ...close, arc: 0.6, dof: 6}),
  ]},
  {name: 'miss', why: 'Follow the poised palm back to the observer, then include the guide.', keys: [
    K(R.miss, 'arms:youngwoman', 'MS', -5, 5, 36, {sy: 0.15, arc: 5, push: 1.038}),
    K(T('miss', 'মিস'), 'youngwoman', 'MCU', 2, 7, 35, {...land(0.66), sx: -0.14, arc: 3, push: 1.03}),
    K(T('miss', 'fact'), ['youngwoman', 'prop:sketch'], 'MS', 7, 19, 35,
      {...land(0.84), sy: 0.2, arc: -4, push: 1.025, dof: 10}),
  ]},
  {name: 'spread', why: 'Follow the two printed paths down to the fever tabs.', keys: [
    K(R.spread, 'prop:fever', 'MCU', -8, 67, 36, {...close, arc: 6}),
    K(T('spread', 'dengue-সহ'), 'prop:mercury', 'CU', 3, 56, 35, {...land(0.9), ...close, arc: 4}),
  ]},
  {name: 'loss', why: 'Let the calendar turn, pull out to see the folding wave.', keys: [
    calendar(R.loss), rows(T('loss', 'মানুষ'), 0.91),
  ]},
  {name: 'species', why: 'The single specimen opens into a collection that exceeds the frame.', keys: [
    K(R.species, 'prop:striped', 'MCU', 1, 84, 32, {...close, arc: 0.8}),
    K(T('species', '3,000-এরও'), 'prop:catalogue', 'CU', -4, 71, 38,
      {...close, move: 'arc', lead: 0.14, dur: 0.99, arc: 6, push: 0.959}),
  ]},
  {name: 'few', why: 'Move with the rim as it settles over the cluster.', keys: [
    K(R.few, 'prop:catalogue', 'MCU', 5, 77, 37, {...close, arc: -3}),
    K(T('few', 'কয়েকটাই'), 'prop:selection', 'CU', -2, 82, 34, {...close, ...land(0.86), arc: 4}),
  ]},
  {name: 'female', why: 'The lens frames the point of contact and the sex mark before the reveal.', keys: [
    K(R.female, 'prop:lens', 'CU', 0, 84, 34, {...close, arc: -3}),
    K(T('female', 'এবার'), 'prop:guide', 'CU', -5, 70, 37,
      {...close, move: 'arc', lead: 0.06, dur: 0.96, arc: 4, push: 0.985}),
  ]},
  {name: 'gone', why: 'Travel from the empty slits to the surviving red tabs.', keys: [
    K(R.gone, 'prop:slots', 'MCU', 5, 67, 37, {...close, arc: -5, push: 1.045}),
    K(T('gone', 'রোগ'), 'prop:lowFever', 'CU', -4, 49, 34, {...land(0.98), ...close, arc: 5}),
  ]},
  {name: 'lives', why: 'Repeat the calendar reveal. The rows remain up as the water page turns.', keys: [
    calendar(R.lives), rows(T('lives', 'বাঁচতে'), 0.81),
    K(T('lives', 'দিকটা'), 'prop:pondPage', 'CU', 0, 84, 36,
      {...close, move: 'arc', lead: 0.01, dur: 0.86, arc: 0.5, push: 1.06}),
  ]},
  {name: 'larvae', why: 'Track just under the surface, opening to the approaching fish.', keys: [
    K(R.larvae, 'prop:larva', 'MS', 2, 0, 34, {...close, arc: -3}),
    K(T('larvae', 'মাছ'), 'prop:fish', 'MCU', -4, 0, 34,
      {...close, move: 'arc', lead: 0.26, dur: 0.8, arc: 6, push: 1.048}),
  ]},
  {name: 'predators', why: 'Descend from the bat and bird to the frog and its target.', keys: [
    K(R.predators, 'prop:flight', 'MCU', 1, 1, 37, {...close, sy: 0.318, arc: -1.5}),
    K(T('predators', 'ব্যাঙ'), 'prop:hunt', 'MCU', -3, 1, 36,
      {...close, move: 'arc', lead: 0.27, dur: 0.87, arc: 4, push: 1.041}),
  ]},
  {name: 'pollen', why: 'Arc between the blooms and land on the transfer of pollen.', keys: [
    K(R.pollen, 'prop:nectar', 'MCU', -5, 2, 34, {...close, arc: 3}),
    K(T('pollen', 'pollination-এও'), 'prop:flowers', 'CU', 1, 6, 37,
      {...close, move: 'arc', lead: 0.25, dur: 0.8, arc: 3, push: 0.985}),
    K(T('pollen', 'সাহায্য'), 'prop:stigma', 'CU', 7, 1, 33,
      {...close, move: 'arc', lead: 0.58, dur: 0.91, arc: -4, dof: 7}),
  ]},
  {name: 'debate', why: 'Match the coral flower to paper, then pull out to the scientists.', keys: [
    K(R.debate, 'prop:cutout', 'MCU', 2, 62, 35, {...close, sx: -0.127, sy: 0.246, arc: -2, push: 1.005}),
    K(T('debate', 'এ'), 'prop:flatWeb', 'CU', -2, 56, 35,
      {...land(0.62), sy: 0.247, arc: 3, push: 1.01, dof: 9}),
    K(T('debate', 'একমত'), ['expert', 'hdoctor'], 'MCU', -3, 32, 32,
      {move: 'arc', lead: 0.54, dur: 0.68, sy: 0.26, arc: 5, push: 1.03, dof: 9}),
  ]},
  {name: 'outcomes', why: 'Inspect the occupied centre then show the imbalance on the reverse.', keys: [
    K(R.outcomes, 'prop:web', 'MCU', -5, 39, 36, {...close, arc: 3}),
    K(T('outcomes', 'জায়গা'), 'prop:socket', 'MCU', 2, 35, 34, {...close, ...land(0.64), arc: 2}),
    K(T('outcomes', 'কেউ'), 'prop:web', 'MS', 6, 33, 35,
      {...close, ...land(0.7), sx: -0.086, push: 1.013, arc: -4}),
  ]},
  {name: 'rethink', why: 'Hold both the drawing and the observer, then let her look outside.', keys: [
    K(R.rethink, ['youngwoman', 'prop:sketch'], 'MS', 8, 16, 35, {...close, sy: 0.19, arc: -5}),
    K(T('rethink', 'ঘৃণা'), 'youngwoman', 'MCU', -1, 6, 35,
      {...land(0.8), sx: -0.105, sy: -0.045, arc: -5, push: 1.025}),
  ]},
  {name: 'ready', why: 'Ride the frog’s eye-line to the empty disc. Keep the reeds alive.', keys: [
    K(R.ready, 'prop:pad', 'MS', -3, 0, 35, {...close, arc: 3}),
    K(T('ready', 'আমরা'), 'prop:clearing', 'CU', 1, 0, 35,
      {...land(0.92), sy: 0.222, arc: -1, push: 1.01, dof: 8}),
    K(T('ready', 'তৈরি'), 'prop:sunshine', 'CU', 0, 0, 31, {...land(0.92), ...close, sy: 0.363, arc: -0.55, dof: 6}),
  ]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
