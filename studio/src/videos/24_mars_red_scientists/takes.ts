import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, T} from '../../engine/core/clock';
import {ART, DISH, LEFT, PAGE, PIT, PLANET, PLATE, STUDY, STUDY_Z, lab, screen} from './layout';

// Bounds of the individual illustrations, including the relief above the paper.
type Box = Props[string];
const page = (x: number, z: number, rx: number, rz: number, y = PAGE, h = 0.009): Box =>
  [[x, y + h, z], [rx, h, rz]];
const model = (x: number, z: number, rx: number, rz: number, h = 0.012): Box =>
  page(PLATE + x, z, rx, rz, ART, h);
const display = (x: number, down: number, rx: number, ry: number): Box =>
  [screen(x, down), [rx, ry, 0.012 + ry * Math.sin(0.12)]];
const pitX = PLANET.r * PIT.x / 1000, pitZ = (PLANET.z + PLANET.r * PIT.z) / 1000;

export const PROPS: Props = {
  pit: page(pitX, pitZ, 0.133, 0.125),
  world: page(0, -0.15, 0.475, 0.448),
  pigment: page(0.203, 0.445, 0.239, 0.115),
  date: page(STUDY + 0.012, -0.187, 0.542, 0.601, STUDY_Z),
  inset: page(STUDY + 0.008, 0.067, 0.505, 0.366, STUDY_Z),
  print: model(0, -0.04, 0.512, 0.514, 0.068),
  dust: model(0, -0.04, 0.26, 0.205, 0.065),
  metal: model(-0.036, -0.091, 0.386, 0.369, 0.083),
  oxidation: model(0, -0.008, 0.426, 0.424, 0.089),
  coating: model(0.029, 0.029, 0.349, 0.371, 0.089),
  oldPage: page(LEFT, -0.138, 0.543, 0.652),
  hematite: page(LEFT + 0.036, -0.038, 0.393, 0.342),
  residue: page(LEFT + 0.033, 0.033, 0.345, 0.313, PAGE, 0.021),
  dryDiagram: model(-0.042, -0.073, 0.55, 0.437, 0.039),
  noWater: model(-0.026, -0.145, 0.487, 0.277, 0.035),
  timeMarks: model(0.039, 0.093, 0.531, 0.23, 0.041),
  craft: display(-0.012, -0.054, 0.38, 0.209),
  trace: display(0, 0.138, 0.345, 0.127),
  dish: [lab(0, 0.647, DISH), [0.266, 0.075, 0.266]],
  simulant: [lab(0, 0.665, DISH), [0.241, 0.053, 0.232]],
  swatch: display(-0.094, -0.064, 0.175, 0.167),
  doubt: display(0.007, -0.064, 0.29, 0.175),
  candidate: display(0, 0.008, 0.357, 0.26),
  cluster: model(-0.012, 0.104, 0.436, 0.313, 0.055),
  cold: model(-0.035, -0.007, 0.541, 0.429, 0.062),
  surface: model(-0.021, -0.025, 0.47, 0.37, 0.064),
  sediment: model(-0.06, 0.069, 0.222, 0.143, 0.059),
  lake: model(-0.044, 0.009, 0.416, 0.302, 0.087),
  basin: model(0, -0.049, 0.582, 0.509, 0.098),
  duration: model(-0.036, -0.021, 0.468, 0.236),
  limit: model(-0.056, 0.015, 0.475, 0.237),
  extension: model(0, -0.023, 0.566, 0.286),
  pending: model(-0.039, -0.152, 0.543, 0.506),
  mission: model(0, -0.009, 0.561, 0.59),
  vial: model(-0.064, -0.045, 0.536, 0.532),
  earth: model(0.012, -0.022, 0.509, 0.554),
  microscope: model(0.25, 0.174, 0.192, 0.356),
  spread: page(LEFT / 2, -0.036, 1.183, 0.875),
  twins: page(-0.044, -0.209, 0.206, 0.15),
  ripple: model(-0.044, -0.209, 0.206, 0.15),
  return: model(-0.003, -0.135, 0.55, 0.508),
};

// Beat starts and the lab insert follow the voice. Lead moves to arrive on the noun.
const land = (dur: number) => ({move: 'arc' as const, dur, lead: dur});
const paper = {sy: 0.157, arc: 4, push: 1.033, dof: 7};
const globe = (at: number) => K(at, 'prop:world', 'MCU', -3, 72, 37,
  {...paper, ...land(1), arc: 3, push: 1.042});

