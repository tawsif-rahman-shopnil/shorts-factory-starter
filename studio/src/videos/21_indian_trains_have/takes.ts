import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, T} from '../../engine/core/clock';
import {gap, jointY, station, tagY, tagZ, xHeight, xRadius} from './layout';
import {clearance} from './stage';

const [px, py, pz] = station;
// Flat boxes face the camera on the painted surface. The board and lens
// project farther from the wall than the paint.
export const PROPS: Props = {
  stationX: [[px - 0.02, py + xHeight, pz], [0.025, xRadius, xRadius]],
  stationEnd: [[px - 0.09, py + 2.37, pz], [0.14, 1.39, 1.44]],
  blank: [[px - 0.02, py + xHeight, pz], [0.025, 0.96, 1.12]],
  cross: [[-0.02, xHeight, 0], [0.025, xRadius, xRadius]],
  panel: [[-0.09, 2.37, 0], [0.14, 1.39, 1.44]],
  lv: [[-0.113, tagY, tagZ], [0.054, 0.32, 0.32]],
  lens: [[-0.18, tagY, -tagZ], [0.064, 0.23, 0.23]],
  coupling: [[-gap / 2, jointY, 0.03], [0.65, 0.23, 0.32]],
};
const travel = (duration: number) => ({move: 'arc' as const, lead: duration, dur: duration});
const pass = (at: number) => K(at, 'prop:stationEnd', 'WS', -67, 4, 39,
  {sx: -0.21, sy: 0.42, arc: -2, push: 1.015, settle: [0.025, 0.4], dof: 7});
const stationRails = 'pos:' + [px + 4, 0.9, pz, 2.07].join(',');
const stopLine = ['pos:-2,2.15,0.12,1.8', 'pos:' + [clearance + 2, 2.15, 0.66, 1.85].join(',')];

