// STAGE - "Yamaguchi" (the man who survived both atomic bombs): who / what is where per frame. Identity timeline: frame f = voice time f / 30.
// Scenes are grouped by LOCATION so poses cross-fade inside a continuous camera take; every location change is a cut.
import {TOTAL, shotAt, T, S, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt, type Key} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {JapanFx} from '../../engine/kits/japan/japan';
import {CLOCK, BLUEPRINT, CLOUD_H, CLOUD_N, END_CLOUDS, DESKN, DESK9, PODIUMP, AGEB, ENDP, OFFN, SSIGN} from '../../engine/kits/japan/japanData';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: JapanFx};

const F = (s: number) => Math.round(s * 30);
/** frame at which word n of `word` in beat `shot` starts */
const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
const k01 = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a)));
const ease = (t: number) => t * t * (3 - 2 * t);
type Act = Parameters<typeof seq>[1];
type Gz = V3 | 'cam';
/** v3.1 eye-lines: [frame, target] keys; a new target is turned to over `n` frames (rig gaze0/gk) instead of snapping in one frame */
const gz = (f: number, keys: [number, Gz][], n = 6): {gaze: Gz; gaze0?: Gz; gk?: number} => {
  let i = 0; while (i + 1 < keys.length && keys[i + 1][0] <= f) i++;
  const [k0, tg] = keys[i]; return i === 0 || f - k0 >= n ? {gaze: tg} : {gaze: tg, gaze0: keys[i - 1][1], gk: (f - k0) / n};
};

const BEAT_SCENE: Record<string, string> = {hook: 'street', hiro: 'street', arrive: 'street', clock: 'street', flash: 'street', dist: 'street',
  hurt: 'ruin', alive1: 'ruin', train: 'station', home: 'country', naga: 'arrival', aug9: 'office', office: 'office', boss: 'office', window: 'office', second: 'office',
  alive2: 'wreck', y2009: 'records', age: 'hall', peace: 'hall', end: 'end'};
/** the location at frame f (TAKESTART: every location change must be a camera cut) */
export const sceneOf = (f: number) => BEAT_SCENE[shotAt(f).name];
/** the Hiroshima cloud: a fireball with the flash, then it boils up on "bisphoron" and keeps growing */
const cloudH = (t: number) => 0.12 * Math.min(1, Math.max(0, (t - 12.3) / 0.3)) + 0.88 * ease(Math.min(1, Math.max(0, (t - 13.45) / 3.6)));
const cloudN = (t: number) => 0.15 * Math.min(1, Math.max(0, (t - 46.77) / 0.3)) + 0.85 * ease(Math.min(1, Math.max(0, (t - 46.95) / 1.7)));
/** train: locomotive front x */
const TRAIN_STOP = 92, COACH_WIN = -15.03;   // Yamaguchi stands at the 5th window of the first coach
/** switches on the same frames as the shots (S = beat start frame), so stage and camera cut together */
export const trainX = (f: number) => {
  const t = f / 30;
  if (f < S('home')) return TRAIN_STOP + (t > 24.68 ? 0.6 * (t - 24.68) ** 2 : 0);   // standing at Hiroshima, pulls away on "train"
  if (f < S('naga')) return 160 + 8 * (t - S('home') / 30);                          // the line through the fields
  const ts = 29.9; return t < ts ? TRAIN_STOP - 3 * (ts - t) ** 2 : TRAIN_STOP;      // rolls into Nagasaki and stops
};

