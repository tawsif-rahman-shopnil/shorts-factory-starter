// CAMERA - "09_man_struck_by": one take per beat (every beat is a new idea, place or date; every place change is a cut).
// One take starts mid-beat on a word, a place change: [ending] the storm sky -> the calm lake on "আর".
// Inside a take the camera travels subject to subject on the word. Faces stay out of the caption band: single framings keep the
// head high; the crowd in [hook] is tiny in frame; group framings with people use sy where needed.
// az 0 = camera on +z looking -z (every place faces +z); az 90 = camera on +x looking -x.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {CROWD_C, TREE_MD, X_TW, TW_FLOOR, TW_APEX, BOOT_TW, YR_TW, TC, RP, BK0, BUCKET0, BK1, CL1, YR_TR, BOARD, SZ_BOARD, SEVEN, SZ_SEVEN, NAME, SZ_NAME,
  USA, SZ_USA, SIGN, SZ_SIGN, RANGER_LK, ROD_TIP, YR_LK, X_LK, BANNER, SZ_BANNER, CERT, SZ_CERT, HAT_C, CASE_S, PLAQUE, SZ_PLAQUE, SKY_C, type V3} from './layout';

/** a flat card: its face box sits just in front of the painted face (so nothing of the card itself hides it) */
const plate = (p: V3, s: [number, number], dz = 0.03): [V3, V3] => [[p[0], p[1], p[2] + 0.03], [s[0] / 2, s[1] / 2, dz]];
export const PROPS: Props = {
  board: plate(BOARD, SZ_BOARD), seven: plate(SEVEN, SZ_SEVEN), name: plate(NAME, SZ_NAME), usa: plate(USA, SZ_USA),
  sign: [[SIGN[0], SIGN[1], SIGN[2] + 0.06], [SZ_SIGN[0] / 2 * 0.95, SZ_SIGN[1] / 2, 0.06]],
  yrtw: plate(YR_TW, [1.15, 0.5]), yrlk: plate(YR_LK, [1.15, 0.5]),
  banner: plate(BANNER, SZ_BANNER), cert: plate(CERT, SZ_CERT), plaque: plate(PLAQUE, SZ_PLAQUE, 0.02),
  hat: [[HAT_C[0], HAT_C[1] + 0.08, HAT_C[2]], [0.22, 0.09, 0.22]],
  case: [[HAT_C[0], HAT_C[1] + CASE_S / 2 - 0.02, HAT_C[2]], [CASE_S / 2 + 0.02, CASE_S / 2 + 0.02, CASE_S / 2 + 0.02]],
};
const pos = (p: V3, r: number) => `pos:${p[0]},${p[1]},${p[2]},${r}`;
const t = T;
const hd = (p: V3, y = 1.12): V3 => [p[0], p[1] + y, p[2]];
export const TAKES: Take[] = [
  {name: 'hook', why: 'high over the stormy meadow: tiny picnickers, the lone tree far behind; slow creep in as the bolt drops on it', keys: [
    K(R.hook, [pos(CROWD_C, 6.8), pos([TREE_MD[0], 4.0, TREE_MD[2]], 2.5)], 'WS', 0, 14, 44, {push: 1.1, settle: [0, 0.01]})]},
  {name: 'seven', why: 'cut on "এই" to one man alone on the path; push in; the bolt hits him; dolly to the board as all seven slots flash', keys: [
    K(R.seven, 'ranger', 'MS', 12, 6, 40, {push: 1.08}),
    K(t('seven', 'সাতবার') - 0.25, 'prop:board', 'MS', 0, 4, 40, {move: 'dolly', lead: 0.1, dur: 0.6})]},
  {name: 'ranger', why: 'the ranger on the station porch with his ROY SULLIVAN tag; travel to the park sign with AMERICA; back to him for his badge', keys: [
    K(R.ranger, ['ranger', 'prop:name'], 'MS', -12, 6, 42, {push: 1.04}),
    K(t('ranger', 'America-র') - 0.1, ['prop:usa', 'prop:sign'], 'MS', 14, 4, 42, {move: 'arc', lead: 0.1, dur: 0.9}),
    K(t('ranger', 'ranger') - 0.25, 'ranger', 'MS', 8, 6, 40, {move: 'arc', lead: 0.1, dur: 0.8})]},
  {name: 'tower', why: 'the fire watchtower on its ridge: 1942 by its legs; crane up on "watchtower-এ" to him at the cabin railing', keys: [
    K(R.tower, ['prop:yrtw', pos([X_TW, 4.6, 0], 4.6)], 'WS', 18, 6, 44, {push: 1.03}),
    K(t('tower', 'watchtower-এ') - 0.1, 'ranger', 'MS', 16, 8, 40, {move: 'dolly', lead: 0.1, dur: 1.0})]},
  {name: 'foot', why: 'the bolt hits the cabin roof; the glow runs down through him to his boot; close on the boot as the toenail spark flies', keys: [
    K(R.foot, ['ranger', pos([X_TW, TW_APEX + 0.25, 0], 0.4)], 'FS', 18, 9, 44, {push: 1.03}),
    K(t('foot', 'নখ') - 0.2, pos(BOOT_TW, 0.32), 'MS', 24, 12, 40, {move: 'dolly', lead: 0.1, dur: 0.5})]},
  {name: 'car', why: 'the mountain road: the green ranger jeep under the storm, 1969 floating over it; tracking beside it; the bolt hits it', keys: [
    K(R.car, 'ranger', 'WS', 34, 8, 44, {track: 14, push: 1.03})]},
  {name: 'brows', why: 'over the folded-down windscreen: he grips the wheel; push in to his face as his eyebrows puff into smoke', keys: [
    K(R.brows, 'ranger', 'MS', 80, 6, 40, {track: 14, push: 1.04}),
    K(t('brows', 'ভুরু') - 0.3, 'ranger', 'MCU', 84, 4, 38, {move: 'dolly', lead: 0.1, dur: 0.5, track: 14})]},
  {name: 'shoulder', why: 'the path by the station: 1970; he walks, the bolt hits; closer as his shoulder smokes and he pats it out', keys: [
    K(R.shoulder, ['ranger', pos(YR_TR.shoulder, 0.5)], 'FS', -8, 6, 44, {track: 14, sy: 0.16}),
    K(t('shoulder', 'কাঁধ') - 0.2, 'ranger', 'MS', 16, 6, 40, {move: 'dolly', lead: 0.1, dur: 0.5})]},
  {name: 'hair', why: 'the porch: 1972; the bolt knocks his hat off; closer on his smoking frizzed hair', keys: [
    K(R.hair, [pos(hd(RP, 0.9), 0.75), pos(YR_TR.hair, 0.5)], 'MS', -10, 6, 42, {push: 1.03, sy: 0.08}),
    K(t('hair', 'চুল') - 0.2, pos(hd(RP, 1.15), 0.5), 'MS', -4, 6, 40, {move: 'dolly', lead: 0.1, dur: 0.5, sy: 0.1})]},
  {name: 'fear', why: 'low, looking up past him at the dark sky: he looks up, worried', keys: [
    K(R.fear, 'ranger', 'MS', 14, 3, 42, {push: 1.06})]},
  {name: 'bucket', why: 'he picks up the bucket by the door; the camera travels with him as he walks off with it', keys: [
    K(R.bucket, ['ranger', pos([BUCKET0[0], 0.25, BUCKET0[2]], 0.3)], 'FS', 24, 8, 44, {push: 1.03}),
    // a steady frame over his whole walk from the door to the path (head stays high in it)
    K(t('bucket', 'জল') - 0.1, pos([(BK0[0] + BK1[0]) / 2, 0.8, (BK0[2] + BK1[2]) / 2], 1.6), 'FS', 6, 8, 44, {move: 'arc', lead: 0.1, dur: 1.0})]},
  {name: 'fifth', why: 'on the path: 1973; the bolt; he tips the bucket over his own head - splash', keys: [
    K(R.fifth, ['ranger', pos(YR_TR.fifth, 0.5)], 'FS', -12, 6, 44, {push: 1.04})]},
  {name: 'cloud', why: 'wide: a little dark cloud follows him along the path; he stops and looks up at it', keys: [
    K(R.cloud, 'ranger', 'WS', 0, 10, 44, {track: 16, push: 1.03})]},
  {name: 'sixth', why: 'by the station wall: 1976; the bolt; he stands there blinking, bucket in hand', keys: [
    K(R.sixth, ['ranger', pos(YR_TR.sixth, 0.5)], 'FS', 10, 6, 44, {push: 1.04})]},
  {name: 'fishing', why: 'the calm lake: 1977; he fishes off the dock; drift round along the dock on "মাছ"; the bolt lands on the rod', keys: [
    K(R.fishing, ['ranger', 'prop:yrlk'], 'FS', 16, 8, 44, {push: 1.03}),
    K(t('fishing', 'মাছ') - 0.1, ['ranger', pos(ROD_TIP, 0.3)], 'FS', 40, 8, 44, {move: 'arc', lead: 0.1, dur: 1.0})]},
  {name: 'survived', why: 'the counter board, all seven lit, the big 7; one continuous pull back to him: grin and thumbs-up', keys: [
    K(R.survived, ['prop:board', 'prop:seven'], 'MS', 0, 3, 40, {push: 1.02}),
    K(t('survived', 'আর') - 0.1, ['prop:board', 'ranger'], 'FS', 6, 6, 44, {move: 'pullpush', lead: 0.1, dur: 1.2})]},
  {name: 'record', why: 'the calm exhibition hall: slow push across the GUINNESS WORLD RECORDS banner', keys: [
    K(R.record, 'prop:banner', 'MS', -10, 2, 42, {push: 1.04, arc: 8})]},
  {name: 'title', why: 'the framed record certificate: the bolt icons glow, the gold seal stamps on "মানে।"', keys: [
    K(R.title, 'prop:cert', 'MS', 6, 2, 40, {push: 1.05})]},
  {name: 'hat', why: 'push in to the glass case: the scorched ranger hat; pull back on "exhibition-এ" to the case among visitors', keys: [
    K(R.hat, ['prop:hat', 'prop:plaque'], 'MS', 8, 12, 40, {push: 1.06}),
    K(t('hat', 'exhibition-এ') - 0.1, ['prop:case', 'grandma', 'kid'], 'FS', 12, 10, 46, {move: 'pullpush', lead: 0.1, dur: 1.1})]},
  {name: 'ending', why: 'the storm clouds from below: seven bolts fan out one after another, each one soft flash', keys: [
    // the whole fan in frame: cloud base across the top, the seven bolts reaching down to the dark land
    K(R.ending, pos([SKY_C[0], 11, SKY_C[2] - 1], 7), 'WS', 0, -6, 56, {push: 1.04})]},
  {name: 'lake_end', why: 'cut on "আর": the calm lake at sunset, the ranger on the dock, hat on, bucket by him; slow push in', keys: [
    K(t('ending', 'আর'), ['ranger', pos([X_LK + 0.8, 1.0, -2.5], 0.8)], 'FS', 8, 6, 44, {push: 1.05})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
/** one soft flash per strike (the in-world bolt shows on the same frames); the ending's seven bolts are fainter */
export const FLASHES: Flash[] = [
  {t: T('hook', 'বাজ'), a: 0.28, d: 3}, {t: T('seven', 'বাজ'), a: 0.5, d: 3}, {t: T('foot', 'বাজ'), a: 0.5, d: 3}, {t: T('car', 'দ্বিতীয়বার'), a: 0.5, d: 3},
  {t: T('shoulder', 'তৃতীয়বার'), a: 0.5, d: 3}, {t: T('hair', 'চতুর্থবার'), a: 0.5, d: 3}, {t: T('fifth', 'পঞ্চমবার'), a: 0.5, d: 3},
  {t: T('sixth', 'ষষ্ঠবার'), a: 0.5, d: 3}, {t: T('fishing', 'সময়'), a: 0.5, d: 3},
  ...[0, 1, 2, 3, 4, 5, 6].map((i) => ({t: T('ending', 'সাতবার') + i * 0.2, a: 0.16, d: 2})),
];
void TW_FLOOR; void TC; void BK0; void BK1; void CL1; void RANGER_LK; void HAT_C;
