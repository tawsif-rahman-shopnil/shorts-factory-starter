// CAMERA - "05_miss_unsinkable_woman": one take per beat (every beat is a new idea, place or date; every room change is a cut on
// a beat). Inside a take the camera travels subject to subject on the word. Faces stay out of the caption band (sy, or a cut).
// az 0 = camera on +z looking -z; az 90 = camera on +x looking -x. Ships' bows point +x, their starboard sides +z.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {D2R, X_U, NAME_O1, NAME_T2, NAME_B, HAWKE_NAME, W_RY, CONTACT, ICE, C1500, NUM16_L, LB, MINE, JB, YEAR, MODELS, CAL, BUOY, BUOY_R, NAMETAG,
  WARSEA, type V3} from './layout';

const plate = (p: V3, hw: number, hh: number, dz = 0.05): [V3, V3] => [p, [hw, hh, dz]];
export const PROPS: Props = {
  year: plate([YEAR[0][0], YEAR[0][1], YEAR[0][2] + 0.06], YEAR[1][0] / 2, YEAR[1][1] / 2),
  nameO: plate(NAME_O1, 2.1, 0.4), nameT: plate(NAME_T2, 2.1, 0.4), nameB: plate(NAME_B, 2.1, 0.4),
  c1500: plate([C1500[0][0], C1500[0][1], C1500[0][2] + 0.06], C1500[1][0] / 2, C1500[1][1] / 2),
  num16: plate([LB[0] + NUM16_L[0], NUM16_L[1], LB[2] + NUM16_L[2]], 0.3, 0.16),
  cal: plate([CAL[0][0], CAL[0][1], CAL[0][2] + 0.03], CAL[1][0] / 2, CAL[1][1] / 2, 0.03),
  buoy: plate(BUOY, BUOY_R, BUOY_R, 0.06),
  tag: plate([NAMETAG[0][0], NAMETAG[0][1], NAMETAG[0][2] + 0.06], NAMETAG[1][0] / 2, NAMETAG[1][1] / 2),
};
const pos = (p: V3, r: number) => `pos:${p[0]},${p[1]},${p[2]},${r}`;
const t = T;
const HZ = W_RY / D2R;
const boatCrew = ['woman', 'violet', 'man'];
const linerWide = pos([4, 6, 0], 15);
export const TAKES: Take[] = [
  {name: 'hook', why: 'night: the liner TITANIC bow-down behind a lifeboat; the stern lifts on "ডুবতে"; push in to Violet\'s calm face on "সবচেয়ে"', keys: [
    K(R.hook, ['grandma', 'violet', 'man'], 'FS', -6, 2, 46, {push: 1.03, arc: -2, sy: -0.14}),
    K(t('hook', 'সবচেয়ে') - 0.1, 'violet', 'MCU', 12, 4, 38, {move: 'dolly', lead: 0.15, dur: 0.9, push: 1.04})]},
  {name: 'intro', why: 'cut to the deck on a warm day: Violet in cap and apron walks to a passenger\'s table; her name tag pops; she sets a cup down on "কাজ"', keys: [
    K(R.intro, ['violet', 'prop:tag'], 'FS', 22, 5, 42, {track: 12, push: 1.02, sy: 0.09}),
    K(t('intro', 'কাজ') - 0.2, ['violet', 'youngman'], 'MS', 14, 6, 40, {move: 'arc', lead: 0.15, dur: 0.8, push: 1.03})]},
  {name: 'olympic', why: 'cut: the big year card 1911', keys: [K(R.olympic, 'prop:year', 'MS', 0, 2, 38, {push: 1.05})]},
  {name: 'olysea', why: 'cut to the sunny sea: the liner sails; the camera trucks along her hull to the bow name OLYMPIC on the word', keys: [
    K(R.olysea, linerWide, 'FS', 54, 7, 44, {push: 1.02, arc: 1, sy: 0.18}),
    K(t('olysea', 'Olympic'), 'prop:nameO', 'MS', 22, 3, 38, {move: 'arc', lead: 0.43, dur: 0.62})]},
  {name: 'hawke', why: 'wide: a grey warship comes alongside, close; push in to its hull text HMS HAWKE on "HMS"', keys: [
    K(R.hawke, pos([9, 4, 15], 16.7), 'FS', 40, 16, 48, {push: 1.01, arc: 1, sx: -0.1, sy: 0.28}),
    K(t('hawke', 'HMS'), pos(HAWKE_NAME, 2.2), 'MS', HZ - 12, 4, 38, {move: 'arc', lead: 0.35, dur: 0.7, push: 1.025})]},
  {name: 'crash1', why: 'the ram bow strikes the liner\'s side on "ধাক্কা" (kick, spray); pull back on "বাঁচল": she stays afloat with a dent', keys: [
    K(R.crash1, pos([CONTACT[0], 1.6, CONTACT[2] + 1.6], 3.2), 'MS', 62, 8, 42, {push: 1.03}),
    K(t('crash1', 'বাঁচল') - 0.1, pos([9, 4, 15], 16.7), 'FS', 43, 16, 48, {move: 'pullpush', bump: 0.05, lead: 0.1, dur: 0.9, sx: -0.1, sy: 0.28, push: 1, arc: 0})]},
  {name: 'safe', why: 'cut-in on deck: Violet at the rail, safe, a relieved breath', keys: [K(R.safe, 'violet', 'MS', 172, 4, 40, {push: 1.05})]},
  {name: 'titanic', why: 'cut: the big year card 1912', keys: [K(R.titanic, 'prop:year', 'MS', 0, 2, 38, {push: 1.05})]},
  {name: 'twins', why: 'two identical liners side by side in calm water (OLYMPIC left); arc to the new ship\'s bow on "sister"; TITANIC is painted on the word', keys: [
    K(R.twins, pos([9, 5, 0], 14), 'FS', 80, 10, 47, {push: 1.02, arc: 4, sy: 0.11}),
    K(t('twins', 'sister'), 'prop:nameT', 'MS', 152, 4, 38, {move: 'arc', lead: 0, dur: 1.1})]},
  {name: 'iceberg', why: 'night: the iceberg looms; the liner scrapes along it on "ধাক্কা"; tilt down to the freezing black water with frost mist on "হিমশীতল"', keys: [
    K(R.iceberg, pos([-4, 5, 2.6], 16.2), 'FS', 42, 8, 46, {push: 1.01, arc: 1, sy: 0.17}),
    K(t('iceberg', 'ধাক্কা'), pos([ICE[0] - 3.5, 3.7, ICE[2] - 2], 8.4), 'FS', -14, 13, 40, {move: 'arc', lead: 0.48, dur: 0.68, push: 1.01, sy: 0.18}),
    K(t('iceberg', 'হিমশীতল'), pos([4, 0.3, 9], 2.4), 'MS', 18, 38, 40, {move: 'dolly', lead: 0, dur: 0.85})]},
  {name: 'toll', why: 'very wide and quiet: the empty night sea where the ship was, floating debris; "1,500+" fades up on its word', keys: [
    K(R.toll, [pos([0, 0.6, 0], 4.5), 'prop:c1500'], 'FS', 0, 12, 44, {push: 1.03, arc: 1})]},
  {name: 'lifeboat', why: 'boat 16 at night, the liner far behind; push to the painted 16 on its word; pull back as the boat rows away and dawn rises', keys: [
    K(R.lifeboat, boatCrew, 'MS', 13, 7, 42, {push: 1.02, sy: 0.025}),
    K(t('lifeboat', '16-এ'), [...boatCrew, 'prop:num16'], 'CU', 16, 6, 38, {move: 'dolly', lead: 0.65, dur: 0.7, sy: 0.04, push: 1.02}),
    K(t('lifeboat', 'বেঁচে') - 0.1, boatCrew, 'WS', 18, 9, 42, {move: 'pullpush', bump: 0.05, lead: 0.1, dur: 0.95, track: 12, sy: 0.22})]},
  {name: 'war', why: 'cut: the big year card 1916', keys: [K(R.war, 'prop:year', 'MS', 0, 2, 38, {push: 1.05})]},
  {name: 'warsea', why: 'cut: a hazy grey sea, warship silhouettes and smoke on the horizon', keys: [K(R.warsea, pos([WARSEA[0], 4, WARSEA[2]], 15.1), 'FS', 32, 4, 44, {push: 1.02, sy: 0.12})]},
  {name: 'britannic', why: 'cut to the hospital ward: Violet, now a nurse, tucks a blanket on a bed', keys: [K(R.britannic, ['violetn', 'man'], 'MS', 18, 8, 40, {push: 1.03})]},
  {name: 'hship', why: 'cut to sea: the white hospital ship with red crosses; push to her bow name BRITANNIC on the word', keys: [
    K(R.hship, linerWide, 'FS', 54, 7, 44, {push: 1.02, arc: 1, sy: 0.18}),
    K(t('hship', 'Britannic'), 'prop:nameB', 'MS', 20, 3, 38, {move: 'arc', lead: 0.43, dur: 0.62})]},
  {name: 'mine', why: 'wide: a water-spout explosion bursts against the bow on "বিস্ফোরণ" (kick)', keys: [K(R.mine, pos([6, 5, 0], 15), 'FS', 52, 8, 44, {push: 1.02})]},
  {name: 'minec', why: 'cut-in: a round spiked sea mine bobbing', keys: [K(R.minec, pos([MINE[0], 0.55, MINE[2]], 0.9), 'MS', 10, 10, 38, {push: 1.05})]},
  {name: 'sinkb', why: 'back wide: the ship leans bow-down on "ডুবতে"', keys: [K(R.sinkb, linerWide, 'FS', 51, 8, 44, {push: 1.01, arc: 3, sy: 0.21})]},
  {name: 'jump', why: 'a lifeboat close to the sinking ship\'s stern; Violet stands, then leaps into the sea on "লাফ" (splash)', keys: [
    K(R.jump, pos([JB[0] - 0.1, 0.9, JB[2] + 0.6], 2.15), 'FS', 8, 13, 42, {push: 1.02, sy: 0.23, arc: -3})]},
  {name: 'hit', why: 'under water, blue-green: the dark hull passes overhead; on "আঘাত" a soft white flash and cartoon stars (no blood)', keys: [
    K(R.hit, pos([X_U, 4, 0], 1.55), 'FS', 0, -6, 44, {push: 1.06, sy: 0.18})]},
  {name: 'surface', why: 'cut to the surface: she bobs up beside a boat, a sailor reaches for her; alive on "বেঁচে"', keys: [K(R.surface, ['violetn', 'man'], 'MS', 18, 7, 40, {push: 1.02, sy: 0.08})]},
  {name: 'three', why: 'the three ships as little models light up one by one; an accident icon over each; push down to one small Violet on "একজনই"', keys: [
    K(R.three, [pos([MODELS[0][0], 1.5, 0], 1.6), pos([MODELS[2][0], 1.5, 0], 1.6)], 'CU', 0, 19, 44, {push: 1.02, arc: 1, sy: 0.05}),
    K(t('three', 'একজনই') - 0.15, 'violet', 'MS', 0, 16, 40, {move: 'dolly', lead: 0.15, dur: 0.8})]},
  {name: 'twist', why: 'golden day on deck: Violet, back in uniform, walks on with a suitcase; on "ছাড়েননি" she turns and smiles', keys: [
    K(R.twist, 'violet', 'FS', 22, 5, 42, {track: 12, sx: -0.16, push: 1.01}),
    K(t('twist', 'ছাড়েননি') - 0.25, 'violet', 'MS', 14, 4, 40, {move: 'dolly', lead: 0.1, dur: 0.7, sx: -0.15, push: 1.025})]},
  {name: 'ending', why: 'one take: Violet serving tea as the calendar flips; rise to the lifebuoy - MISS UNSINKABLE on "Miss"; slow push', keys: [
    K(R.ending, ['violet', 'magee', 'prop:cal'], 'FS', 14, 6, 42, {push: 1.01, sx: -0.08, arc: -2, sy: 0.06}),
    K(t('ending', 'Miss'), 'prop:buoy', 'MS', 6, 6, 38, {move: 'pullpush', bump: 0.04, lead: 0.62, dur: 0.8, push: 1.03, sy: 0.19})]},
];
export const KICKS: Kick[] = [
  {t: T('crash1', 'ধাক্কা') + 0.03, a: 0.9, z: 0.012},
  {t: T('mine', 'বিস্ফোরণ') + 0.03, a: 1.0, z: 0.014},
  {t: T('hit', 'আঘাত') + 0.03, a: 0.5, z: 0.006},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: T('hit', 'আঘাত') + 0.03, a: 0.55}];
