// CAMERA - "08_only_person_confirmed": one take per beat (every beat is a new idea, place or moment; every room change is a cut).
// Two takes start mid-beat on a word, each a location change: [strike] space -> the house roof on "আঘাত" (white flash), [ending]
// space -> the living room on "এসে". Inside a take the camera travels subject to subject on the word.
// Faces stay out of the caption band: single framings keep the head high; group framings with the seated woman use sy.
// az 0 = camera on +z looking -z (the rooms' back walls are at z 0, the cameras stand at +z); az 90 = camera on +x looking -x.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {SOFA, SOFA_SEAT, RADIO, RADIO_W, RADIO_D, RADIO_H, HOLE, HOLE_S, HIP, ROCK_FLOOR, ROCK_R, ROCK_CASE, ROCK_PORCH, CLIP, SZ_CLIP, CARD_NAME, SZ_NAME,
  CARD_KG, SZ_KG, CARD_MET, SZ_MET, CARD_1ST, SZ_1ST, REPORT, SZ_REPORT, SP, EARTH, EARTH_R, PLINTH_H, CASE_S, SIGN_M, SZ_SIGN_M, LABEL_M, SZ_LABEL_M,
  X_H, SIGN_H, SZ_SIGN_H, CARD_CAL, SZ_CAL, CARD_USA, SZ_USA, ROOF_HIT, ANN_SIT, type V3} from './layout';

