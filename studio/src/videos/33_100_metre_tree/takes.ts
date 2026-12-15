import {K, type Props, type Take, type Setup, type Kick, type Flash, type Whip} from '../../engine/camera/takes_api';
import {FPS} from '../../engine/core/clock';
import {SHOT_REAL as cut} from './timeline';
import {TRUNK, LEAF, TUBE, SKY, SURFACE, WATER, STRAW, LOW, forkX, forkY,
  poreX, poreY, STEP, w, type Beat} from './layout';

// Section coordinates are relative to the base of the tree or the contact point at the pore.
const wood = (x: number, y: number, rx: number, ry: number): Props[string] =>
  [[TRUNK+x, y, 0.065], [rx, ry, 0.16]];
const leaf = (x: number, y: number, rx: number, ry: number, dz = 0.25): Props[string] =>
  [[LEAF+x, SURFACE+y, 0.035], [rx, ry, dz]];
const vessel = (x: number, y: number, rx: number, ry: number, depth = 0.23): Props[string] =>
  [[TUBE+x, SURFACE+y, 0.04], [rx, ry, depth]];

export const PROPS: Props = {
  buttress: [[0, 3.45, 0.43], [0.58, 0.64, 0.21]],
  limbs: [[0, 5.48, 0.19], [0.91, 1.16, 0.38]],
  crown: [[0.16, 10.84, 0.08], [1.15, 1.13, 0.54]],
  skyline: [[1.41, 10, 0.06], [3.14, 1.86, 0.7]],
  comparison: [[1.17, 6.46, 0.12], [3.55, 5.32, 0.94]],

  bark: wood(0, 5.28, 2.12, 1.22),
  heart: wood(-0.67, 5.43, 1.15, 0.89),
  symbols: wood(0, 5.43, 1.86, 0.86),
  spring: wood(-1.07, 1.86, 0.98, 0.69),
  root: wood(-0.49, 2.2, 1.08, 0.98),
  twig: wood(0.46, 8.63, 1.13, 0.94),
  blade: wood(forkX+0.016, forkY, 0.99, 0.65),
  vein: wood(forkX, forkY, 0.63, 0.42),
  fibre: wood(0, 5.32, 0.57, 1.19),
  whole: wood(0.13, 5.61, 2.18, 4.35),
  breeze: wood(forkX+0.04, forkY+0.14, 1.18, 0.92),

  underside: leaf(0, 0, 2.59, 1.7, 0.08),
  rib: leaf(-0.16, 0.35, 2.08, 1.27, 0.09),
  field: leaf(poreX, poreY-SURFACE, 0.89, 0.58, 0.047),
  pore: leaf(poreX, poreY-SURFACE, 0.255, 0.27, 0.032),
  opening: leaf(0, 0.11, 1.13, 0.9),
  rim: leaf(0, 0.14, 0.69, 0.52),
  air: leaf(0.18, 0.92, 0.94, 1.03),
  wet: leaf(0, -0.13, 0.62, 0.53),
  surface: leaf(0, 0, 0.44, 0.34),
  next: leaf(0, -STEP, 0.442, 0.36),
  supply: leaf(0, -0.93, 1.32, 1.85),
  lift: leaf(0, -0.59, 1.02, 1.34),

  marked: vessel(0, 0, 0.44, 0.34),
  pair: vessel(0.01, 0.39, 0.57, 0.54),
  grip: vessel(0, 0.735, 0.39, 0.43),
  chain: vessel(-0.15, -0.49, 1.53, 2.27),
  hair: vessel(-2.39, -0.05, 1.65, 1.79, 0.38),
  thin: vessel(-1.43, 0.21, 1.11, 1.24, 0.38),
  bundle: vessel(0.22, 0.56, 1.42, 1.52),
  channel: vessel(0, 0.14, 0.414, 0.61),
  inside: vessel(0, 0.34, 0.26, 0.39),

  straw: [[SKY, WATER+LOW, 0.08], [0.79, 0.99, 0.27]],
  rows: [[SKY, WATER+STRAW/2, 0], [3.32, 2.54, 0.49]],
  rising: [[SKY, WATER+2.22, 0], [1.82, 2.09, 0.42]],
  tips: [[SKY, WATER+STRAW-0.59, 0], [1.49, 1.2, 0.41]],
};

const on = (beat: Beat, word: string, offset = 0) => (w(beat, word) + offset) / FPS;
const travel = (frames: number, move: Setup['move'] = 'arc') =>
  ({lead: frames / FPS, dur: frames / FPS, move});

