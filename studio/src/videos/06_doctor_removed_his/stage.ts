// STAGE - "06_doctor_removed_his": who / what is where per frame. Identity timeline: frame f = voice time f / 30.
// Every motion is timed from S(beat) / w(beat, word) (BEATSYNC); every location change is a camera cut (sceneOf, TAKESTART:
// every beat here starts its own take, and each beat stays in one place).
// People are generic kit cartoons only: the doctor = 'rogozov' (white coat) / 'rogozovs' (same, surgical cap), the crew =
// 'polar1' (driver, knitted cap), 'polar2' (parka, moustache), 'polar3' (radio man). The real name appears only as a text card.
// Non-graphic: no blood, wound or open body ever; the sheet covers him, the surgery is told by faces, lamp, mirror and tray.
import {TOTAL, shotAt, T, S} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {R_SIT, P_COT, P_DIAG, R_DOC, R_WIN, R_STAND, H1, H2, W1, CREW, CHAIR, CHART, WIN, TRAY, TRAY_TOP, MIRROR, HOOK_P, WALK0, WALK1, THERMO,
  type V3} from './layout';
export {TOTAL, shotAt};

/** story fx (numbers only: a text fx would count as a jump for BEATSYNC) */
export type Fx = {
  storm: number;                                   // ice: 0 clear day, 1 blizzard (dome + driving snow)
  doc: number; pat: number; y61: number; ant: number; c27: number; cName: number; cApp: number; fly: number; cJar: number;   // text cards (pop 0..1)
  globe: number; pin: number;                      // map: globe tilt toward the south pole 0..1, pin drop 0..1
  star: number; therm: number; thermK: number;     // [pain]: pain star pop, thermometer shown, its red line 0..1
  glow: number; crack: number;                     // anatomy chart: appendix glow 0..1, crack line 0..1
  lamp: number; flare: number;                     // surgical lamp on 0..1, white flare 0..1
  lap: number;                                     // 1 = he sits on the table under the sheet
  mirror: number;                                  // mirror raised 0..1
  syr: number; syrK: number;                       // syringe shown, pushed down 0..1
  hand: number; shake: number;                     // hero gloved hand with the blade shown, trembling 0..1
  clock: number; cal: number;                      // wall clock hours, calendar time lapse 0..1
  bean: number;                                    // the little pink bean drops into the jar 0..1
  coat: number;                                    // the white coat hangs on the empty chair ([alone])
};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: Fx};

const F = (s: number) => Math.round(s * 30);
/** frame at which word n of `word` in beat `shot` starts */
const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
const k01 = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a)));
const ease = (t: number) => t * t * (3 - 2 * t);
type Act = Parameters<typeof seq>[1];
type Gz = V3 | 'cam';
/** eye-lines: [frame, target] keys; a new target is turned to over `n` frames instead of snapping (GAZESNAP) */
const gz = (f: number, keys: [number, Gz][], n = 10): {gaze: Gz; gaze0?: Gz; gk?: number} => {
  let i = 0; while (i + 1 < keys.length && keys[i + 1][0] <= f) i++;
  const [k0, tg] = keys[i]; return i === 0 || f - k0 >= n ? {gaze: tg} : {gaze: tg, gaze0: keys[i - 1][1], gk: (f - k0) / n};
};
/** constant-speed walk between two points over frames a..b (standing at the ends); pace = speed / 0.61 (PACE) */
const lin = (f: number, a: number, b: number, p0: V3, p1: V3): V3 => { const u = k01(f, a, b); return [p0[0] + (p1[0] - p0[0]) * u, 0, p0[2] + (p1[2] - p0[2]) * u]; };
const speed = (a: number, b: number, p0: V3, p1: V3) => Math.hypot(p1[0] - p0[0], p1[2] - p0[2]) / ((b - a) / 30);
/** a card pop: 0 before the word, up to 1 over 9 frames */
const card = (f: number, at: number) => k01(f, at - 1, at + 8);
const head = (p: V3, y = 1.15): V3 => [p[0], y, p[2]];

