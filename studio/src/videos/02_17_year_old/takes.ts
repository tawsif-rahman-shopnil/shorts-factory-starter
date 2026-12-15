// CAMERA - "02_17_year_old": one take per cut (every beat here is a new idea, place or date); inside a take the camera
// travels subject to subject on the word. Faces stay out of the caption band (sy, or a cut instead of a crane).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {PLANE, DATE, GS, ALT, BOARD, CANOPY, MAP, BOAT, HUT, DAY10, LINE_CUT_T} from './layout';

export const PROPS: Props = {
  date: [DATE, [3.2, 0.85, 0.05]],
  plane: [PLANE, [8.6, 2.9, 7.8]],
  planeWide: [[PLANE[0], PLANE[1] - 2.5, PLANE[2]], [10, 5.5, 8.5]],   // depth covers the swung wing tips + debris (PROPVIS: nothing of the plane in front of its own face)
  alt: [ALT, [0.3, 0.88, 0.05]],
  board: [[BOARD[0], BOARD[1], BOARD[2] + 0.08], [2.0, 2.5, 0.05]],
  lit: [[BOARD[0] + 0.51, BOARD[1] - 1.0, BOARD[2] + 0.08], [0.6, 0.6, 0.05]],
  map: [[MAP[0], MAP[1], MAP[2] + 0.05], [0.8, 0.6, 0.05]],
  boat: [[BOAT[0], 0.35, BOAT[2]], [2.2, 0.4, 0.6]],
  hut: [[HUT[0], 1.6, HUT[2]], [2.1, 1.75, 1.95]],
  day10: [DAY10, [1.6, 0.6, 0.05]],
};
const t = T;
const CAN = `pos:${CANOPY[0]},${CANOPY[1] + 1},${CANOPY[2]},3`;
export const TAKES: Take[] = [
  {name: 'storm', why: 'the date card 24 DECEMBER 1971 over the plane -> it clears, the plane fills the frame in the storm -> arc round it', keys: [
    K(R.storm, 'prop:date', 'MS', 0, 3, 40, {push: 1.03}),
    K(t('storm', 'Peru-র') - 0.05, 'prop:plane', 'FS', 14, 4, 42, {move: 'pullpush', bump: 0.12, lead: 0.15, dur: 0.9, push: 1.03}),
    K(t('storm', 'ঝড়ের') - 0.1, 'prop:plane', 'MS', 28, 7, 40, {move: 'arc', lead: 0.2, dur: 1.0, push: 1.03})]},
  {name: 'bolt', why: 'cut on "baj": lightning hits the plane; pull back as it breaks apart mid-air', keys: [
    K(R.bolt, 'prop:plane', 'FS', -12, 10, 44, {push: 1.03}),
    K(t('bolt', 'ভেঙে') - 0.1, 'prop:planeWide', 'FS', -20, 8, 46, {move: 'pullpush', bump: 0.06, lead: 0.1, dur: 0.9})]},
  {name: 'fall', why: 'cut: strapped in her seat, falling - the camera looks down past her into the clouds; the 3 KM bar counts down', keys: [
    K(R.fall, 'youngwoman', 'MS', 12, 22, 40, {push: 1.04}),
    K(t('fall', 'Juliane') - 0.05, 'youngwoman', 'MCU', 6, 14, 36, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.04}),
    K(t('fall', '3') - 0.1, ['youngwoman', 'prop:alt'], 'MS', -8, 16, 40, {move: 'arc', lead: 0.2, dur: 0.8})]},
  {name: 'alone', why: 'cut wide: an empty storm sky, no plane anywhere - only the wind and the small falling seat', keys: [
    K(R.alone, `pos:${GS[0]},${GS[1] + 0.8},${GS[2]},2`, 'EWS', 6, -14, 50, {sy: 0.3, push: 1.03})]},   // az near 0: inside the cloud stream's clear corridor (no cloud between camera and seat)   // a point subject: the rig's wide framings add a floor point at y = 0 (she is 30 m up)
  {name: 'canopy', why: 'cut: the dense Amazon treetops - the seat drops in from the top and lands on "ghon", leaves burst (kept high in frame: no face under the captions)', keys: [
    K(R.canopy, CAN, 'FS', 18, 10, 42, {sy: 0.42, push: 1.02})]},
  {name: 'wake', why: 'cut: the forest floor - she comes to in her seat; push in as she sees she is alive', keys: [
    K(R.wake, 'youngwoman', 'MS', 24, 10, 40, {push: 1.04}),
    K(t('wake', 'দেখল,') - 0.1, 'youngwoman', 'MCU', 10, 5, 36, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.04})]},
  {name: 'hurt', why: 'three quick reads on one take: arms held to the collarbone, one eye swollen shut, then down to her feet (a shoe lost)', keys: [
    K(R.hurt, 'youngwoman', 'MCU', -12, 6, 36, {push: 1.04}),
    K(t('hurt', 'চোখ') - 0.1, 'youngwoman', 'CU', -4, 4, 34, {move: 'dolly', lead: 0.15, dur: 0.5}),
    K(t('hurt', 'জুতো') - 0.1, 'youngwoman', 'FS', 16, 14, 44, {move: 'pullpush', bump: 0.08, lead: 0.15, dur: 0.8})]},
  {name: 'n92', why: 'cut: the 92 board - the seat icons go dark, one stays lit; push to it on "banchlo"', keys: [
    K(R.n92, 'prop:board', 'MS', 0, 2, 38, {push: 1.03}),
    K(t('n92', 'বাঁচল') - 0.1, 'prop:lit', 'MS', 0, 2, 34, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.04})]},
  {name: 'fight', why: 'cut wide and high: she stands alone, small in the huge jungle', keys: [
    K(R.fight, 'youngwoman', 'EWS', 12, 16, 50, {sy: 0.25, push: 1.03})]},
  {name: 'father', why: 'cut to the past (sepia): her father, a biologist, at his desk, talking to her; arc to him', keys: [
    K(R.father, ['aud3', 'youngwoman'], 'MS', 12, 6, 40, {push: 1.03}),
    K(t('father', 'কথা') - 0.1, 'aud3', 'MCU', 18, 4, 36, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.04})]},
  {name: 'advice', why: 'his drawn map: water, the arrow downhill, people and a hut at the bottom; then her face as it sinks in', keys: [
    K(R.advice, ['aud3', 'prop:map'], 'MS', 8, 5, 40),
    K(t('advice', 'জল') - 0.15, 'prop:map', 'MS', 0, 2, 38, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.03}),
    K(t('advice', 'পাওয়া') - 0.1, 'youngwoman', 'MCU', -14, 4, 36, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.04})]},
  {name: 'stream', why: 'cut: she walks along a small stream, following it downhill', keys: [
    K(R.stream, 'youngwoman', 'FS', 4, 6, 44, {track: 12, push: 1.02}),
    K(t('stream', 'জলধারা') - 0.1, 'youngwoman', 'MS', 22, 6, 40, {move: 'arc', lead: 0.2, dur: 0.9, track: 12})]},
  {name: 'days', why: 'insects, rain, hunger (she stops) - then days and nights pass over her', keys: [
    K(R.days, 'youngwoman', 'MS', -20, 6, 40, {track: 12}),
    K(t('days', 'খিদে…') - 0.1, 'youngwoman', 'MCU', -8, 4, 36, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.04}),
    K(t('days', 'দিনের') - 0.1, 'youngwoman', 'WS', 6, 12, 46, {move: 'pullpush', bump: 0.1, lead: 0.15, dur: 1.0})]},
  {name: 'boat', why: 'cut: DAY 10 - she reaches a riverbank: a boat, then a hut', keys: [
    K(R.boat, ['youngwoman', 'prop:day10'], 'WS', 8, 6, 44, {sy: 0.35}),
    K(t('boat', 'নৌকো') - 0.15, ['youngwoman', 'prop:boat'], 'MS', 20, 10, 40, {move: 'arc', lead: 0.2, dur: 0.8}),
    K(t('boat', 'কুঁড়েঘর') - 0.1, 'prop:hut', 'MS', -10, 6, 40, {move: 'arc', lead: 0.2, dur: 0.8})]},
  {name: 'rescue', why: 'cut: next day - woodcutters walk back to the hut and find her; they help her', keys: [
    K(R.rescue, ['man', 'rancher', 'youngwoman'], 'WS', 16, 8, 44, {sy: 0.2, track: 12}),
    K(t('rescue', 'উদ্ধার') - 0.1, ['man', 'youngwoman'], 'MS', 8, 5, 40, {move: 'arc', lead: 0.2, dur: 0.8})]},
  {name: 'line', why: 'callback: the girl who fell from the sky, still in her seat', keys: [
    K(R.line, 'youngwoman', 'MS', -18, 20, 40, {push: 1.04, track: 0})]},   // track 0: the beat also holds the stream half - never average her across the cut
  {name: 'lineEnd', why: 'cut on "babar": her father\'s line saved her - she stands by the water; push in to end on her', keys: [
    K(LINE_CUT_T, 'youngwoman', 'FS', 14, 6, 44, {push: 1.02, track: 0}),
    K(t('line', 'লাইন।') - 0.15, 'youngwoman', 'MCU', 4, 3, 36, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.03, track: 0})]},
];
export const KICKS: Kick[] = [{t: T('bolt', 'বাজ') + 0.03, a: 0.8, z: 0.012}, {t: T('canopy', 'ঘন') + 0.03, a: 0.6, z: 0.01}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: T('bolt', 'বাজ'), a: 0.85, d: 4}];
