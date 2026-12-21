// CAMERA - "06_doctor_removed_his": one take per beat (every beat is a new idea, place or date; every room change is a cut on a
// beat). Inside a take the camera travels subject to subject on the word. Faces stay out of the caption band (single framings keep
// the head high; group framings with the seated patient use sy).
// az 0 = camera on +z looking -z (the cabin's back wall is at z 0, the cameras stand at +z); az 90 = camera on +x looking -x.
// Cut directly to the lamp on "cut" so the doctor's face never travels through the caption.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {TAG_PAT, CARD_27, CARD_NAME, CARD_APP, CARD_JAR, CARD_FLY, CARD_1961, CARD_ANT, SIGN, CHART, CAL, CLOCK, WIN, GLOBE, TRAY, TRAY_TOP, JAR, SYR, HAND, LAMP,
  MIRROR, CHAIR, THERMO, STAR, HOOK_P, HUTS, SZ_PAT, SZ_27, SZ_NAME, SZ_APP, SZ_JAR, SZ_FLY, SZ_1961, SZ_ANT, SZ_SIGN, SZ_CHART, SZ_CAL, CLOCK_R, type V3} from './layout';

/** a flat card: its face box sits just in front of the painted face (so nothing of the card itself hides it) */
const plate = (p: V3, s: [number, number], dz = 0.03): [V3, V3] => [[p[0], p[1], p[2] + 0.03], [s[0] / 2, s[1] / 2, dz]];
export const PROPS: Props = {
  tag: plate(TAG_PAT, SZ_PAT), c27: plate(CARD_27, SZ_27), name: plate(CARD_NAME, SZ_NAME), capp: plate(CARD_APP, SZ_APP), cjar: plate(CARD_JAR, SZ_JAR),
  fly: plate(CARD_FLY, SZ_FLY), y61: plate(CARD_1961, SZ_1961), ant: plate(CARD_ANT, SZ_ANT),
  sign: plate([SIGN[0], 1.75, SIGN[2] + 0.06], SZ_SIGN),
  chart: plate([CHART[0], CHART[1], CHART[2] + 0.02], SZ_CHART), cal: plate([CAL[0], CAL[1], CAL[2] + 0.02], SZ_CAL),
  clock: plate([CLOCK[0], CLOCK[1], CLOCK[2] + 0.04], [CLOCK_R * 2.15, CLOCK_R * 2.15]), win: plate([WIN[0], WIN[1], WIN[2] + 0.03], [1.0, 0.9]),
  globe: [GLOBE, [0.95, 0.95, 1.0]],
  tray: [[TRAY[0], TRAY_TOP + 0.05, TRAY[2]], [0.33, 0.05, 0.2]],
  jar: [[JAR[0], JAR[1] + 0.1, JAR[2]], [0.1, 0.1, 0.1]],
  syr: [SYR, [0.12, 0.12, 0.05]], hand: [HAND, [0.2, 0.12, 0.1]],
  lamp: [LAMP, [0.42, 0.14, 0.42]],
  mirror: [[MIRROR[0], 1.1, MIRROR[2]], [0.32, 0.36, 0.32]],
  chair: [[CHAIR[0], 0.7, CHAIR[2]], [0.35, 0.55, 0.3]],
  therm: [THERMO, [0.12, 0.38, 0.06]], star: [STAR, [0.15, 0.15, 0.05]],
};
const pos = (p: V3, r: number) => `pos:${p[0]},${p[1]},${p[2]},${r}`;
const t = T;
export const TAKES: Take[] = [
  {name: 'hook', why: 'the lone doctor on the endless white; crane up fast until he is a dot; DOCTOR + arrow lands on "doctor"', keys: [
    K(R.hook, 'rogozov', 'FS', 12, 8, 40, {push: 1.02}),
    K(t('hook', 'কিলোমিটারের'), pos([HOOK_P[0], 1.4, HOOK_P[2] - 0.4], 2.5), 'EWS', 8, 62, 40, {move: 'arc', lead: 0.1, dur: 2.3, sy: 0.12, push: 1.01})]},
  {name: 'patient', why: 'cut: the same man on the operating table under the lamp; PATIENT; he turns to us on "নিজেই"', keys: [
    K(R.patient, ['rogozov', 'prop:tag'], 'MS', 4, 14, 44, {push: 1.03})]},
  {name: 'place', why: 'the year 1961 over the globe; push down as the globe turns to the south pole and the pin drops: ANTARCTICA', keys: [
    K(R.place, ['prop:y61', 'prop:globe'], 'MS', 0, 4, 40, {push: 1.02}),
    K(t('place', 'Antarctica') - 0.2, ['prop:globe', 'prop:ant'], 'MS', 0, 12, 40, {move: 'dolly', lead: 0.1, dur: 0.9, push: 1.04})]},
  {name: 'station', why: 'the huts on the ice with the red flag; travel in to the RESEARCH STATION board on "research"', keys: [
    K(R.station, pos([HUTS[1][0] - 0.5, 2.6, -9.5], 5), 'FS', 8, 10, 40, {push: 1.02}),
    K(t('station', 'research') - 0.1, 'prop:sign', 'MS', 6, 6, 38, {move: 'dolly', lead: 0.1, dur: 0.8})]},
  {name: 'doctor', why: 'cut inside: the young surgeon in his white coat, 27; arc to his name card on "Leonid"', keys: [
    K(R.doctor, ['rogozov', 'prop:c27'], 'MS', 6, 6, 46, {push: 1.03}),
    K(t('doctor', 'Leonid') - 0.15, ['rogozov', 'prop:name'], 'FS', -6, 6, 46, {move: 'arc', lead: 0.28, dur: 0.72, push: 1.01})]},
  {name: 'pain', why: 'by his cot he doubles over (pain star at the belly); arc to the thermometer climbing on "জ্বর"', keys: [
    K(R.pain, ['rogozov', 'prop:star'], 'MS', -10, 8, 42, {push: 1.04}),
    K(t('pain', 'জ্বর') - 0.15, ['rogozov', 'prop:therm'], 'MS', -22, 6, 42, {move: 'arc', lead: 0.1, dur: 0.7})]},
  {name: 'diag', why: 'he looks at the anatomy chart; push past him to it: the appendix glows, APPENDICITIS', keys: [
    K(R.diag, ['rogozov', 'prop:chart'], 'MS', -22, 6, 44, {push: 1.02, sy: 0.12}),
    K(t('diag', 'appendicitis') - 0.2, ['prop:chart', 'prop:capp'], 'MS', 14, 4, 40, {move: 'dolly', lead: 0.1, dur: 0.9, push: 1.04})]},
  {name: 'risk', why: 'close on the chart: the glow throbs, a crack on "ফেটে"; on "মৃত্যু" arc to his face as the room darkens', keys: [
    K(R.risk, 'prop:chart', 'MS', 10, 3, 38, {push: 1.06}),
    K(t('risk', 'মৃত্যু') - 0.15, 'rogozov', 'MCU', -20, 4, 40, {move: 'arc', lead: 0.36, dur: 0.72, push: 1.04})]},
  {name: 'storm', why: 'cut outside: the huts in a blizzard; up to the NO FLIGHTS card on "plane"', keys: [
    K(R.storm, pos([300.5, 2.4, -9.5], 4.5), 'FS', -6, 8, 40, {push: 1.03}),
    K(t('storm', 'plane') - 0.15, 'prop:fly', 'MS', -4, 8, 38, {move: 'dolly', lead: 0.1, dur: 0.8})]},
  {name: 'alone', why: 'the common room: the crew look at each other, nobody in a white coat; pan to the empty doctor\'s chair on "doctor"', keys: [
    K(R.alone, ['polar1', 'polar3', 'polar2'], 'FS', 0, 8, 46, {push: 1.03}),
    K(t('alone', 'doctor'), 'prop:chair', 'MS', 20, 10, 40, {move: 'pan', lead: 0, dur: 0.85})]},
  {name: 'decision', why: 'at the frosted window, the storm behind; push in as he turns on "সিদ্ধান্ত"; ease back as the lamp clicks on', keys: [
    K(R.decision, ['rogozov', 'prop:win'], 'MS', 12, 6, 42, {push: 1.02}),
    K(t('decision', 'সিদ্ধান্ত') - 0.1, 'rogozov', 'MCU', 22, 4, 40, {move: 'dolly', lead: 0.1, dur: 1.2, push: 1.05}),
    K(t('decision', 'আজও') - 0.2, 'rogozov', 'MS', 16, 6, 42, {move: 'dolly', lead: 0.1, dur: 1.0})]},   // was an arc to az 32: the window wall swept through the lens (QA f1065-1110)
  {name: 'self', why: 'cap on, by the trolley; top-down on the instrument tray on "নিজেই", the blade catching the light', keys: [
    K(R.self, 'rogozovs', 'MS', 18, 6, 42, {push: 1.04}),
    K(t('self', 'নিজেই'), 'prop:tray', 'MCU', 6, 57, 42, {move: 'dolly', lead: 0.8, dur: 0.7, push: 1.015})]},
  {name: 'team', why: 'he sits on the table under the sheet; helper 1 hands a clamp on "instrument"; arc to helper 2 raising the mirror', keys: [
    K(R.team, ['rogozovs', 'polar1'], 'MS', 8, 12, 44, {push: 1.02, sy: 0.08}),
    K(t('team', 'আরেকজন') - 0.1, ['polar2', 'prop:mirror'], 'MS', 22, 8, 42, {move: 'arc', lead: 0.15, dur: 0.9})]},
  {name: 'incision', why: 'the syringe descends above the sheet on "anaesthesia"', keys: [
    K(R.incision, ['rogozovs', 'prop:syr'], 'MS', 4, 7, 42, {push: 1.012, sy: 0.084})]},
  {name: 'lamp', why: 'cut to the light on the spoken word, keeping the operation off screen', keys: [
    K(t('incision', 'cut'), 'prop:lamp', 'CU', 0, -28, 48, {sy: -0.19, arc: 0, settle: [0.015, 0.3], push: 1.005})]},
  {name: 'mirror', why: 'past his shoulder into the round mirror; then close on his face, eyes closed, working by feel', keys: [
    K(R.mirror, ['rogozovs', 'prop:mirror'], 'MS', 44, 8, 52, {push: 1.03}),
    K(t('mirror', 'কখনো', 2) - 0.1, 'rogozovs', 'MCU', 12, 8, 40, {move: 'arc', lead: 0.24, dur: 0.75})]},
  {name: 'weak', why: 'the wall clock ticks over him; he sags, helper 1 steadies him; push in as he sits up again on "আবার"', keys: [
    K(R.weak, ['rogozovs', 'polar1', 'prop:clock'], 'MS', 12, 4, 42, {push: 1.02, sy: 0.12}),
    K(t('weak', 'দুর্বল') - 0.15, ['rogozovs', 'polar1'], 'MS', -8, 8, 44, {move: 'arc', lead: 0.1, dur: 0.8, sy: 0.06}),
    K(t('weak', 'আবার') - 0.1, 'rogozovs', 'MCU', -16, 6, 40, {move: 'dolly', lead: 0.1, dur: 0.8, push: 1.05})]},
  {name: 'out', why: 'the clock hands spin two hours; travel to the little jar: the bean drops in, APPENDIX', keys: [
    K(R.out, 'prop:clock', 'MS', 0, -4, 38, {push: 1.05}),
    K(t('out', 'appendix'), ['prop:jar', 'prop:cjar'], 'MS', 5, 9, 40, {move: 'dolly', lead: 0.81, dur: 0.8, sy: 0.19, push: 1.018})]},
  {name: 'back', why: 'cut-in: the wall calendar advances through two weeks', keys: [K(R.back, 'prop:cal', 'MS', 0, 2, 38, {push: 1.06})]},
  {name: 'work', why: 'cut outside, a bright clear day: he walks out of the hut, back to work', keys: [K(R.work, 'rogozov', 'FS', 18, 8, 40, {track: 12, push: 1.02})]},
  {name: 'imagine', why: 'the dark cabin, one lamp: the camera slowly circles him, small and alone in the light', keys: [
    K(R.imagine, 'rogozovs', 'WS', -35, 14, 50, {arc: 45, push: 1.02})]},
  {name: 'hand', why: 'close on his gloved hand with the blade: it trembles; on "তবুও" the grip steadies; slow push on the glinting blade', keys: [
    K(R.hand, 'prop:hand', 'MS', 5, 54, 38, {push: 1.03, arc: -2}),
    K(t('hand', 'তবুও') - 0.1, 'prop:hand', 'MCU', 3, 48, 36, {move: 'dolly', lead: 0.1, dur: 1.2, push: 1.03, arc: -2})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: T('incision', 'cut') + 0.1, a: 0.45}];