const BEAT_SCENE: Record<string, string> = {hook: 'ice', patient: 'med', place: 'map', station: 'ice', doctor: 'med', pain: 'med', diag: 'med', risk: 'med',
  storm: 'ice', alone: 'common', decision: 'med', self: 'med', team: 'med', incision: 'med', mirror: 'med', weak: 'med', out: 'med', back: 'med',
  work: 'ice', imagine: 'med', hand: 'med'};
/** the location at frame f (TAKESTART: every location change is a camera cut; every beat starts a take) */
export const sceneOf = (f: number) => BEAT_SCENE[shotAt(f).name];

const DOC = 6.1, H1S = 7.3, H2S = 8.6, CR3 = 9.4;   // fixed seeds (SEED)
const SIT_BEATS = ['patient', 'team', 'incision', 'mirror', 'weak', 'out', 'imagine', 'hand'];

/** wall clock (hours): creeps all the time; the hands spin two hours on "দু'ঘণ্টা" */
const clockAt = (f: number) => { const a = w('out', "দু'ঘণ্টা"); return 9.4 + f / 30 / 90 + 2 * ease(k01(f, a, a + 24)); };

export function stage(f: number): Stage {
  const P: PersonP[] = [], b = shotAt(f).name;
  const fx: Fx = {storm: 0, doc: 0, pat: 0, y61: 0, ant: 0, c27: 0, cName: 0, cApp: 0, fly: 0, cJar: 0, globe: 0, pin: 0, star: 0, therm: 0, thermK: 0,
    glow: 0, crack: 0, lamp: 1, flare: 0, lap: SIT_BEATS.includes(b) ? 1 : 0, mirror: 0, syr: 0, syrK: 0, hand: 0, shake: 0, clock: clockAt(f), cal: 0, bean: 0, coat: 0};
  const add = (who: PersonP['who'], p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who, p, ...seq(f, list), ...o});
  const sitAt = (who: PersonP['who'], list: Act, o: Partial<PersonP> = {}) => add(who, R_SIT, list, {sit: true, seed: DOC, ...o});
  const trayPt: V3 = [TRAY[0], TRAY_TOP + 0.1, TRAY[2]], mirPt: V3 = [MIRROR[0], 1.1, MIRROR[2]], lap: V3 = [R_SIT[0] + 0.1, 0.55, R_SIT[2] + 0.45];

  switch (b) {
    // ---------------- the ice ----------------
    case 'hook': {   // one tiny doctor alone on the endless white; the camera rises until he is a dot; DOCTOR + arrow on "doctor"
      fx.doc = card(f, w('hook', 'doctor'));
      add('rogozov', HOOK_P, [[S('hook'), 'idle', 'worried']], {seed: DOC, ...gz(f, [[0, [HOOK_P[0] + 3, 1.3, HOOK_P[2] + 4]], [w('hook', 'মধ্যে'), [HOOK_P[0], 30, HOOK_P[2] + 12]]])});
      break;
    }
    case 'station': break;   // the huts, the red flag and the RESEARCH STATION board (set only)
    case 'storm': {          // blizzard over the huts; NO FLIGHTS on "plane"
      fx.storm = 1; fx.fly = card(f, w('storm', 'plane'));
      break;
    }
    case 'work': {           // a clear bright day: he walks out of the hut, back to work
      const a = S('work'), e = S('imagine'), p = lin(f, a, e, WALK0, WALK1);
      add('rogozov', p, [[a, 'walk', 'happy']], {seed: DOC, pace: speed(a, e, WALK0, WALK1) / 0.61, gaze: [p[0] + 1.2, 1.3, p[2] + 3]});
      break;
    }
    // ---------------- the map ----------------
    case 'place': {          // 1961; the globe turns to the bottom, a red pin drops on the white continent
      const ant = w('place', 'Antarctica');
      fx.y61 = card(f, w('place', '1961'));
      fx.globe = ease(k01(f, S('place') + 4, ant));
      fx.pin = ease(k01(f, ant, ant + 10)); fx.ant = card(f, ant + 6);
      break;
    }
    // ---------------- the common room ----------------
    case 'alone': {          // the crew look at each other: nobody in a white coat; all eyes go to the empty doctor's chair
      fx.coat = 1;
      const d = w('alone', 'doctor'), ch: V3 = [CHAIR[0], 0.9, CHAIR[2]];
      add('polar1', CREW[0], [[S('alone'), 'idle', 'worried'], [d, 'idle', 'sad']], {seed: H1S, ...gz(f, [[0, head(CREW[1])], [d, ch]])});
      add('polar3', CREW[1], [[S('alone'), 'idle', 'sad']], {seed: CR3, ...gz(f, [[0, head(CREW[2])], [d + 4, ch]])});
      add('polar2', CREW[2], [[S('alone'), 'cross', 'worried'], [d + 6, 'idle', 'sad']], {seed: H2S, ...gz(f, [[0, head(CREW[0])], [d + 8, ch]])});
      break;
    }
    // ---------------- the medroom ----------------
    case 'patient': {        // the same man on the table under the lamp; PATIENT; he turns to us on "নিজেই"
      fx.pat = card(f, w('patient', 'patient'));
      sitAt('rogozov', [[S('patient'), 'idle', 'tired']], gz(f, [[0, lap], [w('patient', 'নিজেই'), 'cam']]));
      break;
    }
    case 'doctor': {         // the young surgeon: 27 on the word (the beat's first word), then his name card
      const name = w('doctor', 'Leonid');
      fx.c27 = card(f, w('doctor', '27')) * (1 - ease(k01(f, name - 16, name - 8)));
      fx.cName = card(f, name); fx.lamp = 0;
      add('rogozov', R_DOC, [[S('doctor'), 'proud', 'proud']], {seed: DOC, gaze: 'cam'});
      break;
    }
    case 'pain': {           // he doubles over by his cot; a pain star at the belly; the thermometer climbs on "জ্বর"
      const p1 = w('pain', 'পেটে'), p2 = w('pain', 'জ্বর');
      fx.lamp = 0; fx.star = card(f, p1); fx.therm = 1; fx.thermK = ease(k01(f, p2, p2 + 24));
      add('rogozov', P_COT, [[S('pain'), 'idle', 'neutral'], [p1 - 2, 'slump', 'worried'], [p2, 'tired', 'sad']],
        {seed: DOC, ...gz(f, [[0, 'cam'], [p1, [P_COT[0], 0.6, P_COT[2] + 1]], [p2 + 4, [THERMO[0], THERMO[1], THERMO[2]]]])});
      break;
    }
    case 'diag': {           // he looks at the anatomy chart: the appendix glows red; APPENDICITIS
      const a = w('diag', 'appendicitis');
      fx.lamp = 0; fx.glow = ease(k01(f, a, a + 10)); fx.cApp = card(f, a);
      add('rogozov', P_DIAG, [[S('diag'), 'think', 'worried'], [a - 2, 'idle', 'shock']], {seed: DOC, gaze: [CHART[0], CHART[1], CHART[2]]});
      break;
    }
    case 'risk': {           // the glow throbs, a crack runs across it on "ফেটে"; his face drops on "মৃত্যু"
      const c = w('risk', 'ফেটে'), m = w('risk', 'মৃত্যু');
      fx.lamp = 0; fx.cApp = 1; fx.glow = 0.78 + 0.22 * Math.sin((f - S('risk')) * 0.32); fx.crack = ease(k01(f, c, c + 12));
      add('rogozov', P_DIAG, [[S('risk'), 'idle', 'worried'], [m - 2, 'slump', 'sad']],
        {seed: DOC, ...gz(f, [[0, [CHART[0], CHART[1], CHART[2]]], [m, [P_DIAG[0] + 0.3, 0.3, P_DIAG[2] + 1.2]]])});
      break;
    }
    case 'decision': {       // at the frosted window, the storm behind; he turns to the tray on "সিদ্ধান্ত"; the lamp clicks on
      const d = w('decision', 'সিদ্ধান্ত'), l = w('decision', 'শুনলে');
      fx.lamp = ease(k01(f, l, l + 4));
      add('rogozov', R_WIN, [[S('decision'), 'idle', 'worried'], [d, 'proud', 'angry']],
        {seed: DOC, ...gz(f, [[0, [WIN[0], WIN[1], WIN[2]]], [d, trayPt], [w('decision', 'যা'), 'cam']], 12)});
      break;
    }
    case 'self': {           // cap on, at the trolley: he will operate on himself; top-down on the blade
      add('rogozovs', R_STAND, [[S('self'), 'proud', 'proud']], {seed: DOC, ...gz(f, [[0, 'cam'], [w('self', 'নিজেই') - 8, trayPt]])});
      break;
    }
    case 'team': {           // helper 1 hands a clamp on "instrument"; helper 2 raises the mirror on "ধরলেন"
      const i = w('team', 'instrument'), dl = w('team', 'দিলেন'), m = w('team', 'ধরলেন');
      fx.mirror = ease(k01(f, m, m + 12));
      sitAt('rogozovs', [[S('team'), 'idle', 'neutral']], gz(f, [[0, head(H1, 1.2)], [w('team', 'আরেকজন'), mirPt]]));
      add('polar1', H1, [[S('team'), 'idle', 'neutral'], [i - 3, 'present', 'neutral'], [dl, 'idle', 'neutral']], {seed: H1S, gaze: head(R_SIT, 1.2)});
      add('polar2', H2, [[S('team'), 'idle', 'neutral'], [m - 2, 'push', 'neutral']], {seed: H2S, ...gz(f, [[0, head(R_SIT, 1.2)], [m, mirPt]])});
      break;
    }
    case 'incision': {       // anaesthesia: the syringe goes down out of frame; on "cut" the camera leaves him for the lamp flaring white
      const a = w('incision', 'anaesthesia'), c = w('incision', 'cut');
      fx.mirror = 1; fx.syr = 1; fx.syrK = ease(k01(f, a, a + 14)); fx.flare = ease(k01(f, c, c + 10));
      sitAt('rogozovs', [[S('incision'), 'idle', 'worried'], [c, 'idle', 'angry']], gz(f, [[0, lap]]));
      add('polar1', H1, [[S('incision'), 'idle', 'worried'], [c + 2, 'idle', 'surprised']], {seed: H1S, gaze: lap});
      add('polar2', H2, [[S('incision'), 'push', 'worried'], [c + 3, 'push', 'surprised']], {seed: H2S, gaze: lap});
      break;
    }
    case 'mirror': {         // over his shoulder into the round mirror; then his face, eyes closed, working by feel
      fx.mirror = 1;
      sitAt('rogozovs', [[S('mirror'), 'idle', 'neutral'], [w('mirror', 'কখনো', 2), 'idle', 'closed']], gz(f, [[0, mirPt], [w('mirror', 'কখনো', 2), lap]]));
      // The insert holds just the doctor's face and its reflection.
      break;
    }
    case 'weak': {           // the clock ticks; he sags, helper 1 steadies him; he rests; he sits up again
      const d = w('weak', 'দুর্বল'), s = w('weak', 'থামতেন'), g = w('weak', 'আবার');
      fx.mirror = 1;
      sitAt('rogozovs', [[S('weak'), 'idle', 'tired'], [d - 2, 'tired', 'tired'], [s, 'tired', 'closed'], [g - 2, 'proud', 'proud']],
        gz(f, [[0, lap], [g, 'cam']]));
      add('polar1', W1, [[S('weak'), 'idle', 'worried'], [d, 'push', 'worried'], [s, 'idle', 'worried']], {seed: H1S, gaze: head(R_SIT, 1.2)});
      break;
    }
    case 'out': {            // clock and jar insert, clear of foreground heads
      const a = w('out', 'appendix');
      fx.bean = ease(k01(f, a, a + 10)); fx.cJar = card(f, a + 4);
      break;
    }
    case 'back': {           // calendar time lapse across the two weeks
      fx.cal = k01(f, S('back'), S('work'));
      break;
    }
    case 'imagine': {        // the dark room, one lamp: he is small and alone in the light
      sitAt('rogozovs', [[S('imagine'), 'idle', 'worried']], gz(f, [[0, lap]]));
      break;
    }
    case 'hand': {           // his gloved hand on the blade trembles; on "তবুও" the grip tightens and the trembling stops
      const t = w('hand', 'তবুও');
      fx.hand = 1; fx.shake = 1 - ease(k01(f, t, t + 15));
      // The insert uses the gloved arm in the set, without a second pair of arms behind it.
      break;
    }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
