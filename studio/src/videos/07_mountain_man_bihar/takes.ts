// CAMERA - "07_mountain_man_bihar": a new take per beat and a word-timed hand insert (every room change is a cut on a
// beat). Inside a take the camera travels subject to subject on the word. Faces stay out of the caption band (people framed with
// their heads high; the rock-face shots look over his shoulder or up at him).
// az 0 = camera on +z looking -z (toward the ridge); az 90 = camera on +x looking -x; az 180 = camera on -z looking +z.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, WORDS_REAL} from './timeline';
import {HOOK_HAND, POT_LATE, POT_LOVE, TOOLS, COINS, MAN_BOARD, REST_CENTRE, TOWN_SIGN, FIELD_P, WALK_W1, TAG_F, COUNT_P, COUNT_SIZE, MAP, MAP_W, MAP_H, onMap, M_VIL, M_GAYA, M_TOWN,
  C_BIHAR, SZ_BIHAR, C_GAYA, SZ_GAYA, C_55, SZ_55, C_15, SZ_15, C_1960, C_1982, SZ_YEAR, type V3} from './layout';

/** real start (s) of script word i (index into WORDS_REAL; the word is written in the comment) */
const ti = (i: number) => WORDS_REAL[i][1];
/** a flat card: its face box sits just in front of the painted face */
const plate = (p: V3, s: [number, number], dz = 0.03): [V3, V3] => [[p[0], p[1], p[2] + 0.03], [s[0] / 2, s[1] / 2, dz]];
const mv = onMap(M_VIL[0], M_VIL[1] + 0.13, 0.12), mg = onMap(...M_GAYA), mt = onMap(...M_TOWN);
export const PROPS: Props = {
  hookham: [[HOOK_HAND[0] - 0.035, 0.23, HOOK_HAND[2]], [0.2, 0.23, 0.09]],
  face: [[0, 1.0, -8], [1.6, 1.0, 0.3]],
  slot: [[0, 3.5, -9], [2, 3.5, 1]],
  potfall: [[WALK_W1[0] - 0.6, 0.6, WALK_W1[2] + 0.25], [0.8, 0.7, 0.4]],
  pot: [POT_LATE, [0.2, 0.15, 0.2]],
  potlove: [POT_LOVE, [0.17, 0.17, 0.16]],
  tools: [TOOLS, [0.78, 0.25, 0.1]],
  coins: [COINS, 0.12],
  goats: [[-9.77, 0.4, 5.18], [1.1, 0.4, 0.45]],
  count: plate(COUNT_P, COUNT_SIZE),
  c110: plate([-1.15, 0.95, -21], [1.5, 0.6]),
  board: [[MAN_BOARD[0], 2.0, MAN_BOARD[2]], [1.35, 0.5, 0.3]],
  hamrest: [REST_CENTRE, [0.25, 0.045, 0.2]],
  townsign: [[TOWN_SIGN[0], 1.6, TOWN_SIGN[2]], [0.85, 0.32, 0.1]],
  tagD: plate([FIELD_P[0], 1.85, FIELD_P[2]], [1.9, 0.36]),
  tagF: plate(TAG_F, [1.7, 0.36]),
  map: [[MAP[0], MAP[1], MAP[2] + 0.02], [MAP_W / 2, MAP_H / 2, 0.05]],
  mapR: [[MAP[0] + 0.6, MAP[1] - 0.1, MAP[2] + 0.02], [1.7, 1.0, 0.05]],
  bihar: plate(C_BIHAR, SZ_BIHAR), gaya: plate(C_GAYA, SZ_GAYA), gayapin: [[mg[0], mg[1] + 0.2, mg[2]], 0.25],
  gehl: plate(mv, [1.35, 0.32]), vil: [[mv[0], mv[1] + 0.3, mv[2]], 0.5], town: [mt, 0.3],
  k55: plate(C_55, SZ_55), k15: plate(C_15, SZ_15), y60: plate(C_1960, SZ_YEAR), y82: plate(C_1982, SZ_YEAR),
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'a lone man on the dusty track', keys: [
    K(R.hook, 'dashrath', 'FS', 0, 6, 40, {push: 1.025})]},
  {name: 'grip', why: 'cut to the hand as the hammer lands in his grip', keys: [
    K(ti(2), 'prop:hookham', 'MS', 12, 12, 38, {sy: 0.1, push: 1.02})]},   // একটা
  {name: 'mountain', why: 'over his shoulder; crane up on "পাহাড়," to the giant ridge filling the frame; the path runs into the rock', keys: [
    K(R.mountain, 'dashrath', 'FS', 6, 4, 42, {push: 1}),
    K(ti(6) - 0.1, ['dashrath', 'pos:0.4,2.15,2.2,1.65'], 'FS', 4, -9, 80, {move: 'dolly', lead: 0.1, dur: 1.4, sy: 0.27, arc: 0, push: 1.01})]},   // পাহাড়,
  {name: 'place', why: 'the map: BIHAR; GAYA with a pin; travel down to the village dot: GEHLAUR', keys: [
    K(R.place, ['prop:map', 'prop:bihar'], 'MS', 0, 2, 40, {push: 1.03}),
    K(ti(14) - 0.1, ['prop:gaya', 'prop:gayapin'], 'MS', 0, 4, 38, {move: 'dolly', lead: 0.1, dur: 0.7}),   // Gaya
    K(ti(17) - 0.15, ['prop:gehl', 'prop:vil'], 'MS', 0, 2, 40, {move: 'dolly', lead: 0.1, dur: 0.7})]},   // Gehlaur।
  {name: 'town', why: 'the village at the foot of the ridge: villagers set out on the path; pan to the TOWN -> sign on "শহরে"', keys: [
    K(R.town, ['gramin3', 'gramin5', 'gramin6'], 'FS', 25, 6, 44, {push: 1.01, sy: 0.1}),
    K(ti(21) - 0.32, ['gramin3', 'prop:townsign'], 'FS', 6, 6, 44, {move: 'dolly', lead: 0.14, dur: 0.55, push: 1, arc: 0, sy: 0.11})]},   // শহরে
  {name: 'detour', why: 'the map: the red dotted route draws all the way round the ridge end; 55 KM lands', keys: [
    K(R.detour, 'prop:map', 'MS', 0, 2, 42, {push: 1.03}),
    K(ti(30) - 0.1, ['prop:mapR', 'prop:k55'], 'MS', 0, 4, 40, {move: 'dolly', lead: 0.1, dur: 0.6})]},   // 55
  {name: 'wife', why: 'Dashrath at work in the field (name tag); pan to his wife on the rocky path with a water pot (name tag); she slips, the pot drops', keys: [
    K(R.wife, ['dashrath', 'prop:tagD'], 'FS', -15, 6, 42, {push: 1.02, sy: 0.2}),
    K(ti(35) - 0.2, ['falguni', 'prop:tagF'], 'FS', 10, 6, 42, {move: 'pan', lead: 0.15, dur: 0.9, push: 1, sy: 0.19}),   // Falguni
    K(ti(40) - 0.1, ['falguni', 'prop:potfall'], 'FS', 16, 10, 42, {move: 'arc', lead: 0.1, dur: 0.8, push: 1, sy: 0.28})]},   // আহত
  {name: 'late', why: 'the empty track at dusk and the pot left behind in the dust', keys: [
    K(R.late, 'prop:pot', 'EWS', -73, 6, 48, {push: 1.04, sy: 0.12}),
    K(ti(45) - 0.26, 'prop:pot', 'MS', -20, 22, 38, {move: 'arc', lead: 0.13, dur: 0.8, push: 1.02, sy: 0.05})]},   // সময়মতো
  {name: 'vow', why: 'reverse shot from the rock: low evening sun behind him; slow push in on his face, sad -> angry; he reaches for the rock', keys: [
    K(R.vow, 'dashrath', 'MS', 160, -3, 44, {push: 1.02}),
    K(ti(51) - 0.1, 'dashrath', 'MCU', 155, -8, 40, {move: 'dolly', lead: 0.1, dur: 1.6, push: 1.015}),   // প্রতিজ্ঞা
    K(ti(57), 'arms:dashrath', 'FS', 154, -3, 46, {move: 'dolly', lead: 0.38, dur: 0.5, push: 1})]},   // পথ
  {name: 'goats', why: 'the village: he hands the goats to the buyer, gets a cloth of coins; cut-in: hammer and chisel laid in his hands', keys: [
    K(R.goats, ['dashrath', 'chacha', 'prop:goats'], 'FS', -14, 9, 56, {push: 1, arc: 0, sy: 0.18}),
    K(ti(64) - 0.1, ['dashrath', 'prop:tools'], 'CU', -12, 8, 38, {move: 'dolly', lead: 0.1, dur: 0.7, arc: 0, push: 1.02})]},   // একটা (হাতুড়ি)
  {name: 'start', why: 'profile at the rock face, chisel set; the first strike on "ভাঙতে": chips, dust, a crack line', keys: [
    K(R.start, ['dashrath', 'prop:face'], 'FS', 25, 10, 44, {push: 1.04, sy: 0.16})]},
  {name: 'mock', why: 'three villagers laugh at him, he works on in the background, small; push to the one tapping his head on "পাগল"', keys: [
    K(R.mock, ['gramin1', 'gramin2', 'gramin4'], 'FS', 25, 6, 44, {push: 1.03}),
    K(ti(76) - 0.24, 'gramin2', 'MS', 18, 4, 40, {move: 'dolly', lead: 0.13, dur: 0.55})]},   // পাগল
  {name: 'daily', why: 'the same rock face, the sun races across the sky: he walks in again and strikes', keys: [
    K(R.daily, ['dashrath', 'prop:face'], 'FS', 30, 14, 46, {push: 1.02, sy: 0.16})]},
  {name: 'years', why: 'locked-off time-lapse: the counter board flips 1 / 10 / 22, the slot deepens, his hair greys', keys: [
    K(R.years, ['prop:slot', 'prop:count', 'pos:2.65,1,-5.05,0.5'], 'FS', 4, 6, 46, {push: 1, arc: 0, sy: 0.31})]},
  {name: 'dates', why: 'the map: 1960, the arrow sweeps, 1982', keys: [
    K(R.dates, ['prop:y60', 'prop:y82'], 'MS', 0, 2, 40, {push: 1.04})]},
  {name: 'path', why: 'travel through the finished cut toward the bright far end; 110 m on the path; the old man at the far end with his hammer', keys: [
    K(R.path, 'pos:0,1.6,-26,3', 'WS', 0, 6, 44, {push: 1.02}),
    K(ti(98) - 0.2, 'prop:c110', 'MS', 8.5, 8, 40, {move: 'dolly', lead: 0.1, dur: 0.7, sx: -0.1, arc: -0.5, push: 1}),   // 110
    K(ti(103) - 0.3, 'dashratho', 'FS', 0, 12, 40, {move: 'dolly', lead: 0.1, dur: 1.0})]},   // বানালেন।
  {name: 'shorter', why: 'the map: the long red 55 KM route fades, the short green line draws through the ridge: 15 KM', keys: [
    K(R.shorter, ['prop:map', 'prop:k55'], 'MS', 0, 2, 42, {push: 1.02}),
    K(ti(110) - 0.15, ['prop:map', 'prop:k15'], 'MS', 0, 4, 42, {move: 'dolly', lead: 0.1, dur: 0.6})]},   // 15
  {name: 'title', why: 'golden light: villagers walk out through the cut; he stands proud at the side; the MOUNTAIN MAN board on "Mountain"', keys: [
    K(R.title, ['dashratho', 'gramin3'], 'FS', -20, 6, 46, {push: 1.02}),
    K(ti(116) - 0.15, ['dashratho', 'prop:board'], 'FS', -10, 6, 44, {move: 'pan', lead: 0.1, dur: 0.6})]},   // Mountain
  {name: 'hammer', why: 'a slow push keeps the entire worn hammer on its stone above the words', keys: [
    K(R.hammer, 'prop:hamrest', 'FS', 1, 46, 38, {push: 1.04, sy: 0.19, arc: -6})]},
  {name: 'love', why: 'match the hammer to the brass pot in golden light, then pull back to reveal the finished pass', keys: [
    K(R.love, 'prop:potlove', 'MS', -12, 16, 40, {push: 1.03, sy: 0.11}),
    K(ti(128), 'pos:0,4,-8,6', 'WS', 2, 9, 46, {move: 'arc', lead: 0.09, dur: 0.84, sy: 0.17, push: 1, arc: 0})]},   // জন্মানো জেদ।
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
