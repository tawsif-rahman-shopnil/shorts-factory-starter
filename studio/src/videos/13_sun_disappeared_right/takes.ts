import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T, type V3} from '../../engine/core/clock';
import {SHOT_REAL as B} from './timeline';
import {X, Y, DIAL, THERM, LEAF, WATCH, MOON, ORIGIN, RADIUS} from './layout';
import {photon} from './stage';

// The camera snaps B[name] to S(name) at the cut. The other keys use word time.
// Named subjects are the objects themselves. Points are the centres of moving compositions.
const pt = (x: number, y: number, z: number, r: number) => 'pos:' + [x, y, z, r].join(',');
const centre = (p: V3, r: number) => pt(...p, r);
export const PROPS: Props = {
  moon: [MOON, 1.56],
  watch: [WATCH, [0.83, 1.01, 0.23]],
  clock: [DIAL, [0.414, 0.414, 0.16]],
  thermometer: [THERM, [0.209, 0.69, 0.141]],
  leaf: [LEAF, [0.39, 0.194, 0.103]],
  sun: [[0, Y, 0], 1.56],
};
const opening = pt(-2.22, Y + 0.4, 0, 2.38);
const push = pt(-1.99, Y + 0.37, 0.12, 2.18);
const pair = ['prop:leaf', 'grandma'];
const top = ORIGIN[1] + RADIUS;
const hookKey = (at: number) => K(at, opening, 'CU', -3, 3, 39,
  {arc: 2, push: 1.014, sy: 0.15, settle: [0.095, 0.68], dof: 2});
const pushKey = (at: number) => K(at, push, 'CU', 1, 2, 36,
  {move: 'dolly', lead: 0.98, dur: 0.98, arc: 2, push: 1.003, sy: 0.17, dof: 2});
const shopperKey = (at: number) => K(at, pair, 'CU', -9, 10, 39,
  {arc: 5, push: 1.021, sy: 0.17, dof: 11});
const lensKey = (at: number) => K(at, 'grandma', 'CU', -7, 4, 36,
  {move: 'arc', lead: 0.86, dur: 0.86, arc: 5, push: 1.014, sy: 0.036, dof: 19});