export const TAKES: Take[] = [
  {name: 'hook', why: 'Ride the rear bogie, then rise into the two strokes.', keys: [
    K(R.hook, 'prop:stationEnd', 'MS', -76, 5, 44, {sy: 0.22, arc: -6, push: 1.06}),
    K(T('hook', 'হলুদ'), 'prop:stationX', 'CU', -88, 1, 39, {...travel(1.26), sy: 0.16, arc: -1, push: 1.012})]},
  {name: 'white', why: 'Match the size of the X and slide round the maroon coach.', keys: [
    K(R.white, 'prop:stationX', 'CU', -89, 1, 39, {sy: 0.16, arc: 5, settle: [0, 0.1], push: 0.985}),
    K(T('white', 'জন্য'), 'prop:stationEnd', 'MCU', -73, 6, 43, {...travel(1.25), sy: 0.12, arc: 6, push: 0.975})]},
  {name: 'passenger', why: 'The window frames a single face as the passenger looks up.', keys: [
    K(R.passenger, 'gramin2', 'MS', -8, 2, 40, {arc: 5, sy: -0.22, settle: [0.21, 0.66], push: 1}),
    K(T('passenger', 'প্রাণ'), 'gramin2', 'MCU', 1, 0, 42, {...travel(0.73), sy: -0.16, arc: 6, push: 1.023})]},
  {name: 'question', why: 'The windows clear behind her. Hold the lifted eyebrow.', keys: [
    K(R.question, 'gramin3', 'FS', -22, 5, 40, {arc: 13, sx: -0.12, sy: -0.02, push: 1.028, dof: 7}),
    K(T('question', 'ভেবেছেন'), 'gramin3', 'MS', -6, 3, 39, {...travel(1.02), arc: 3, sx: -0.11, sy: -0.16}),
    K(T('question', 'কেন'), 'gramin3', 'MCU', 0, 1, 38, {...travel(0.56), arc: 5, sy: -0.1, sx: -0.09, push: 1.04})]},
  {name: 'last', why: 'The yellow mark belongs at the very end of the line of windows.', keys: [
    K(R.last, 'prop:cross', 'CU', -89, 0, 39, {sy: 0.16, arc: 1, push: 1.008}),
    K(T('last', 'coach'), 'pos:0,2.2,0,2.6', 'MS', -79, 18, 47,
      {...travel(1.68), sx: -0.26, sy: 0.075, crane: 5, arc: -3, push: 0.952, dof: 4})]},
  {name: 'running', why: 'An overhead view of the whole curve descends to the middle pair.', keys: [
    K(R.running, ['pos:-20,1.9,2.4,2.8', 'pos:38,2,4.7,2.8'], 'MS', -69, 47, 72,
      {arc: 2, sy: 0.26, push: 1.035, dof: 2}),
    K(T('running', 'ছুটছে'), 'pos:0,2,0,5.6', 'MS', -51, 23, 43,
      {...travel(1.48), sy: 0.18, arc: 10, crane: -6, push: 1.072, dof: 5})]},
  {name: 'split', why: 'A side view keeps both knuckles above the caption as daylight appears.', keys: [
    K(R.split, 'prop:coupling', 'WS', 2.3, 4, 41, {sy: 0.42, arc: -1, push: 1.065}),
    K(T('split', 'coupling'), 'prop:coupling', 'MS', 0, 3, 37, {...travel(0.77), sy: 0.21, arc: 0, push: 1.015}),
    K(T('split', 'গেল'), 'prop:coupling', 'WS', 1, 4, 40, {move: 'arc', lead: 0.12, dur: 1.26, sy: 0.42, arc: 1, push: 0.865})]},
  {name: 'front', why: 'Follow the bare end of the front section beyond the isolated tree.', keys: [
    K(R.front, 'pos:0,2.12,0,2.6', 'MS', -33, 15, 43, {sy: 0.21, arc: -7, push: 1.014, dof: 6}),
    K(T('front', 'গেল'), 'prop:panel', 'MS', -57, 9, 41, {...travel(1.08), arc: -12, sy: 0.22, sx: -0.08, push: 1.02, dof: 8})]},
  {name: 'rear', why: 'Travel from the leading end of the coasting pair to the original yellow X.', keys: [
    K(R.rear, 'pos:13,2,0.3,5', 'MS', -35, 21, 44, {sy: 0.2, arc: -6, push: 0.98, dof: 5}),
    K(T('rear', 'থেকে'), 'pos:1,2.3,0,2.47', 'MS', -68, 13, 45,
      {...travel(1.95), sy: 0.19, sx: -0.18, arc: -5, crane: -3, push: 1.05, dof: 6})]},
  {name: 'driver', why: 'Hold a quiet profile with the passing fields through the windscreen.', keys: [
    K(R.driver, 'gramin1', 'MS', -36, 4, 42, {sx: -0.31, sy: -0.19, arc: 6, push: 1.016, settle: [0.19, 0.78], dof: 6}),
    K(T('driver', 'টেরই'), 'gramin1', 'MCU', -23, 2, 42, {...travel(1.16), sx: -0.22, sy: -0.12, arc: 5, push: 1.018, dof: 9})]},
  {name: 'watch', why: 'Keep the yellow post beside the worker until his eyes follow the last window.', keys: [
    K(R.watch, 'babu', 'FS', 6, 5, 42, {sx: -0.2, sy: -0.02, arc: -9, push: 1.025, dof: 5}),
    K(T('watch', 'staff'), 'babu', 'MS', -9, 3, 40, {...travel(1.14), sx: -0.18, sy: -0.17, arc: -6, push: 1.02, dof: 8}),
    K(T('watch', 'শেষটা'), 'babu', 'MS', -29, 1, 41, {...travel(1.14), sx: -0.27, sy: -0.15, arc: -8, push: 1.038, dof: 5})]},
  {name: 'marked', why: 'Keep the yellow post on the right as the marked coach clears it.', keys: [
    pass(R.marked),
    K(T('marked', 'পড়ল'), 'prop:stationEnd', 'WS', -70, 4, 39, {...travel(0.76), sx: -0.12, sy: 0.42, arc: -4, push: 1.032, dof: 6})]},
  {name: 'clear', why: 'The tail recedes and the empty rails take over the lower frame.', keys: [
    K(R.clear, stationRails, 'MS', -81, 5, 43, {sy: 0.22, arc: -2, push: 0.97, dof: 4}),
    K(T('clear', 'পার'), stationRails, 'WS', -86, 11, 43, {...travel(1.39), sy: 0.4, arc: -1, crane: 3, push: 0.962, dof: 4})]},
  {name: 'missing', why: 'Replay the same pass, then push into the space where the X should be.', keys: [
    pass(R.missing),
    K(T('missing', 'Alert'), 'prop:blank', 'MCU', -82, 2, 40, {...travel(0.7), sy: 0.12, arc: -7, push: 1.033})]},
  {name: 'stranded', why: 'Reveal exactly two coaches and the same tree beside them.', keys: [
    K(R.stranded, 'prop:cross', 'MCU', -80, 4, 42, {sy: 0.13, arc: 3, push: 0.97}),
    K(T('stranded', 'রয়ে'), ['pos:0,1.9,0,1.7', 'pos:19.4,1.9,0.8,1.7'], 'MS', -68, 32, 47,
      {...travel(1.51), arc: -5, sy: 0.2, crane: 5, push: 0.977, dof: 3})]},
  {name: 'stop', why: 'Track the orange nose. Rise to show the clear rails between the trains.', keys: [
    K(R.stop, 'pos:-1.2,2.12,0,2.25', 'MCU', 54, 10, 44, {sy: 0.13, arc: -9, sx: 0.08, push: 1.015, dof: 5}),
    K(T('stop', 'হয়'), 'pos:-0.4,1.86,0,2.45', 'MS', 27, 18, 44, {...travel(1.06), sy: 0.18, arc: -6, sx: -0.2, push: 0.965, dof: 5}),
    K(T('stop', 'ধাক্কা'), stopLine, 'MS', -51, 47, 47, {...travel(1.5), sy: 0.23, arc: -6, crane: 6, push: 1.018, dof: 2})]},
  {name: 'letters', why: 'Slide down the right stroke to the circular LV board.', keys: [
    K(R.letters, 'prop:cross', 'MCU', -85, 3, 39, {sy: 0.1, arc: 3, push: 1.024}),
    K(T('letters', 'LV'), 'prop:lv', 'MCU', -83, -3, 38, {...travel(1.24), sy: 0.15, arc: -3, push: 1.027})]},
  {name: 'vehicle', why: 'Pull back from the letters to their place beside the X.', keys: [
    K(R.vehicle, 'prop:lv', 'MS', -96, 2, 39, {sy: 0.21, arc: 3, push: 0.977}),
    K(T('vehicle', 'Last'), 'prop:panel', 'MCU', -88, 4, 41, {...travel(1.34), sy: 0.15, arc: 6, crane: 2, push: 0.98, dof: 9})]},
  {name: 'lamp', why: 'Cut to night and move in on the two local pulses of red.', keys: [
    K(R.lamp, 'prop:panel', 'MCU', -88, 4, 41, {sy: 0.15, arc: -4, push: 1.03}),
    K(T('lamp', 'আলো'), 'prop:lens', 'MS', -95, -2, 40, {...travel(1.62), sy: 0.21, arc: 9, push: 1.035})]},
  {name: 'guard', why: 'Echo the opening. Let the red point lead the eye to the long arc of lit windows.', keys: [
    K(R.guard, 'prop:panel', 'CU', -86, 3, 41, {sy: 0.15, arc: 4, push: 1.02}),
    K(T('guard', 'চুপচাপ'), 'pos:0,2.2,0,2.2', 'MS', -77, 14, 43, {...travel(1.26), sx: -0.24, sy: 0.12, arc: -2, push: 0.98, dof: 5}),
    K(T('guard', 'পুরো'), 'pos:3,2.25,0,3.1', 'WS', -82, 25, 47,
      {...travel(1.72), sx: -0.26, sy: 0.31, arc: -3, crane: 3, push: 0.979, dof: 2})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
