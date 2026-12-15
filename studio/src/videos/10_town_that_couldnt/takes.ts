// CAMERA - "10_town_that_couldnt": one take per beat (every beat is a new idea, place or date; every place change is a cut).
// One take starts mid-beat on a word, a place change: [cure2] the council hall -> the square on "stage".
// Inside a take the camera travels subject to subject on the word. Faces stay out of the caption band: single framings keep the
// head high; the crowd shots are high and wide (tiny faces) with the dance floor lifted by sy.
// az 0 = camera on +z looking -z (every place faces +z); az 90 = camera on +x looking -x.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {C, WELL, SIT, STG, POLE_H, BENCH, SHOES, CARD_HK, SZ_HK, TALLY, SZ_TALLY, C500, SZ_500, SCROLL, SZ_SCROLL, MAP, SZ_MAP, JULY, SZ_JULY, STRAS, SZ_STRAS,
  FRANCE, SZ_FRANCE, NAME, SZ_NAME, TR1, BOARD, SZ_BOARD, STOPS, CHP, type V3} from './layout';

/** a flat card: its face box sits just in front of the painted face (so nothing of the card itself hides it) */
const plate = (p: V3, s: [number, number], dz = 0.03): [V3, V3] => [[p[0], p[1], p[2] + 0.03], [s[0] / 2, s[1] / 2, dz]];
export const PROPS: Props = {
  hk: plate(CARD_HK, SZ_HK), tally: plate(TALLY, SZ_TALLY), c500: plate(C500, SZ_500),
  scroll: [SCROLL, [SZ_SCROLL[0] / 2 + 0.06, SZ_SCROLL[1] / 2 + 0.065, 0.11]],
  map: plate(MAP, SZ_MAP), july: plate(JULY, SZ_JULY), stras: plate(STRAS, SZ_STRAS), france: plate(FRANCE, SZ_FRANCE), name: plate(NAME, SZ_NAME),
  board: plate(BOARD, SZ_BOARD),
  // From the left post (-0.12) to the outer step (+0.65), cobbles to bunting.
  stage: [[STG.x + 0.265, (STG.h + POLE_H) / 2, STG.z], [STG.w / 2 + 0.385, (STG.h + POLE_H) / 2, STG.d / 2 + 0.12]],
  shoes: [[SHOES[0], SHOES[1] + 0.06, SHOES[2]], [0.16, 0.07, 0.14]],
  bench: [[BENCH[0], 0.3, BENCH[2]], [0.8, 0.3, 0.25]],
};
const pos = (p: V3, r: number) => `pos:${p[0]},${p[1]},${p[2]},${r}`;
const t = T;
export const TAKES: Take[] = [
  {name: 'hook', why: 'high over the orange roofs into the square: the 1518 sign on the cobbles; crane down as the whole square breaks into dance', keys: [
    K(R.hook, [pos(C, 3.4), 'prop:hk'], 'WS', 0, 40, 50, {push: 1.04, sy: 0.23}),
    K(t('hook', 'নাচতে') - 0.1, [pos(C, 3.75)], 'FS', 0, 16, 44, {move: 'dolly', lead: 0.1, dur: 1.1, push: 1.025, arc: 2, sy: 0.2})]},
  {name: 'cure', why: 'cut on "আর" to the lane: two doctors stroke their chins, then send the dancers on: "আরও নাচো।"', keys: [
    K(R.cure, ['doc1', 'doc2'], 'MS', 10, 5, 42, {push: 1.05})]},
  {name: 'city', why: 'the parchment map: JULY 1518; the pin drops on Strasbourg; pull back as FRANCE comes up', keys: [
    K(R.city, ['prop:july', 'prop:stras'], 'FS', 0, 3, 40, {push: 1.03, sy: 0.27}),
    K(t('city', 'France-এ') - 0.3, ['prop:map', 'prop:july'], 'FS', 0, 2, 42, {move: 'dolly', lead: 0.1, dur: 0.8, sy: 0.26})]},
  {name: 'troffea', why: 'the lane: her door opens, the FRAU TROFFEA tag; she walks into the street; push in to her red shoes as she starts to dance', keys: [
    K(R.troffea, ['troffea', 'prop:name'], 'FS', -8, 6, 44, {push: 1.03}),
    K(t('troffea', 'নাচতে') - 0.15, pos([TR1[0], 0.12, TR1[2]], 0.18), 'MS', 4, 10, 40, {move: 'arc', lead: 0.1, dur: 0.6})]},
  {name: 'nomusic', why: 'the square, empty and quiet: she dances alone by the well; the empty musicians bench; wide on the bare square', keys: [
    K(R.nomusic, ['troffea', pos([WELL[0], 0.6, WELL[2]], 0.9)], 'FS', 14, 8, 44, {push: 1.03}),
    K(t('nomusic', 'নেই') + 0.1, ['prop:bench'], 'FS', -10, 8, 42, {move: 'arc', lead: 0.1, dur: 0.6}),
    K(t('nomusic', 'উৎসব') - 0.15, [pos(C, 2.8)], 'WS', 5, 20, 44, {move: 'dolly', lead: 0.1, dur: 0.6, sy: 0.24})]},
  {name: 'hours', why: 'locked off, wide: she keeps dancing while the sun swings round and a night passes', keys: [
    K(R.hours, ['troffea', pos([WELL[0], 0.5, WELL[2]], 1.2)], 'WS', 22, 18, 44, {push: 1.02, sy: 0.16})]},
  {name: 'joined', why: 'a man drops his sack and joins; pull back to ten and the 10 card; pull back further to dozens', keys: [
    K(R.joined, ['troffea', 'tw1'], 'FS', 10, 6, 44, {push: 1.03}),
    K(t('joined', 'দশজন') - 0.2, [pos(C, 3.55), 'prop:tally'], 'FS', 6, 14, 46, {move: 'dolly', lead: 0.1, dur: 0.6, sy: 0.19}),
    K(t('joined', 'ডজন') - 0.25, [pos(C, 3.5)], 'WS', 0, 26, 50, {move: 'dolly', lead: 0.1, dur: 0.6, sy: 0.24})]},
  {name: 'hundreds', why: 'high and wide: the record scroll unrolls in the foreground; behind it the square fills with hundreds of dancers', keys: [
    K(R.hundreds, ['prop:scroll', pos([SCROLL[0], 1.1, 3.7], 1.45)], 'FS', 0, 16, 46, {push: 1.03, sy: 0.08}),
    K(t('hundreds', 'শত') - 0.4, [pos(C, 4.3), 'prop:scroll'], 'WS', 0, 32, 56, {move: 'dolly', lead: 0.2, dur: 1.05, sy: 0.23})]},
  {name: 'tired', why: 'low: dancers sag, she sits on the well rim, tired; close on her feet', keys: [
    K(R.tired, ['troffea', 'tw2'], 'FS', -12, 3, 44, {push: 1.03}),
    K(t('tired', 'পা') - 0.2, pos([SIT[0], 0.2, SIT[2]], 0.16), 'MS', -6, 8, 40, {move: 'arc', lead: 0.1, dur: 0.6})]},
  {name: 'nostop', why: 'she can not stop: she bounces up again, worried', keys: [
    K(R.nostop, 'troffea', 'MS', 8, 4, 40, {push: 1.05})]},
  {name: 'officials', why: 'the council hall: three councillors at the long table; closer on the one who rubs his head', keys: [
    K(R.officials, ['cnc1', 'cnc2', 'cnc3'], 'MS', 0, 6, 42, {push: 1.03}),
    K(t('officials', 'ভাবলেন') - 0.2, 'cnc1', 'MS', -10, 5, 40, {move: 'arc', lead: 0.1, dur: 0.5})]},
  {name: 'cure2', why: 'he lifts a finger, proud: the cure is more dancing', keys: [
    K(R.cure2, 'cnc2', 'MS', 6, 5, 40, {push: 1.05})]},
  {name: 'stage_up', why: 'cut on "stage" to the square: the planks slam into place and the wooden stage rises with its bunting', keys: [
    K(t('cure2', 'stage'), ['prop:stage'], 'FS', 26, 23, 44, {push: 1.01, arc: -4, sx: 0.09, sy: 0.27})]},
  {name: 'musicians', why: 'drummer and piper play on the stage; travel down to the crowd, which dances harder', keys: [
    K(R.musicians, ['mus1', 'mus2'], 'FS', 18, 5, 44, {push: 1.03, arc: 1, sy: 0.09}),
    K(t('musicians', 'যাতে') - 0.1, [pos([C[0] + 0.6, C[1], C[2] - 0.8], 2.65)], 'WS', 5, 10, 46, {move: 'dolly', lead: 0.1, dur: 0.9, arc: -3, sy: 0.34})]},
  {name: 'worse', why: 'the crowd swells and sags; travel to the councillors before the hall, shocked', keys: [
    K(R.worse, [pos([C[0] - 1, C[1], C[2]], 3.6)], 'WS', 6, 22, 52, {push: 1.03, arc: -2, sy: 0.23}),
    K(t('worse', 'খারাপ') - 0.3, ['cnc1', 'cnc2', 'cnc3'], 'FS', 10, 6, 44, {move: 'arc', lead: 0.1, dur: 0.6})]},
  {name: 'chapel', why: 'the chapel on the green in evening light: a slow line of tired dancers walks up the path', keys: [
    K(R.chapel, ['tw2', 'tw3', pos([CHP.x, CHP.h, CHP.z1 + 0.08], CHP.w / 2)], 'FS', -8, 10, 48, {push: 1.025, track: 16, sy: 0.24})]},
  {name: 'stops', why: 'they slow and stop one by one; a calm push in to her red shoes going still', keys: [
    K(R.stops, ['tw2', 'troffea', 'tw3'], 'FS', 0, 6, 44, {push: 1.04}),
    K(t('stops', 'থামে') - 0.35, pos([STOPS[2][0], 0.1, STOPS[2][2]], 0.18), 'MS', 6, 9, 40, {move: 'arc', lead: 0.1, dur: 0.6})]},
  {name: 'why', why: 'the square empty at dusk, the stage abandoned; the camera rises over the empty square and holds', keys: [
    K(R.why, ['prop:stage'], 'FS', -14, 8, 44, {push: 1.02, sy: 0.14}),
    K(t('why', 'কারণ') - 0.2, [pos(C, 4)], 'WS', -6, 34, 54, {move: 'dolly', lead: 0.1, dur: 1.1, sy: 0.2})]},
  {name: 'hysteria', why: 'the expert at the chalkboard: the empty basket, the cloud over the houses; MASS HYSTERIA', keys: [
    K(R.hysteria, ['expert', 'prop:board'], 'MS', 8, 4, 44, {push: 1.03}),
    K(t('hysteria', 'mass') - 0.25, ['prop:board'], 'FS', -14, 3, 42, {move: 'arc', lead: 0.1, dur: 0.6, arc: 3, sy: 0.15})]},
  {name: 'ending', why: 'the calm square today: the red shoes on the stage edge, 500; slow push in as they give one tiny tap', keys: [
    K(R.ending, ['prop:shoes', 'prop:c500'], 'FS', 0, 8, 44, {push: 1.03}),
    K(t('ending', 'এই') - 0.1, ['prop:shoes'], 'MS', 4, 10, 40, {move: 'dolly', lead: 0.1, dur: 1.4, push: 1.04})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
