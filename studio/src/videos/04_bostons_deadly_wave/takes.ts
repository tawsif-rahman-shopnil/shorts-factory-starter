// CAMERA - "04_bostons_deadly_wave": one take per beat (every beat is a new idea, place or date; every room change is a cut).
// Inside a take the camera travels subject to subject on the word. Faces stay out of the caption band (sy, or a cut).
// Street cameras mostly stand at the west end and look +x, toward the tank at the street's end (az -90).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {TANK, SEAM, DRIP, C_1919, C_JAN, C_BOS, C_21, C_150, CLOCK_P, HORSE_T, BOOT, BARREL, BARREL_R, TABLE, TABLE_TOP, DRAWING, LENS, CLIP, SNIFF1, EL,
  HOUSE, type V3} from './layout';

const cardBox = (c: [V3, [number, number]]): [V3, V3] => [c[0], [0.06, c[1][1] / 2, c[1][0] / 2]];   // street cards face -x
export const PROPS: Props = {
  c1919: cardBox(C_1919), cjan: cardBox(C_JAN), cbos: cardBox(C_BOS), c21: cardBox(C_21), c150: cardBox(C_150),
  tank: [[TANK[0], 7.8, TANK[2]], [4.6, 7.8, 4.6]],
};
const pos = (p: V3, r: number) => `pos:${p[0]},${p[1]},${p[2]},${r}`;
const t = T;
export const TAKES: Take[] = [
  {name: 'hook', why: 'flash-forward: the quiet street with the tank at its end and "1919"; a brown wave rears over the roofs; push into its crest on "জল"', keys: [
    K(R.hook, [pos([24, 8, 13.2], 8), 'prop:c1919'], 'FS', -92, 6, 46, {push: 1.03}),
    K(t('hook', 'জল') - 0.1, pos([17, 14.6, 13.2], 2.4), 'MS', -90, 3, 40, {move: 'dolly', lead: 0.15, dur: 0.9, push: 1.04})]},
  {name: 'syrup', why: 'cut to the studio: a ladle lifts thick molasses out of a barrel; push to the MOLASSES label on the word', keys: [
    K(R.syrup, pos([BARREL[0] + 0.15, 1.3, BARREL[2]], 0.6), 'MS', 8, 16, 38, {push: 1.04}),
    K(t('syrup', 'molasses') - 0.15, pos([BARREL[0], 0.75, BARREL[2] + BARREL_R], 0.6), 'MS', 4, 8, 38, {move: 'dolly', lead: 0.15, dur: 0.7})]},
  {name: 'place', why: 'cut: the calm street before - a banner: 15 JANUARY, BOSTON, AMERICA pop on their words; tilt down to people in coats walking toward us', keys: [
    K(R.place, ['prop:cjan', 'prop:cbos', 'woman', 'magee'], 'FS', -66, 5, 44, {sy: 0.24, push: 1.03}),
    K(t('place', 'America') + 0.2, ['woman', 'magee'], 'FS', -74, 5, 42, {move: 'dolly', lead: 0.15, dur: 0.8, track: 12, sy: 0.12})]},
  {name: 'tank', why: 'cut: tiny people by the tank; crane up to the giant tank on "বিশাল"; the cutaway shows it brim-full', keys: [
    K(R.tank, ['shopper', 'preacher'], 'FS', -102, 4, 44, {push: 1.02}),
    K(t('tank', 'বিশাল') - 0.1, 'prop:tank', 'FS', -96, 14, 46, {move: 'pullpush', bump: 0.06, lead: 0.15, dur: 1.2}),
    K(t('tank', 'লক্ষ') - 0.1, pos([TANK[0] - 4.6, 5.5, TANK[2]], 3.4), 'MS', -90, 6, 42, {move: 'dolly', lead: 0.15, dur: 0.8, push: 1.03})]},
  {name: 'bang', why: 'cut: people by the street clock at noon; on the bang they freeze and turn to the tank; a kick on "গুলি"', keys: [
    K(R.bang, ['woman', 'kid', 'shopper2', pos([CLOCK_P[0], CLOCK_P[1] + 0.1, CLOCK_P[2]], 0.5)], 'FS', 15, 4, 46, {sy: 0.25, push: 1.03})]},
  {name: 'burst', why: 'cut close at a 3/4 angle on the tank seam: rivets pop out sideways with puffs and molasses spurts; pull back as the whole tank splits open on "ফেটে"', keys: [
    K(R.burst, pos([SEAM[0] - 0.1, SEAM[1], SEAM[2]], 1.45), 'MS', -64, 2, 40, {push: 1.04}),
    K(t('burst', 'ফেটে') - 0.15, pos([37, 7.5, TANK[2]], 8.5), 'FS', -88, 8, 46, {move: 'pullpush', bump: 0.06, lead: 0.1, dur: 1.0})]},
  {name: 'wave', why: 'cut low in the street at a 3/4 angle: a curling brown wall as tall as the houses rolls toward the camera', keys: [
    K(R.wave, pos([19.5, 4.4, 13.2], 4.5), 'FS', -76, 4, 46, {push: 1.02})]},
  {name: 'speed', why: 'cut 3/4 front-side: racing beside the curling wave as it overtakes the running man; "50 km/h"', keys: [
    K(R.speed, 'youngman', 'WS', -42, 8, 44, {track: 12, sy: 0.18})]},
  {name: 'buildings', why: 'cut south of the tank: the wooden house tips into the flood', keys: [
    K(R.buildings, pos([42.9, 1.5, 6.4], 2.4), 'FS', -90, 8, 44, {push: 1.02})]},
  {name: 'rail', why: 'cut on "রেললাইন": the elevated railway span sags down into the flood', keys: [
    K(t('buildings', 'রেললাইন') - 0.1, pos([29, EL.y0 - 1.0, (EL.z0 + EL.z1) / 2], 4.2), 'FS', -122, 6, 44, {push: 1.03})]},
  {name: 'trapped', why: 'cut: a man and a cart horse stuck waist-deep in the brown flood', keys: [
    K(R.trapped, ['man', pos([HORSE_T[0], 0.9, HORSE_T[2]], 1.2)], 'FS', -80, 10, 44, {sy: 0.16, push: 1.03})]},
  {name: 'sticky', why: 'cut to the studio: water pours fast, molasses barely oozes', keys: [
    K(R.sticky, pos([TABLE[0] - 0.1, TABLE_TOP + 0.35, TABLE[2]], 0.85), 'MS', 0, 8, 40, {push: 1.03})]},
  {name: 'stuck', why: 'cut closer: the worker strains waist-deep in the flood and sinks back, exhausted, on "অসম্ভব"', keys: [
    K(R.stuck, 'man', 'MS', -55, 14, 40, {sy: 0.16, push: 1.04})]},
  {name: 'toll', why: 'cut: the ruined street; 21, then 150; a nurse beside a hurt man and a stretcher', keys: [
    K(R.toll, ['aud2', 'shopper2', 'prop:c21', 'prop:c150'], 'FS', -75, 18, 44, {sy: 0.22})]},
  {name: 'probe', why: 'cut to the office: the inspector at the tank drawing; on "দুর্বলভাবে" the magnifier shows thin plates and a crack', keys: [
    K(R.probe, ['boss', pos(DRAWING, 0.8)], 'MS', 12, 4, 42, {push: 1.03}),
    K(t('probe', 'দুর্বলভাবে') - 0.1, ['boss', pos(LENS, 0.5)], 'MS', 14, 3, 40, {move: 'dolly', lead: 0.15, dur: 0.7, sy: 0.15})]},   // stills: keep the inspector whole, not cut by the frame edge
  {name: 'untested', why: 'cut close: the checklist - TEST has an empty box; NOT TESTED is stamped on "হয়নি"', keys: [
    K(R.untested, pos([CLIP[0], CLIP[1], CLIP[2]], 0.3), 'MS', 0, 58, 36, {push: 1.04})]},
  {name: 'smell', why: 'cut: the same street years later, a warm summer day; people in light clothes', keys: [
    K(R.smell, ['youngman', 'shopper'], 'FS', -90, 5, 42, {track: 12})]},
  {name: 'today', why: 'cut: a passer-by stops and sniffs; sweet smell lines rise from the street on "গন্ধ"', keys: [
    K(R.today, 'youngwoman', 'MS', -62, 3, 40, {track: 12, push: 1.03}),
    K(t('today', 'গন্ধ') - 0.1, ['youngwoman', pos([SNIFF1[0], 0.9, SNIFF1[2]], 0.6)], 'FS', -50, 4, 42, {move: 'arc', lead: 0.15, dur: 0.8})]},
  {name: 'ending', why: 'callback: a slow push in on one drop of molasses from the torn tank rim; pull back to the empty broken tank on the last word', keys: [
    K(R.ending, pos([DRIP[0] - 0.3, DRIP[1] - 1.3, DRIP[2]], 2.2), 'FS', -76, -2, 42, {push: 1.06}),
    K(t('ending', 'প্রাণঘাতী') - 0.1, pos([36, 7.5, TANK[2]], 8.5), 'FS', -95, 6, 46, {move: 'pullpush', bump: 0.05, lead: 0.15, dur: 1.0})]},
];
export const KICKS: Kick[] = [
  {t: T('bang', 'গুলি') + 0.03, a: 0.8, z: 0.012},
  {t: T('burst', 'rivet') + 0.03, a: 0.35, z: 0.006}, {t: T('burst', 'একে', 1) + 0.03, a: 0.35, z: 0.006}, {t: T('burst', 'একে', 2) + 0.03, a: 0.35, z: 0.006},
  {t: T('burst', 'ফেটে') + 0.05, a: 0.9, z: 0.014},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
void HOUSE; void BOOT;