export const TAKES: Take[] = [
  {name: 'textbook', why: 'The fleck has a rim. Pull through the crease and follow the line into the paint.', keys: [
    K(R.textbook, 'prop:pit', 'CU', -11, 58, 33, {...paper, arc: 8, crane: 7, push: 0.953}),
    globe(T('textbook', 'Mars')),
    K(T('textbook', 'মরচে'), 'prop:pigment', 'MCU', 6, 64, 35, {...paper, ...land(0.88), arc: -4})]},
  {name: 'study', why: 'Read the date, then tip down to the inset in the right margin.', keys: [
    K(R.study, 'prop:date', 'MCU', 6, 63, 39, {...paper, arc: -6, settle: [0.11, 0.64]}),
    K(T('study', 'study'), 'prop:inset', 'CU', -6, 74, 38, {...paper, ...land(0.95), push: 1.023})]},
  {name: 'dust', why: 'Resolve the enlarged print, then single out a broad grain.', keys: [
    K(R.dust, 'prop:print', 'MCU', 6, 77, 39, {...paper, arc: -10, crane: -10, push: 1.068}),
    K(T('dust', 'ধুলোয়'), 'prop:dust', 'CU', -14, 55, 36, {...paper, ...land(0.97), arc: 3})]},
  {name: 'oxide', why: 'Travel around the exposed iron to the oxide and rake the red face.', keys: [
    K(R.oxide, 'prop:metal', 'MCU', -12, 61, 36, {...paper, arc: 8}),
    K(T('oxide', 'oxide'), 'prop:oxidation', 'CU', 5, 76, 38, {...paper, ...land(0.93), push: 1.008}),
    K(T('oxide', 'মরচে'), 'prop:coating', 'MCU', 7, 56, 35, {...paper, ...land(0.81), arc: 4, crane: -6, push: 1.022})]},
  {name: 'hematite', why: 'Run down the old arrow to the name and the crumbly edge.', keys: [
    K(R.hematite, 'prop:oldPage', 'MCU', -7, 72, 39, {...paper, sy: 0.2, arc: 5}),
    K(T('hematite', 'hematite'), 'prop:hematite', 'CU', 4, 71, 36, {...paper, ...land(0.87), sy: 0.21, push: 1.014}),
    K(T('hematite', 'শুকনো'), 'prop:residue', 'MCU', -5, 53, 34, {...paper, ...land(0.86), arc: 8, crane: -8, push: 1.015})]},
  {name: 'dry', why: 'Cross out the drop and pass along successive red deposits.', keys: [
    K(R.dry, 'prop:dryDiagram', 'CU', 4, 68, 37, {...paper, arc: -3, push: 1.009}),
    K(T('dry', 'জল'), 'prop:noWater', 'MCU', -7, 74, 36, {...paper, ...land(0.8), push: 1.009}),
    K(T('dry', 'কোটি', 2), 'prop:timeMarks', 'CU', -3, 56, 39, {...paper, ...land(0.8), arc: 10, crane: 5, push: 1.014})]},
  {name: 'spacecraft', why: 'Hold both researchers in frame through the team introduction.', keys: [
    K(R.spacecraft, ['expert', 'hdoctor'], 'CU', -4, 8, 39, {sy: 0.116, arc: 5, push: 1.028, dof: 10})]},
  {name: 'orbiter', why: 'Cut to the instrument display without passing through either face.', keys: [
    K(T('spacecraft', 'spacecraft-এর'), 'prop:craft', 'CU', -3, 9, 39, {sy: 0.104, arc: 3, push: 1.009, settle: [0.02, 0.4], dof: 6}),
    K(T('spacecraft', 'data'), 'prop:trace', 'CU', 3, 7, 36, {...land(0.9), sy: 0.148, arc: -2, push: 1.012, dof: 6})]},
  {name: 'replica', why: 'Over the porcelain rim, up through the dust, then both curves.', keys: [
    K(R.replica, 'prop:dish', 'CU', 12, 22, 35, {arc: -6, sy: 0.114, crane: 7, push: 1.014, dof: 9}),
    K(T('replica', 'নকল'), 'prop:simulant', 'MCU', -5, 39, 37, {...land(0.68), arc: -4, sy: 0.115, push: 1.024, dof: 8}),
    K(T('replica', 'মিলিয়ে'), ['prop:craft', 'prop:trace', 'prop:dish'], 'MCU', -3, 8, 37, {...land(0.81), lead: 1.22, sy: 0.212, arc: 5, push: 1.016, dof: 8})]},
  {name: 'candidate', why: 'The question sharpens first. Keep it alongside the mineral name.', keys: [
    K(R.candidate, 'prop:swatch', 'MCU', -9, 11, 36, {sy: 0.138, arc: 8, crane: -5, push: 1.05, dof: 6}),
    K(T('candidate', 'সম্ভবত'), 'prop:doubt', 'MCU', 4, 7, 37, {...land(0.94), lead: 1.34, sy: 0.144, arc: -3, push: 1.015, dof: 5}),
    K(T('candidate', 'ferrihydrite-এর'), 'prop:candidate', 'CU', 2, 6, 37, {...land(0.68), sy: 0.154, arc: -5, push: 1.016, dof: 5})]},
  {name: 'coldwater', why: 'Match the rust, pull up to the low thermometer, reveal water over the grains.', keys: [
    K(R.coldwater, 'prop:cluster', 'MCU', 5, 37, 38, {...paper, arc: -5, crane: 3, push: 1.017}),
    K(T('coldwater', 'ঠান্ডা'), 'prop:cold', 'CU', -6, 72, 39, {...paper, ...land(0.83), arc: 4, push: 1.012}),
    K(T('coldwater', 'উপস্থিতিতে'), 'prop:surface', 'MCU', 1, 75, 37, {...paper, ...land(0.6), arc: 4})]},
  {name: 'basin', why: 'Skim the basin floor. Lift to find a broken waterline in the relief.', keys: [
    K(R.basin, 'prop:sediment', 'MCU', -13, 40, 34, {...paper, arc: 13, crane: 4, push: 1.047}),
    K(T('basin', 'হচ্ছিল'), 'prop:lake', 'MCU', 11, 50, 36, {...paper, ...land(0.89), arc: -7, push: 0.981}),
    K(T('basin', 'জল'), 'prop:basin', 'CU', -3, 71, 37, {...paper, ...land(0.84), push: 1.015})]},
  {name: 'longer', why: 'Find the old end stop, then follow the dotted blue extension.', keys: [
    K(R.longer, 'prop:duration', 'MCU', -7, 63, 36, {...paper, arc: 4}),
    K(T('longer', 'তার'), 'prop:limit', 'MCU', -1, 75, 38, {...paper, ...land(0.88), arc: 2}),
    K(T('longer', 'সময়'), 'prop:extension', 'CU', 5, 69, 37, {...paper, ...land(0.79), lead: 0.89, arc: -6, push: 1.018})]},
  {name: 'sample', why: 'From the open question, follow the vial home but leave the slide empty.', keys: [
    K(R.sample, 'prop:pending', 'MCU', -4, 68, 35, {...paper, sy: 0.227, push: 0.967}),
    K(T('sample', 'আসবে'), 'prop:mission', 'MCU', 5, 73, 39, {...paper, ...land(0.94), sy: 0.202, arc: -4}),
    K(T('sample', 'Mars-এর'), 'prop:vial', 'CU', -4, 69, 37, {...paper, ...land(0.64), arc: 2, push: 1.009}),
    K(T('sample', 'পৃথিবীতে'), 'prop:earth', 'MCU', 4, 71, 37, {...paper, ...land(0.61), arc: -2}),
    K(T('sample', 'পরীক্ষা'), 'prop:microscope', 'MCU', -0.8, 56, 37, {...paper, ...land(0.74), sy: 0.168, arc: 0.5, crane: -2, push: 1.004})]},
  {name: 'redpage', why: 'Return to the printed disk, then pick out the same double crater.', keys: [
    K(R.redpage, 'prop:spread', 'CU', -5, 65, 40, {...paper, arc: 6, settle: [0.012, 0.45]}),
    globe(T('redpage', 'লাল')),
    K(T('redpage', 'গল্প'), 'prop:twins', 'CU', 5, 65, 35, {...paper, ...land(0.91), arc: -4, push: 1.025})]},
  {name: 'wetmars', why: 'Pick up the pencilled rim as a ripple. End on the still hypothetical blue glint.', keys: [
    K(R.wetmars, 'prop:ripple', 'CU', 1, 65, 35, {...paper, settle: [-0.062, 0.5], arc: -6, push: 0.968}),
    K(T('wetmars', 'Mars-এর'), 'prop:return', 'CU', -3, 76, 37, {...paper, ...land(1), lead: 1.43, arc: 4, push: 0.984})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