export const TAKES: Take[] = [
  {name: 'height', why: 'Climb from between the roots. Clear the treetop, find the roof, then compare both at their common soil line.', keys: [
    K(cut.height, 'prop:buttress', 'CU', -6, -49, 51, {sy:-0.14, arc:4, crane:4, push:0.99, dof:9}),
    K(on('height','উঁচু',4), 'prop:limbs', 'CU', 4,-43, 54, {...travel(26), sy:-0.09, arc:4, push:0.985, dof:8}),
    K(on('height','metre-এরও',-3), 'prop:crown', 'CU', 9,-5, 42, {...travel(33), sy:0.042, arc:-6, push:0.993, dof:8}),
    K(on('height','লম্বা'), 'prop:skyline', 'CU', 2, 3, 39, {...travel(31), sy:0.068, arc:-3, push:0.977, dof:7}),
    K(on('height','বাড়ির'), 'prop:comparison', 'FS', -4, 1, 37, {...travel(34,'dolly'), sy:0.105, arc:3, push:1.014, dof:6}),
  ]},
  {name:'nopump', why:'Go into the cut wood, then make room for the second crossed outline on the far side.', keys:[
    K(cut.nopump, 'prop:bark', 'CU', -8, 3, 37, {sy:0.12, arc:0, push:1, dof:11}),
    K(on('nopump','heart',4), 'prop:heart', 'CU', -3, 0, 36, {...travel(24), sy:0.115, arc:4, push:1.026, dof:9}),
    K(on('nopump','pump',4), 'prop:symbols', 'CU', 5, 2, 38, {...travel(31), sy:0.13, arc:3, push:1.014, dof:10}),
  ]},
  {name:'route', why:'Track one trace from the damp root through the exposed grain into the gold fork.', keys:[
    K(cut.route, 'prop:spring', 'CU', -6, 4, 38, {sy:0.11, arc:3, push:1.021, dof:9}),
    K(on('route','জল',-5), 'prop:root', 'CU', -1, 2, 39, {...travel(18), sy:0.105, arc:1, push:1, dof:9}),
    K(on('route','মগডালের',6), 'prop:twig', 'CU', 2,-3, 39, {...travel(52,'dolly'), sy:0.1, arc:1, push:1, dof:9}),
    K(on('route','পাতায়',6), 'prop:blade', 'CU', 5, 0, 37, {...travel(17), sy:0.096, arc:2, push:1.011, dof:8}),
    K(on('route','কীভাবে',12), 'prop:vein', 'CU', 12, 5, 34, {...travel(26), sy:0.127, arc:4, push:1.045, dof:8}),
  ]},
  {name:'pores', why:'Match the fork. Swing under the blade and close in on one slit as the pattern comes into focus.', keys:[
    K(cut.pores, 'prop:underside', 'CU', 16, 5, 36, {sy:0.12, arc:0, push:1, dof:12}),
    K(on('pores','পাতায়',4), 'prop:rib', 'CU', -12,-19, 40, {...travel(33), sy:0.098, arc:-5, crane:4, push:1.032, dof:10}),
    K(on('pores','লাখো',4), 'prop:field', 'CU', -7,-9, 36, {...travel(37), sy:0.11, arc:5, push:1.027, dof:9}),
    K(on('pores','ছিদ্র',4), 'prop:pore', 'CU', 4,-1, 33, {...travel(33), sy:0.124, arc:6, push:1.024, dof:6}),
  ]},
  {name:'vapour', why:'Profile the two lips and rise with the mist as it clears the lit edge.', keys:[
    K(cut.vapour, 'prop:opening', 'CU', 9, 5, 39, {sy:0.088, arc:-1, push:1.005, dof:10}),
    K(on('vapour','দিয়ে',5), 'prop:rim', 'CU', -4, 3, 35, {...travel(26), sy:0.045, arc:-2, push:1.015, dof:7}),
    K(on('vapour','যায়',5), 'prop:air', 'CU', 5,-4, 37, {...travel(37), sy:0.021, arc:4, crane:-3, push:0.967, dof:9}),
  ]},
  {name:'replace', why:'Watch the surface bead leave. Dip to the next bead, then track it back to the same edge.', keys:[
    K(cut.replace, 'prop:wet', 'CU', -6, 4, 35, {sy:0.097, arc:0, push:1, dof:6}),
    K(on('replace','অণু',5), 'prop:surface', 'CU', 2, 1, 33, {...travel(21), sy:0.055, arc:3, push:1.022, dof:6}),
    K(on('replace','নিচের',8), 'prop:next', 'CU', 6, -1, 34, {...travel(27,'dolly'), sy:0.11, arc:-7, push:1.018, dof:6}),
    K(on('replace','আসে',12), 'prop:surface', 'CU', -2, 1, 34, {...travel(28,'dolly'), sy:0.115, arc:-3, push:1.012, dof:6}),
  ]},
  {name:'cohesion', why:'Match the ink rim, follow the contact between neighbours and reveal the bend behind them.', keys:[
    K(cut.cohesion, 'prop:marked', 'CU', -5, 1, 34, {sy:0.115, arc:5, push:1.018, dof:6}),
    K(on('cohesion','শক্ত'), 'prop:pair', 'CU', 7, 4, 38, {...travel(38), sy:0.09, arc:4, push:1.02, dof:7}),
    K(on('cohesion','ধরে',5), 'prop:grip', 'CU', 2,-3, 34, {...travel(23), sy:0.047, arc:-4, push:1.023, dof:5}),
    K(on('cohesion','শিকলের',13), 'prop:chain', 'CU', -9, 4, 37, {...travel(31), sy:0.039, arc:-4, push:0.967, dof:8}),
  ]},
  {name:'vessels', why:'Back at tree scale, keep both ends inside the frame while the glint runs the full length.', keys:[
    K(cut.vessels, 'prop:fibre', 'CU', 4, 0, 36, {sy:0.122, arc:0, push:1, dof:8}),
    K(on('vessels','শিকড়',-1), 'prop:whole', 'FS', -4, 1, 38, {...travel(30), sy:0.089, arc:9, push:1.022, dof:7}),
  ]},
  {name:'column', why:'Compare the hair and adjacent vessels at a common scale before entering the central channel.', keys:[
    K(cut.column, 'prop:hair', 'CU', -9, 6, 38, {sy:0.089, arc:0, push:1, dof:7}),
    K(on('column','সরু',5), 'prop:thin', 'CU', -3, 3, 37, {...travel(25), sy:0.12, arc:3, push:1.021, dof:8}),
    K(on('column','নল',6), 'prop:bundle', 'CU', 7, 6, 40, {...travel(31,'dolly'), sy:0.1, arc:4, push:0.992, dof:8}),
    K(on('column','জলের',7), 'prop:channel', 'CU', 2, 2, 35, {...travel(34), sy:0.11, arc:-2, push:1.03, dof:6}),
    K(on('column','শিকল',4), 'prop:inside', 'CU', -5,-3, 33, {...travel(25), sy:0.076, arc:-5, push:1.022, dof:5}),
  ]},
  {name:'pull', why:'Keep the vein fixed beside the chain, then tilt up with the whole column.', keys:[
    K(cut.pull, 'prop:opening', 'CU', -7, 5, 37, {sy:0.11, arc:0, push:1, dof:8}),
    K(on('pull','জল'), 'prop:rim', 'CU', 2, 1, 35, {...travel(29), sy:0.03, arc:3, push:1.025, dof:7}),
    K(on('pull','শিকলটা',7), 'prop:supply', 'CU', 6, 2, 38, {...travel(27), sy:0.051, arc:-3, push:1.008, dof:8}),
    K(on('pull','উঠছে',10), 'prop:lift', 'CU', -5,-3, 36, {...travel(37), sy:0.05, arc:-2, push:1.01, dof:7}),
  ]},
  {name:'straws', why:'Open out from one cut straw to the ranks across the water and tilt into the sky with the rising meniscus.', keys:[
    K(cut.straws, 'prop:straw', 'CU', 6, 9, 40, {sy:0.1, arc:2, push:0.989, dof:13}),
    K(on('straws','straw',9), 'prop:rows', 'CU', -12, 15, 43, {...travel(32), sy:0.07, arc:9, crane:-3, push:1.018, dof:12}),
    K(on('straws','যেন',-3), 'prop:rising', 'CU', 2, 1, 41, {...travel(29), sy:0.045, arc:2, push:1.018, dof:13}),
    K(on('straws','নিচ্ছে',17), 'prop:tips', 'CU', 6,-12, 40, {...travel(43), sy:0.03, arc:3, crane:-4, push:1.02, dof:14}),
  ]},
  {name:'canopy', why:'Repeat the still root, climb the cyan line and stay with the leaf until the wind dies away.', keys:[
    K(cut.canopy, 'prop:spring', 'CU', 5, 3, 37, {sy:0.114, arc:-7, push:1.052, dof:8}),
    K(on('canopy','রোদ',2), 'prop:breeze', 'CU', -4, 0, 40, {...travel(30,'pullpush'), bump:0.57, sy:0.063, arc:3, push:1.01, dof:9}),
    K(on('canopy','তাকে'), 'prop:blade', 'CU', 4,-3, 36, {...travel(28), sy:0.056, arc:5, crane:3, push:1.035, dof:9}),
  ]},
];
export const KICKS: Kick[] = [];
export const FLASHES: Flash[] = [];
export const WHIPS: Whip[] = [];
