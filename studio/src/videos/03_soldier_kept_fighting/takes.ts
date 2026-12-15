// CAMERA - "03_soldier_kept_fighting": one take per beat (every beat is a new idea, place or date; every room change is a cut).
// Inside a take the camera travels subject to subject on the word. Faces stay out of the caption band (sy, or a cut).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {X_J, BANNER, ERA, MAP_H, NAME_H, ORDER_H, SIGN_S, CARD_1944, CARD_29, CARD_WAR, CARD_1974, CARD_NAME_J, THOUGHT, CARD_END,
  HIDE, SCREEN, TV, SOL_OUT1} from './layout';

export const PROPS: Props = {
  banner: [BANNER, [2.35, 0.7, 0.05]],
  era: [ERA, [1.1, 0.4, 0.05]],
  map: [MAP_H, [1.0, 0.7, 0.05]],
  nameH: [NAME_H, [1.15, 0.35, 0.05]],
  order: [ORDER_H, [1.25, 0.5, 0.05]],
  sign: [[SIGN_S[0], 1.75, SIGN_S[2]], [1.05, 0.36, 0.05]],
  c1944: [CARD_1944, [0.85, 0.38, 0.05]],
  c29: [CARD_29, [1.0, 0.38, 0.05]],
  war: [CARD_WAR, [0.8, 0.56, 0.05]],
  c1974: [CARD_1974, [0.85, 0.38, 0.05]],
  suzuki: [CARD_NAME_J, [1.15, 0.35, 0.05]],
  thought: [THOUGHT, [0.42, 0.42, 0.05]],
  end: [CARD_END, [1.65, 0.65, 0.05]],
  tv: [[TV[0], 1.0, TV[2]], [0.6, 0.75, 0.3]],
  screen: [SCREEN, [0.4, 0.3, 0.02]],
  rifle: [[SOL_OUT1[0] - 0.34 - 0.5, 0.06, SOL_OUT1[2] + 0.12], [0.6, 0.08, 0.1]],
};
const t = T;
const HIDE_PT = `pos:${HIDE[0]},1.0,${HIDE[2]},1.3`;   // the hide in the wide (not a hero prop: the bush he hides behind stands in front)
export const TAKES: Take[] = [
  {name: 'hook', why: 'the 1945 street party: the crowd cheers under the bunting; push to the banner as "1945" slams in', keys: [
    K(R.hook, ['man', 'youngwoman', 'shopper2', 'prop:banner'], 'WS', 0, 6, 44, {sy: 0.5, push: 1.03}),
    K(t('hook', '1945') - 0.1, 'prop:banner', 'MS', 0, 3, 40, {sy: 0.4, move: 'dolly', lead: 0.15, dur: 0.6, push: 1.03})]},
  {name: 'alone', why: 'hard cut to the silent jungle: one soldier alone with his rifle; arc to him and the 29 YEARS card', keys: [
    K(R.alone, 'jpm1', 'MS', 18, 6, 40, {push: 1.04}),
    K(t('alone', '29') - 0.1, ['jpm1', 'prop:c29'], 'MS', 6, 4, 40, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.03})]},
  {name: 'officer', why: 'cut: the army office - the young officer at attention and his name card; then the desk behind', keys: [
    K(R.officer, ['jpm1', 'prop:nameH'], 'MS', 0, 4, 40, {push: 1.03}),
    K(t('officer', 'officer।') - 0.15, ['jpm1', 'jpm2'], 'FS', -18, 6, 42, {move: 'arc', lead: 0.15, dur: 0.6})]},
  {name: 'island', why: 'cut: the Lubang shore - he walks up the sand from the boat; arc to the island board', keys: [
    K(R.island, ['jpm1', 'prop:c1944'], 'FS', 12, 6, 44, {sy: 0.15, track: 12}),
    K(t('island', 'Lubang') - 0.1, ['jpm1', 'prop:sign'], 'FS', -10, 6, 44, {move: 'arc', lead: 0.2, dur: 0.9, track: 12})]},
  {name: 'order', why: 'cut back to the office: the commander gives the order; push to NEVER SURRENDER', keys: [
    K(R.order, ['jpm2', 'jpm1'], 'MS', -28, 6, 42, {sy: 0.15, push: 1.03}),
    K(t('order', 'কখনো') - 0.1, 'prop:order', 'MS', 0, 2, 40, {sy: 0.35, move: 'dolly', lead: 0.15, dur: 0.6, push: 1.03})]},
  {name: 'leaflets', why: 'cut: the jungle sky - the plane crosses over the clearing', keys: [
    K(R.leaflets, `pos:${X_J},14,-4,4`, 'FS', 0, -20, 56, {push: 1.02})]},
  {name: 'leafland', why: 'cut on "leaflet": the papers flutter down round him; WAR IS OVER', keys: [
    K(t('leaflets', 'leaflet') - 0.1, 'jpm1', 'FS', 10, 4, 44, {push: 1.02, track: 0}),
    K(t('leaflets', 'War', 2) - 0.1, ['jpm1', 'prop:war'], 'MS', 4, 4, 40, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.03})]},
  {name: 'trick', why: 'cut close: he thinks - an enemy trick - then slips back toward the hide', keys: [
    K(R.trick, 'jpm1', 'MS', -16, 4, 40, {push: 1.04}),
    K(t('trick', 'শত্রুর') - 0.1, 'jpm1', 'MCU', -8, 3, 36, {move: 'dolly', lead: 0.15, dur: 0.5}),
    K(t('trick', 'জঙ্গলে') - 0.1, ['jpm1', HIDE_PT], 'FS', 12, 8, 44, {move: 'pullpush', bump: 0.08, lead: 0.15, dur: 0.8, track: 12})]},
  {name: 'years', why: 'cut wide: years pass at the hide; his companions leave one by one; push in on him alone', keys: [
    K(R.years, ['jpm1', HIDE_PT], 'WS', 8, 8, 44, {sy: 0.2, push: 1.02}),
    K(t('years', 'মারা') - 0.1, 'jpm1', 'MS', 0, 4, 40, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.03})]},
  {name: 'decades', why: 'cut to the street years later: the shop sign flips 1950s -> 1960s', keys: [
    K(R.decades, ['shopper2', 'prop:era'], 'MS', 8, 10, 42, {sy: 0.3, track: 12}),
    K(t('decades', '1960-এর') - 0.15, 'prop:era', 'MS', 0, 10, 40, {sy: 0.45, move: 'dolly', lead: 0.15, dur: 0.6, push: 1.03})]},
  {name: 'world', why: 'cut: a family round a new TV; push to the screen as a man steps on the moon', keys: [
    K(R.world, ['jpw1', 'aud1', 'kid'], 'MS', 18, 6, 42, {push: 1.03}),
    K(t('world', 'TV') - 0.1, ['kid', 'prop:tv'], 'MS', 30, 6, 40, {move: 'arc', lead: 0.15, dur: 0.7}),
    K(t('world', 'চাঁদে') - 0.1, 'prop:screen', 'MS', 0, 2, 38, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.03})]},
  {name: 'holdout', why: 'cut: still in the jungle, still on patrol; arc in as he fights his own war', keys: [
    K(R.holdout, 'jpm1', 'FS', 14, 6, 44, {track: 12}),
    K(t('holdout', 'war') - 0.1, 'jpm1', 'MS', -10, 4, 40, {move: 'arc', lead: 0.2, dur: 0.8, track: 12})]},
  {name: 'traveller', why: 'cut: 1974 - a young traveller walks in; his name; the soldier steps out in front of him', keys: [
    K(R.traveller, ['youngman', 'prop:c1974'], 'FS', 16, 6, 44, {sy: 0.25, track: 12}),
    K(t('traveller', 'Norio') - 0.1, ['youngman', 'prop:suzuki'], 'MS', 8, 4, 42, {move: 'arc', lead: 0.15, dur: 0.7, track: 12}),
    K(t('traveller', 'খুঁজে') - 0.1, ['jpm1', 'youngman'], 'FS', -8, 6, 44, {move: 'pullpush', bump: 0.08, lead: 0.15, dur: 0.8})]},
  {name: 'condition', why: 'cut: two-shot - he keeps his rifle and states his condition; push to him on "weapons"', keys: [
    K(R.condition, ['jpm1', 'youngman'], 'MS', -20, 5, 42),
    K(t('condition', 'অস্ত্র') - 0.1, 'jpm1', 'MCU', -12, 3, 36, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.03})]},
  {name: 'commander', why: 'cut close: his eyes go far away; the thought panel of his commander', keys: [
    K(R.commander, 'jpm1', 'MCU', 14, 3, 36, {push: 1.03, track: 0, smooth: 0}),
    K(t('commander', 'commander') - 0.1, ['jpm1', 'prop:thought'], 'MS', 8, 4, 40, {move: 'arc', lead: 0.15, dur: 0.7})]},
  {name: 'return', why: 'cut: the shore again - the old commander lands with the order paper', keys: [
    K(R.return, 'jpm2', 'FS', -50, 6, 44, {sy: 0.15, track: 12}),
    K(t('return', 'নিয়ে') - 0.1, 'jpm2', 'MS', -30, 4, 42, {move: 'dolly', lead: 0.15, dur: 0.7})]},
  {name: 'reading', why: 'cut: the clearing - the commander reads the order; the soldier at attention; 29 YEARS', keys: [
    K(R.reading, ['jpm2', 'jpm1'], 'MS', 10, 5, 42, {push: 1.03}),
    K(t('reading', '29') - 0.1, ['jpm1', 'prop:c29'], 'MS', 0, 4, 40, {move: 'arc', lead: 0.15, dur: 0.7})]},
  {name: 'rifle', why: 'cut close: he lowers the rifle and lays it down on the word', keys: [
    K(R.rifle, 'jpm1', 'MS', -18, 6, 40, {push: 1.03}),
    K(t('rifle', 'নামিয়ে') - 0.1, ['jpm1', 'prop:rifle'], 'FS', -10, 14, 42, {move: 'dolly', lead: 0.15, dur: 0.8})]},
  {name: 'ending', why: 'pull back and up from the two men to the whole clearing; the big 29 YEARS on the last word', keys: [
    K(R.ending, ['jpm1', 'jpm2'], 'FS', 6, 8, 44, {push: 1.02}),
    K(t('ending', '29') - 0.15, ['jpm1', 'jpm2', 'prop:end'], 'WS', 0, 12, 46, {sy: 0.4, move: 'pullpush', bump: 0.06, lead: 0.15, dur: 1.0})]},
];
export const KICKS: Kick[] = [{t: T('hook', '1945') + 0.03, a: 0.5, z: 0.01}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