export function stage(f: number): Stage {
  const P: PersonP[] = [], fx: JapanFx = {}, t = f / 30, sc = sceneOf(f), extra: string[] = [];
  const add = (who: PersonP['who'], p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who, p, ...seq(f, list), ...o});
  const skyH: V3 = [CLOUD_H[0], 40, CLOUD_H[2]];
  switch (sc) {
    case 'street': {   // (shorts-factory: his eye-line now runs through the walk - it switched on in one frame when he stopped, GAZESNAP f168)
      // Hiroshima, 6 August 1945, morning: he walks up to the shipyard office; 8:15; the flash; the cloud; "3 km"
      const keys: Key[] = [[-40, -9.0, 5.9], [F(0), -7.0, 5.6], [F(4.6), 1.0, 2.62], [F(5.6), 1.9, 2.45]];
      const [x, z] = pathAt(keys, f), walking = f < F(5.6);
      add('yamaguchi', [x, 0, z], [[-40, 'walk', 'happy'], [F(5.6), 'idle', 'happy'], [w('arrive', 'engineer') + 2, 'present', 'proud'], [w('arrive', 'অফিসের') + 4, 'point', 'happy'],
        [w('arrive', 'এসেছিলেন') + 2, 'idle', 'happy'], [w('clock', 'সকাল') - 4, 'idle', 'neutral'], [w('flash', 'flash'), 'slump', 'shock'], [w('flash', 'বিস্ফোরণ') - 2, 'idle', 'shock'],
        [w('dist', 'blast'), 'idle', 'surprised']],
        {seed: 11.3, ...(walking ? {pace: 2.8} : {}), ...gz(f, [[0, [BLUEPRINT[0], 1.7, BLUEPRINT[2]]], [F(6.6), [8.4, 1.6, 0]], [F(7.4), 'cam'], [F(8.4), [CLOCK[0], CLOCK[1], CLOCK[2]]], [F(10.5), [-6, 30, -120]], [F(12.2), skyH]])});
      if (t < 8.58) {   // two townspeople walking past (morning life)
        add('jpw1', [6.5 - 1.3 * t, 0, 8.4], [[0, 'walk', 'happy']], {bg: true, seed: 4.1, pace: 2.1});
        add('jpm1', [-15.5 + 1.25 * t, 0, 7.6], [[0, 'walk', 'neutral']], {bg: true, seed: 7.7, pace: 2.05});
      }
      fx.clockMin = t < T('clock', '15') ? 14 : 15;
      fx.clouds = [{p: CLOUD_H, k: cloudH(t), s: 0.72}];
      if (shotAt(f).name === 'dist') { fx.arc = ease(k01(f, w('dist', 'blast') - 6, w('dist', 'কিলোমিটার'))); fx.arcLabel = k01(f, w('dist', '3'), w('dist', '3') + 9); }
      break;
    }
    case 'ruin': {   // the same street, flattened: his ears ring, his body is burnt - but he is alive
      fx.ruin = 1; fx.smoke = 1; fx.fires = 1; fx.clouds = [{p: CLOUD_H, k: 1, s: 0.72 + 0.04 * k01(f, F(18.25), F(22.86))}]; fx.clockMin = 15;
      const p: V3 = [1.6, 0, 3.3];
      add('yamasoot', p, [[F(18.25), 'tired', 'shock'], [w('hurt', 'শরীর') - 3, 'slump', 'sad'], [w('alive1', 'কিন্তু') - 2, 'idle', 'surprised'], [w('alive1', 'রইলেন'), 'proud', 'tired']],
        gz(f, [[0, [p[0] + 1.5, 1.2, p[2] + 3]], [F(21.3), 'cam']]));
      const r = 1 - k01(f, w('hurt', 'শরীর') - 4, w('hurt', 'শরীর') + 6);
      if (r > 0) fx.ring = [p[0], 1.15, p[2], r];
      break;
    }
    case 'station': {   // next day: bandaged, he stands in the train at Hiroshima; it pulls away on "train"
      const tx = trainX(f); fx.trainX = tx; fx.station = 'HIROSHIMA'; fx.clouds = [{p: CLOUD_H, k: 1, s: 0.8, pale: 1}];
      add('yamab', [tx + COACH_WIN, 0.5, 3.45], [[F(22.86), 'idle', 'tired'], [w('train', 'train') - 2, 'idle', 'sad']], {...gz(f, [[0, 'cam'], [F(24.4), [tx + 10, 1.6, 9]]]), inCar: true, seed: 13.9});
      add('jpm2', [tx - 18.0, 0.5, 3.4], [[F(22.86), 'idle', 'sad']], {inCar: true, gaze: [tx - 15, 1.5, 3.4], seed: 5.3});
      add('jpw1', [70.5, 0, 6.8], [[F(22.86), 'idle', 'sad'], [w('train', 'train') + 6, 'wave', 'sad']], {bg: true, gaze: [tx - 15, 1.6, 3.5]});
      add('jpm1', [86.0, 0, 7.2], [[F(22.86), 'idle', 'tired']], {bg: true, gaze: [tx - 10, 1.6, 3.5]});
      break;
    }
    case 'country': {   // the line through the rice fields, home toward Nagasaki
      const tx = trainX(f); fx.trainX = tx;
      add('yamab', [tx + COACH_WIN, 0.5, 3.45], [[F(25.81), 'idle', 'tired'], [w('home', 'নিজের', 2) - 3, 'idle', 'sad']], {...gz(f, [[0, [tx + 20, 1.2, 12]], [F(26.6), 'cam']]), inCar: true, seed: 13.9});
      add('jpm2', [tx - 18.0, 0.5, 3.4], [[F(25.81), 'idle', 'sad']], {inCar: true, gaze: [tx - 15, 1.5, 3.4], seed: 5.3});
      break;
    }
    case 'arrival': {   // the train rolls into a station: NAGASAKI
      const tx = trainX(f); fx.trainX = tx; fx.station = 'NAGASAKI';
      add('yamab', [tx + COACH_WIN, 0.5, 3.45], [[F(28.36), 'idle', 'tired'], [w('naga', 'Nagasaki') - 3, 'idle', 'surprised']], {...gz(f, [[0, [tx + 6, 1.5, 9]], [F(29.4), [SSIGN[0], SSIGN[1], SSIGN[2]]]]), inCar: true, seed: 13.9});
      add('jpm2', [tx - 18.0, 0.5, 3.4], [[F(28.36), 'idle', 'neutral']], {inCar: true, gaze: [tx - 15, 1.5, 3.4], seed: 5.3});
      add('jpw2', [96.5, 0, 7.4], [[F(28.36), 'idle', 'neutral']], {bg: true, gaze: [tx - 15, 1.6, 3.5]});
      break;
    }
    case 'office': {   // Nagasaki, 9 August: he tells his boss how one bomb wiped out a city; the boss laughs; the window goes white
      const [dx, , dz] = DESKN, BOSS: V3 = [dx, 0, dz - 0.74], YB: V3 = [dx + 1.2, 0, dz + 0.95], WIN: V3 = [(OFFN.win[0] + OFFN.win[1]) / 2, 1.9, 0];
      const toWin = t > 46.6;
      add('boss', BOSS, [[F(30.83), 'cross', 'neutral'], [w('office', 'কীভাবে'), 'cross', 'smirk'], [w('boss', 'বললেন') - 2, 'talk', 'smirk'], [w('boss', 'একটা') - 2, 'shrug', 'smug'],
        [w('boss', 'পুরো') - 2, 'point', 'smirk'], [w('boss', 'পাগল') - 3, 'talk', 'grin'], [w('window', 'আর') + 2, 'idle', 'smug'], [w('window', 'flash') + 1, 'idle', 'shock']],
        {sit: true, ...gz(f, [[0, [YB[0], 1.5, YB[2]]], [F(46.6) + 1, [WIN[0] - 0.6, 1.9, -2]]])});
      add('yamab', YB, [[F(30.83), 'idle', 'worried'], [w('office', 'ব্যান্ডেজে'), 'talk', 'worried'], [w('office', 'কীভাবে') - 2, 'present', 'worried'], [w('office', 'পুরো') - 3, 'cheer', 'shock'],
        [w('boss', 'Boss') - 10, 'idle', 'worried'], [w('boss', 'পাগল'), 'shrug', 'sad'],   // (shorts-factory: arms down before the camera arcs to the boss - on the cut word the lowering arm swept through the frame without him, LIMBPOP f1144)
        [w('window', 'আর') + 4, 'idle', 'worried'], [w('window', 'flash') + 1, 'slump', 'shock']],
        gz(f, [[0, [BOSS[0], 1.2, BOSS[2]]], [F(44.2) + 1, [WIN[0], 1.9, -1]], [F(46.6) + 1, [WIN[0], 1.9, -2]]]));
      fx.calN = '9 AUGUST|1945';
      fx.winGlow = t > 46.6 ? Math.max(0, 1 - (t - 46.77) / 1.4) * (t >= 46.77 ? 1 : 0) : 0;
      fx.clouds = [{p: CLOUD_N, k: cloudN(t), s: 0.6}];
      break;
    }
    case 'wreck': {   // the office after the blast: dust, papers - and Yamaguchi gets up again
      const [dx, , dz] = DESKN, BOSS: V3 = [dx, 0, dz - 0.74], YB: V3 = [dx + 1.2, 0, dz + 0.95];
      fx.calN = '9 AUGUST|1945'; fx.wreck = 1; fx.clouds = [{p: CLOUD_N, k: 1, s: 0.6 + 0.03 * k01(f, F(48.88), F(51.57))}];
      add('boss', BOSS, [[F(48.88), 'slump', 'shock'], [w('alive2', 'আবার') + 6, 'idle', 'surprised']], {sit: true, gaze: [YB[0], 1.5, YB[2]]});
      add('yamab', YB, [[F(48.88), 'slump', 'tired'], [w('alive2', 'Yamaguchi') + 4, 'tired', 'shock'], [w('alive2', 'আবার') - 2, 'idle', 'surprised'], [w('alive2', 'গেলেন') - 2, 'proud', 'tired']],
        gz(f, [[0, [OFFN.win[0] + 1.6, 1.9, -2]], [F(50.0) + 1, 'cam']]));
      break;
    }
    case 'records': {   // 2009: Japan officially recognises him as a survivor of both bombs
      const [dx, , dz] = DESK9, OFFC: V3 = [dx, 0, dz - 0.74], YO: V3 = [dx + 1.2, 0, dz + 0.95];
      add('official', OFFC, [[F(51.57), 'idle', 'neutral'], [w('y2009', 'officially') - 2, 'present', 'happy'], [w('y2009', 'স্বীকার') + 6, 'idle', 'happy']],   // (no 'point' here: off-camera during the certificate close-up, its arm flicked into the top of the frame for one frame)
        {sit: true, ...gz(f, [[0, [dx + 0.15, 0.8, dz + 0.12]], [F(54.8), [YO[0], 1.5, YO[2]]]])});
      add('yamaold', YO, [[F(51.57), 'idle', 'neutral'], [w('y2009', 'স্বীকার'), 'idle', 'surprised'], [w('y2009', 'বেঁচে') - 3, 'proud', 'happy']],
        gz(f, [[0, [dx + 0.15, 0.8, dz + 0.12]], [F(55.9), 'cam']]));
      fx.cert = f >= w('y2009', 'স্বীকার') ? 1 : 0; fx.tick1 = f >= w('y2009', 'দুটো') ? 1 : 0; fx.tick2 = f >= w('y2009', 'bomb') ? 1 : 0;
      break;
    }
    case 'hall': {   // he lived to 93 and spent the rest of his life speaking against nuclear weapons
      const YO: V3 = [PODIUMP[0] - 0.05, 0, PODIUMP[2] - 0.62];
      add('yamaold', YO, [[F(57.51), 'idle', 'neutral'], [w('age', '93') + 4, 'proud', 'happy'], [w('peace', 'আর') - 2, 'talk', 'neutral'], [w('peace', 'nuclear') - 3, 'present', 'proud'], [w('peace', 'কথা') - 2, 'talk', 'proud']],
        gz(f, [[0, [AGEB[0], 1.45, AGEB[2]]], [F(60.2), 'cam']]));
      // the audience stands in the hall, facing the stage (seen in the reverse shot on "aar baki jibon")
      const look: V3 = [YO[0], 1.2, YO[2]];
      add('aud1', [-122.7, 0, 10.5], [[F(57.51), 'idle', 'neutral'], [w('peace', 'জীবন'), 'idle', 'happy']], {gaze: look});
      add('aud2', [-121.95, 0, 10.3], [[F(57.51), 'idle', 'happy'], [w('peace', 'বাকি'), 'idle', 'proud']], {gaze: look});
      add('aud3', [-121.2, 0, 10.55], [[F(57.51), 'idle', 'neutral'], [w('peace', 'জীবন') + 4, 'idle', 'happy']], {gaze: look});
      add('jpw2', [-122.35, 0, 11.5], [[F(57.51), 'idle', 'neutral']], {gaze: look, bg: true});
      add('jpm1', [-121.55, 0, 11.55], [[F(57.51), 'idle', 'happy']], {gaze: look, bg: true});
      fx.age = 29 + 64 * ease(k01(f, F(57.51), w('age', '93') + 14)); fx.banner = k01(f, w('peace', 'nuclear'), w('peace', 'nuclear') + 9);
      break;
    }
    case 'end': {   // golden hour: twice death stood in front of him - twice he left it behind
      const keys: Key[] = [[F(64.0), ENDP[0], ENDP[2] - 5.0], [F(67.5), ENDP[0] + 0.3, ENDP[2] - 0.6]];
      const [x, z] = pathAt(keys, f), walking = f < F(67.5);
      add('yamaold', [x, 0, z], [[F(64.0), 'walk', 'neutral'], [F(67.5), 'idle', 'happy'], [w('end', 'পেছনে'), 'proud', 'happy']], walking ? {seed: 9.2, pace: 1.9} : {seed: 9.2, gaze: 'cam'});
      const s = 0.6 - 0.22 * ease(k01(f, F(67.9), F(69.4)));
      fx.clouds = END_CLOUDS.map((p) => ({p, k: 1, s, pale: 1}));
      break;
    }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0, fx};
}