/** a flat card: its face box sits just in front of the painted face (so nothing of the card itself hides it) */
const plate = (p: V3, s: [number, number], dz = 0.03): [V3, V3] => [[p[0], p[1], p[2] + 0.03], [s[0] / 2, s[1] / 2, dz]];
export const PROPS: Props = {
  name: plate(CARD_NAME, SZ_NAME), kg: plate(CARD_KG, SZ_KG), met: plate(CARD_MET, SZ_MET), first: plate(CARD_1ST, SZ_1ST),
  clip: plate(CLIP, SZ_CLIP, 0.02),
  report: [[REPORT[0], REPORT[1] + 0.03, REPORT[2]], [SZ_REPORT[0] / 2, 0.02, SZ_REPORT[1] / 2]],
  hole: [[HOLE[0], HOLE[1] - 0.08, HOLE[2]], [HOLE_S / 2, 0.05, HOLE_S / 2]],
  radio: [[RADIO[0], RADIO_H / 2, RADIO[2]], [RADIO_W / 2 + 0.02, RADIO_H / 2 + 0.02, RADIO_D / 2 + 0.03]],
  rockf: [ROCK_FLOOR, [ROCK_R + 0.04, ROCK_R + 0.02, ROCK_R + 0.04]],
  ptrock: [ROCK_PORCH, [ROCK_R + 0.22, ROCK_R + 0.03, ROCK_R + 0.06]],
  case: [[ROCK_CASE[0], PLINTH_H + CASE_S / 2 + 0.01, ROCK_CASE[2]], [CASE_S / 2 + 0.03, CASE_S / 2 + 0.03, CASE_S / 2 + 0.03]],
  signm: plate(SIGN_M, SZ_SIGN_M), label: plate(LABEL_M, SZ_LABEL_M),
  signh: plate([SIGN_H[0], 2.25, SIGN_H[2]], SZ_SIGN_H), cal: plate(CARD_CAL, SZ_CAL), usa: plate(CARD_USA, SZ_USA),
};
const pos = (p: V3, r: number) => `pos:${p[0]},${p[1]},${p[2]},${r}`;
const t = T;
const sofaPt: V3 = [SOFA[0], SOFA_SEAT + 0.3, SOFA[2]];
const air: V3 = [HOLE[0], 1.95, HOLE[2]];
const limb: V3 = [EARTH[0], EARTH[1] + EARTH_R, EARTH[2]];
const house: V3 = [X_H, 2.9, 3.15];   // on the house front, above the porch roof (a point inside the house would be hidden by it)
export const TAKES: Take[] = [
  {name: 'hook', why: 'the warm sleepy living room: she dozes on the sofa under the blanket; slow creep in, her head high', keys: [
    K(R.hook, ['annh', pos(sofaPt, 0.9)], 'FS', 12, 10, 42, {push: 1.14, sy: 0.08})]},
  {name: 'strike', why: 'cut to space: the glowing stone streaks past the Earth; tilt down after it on "মহাকাশ"', keys: [
    K(R.strike, pos([SP[0] + 1.6, SP[1] + 1.8, 0.4], 1.4), 'MS', 18, 4, 44, {push: 1.02}),
    K(t('strike', 'মহাকাশ') - 0.1, [pos([SP[0] - 1.2, SP[1] - 1.2, 0.4], 1.2), pos(limb, 2.5)], 'WS', 14, 10, 44, {move: 'pan', lead: 0.1, dur: 0.9})]},
  {name: 'roof', why: 'cut on "আঘাত": straight down on the little house roof as the white hit flashes', keys: [
    K(t('strike', 'আঘাত'), pos(ROOF_HIT, 3.2), 'WS', 20, 62, 42, {push: 1.06})]},
  {name: 'date', why: 'the white house on a calm autumn day; 30 NOVEMBER 1954 in the sky; pull back past the SYLACAUGA sign; AMERICA', keys: [
    K(R.date, ['prop:cal', pos(house, 3.6)], 'WS', 6, 10, 44, {push: 1.03}),
    K(t('date', 'Sylacauga') - 0.1, ['prop:signh', pos(house, 3.6)], 'WS', 38, 6, 44, {move: 'dolly', lead: 0.1, dur: 0.9}),
    K(t('date', 'America') - 0.1, ['prop:usa', 'prop:signh'], 'MS', 30, 4, 42, {move: 'pan', lead: 0.1, dur: 0.6})]},
  {name: 'sofa', why: 'inside: ANN HODGES on her name tag; travel along the sofa on "sofa-য়"; she pulls the blanket up and dozes off', keys: [
    K(R.sofa, ['annh', 'prop:name'], 'MS', 8, 8, 42, {push: 1.03}),
    K(t('sofa', 'sofa-য়') - 0.1, ['annh', pos(sofaPt, 0.8)], 'MS', -24, 10, 44, {move: 'arc', lead: 0.1, dur: 0.8, sy: 0.06})]},
  {name: 'hole', why: 'from low, looking up: the ceiling bursts on "হঠাৎ", daylight through the hole; push up into it; the black stone drops in', keys: [
    K(R.hole, 'prop:hole', 'MS', 18, -50, 46, {push: 1.04}),
    // the stone itself drops through the hole here, so the hole is framed as a point (the stone in front of it is the action, not a block)
    K(t('hole', 'কালো') - 0.2, [pos([HOLE[0], HOLE[1] - 0.08, HOLE[2]], 0.45), pos([HOLE[0], 2.2, HOLE[2]], 0.25)], 'MS', 14, -38, 44, {move: 'dolly', lead: 0.1, dur: 0.8})]},
  {name: 'fall', why: 'slow motion: the stone hangs in the air, 4 KG; tilt down with it as it smashes the radio on "radio-তে"', keys: [
    K(R.fall, [pos(air, 0.35), 'prop:kg'], 'MS', 8, 2, 42, {push: 1.04}),
    K(t('fall', 'radio-তে') - 0.35, 'prop:radio', 'MS', 14, 14, 42, {move: 'dolly', lead: 0.1, dur: 0.5})]},
  {name: 'hit', why: 'the dented radio; on "লাফিয়ে" follow the bounce in an arc to her side: bonk stars on "কোমরে", she jolts awake', keys: [
    K(R.hit, 'prop:radio', 'MS', 18, 16, 42, {push: 1.03}),
    K(t('hit', 'লাফিয়ে') - 0.1, ['annh', pos(HIP, 0.3)], 'MS', 12, 8, 44, {move: 'arc', lead: 0.1, dur: 0.9, sy: 0.04})]},
  {name: 'rock', why: 'down on the rug: slow push to the pitted stone; METEORITE beside it on "meteorite"', keys: [
    K(R.rock, 'prop:rockf', 'MS', 20, 34, 40, {push: 1.08}),
    K(t('rock', 'meteorite') - 0.15, ['prop:rockf', 'prop:met'], 'MS', 8, 26, 40, {move: 'dolly', lead: 0.1, dur: 0.7})]},
  {name: 'space', why: 'cut to space: the stone drifts among the stars, a slow arc round it; pull back to the Earth on "মহাকাশ"', keys: [
    K(R.space, pos(SP, 0.5), 'MS', -24, 8, 40, {arc: 30, push: 1.02}),
    K(t('space', 'মহাকাশ') - 0.1, [pos(SP, 0.5), pos(limb, 2.5)], 'WS', 8, 14, 44, {move: 'pullpush', lead: 0.1, dur: 1.0})]},
  {name: 'bruise', why: 'the doctor at the sofa holds up his clipboard; push to it: the big blue patch blooms on the diagram on "নীল"', keys: [
    K(R.bruise, ['hdoctor', 'annh'], 'FS', 16, 8, 44, {push: 1.03}),
    K(t('bruise', 'নীল') - 0.25, 'prop:clip', 'MS', 6, 4, 40, {move: 'dolly', lead: 0.1, dur: 0.7})]},
  {name: 'fine', why: 'thumbs-up on "সুস্থ", she sits up and smiles; pull back and rise on "ইতিহাসের": 1ST glows over the room', keys: [
    K(R.fine, ['annh', 'hdoctor'], 'MS', 10, 8, 44, {push: 1.03, sy: 0.04}),
    K(t('fine', 'ইতিহাসের') - 0.1, ['annh', 'hdoctor', 'prop:first'], 'FS', 4, 14, 46, {move: 'arc', lead: 0.1, dur: 1.0, sy: 0.12})]},
  {name: 'proof', why: 'insert, top-down on the side table: the report sheet with her name; the red PROOF stamp thumps down on "প্রমাণ"', keys: [
    K(R.proof, 'prop:report', 'MS', 0, 72, 40, {push: 1.06})]},
  {name: 'fight', why: 'the front porch, the stone on the little table; the two women step in from left and right, face to face', keys: [
    K(R.fight, ['annh', 'landlady', 'prop:ptrock'], 'FS', 0, 8, 42, {push: 1.04, track: 14})]},
  {name: 'landlady', why: 'push in on the landlady: she points down at the lawn on "জমিতে", reaches for the stone on "আমার"', keys: [
    K(R.landlady, ['landlady', 'prop:ptrock'], 'MS', -26, 6, 42, {push: 1.05})]},
  {name: 'ann', why: 'round to Ann: she taps her sore side on "গায়ে" and pulls the stone back to her on "আমার"', keys: [
    K(R.ann, ['annh', 'prop:ptrock'], 'MS', 26, 6, 42, {push: 1.05})]},
  {name: 'museum', why: 'the quiet hall: MUSEUM lights up; push in to the stone in its glass case with its METEORITE label on "দান"', keys: [
    K(R.museum, ['prop:case', 'prop:signm'], 'FS', 0, 4, 44, {push: 1.03, sy: 0.22}),
    K(t('museum', 'দান') - 0.15, ['prop:case', 'prop:label'], 'MS', 12, 10, 40, {move: 'dolly', lead: 0.1, dur: 0.9})]},
  {name: 'ending', why: 'space once more: the stone tumbles past the stars and the Earth', keys: [
    K(R.ending, [pos([SP[0] + 0.3, SP[1] + 0.2, 0.2], 1.6), pos(limb, 2.5)], 'WS', -10, 10, 44, {push: 1.04})]},
  {name: 'sofa_end', why: 'cut on "এসে": the empty sofa, the blanket and the hole of light above; slow push in landing on the sofa', keys: [
    K(t('ending', 'এসে'), [pos(sofaPt, 0.9), pos([HOLE[0], HOLE[1] - 0.3, HOLE[2]], 0.3)], 'FS', 10, 2, 44, {push: 1.12})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: T('strike', 'আঘাত'), a: 0.85, d: 5}];
void ANN_SIT;