export const TAKES: Take[] = [
  {name: 'vanish', why: 'Leave the empty place behind and catch up with the last point of light.', keys: [
    hookKey(B.vanish), pushKey(T('vanish', 'উধাও')),
    K(T('vanish', 'যায়'), pt(0.24, Y, 0.56, 1.22), 'CU', 3, 1, 37,
      {move: 'dolly', lead: 0.62, dur: 0.83, arc: -4, push: 1.03, sy: 0.17, dof: 2}),
    K(T('vanish', 'যায়'), pt(2.03, Y - 0.27, 0.12, 2.04), 'CU', -3, 2, 39,
      {move: 'arc', lead: -0.4, dur: 1.52, arc: 4, push: 1.014, sy: 0.15, dof: 3}),
  ]},
  {name: 'unaware', why: 'Land on the same glint, with the leaf just below her eye-line.', keys: [
    shopperKey(B.unaware),
    K(T('unaware', 'টেরই'), 'grandma', 'MS', -6, 8, 38,
      {move: 'arc', lead: 0.8, dur: 0.8, sx: 0.26, sy: -0.14, arc: -3, push: 1.025}),
    K(T('unaware', 'fact'), 'grandma', 'MCU', -11, 6, 36,
      {move: 'arc', lead: 0.77, dur: 0.77, sx: 0.1, sy: -0.05, arc: 3, push: 1.02}),
  ]},
  {name: 'flight', why: 'Follow the moving watch and point together, then isolate the stopped dial.', keys: [
    K(B.flight, pt(-0.06, Y + 1.02, 0, 4.37), 'CU', -2, 3, 40,
      {arc: 3, push: 1.009, sy: 0.13, dof: 2}),
    K(T('flight', 'কাছে'), pt(-0.75, Y + 1.05, 0.5, 2.49), 'CU', 1, 2, 38,
      {move: 'dolly', lead: 0.79, dur: 0.86, arc: -2, push: 1.01, sy: 0.15, dof: 2}),
    K(T('flight', 'মিনিট'), pt(1.74, Y + 1, 0.41, 2.54), 'CU', -2, 2, 38,
      {move: 'dolly', lead: 1.4, dur: 1.56, arc: 4, push: 1.024, sy: 0.16, dof: 2}),
    K(T('flight', 'লাগে'), pt(photon(1)[0] + 0.26, Y + 2.34, 0.58, 1.43), 'CU', 0, 1, 36,
      {move: 'arc', lead: -0.09, dur: 1.24, arc: -3, push: 1.031, sy: 0.14, dof: 3}),
  ]},
  {name: 'glint', why: 'Match the watch to the round spectacle and ease closer as the ray settles.', keys: [
    K(B.glint, 'grandma', 'MCU', -12, 5, 38, {sx: 0.07, sy: -0.052, arc: 5, push: 1.035}),
    lensKey(T('glint', 'পুরোনো')),
  ]},
  {name: 'wait', why: 'Move in to count the eight minute divisions against the leaf shadow.', keys: [
    K(B.wait, 'prop:clock', 'MS', -11, 6, 41, {arc: 6, push: 1.024, sy: 0.21, dof: 13}),
    K(T('wait', '8'), 'prop:clock', 'CU', 1, 2, 38,
      {move: 'arc', lead: 0.91, dur: 0.91, arc: 5, push: 1.017, sy: 0.16, dof: 12}),
  ]},
  {name: 'dark', why: 'From just beneath the valance, look up past its sunlit hem to the open sky.', keys: [
    K(B.dark, pt(X + 1.69, 2.56, 1.02, 0.48), 'CU', -8, -61, 56,
      {arc: 5, crane: -3, sy: 0, push: 1.007, dof: 4}),
    K(T('dark', 'আকাশ'), pt(X + 1.74, 2.57, 1.58, 0.423), 'CU', 2, -79, 54,
      {move: 'arc', lead: 0.38, dur: 1.16, arc: 4, crane: -2, sy: -0.16, push: 1.015, dof: 2}),
    K(T('dark', 'তারপর'), pt(X + 1.77, 2.53, 1.63, 0.406), 'CU', 6, -82, 53,
      {move: 'arc', lead: 0.35, dur: 0.82, arc: 3, crane: -1, push: 1.017, sy: -0.19, dof: 2}),
  ]},
  {name: 'moon', why: 'Hold the dark limb against moving stars so the missing craters are readable.', keys: [
    K(B.moon, 'prop:moon', 'MS', -5, 4, 39, {arc: 4, push: 1.035, sy: 0.22, dof: 2}),
    K(T('moon', 'নিভে'), 'prop:moon', 'CU', 2, 1, 36,
      {move: 'arc', lead: 0.18, dur: 1.09, arc: 7, push: 1.025, sy: 0.16, dof: 2}),
  ]},
  {name: 'reflection', why: 'Follow the two legs of the ray, then let the three bodies fall out of view.', keys: [
    K(B.reflection, pt(-0.05, Y, 0.19, 2.58), 'CU', 4, 3, 39,
      {arc: -5, push: 1.025, sy: 0.15, dof: 2}),
    K(T('reflection', 'ফিরিয়ে'), pt(0.04, Y - 0.18, 0.43, 2.26), 'CU', -2, 1, 36,
      {move: 'arc', lead: 0.69, dur: 0.69, push: 1.009, arc: -2, sy: 0.17, dof: 2}),
    K(T('reflection', 'তারা'), pt(0.14, Y + 7.4, 0, 1.99), 'CU', 1, -7, 41,
      {move: 'dolly', lead: 0.72, dur: 0.85, push: 1.042, arc: 3, crane: -2, sy: 0.08, dof: 1}),
  ]},
  {name: 'pull', why: 'Compare the inward pull with the same elapsed time on the watch.', keys: [
    K(B.pull, pt(0, Y + 0.18, 0.2, 2.91), 'CU', -1, 2, 40,
      {arc: 3, push: 1.043, sy: 0.12, dof: 2}),
    K(T('pull', 'সময়'), ['prop:watch', pt(-1.22, Y + 0.2, 0, 1.44)], 'CU', 1, 1, 40,
      {move: 'dolly', lead: 0.8, dur: 0.8, arc: -2, push: 1.004, sy: 0.16, dof: 2}),
    K(T('pull', 'হারিয়ে'), pt(0.05, Y + 0.49, 0, 2.37), 'CU', -1, 1, 37,
      {move: 'dolly', lead: 0.31, dur: 0.89, arc: 1, push: 1.01, sy: 0.14, dof: 2}),
  ]},
  {name: 'tangent', why: 'Track straight ahead while the old arc curves away below Earth.', keys: [
    K(B.tangent, pt(0.59, Y + 0.58, 0, 3.09), 'CU', 0, 1, 38,
      {arc: 0, push: 1.026, sy: 0.15, dof: 2}),
    K(T('tangent', 'Earth'), pt(1.31, top - 0.41, 0, 1.72), 'CU', 0, 1, 36,
      {move: 'dolly', lead: 0.47, dur: 0.82, arc: 0, push: 1.011, sy: 0.14, dof: 2}),
    K(T('tangent', 'সোজা'), pt(2.16, top - 1.07, 0, 2.62), 'CU', 0, 1, 40,
      {move: 'dolly', lead: 0.51, dur: 0.79, push: 1, arc: 0, sy: 0.09, dof: 2}),
    K(T('tangent', 'ছুটে'), pt(3.45, top - 0.89, 0, 2.78), 'CU', 1, 1, 39,
      {move: 'dolly', lead: 0.5, dur: 1.47, arc: 2, push: 1.022, sy: 0.14, dof: 2}),
  ]},
  {name: 'freeze', why: 'Descend with the red column and close on the ice around its reservoir.', keys: [
    K(B.freeze, 'prop:thermometer', 'MS', 6, 4, 38,
      {arc: -4, push: 0.986, settle: [0.164, 1.21], sy: 0.285, dof: 14}),
    K(T('freeze', 'নামতে'), pt(THERM[0], THERM[1] + 0.19, THERM[2] + 0.06, 0.36), 'CU', 1, 1, 36,
      {move: 'arc', lead: 0.39, dur: 0.83, arc: -3, push: 1.016, sy: 0.11, dof: 14}),
    K(T('freeze', 'ঠান্ডা'), pt(THERM[0], THERM[1] - 0.29, THERM[2] + 0.07, 0.342), 'CU', -2, 2, 37,
      {move: 'dolly', lead: 0.86, dur: 1.25, arc: 1, push: 1.01, sy: 0.12, dof: 13}),
    K(T('freeze', 'প্রাণঘাতী'), pt(THERM[0], THERM[1] - 0.463, THERM[2] + 0.08, 0.262), 'CU', 1, 3, 36,
      {move: 'arc', lead: 0.39, dur: 0.87, push: 1.024, arc: 4, sy: 0.15, dof: 13}),
  ]},
  {name: 'leaf', why: 'Follow the incoming light onto a single vein and see its chain stop.', keys: [
    K(B.leaf, 'prop:leaf', 'MCU', -8, 6, 38, {arc: 6, push: 1.027, sy: 0.16, dof: 19}),
    K(T('leaf', 'photosynthesis'), 'prop:leaf', 'CU', -1, 3, 36,
      {move: 'arc', lead: 0.51, dur: 0.79, arc: 5, push: 1.016, sy: 0.17, dof: 18}),
    K(T('leaf', 'বন্ধ'), centre(LEAF, 0.359), 'CU', 5, 3, 36,
      {move: 'arc', lead: 0.63, dur: 0.67, arc: 4, push: 1.016, sy: 0.16, dof: 18}),
  ]},
  {name: 'relief', why: 'Repeat the opening push but keep the corona and send a second point.', keys: [
    hookKey(B.relief), pushKey(T('relief', 'উধাও')),
    K(T('relief', 'না'), pt(-1.84, Y + 0.34, 0.1, 2.48), 'CU', 3, 2, 38,
      {move: 'dolly', lead: 0.59, dur: 0.72, arc: -2, push: 1.008, sy: 0.15, dof: 2}),
  ]},
  {name: 'years', why: 'Ease back far enough to see the laps accumulate around the steady Sun.', keys: [
    K(B.years, 'prop:sun', 'MS', -2, 4, 40, {arc: 4, push: 0.937, sy: 0.29, settle: [0.145, 1.51], dof: 3}),
    K(T('years', 'কোটি'), pt(0, Y, 0, 2.72), 'CU', 0, 2, 42,
      {move: 'dolly', lead: 1.39, dur: 1.4, arc: -4, push: 0.98, sy: 0.16, dof: 2}),
  ]},
  {name: 'past', why: 'Repeat the window framing, catch the last gold point and hold her smile.', keys: [
    shopperKey(B.past),
    K(T('past', 'দাঁড়ালে'), 'grandma', 'MS', -7, 7, 39,
      {move: 'arc', lead: 0.83, dur: 0.83, sx: 0.26, sy: -0.125, arc: 4, push: 1.019}),
    K(T('past', 'আপনি'), 'grandma', 'MCU', -4, 5, 37,
      {move: 'arc', lead: 0.94, dur: 0.9, sx: 0.15, sy: -0.058, arc: -2, push: 1.008}),
    lensKey(T('past', 'অতীতকে')),
  ]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
