// CAMERA - "Yamaguchi": one continuous take per location; inside a take the camera travels subject to subject on the word
// (push-in default, pull-back as reveal, arcs between people). Cuts only on location / time changes.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {CAL, HSIGN, BLUEPRINT, CLOCK, CLOUD_H, CLOUD_N, END_CLOUDS, SSIGN, CALN, OFFN, DESK9, DESK_H, FLAG9, CAL9, AGEB, BANNERP, ARC_FROM, ARC_TO} from '../../engine/kits/japan/japanData';
export const PROPS: Props = {
  cal: [CAL, [0.68, 0.9, 0.05]],
  hsign: [[HSIGN[0], 2.45, HSIGN[2]], [1.55, 0.4, 0.1]],
  blueprint: [BLUEPRINT, [0.75, 0.56, 0.05]],
  clock: [CLOCK, [0.4, 0.4, 0.06]],
  cloudH: [[CLOUD_H[0], 36, CLOUD_H[2]], [22, 34, 20]],
  arcTop: [[(ARC_FROM[0] + ARC_TO[0]) / 2, 36, (ARC_FROM[2] + ARC_TO[2]) / 2], [14, 8, 4]],
  trainSide: [[80, 1.6, 2.8], [10, 1.6, 1.4]],
  ssign: [SSIGN, [1.3, 0.38, 0.05]],
  calN: [CALN, [0.45, 0.6, 0.05]],
  window: [[(OFFN.win[0] + OFFN.win[1]) / 2, (OFFN.win[2] + OFFN.win[3]) / 2, 0], [1.7, 0.9, 0.1]],
  cloudN: [[CLOUD_N[0], 30, CLOUD_N[2]], [20, 30, 18]],
  cert: [[DESK9[0] + 0.15, DESK_H + 0.04, DESK9[2] + 0.12], [0.28, 0.05, 0.36]],
  flag: [FLAG9, [0.75, 0.5, 0.05]],
  cal9: [CAL9, [0.45, 0.6, 0.05]],
  age: [[AGEB[0], 1.45, AGEB[2]], [0.45, 0.35, 0.05]],
  banner: [BANNERP, [0.75, 0.63, 0.05]],
  endClouds: [[(END_CLOUDS[0][0] + END_CLOUDS[1][0]) / 2, 30, END_CLOUDS[0][2]], [36, 30, 20]],
};
const t = T;
export const TAKES: Take[] = [
  {name: 'hook', why: 'the wall calendar 6 AUGUST 1945 -> pull back to the street and the HIROSHIMA board -> travel with Yamaguchi to the shipyard office', keys: [
    K(R.hook, 'prop:cal', 'MCU', 0, 2, 36, {push: 1.06}),
    K(t('hiro', 'Hiroshima') - 0.25, ['prop:hsign', 'yamaguchi'], 'WS', 10, 6, 40, {move: 'pullpush', bump: 0.15, lead: 0.1, dur: 0.9, push: 1.03}),
    K(t('arrive', 'Tsutomu') - 0.05, 'yamaguchi', 'MS', 22, 4, 38, {move: 'arc', lead: 0.2, dur: 0.9, track: 12}),
    K(t('arrive', 'engineer') - 0.1, ['yamaguchi', 'prop:blueprint'], 'MS', 12, 5, 38, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.04}),
    K(t('arrive', 'এসেছিলেন') - 0.15, 'yamaguchi', 'MCU', 4, 3, 36, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.04})]},
  {name: 'clock', why: 'cut: the street clock, the minute hand clicks to 8:15', keys: [
    K(R.clock, 'prop:clock', 'MCU', -10, -6, 34, {push: 1.05}),
    K(t('clock', '15') - 0.05, 'prop:clock', 'CU', -6, -4, 32, {move: 'dolly', lead: 0.1, dur: 0.5, push: 1.04})]},
  {name: 'flash', why: 'cut: low angle on him looking up; white-out on "flash"; the mushroom cloud boils up behind the roofs on "bisphoron"', keys: [
    K(R.flash, 'yamaguchi', 'MS', -8, -6, 40, {push: 1.04}),
    K(t('flash', 'flash') - 0.05, 'yamaguchi', 'MCU', -6, -5, 36, {move: 'dolly', lead: 0.1, dur: 0.4, push: 1.03}),
    K(t('flash', 'বিস্ফোরণ') - 0.1, 'yamaguchi', 'FS', 78, -4, 54, {sy: -0.4, move: 'arc', lead: 0.1, dur: 1.0, arc: 0, push: 1})]},   // ends on the exact framing 'dist' opens with: the cut is invisible
  {name: 'dist', why: 'cut: crane high over the street - the red arc measures 3 KM from him to the cloud', keys: [
    K(R.dist, 'yamaguchi', 'FS', 78, -4, 54, {sy: -0.4, push: 1.02, settle: [0, 0.01]}),   // continues the explosion framing (no drift there, no settle here): the cut is invisible
  ]},
  {name: 'distwide', why: 'cut on "blast": crane high over the street - the red arc measures 3 KM (shorts-factory: a cut, not a crane move - the move dragged his face through the caption band for 13 frames, CAPFACE)', keys: [
    K(t('dist', 'blast') - 0.1, 'yamaguchi', 'WS', 84, 8, 56, {sy: -0.72, push: 1.02})]},
  {name: 'hurt', why: 'cut: the flattened street - his ears ring, burnt clothes - then he looks up: alive', keys: [
    K(R.hurt, 'yamasoot', 'MS', 14, 4, 38, {push: 1.04}),
    K(t('hurt', 'শরীর') - 0.1, 'yamasoot', 'MCU', 6, 3, 36, {move: 'dolly', lead: 0.2, dur: 0.6, push: 1.04}),
    K(t('alive1', 'কিন্তু') - 0.05, 'yamasoot', 'FS', 70, -3, 50, {sy: -0.5, move: 'arc', lead: 0.15, dur: 0.9}),
    K(t('alive1', 'রইলেন') - 0.1, 'yamasoot', 'MCU', -6, 2, 36, {move: 'dolly', lead: 0.15, dur: 0.5, push: 1.05})]},
  {name: 'train', why: 'cut: next day, the station - bandaged in the train window; it pulls away on "train"', keys: [
    K(R.train, 'yamab', 'WS', 14, 6, 44, {push: 1.03}),
    K(t('train', 'তিনি') - 0.1, 'yamab', 'MCU', 8, 2, 36, {move: 'dolly', lead: 0.2, dur: 0.8, track: 6})]},
  {name: 'home', why: 'cut: the train through the rice fields toward home', keys: [
    K(R.home, 'yamab', 'MS', 8, 3, 38, {track: 1, push: 1.03}),
    K(t('home', 'নিজের', 2) - 0.1, 'yamab', 'EWS', 10, 8, 44, {move: 'pullpush', bump: 0.08, lead: 0.2, dur: 1.0, track: 1})]},
  {name: 'naga', why: 'cut: the train rolls into the station; push to the board: NAGASAKI', keys: [
    K(R.naga, 'yamab', 'WS', 12, 4, 42, {track: 8}),
    K(t('naga', 'Nagasaki') - 0.2, 'prop:ssign', 'MCU', 0, 0, 34, {move: 'arc', lead: 0.2, dur: 0.6, push: 1.05})]},
  {name: 'office', why: 'cut: 9 AUGUST on the office calendar -> he tells the boss -> the boss laughs -> push to the window -> white flash -> the second cloud', keys: [
    K(R.aug9, 'prop:calN', 'MCU', 0, 2, 36, {push: 1.05})]},
  {name: 'officems', why: 'cut on "ব্যান্ডেজে": bandaged, he tells the boss (stills review: a cut, not a pull-back - the move swept his bandaged head through the caption band at 966, CAPFACE)', keys: [
    K(R.office, ['yamab', 'boss'], 'MS', 16, 6, 38, {push: 1.03}),
    K(t('office', 'কীভাবে'), 'yamab', 'MCU', 20, 3, 36, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.04}),
    K(t('boss', 'Boss'), 'boss', 'MCU', -18, 4, 36, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.04}),
    K(t('boss', 'পাগল') - 0.1, 'boss', 'CU', -14, 2, 34, {move: 'dolly', lead: 0.15, dur: 0.5, push: 1.05}),
    K(t('window', 'আর'), ['boss', 'yamab', 'prop:window'], 'MS', 4, 6, 40, {move: 'pullpush', bump: 0.1, lead: 0.15, dur: 1.0}),
    K(t('window', 'জানালার'), 'prop:window', 'MS', 0, 2, 38, {move: 'dolly', lead: 0.2, dur: 1.2, push: 1.04})]},
  {name: 'second', why: 'cut on the beat: the second cloud through the window (shorts-factory: the dolly dragged the boss face through the caption band - CAPFACE)', keys: [
    K(R.second, 'pos:-75.1,2.6,-1.5,0.5', 'MS', 0, -16, 58, {push: 1.03})]},   // (stills review: through the right pane - the middle mullion split the cloud)
  {name: 'alive2', why: 'cut: dust and papers - he gets up again', keys: [
    K(R.alive2, ['yamab', 'boss'], 'MS', 14, 6, 38, {push: 1.04}),
    K(t('alive2', 'আবার') - 0.05, 'yamab', 'MCU', 8, 3, 36, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.05})]},
  {name: 'y2009', why: 'cut: 2009 - the records office, the certificate gets the OFFICIAL stamp and two ticks', keys: [
    K(R.y2009, 'prop:cal9', 'MCU', -6, 2, 36, {push: 1.04}),
  ]},
  {name: 'records', why: 'cut on "Japan": the records office - the certificate gets the OFFICIAL stamp and two ticks (shorts-factory: a cut, not a pull-back - the move dragged his face through the caption band, CAPFACE)', keys: [
    K(t('y2009', 'Japan') - 0.1, ['prop:flag', 'official', 'yamaold'], 'MS', 8, 6, 40, {push: 1.04}),
    K(t('y2009', 'স্বীকার') - 0.15, 'prop:cert', 'MCU', 0, 55, 36, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.04}),
    K(t('y2009', 'বেঁচে') - 0.1, 'yamaold', 'MCU', 10, 3, 36, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.04})]},
  {name: 'hall', why: 'cut: the peace forum - AGE counter runs to 93; NO MORE NUCLEAR WEAPONS banner; he speaks', keys: [
    K(R.age, ['yamaold', 'prop:age'], 'MS', -12, 5, 38, {push: 1.04}),
    K(t('age', '93') + 0.05, 'prop:age', 'MCU', -6, 4, 34, {move: 'dolly', lead: 0.15, dur: 0.5, push: 1.04}),
    K(t('peace', 'আর') - 0.05 - 0.75, 'yamaold', 'MS', -6, 4, 38, {move: 'pullpush', bump: 0.1, lead: 0.15, dur: 0.7})]},
  {name: 'audience', why: 'reverse cut: the hall listens to him', keys: [
    K(t('peace', 'আর') - 0.05, ['aud1', 'aud2', 'aud3'], 'MS', 180, 5, 50, {push: 1.03})]},
  {name: 'speech', why: 'cut back: NO MORE NUCLEAR WEAPONS above him; push in as he speaks', keys: [
    K(t('peace', 'nuclear') - 0.1, ['prop:banner', 'yamaold'], 'MS', 0, 4, 42, {sy: 0.15, push: 1.03}),
    K(t('peace', 'কথা') - 0.1, 'yamaold', 'MCU', 8, 3, 36, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.04})]},
  {name: 'end', why: 'cut: golden hour - two pale clouds behind him; he walks toward us and leaves them behind', keys: [
    K(R.end, 'yamaold', 'FS', 0, -6, 50, {sy: -0.15, push: 1.02, track: 10}),
    K(t('end', "দু'বারই") - 0.1, 'yamaold', 'MS', 6, 2, 38, {move: 'dolly', lead: 0.2, dur: 1.0, push: 1.03, track: 10}),
    K(t('end', 'পেছনে') - 0.1, 'yamaold', 'MCU', 0, 2, 36, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.04})]},
];
export const KICKS: Kick[] = [{t: T('flash', 'বিস্ফোরণ'), a: 0.7, z: 0.014}, {t: T('second', 'দ্বিতীয়') + 0.05, a: 0.6, z: 0.012}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: T('flash', 'flash'), a: 1, d: 7}, {t: T('window', 'flash'), a: 1, d: 7}];
