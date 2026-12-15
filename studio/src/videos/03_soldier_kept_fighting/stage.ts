// STAGE - "03_soldier_kept_fighting": who / what is where per frame. Identity timeline: frame f = voice time f / 30.
// Every motion is timed from S(beat) / w(beat, word) (BEATSYNC); every location change is a camera cut (sceneOf, TAKESTART).
// People are generic kit cartoons only: the soldier and his two companions = 'jpm1' (plain cap and khaki), the commander =
// 'jpm2', the young traveller = 'youngman', crowd / family = generic downtown + Japan-kit extras. Real names appear only as text cards.
import {TOTAL, shotAt, T, S} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {CROWD, WALK_T0, WALK_T1, DESK_H, SOL_H, MAP_H, FAM, KID, SCREEN, SOL, SOL_HIDE, COMP, COMP_OFF, PATROL0, PATROL1, TRAV0, TRAV1,
  SOL_OUT0, SOL_OUT1, CMD_J, LEAF_HERO, LAND0, LAND1, SIGN_S, BANNER, type V3} from './layout';
export {TOTAL, shotAt};

/** story fx (numbers only: a text fx would count as a jump for BEATSYNC) */
export type Fx = {
  banner: number; era: number;                                  // town: "1945" banner pop 0..1, shop sign 0 = 1950s / 1 = 1960s
  c29: number; cName: number; c1944: number; cOrder: number;    // text cards (pop 0..1)
  cWar: number; c1974: number; cSuzuki: number; thought: number; c29b: number; cEnd: number;
  leaf: number;                                                 // leaflets shown (jungle, [leaflets] + [trick])
  tv: number;                                                   // TV screen: 0 off, 1 on (test pattern), 2 the moon
  rifle: number; rx: number; rz: number; rt: number;            // the rifle: shown, ground position, tilt 0 upright .. 1 lying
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
const gz = (f: number, keys: [number, Gz][], n = 8): {gaze: Gz; gaze0?: Gz; gk?: number} => {
  let i = 0; while (i + 1 < keys.length && keys[i + 1][0] <= f) i++;
  const [k0, tg] = keys[i]; return i === 0 || f - k0 >= n ? {gaze: tg} : {gaze: tg, gaze0: keys[i - 1][1], gk: (f - k0) / n};
};
/** constant-speed walk between two points over frames a..b (standing at the ends); pace = speed / 0.61 (PACE) */
const lin = (f: number, a: number, b: number, p0: V3, p1: V3): V3 => { const u = k01(f, a, b); return [p0[0] + (p1[0] - p0[0]) * u, 0, p0[2] + (p1[2] - p0[2]) * u]; };
const speed = (a: number, b: number, p0: V3, p1: V3) => Math.hypot(p1[0] - p0[0], p1[2] - p0[2]) / ((b - a) / 30);
/** a card pop: 0 before the word, up to 1 over 9 frames */
const card = (f: number, at: number) => k01(f, at - 1, at + 8);
const head = (p: V3, y = 1.45): V3 => [p[0], y, p[2]];

const BEAT_SCENE: Record<string, string> = {hook: 'town', alone: 'jungle', officer: 'hq', island: 'shore', order: 'hq', leaflets: 'jungle', trick: 'jungle',
  years: 'jungle', decades: 'town', world: 'home', holdout: 'jungle', traveller: 'jungle', condition: 'jungle', commander: 'jungle', return: 'shore',
  reading: 'jungle', rifle: 'jungle', ending: 'jungle'};
/** the location at frame f (TAKESTART: every location change is a camera cut, and every beat here starts a take) */
export const sceneOf = (f: number) => BEAT_SCENE[shotAt(f).name];

const SOLDIER = 4.1, COMMANDER = 7.7, TRAVELLER = 2.9, C1 = 5.3, C2 = 6.6;

export function stage(f: number): Stage {
  const P: PersonP[] = [], b = shotAt(f).name, extra: string[] = [];
  const fx: Fx = {banner: 0, era: 0, c29: 0, cName: 0, c1944: 0, cOrder: 0, cWar: 0, c1974: 0, cSuzuki: 0, thought: 0, c29b: 0, cEnd: 0, leaf: 0, tv: 0, rifle: 0, rx: 0, rz: 0, rt: 0};
  const add = (who: PersonP['who'], p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who, p, ...seq(f, list), ...o});
  const rifleBy = (p: V3, side = 1, tilt = 0) => { fx.rifle = 1; fx.rx = p[0] + 0.34 * side; fx.rz = p[2] + 0.12; fx.rt = tilt; };

  switch (b) {
    case 'hook': {   // the street party: the crowd cheers, the "1945" banner slams in on "1945"
      fx.banner = card(f, w('hook', '1945'));
      const who: PersonP['who'][] = ['woman', 'man', 'youngwoman', 'shopper2', 'shopper'];
      CROWD.forEach((p, i) => add(who[i], p, [[S('hook'), i % 2 ? 'cheer' : 'idle', 'happy'], [w('hook', '1945') - 2 + i, 'cheer', 'grin']],
        {seed: 11 + i * 1.7, ...gz(f, [[0, i === 2 ? 'cam' : [BANNER[0], BANNER[1], BANNER[2]]]])}));
      break;
    }
    case 'decades': {   // the same street years later: the shop sign flips 1950s -> 1960s, life goes on
      fx.era = f >= w('decades', '1960-এর') ? 1 : 0;
      const a = S('decades'), e = S('world'), p = lin(f, a, e, WALK_T0, WALK_T1);
      add('shopper2', p, [[a, 'walk', 'neutral']], {seed: 21.5, pace: speed(a, e, WALK_T0, WALK_T1) / 0.61, gaze: [p[0] + 3, 1.5, p[2]]});
      add('jpw2', [WALK_T1[0] + 1.6, 0, 0.9], [[a, 'idle', 'happy']], {seed: 22.4, ...gz(f, [[0, [WALK_T1[0] + 3.6, 2.9, -3.9]]])});
      break;
    }
    case 'officer': {   // the army office: the young officer at attention; his name card
      fx.cName = card(f, w('officer', 'Hiroo'));
      add('jpm1', SOL_H, [[S('officer'), 'proud', 'proud']], {seed: SOLDIER, ...gz(f, [[0, 'cam'], [w('officer', 'officer।'), head(DESK_H, 1.15)]])});
      add('jpm2', [DESK_H[0], 0, DESK_H[2] - 0.74], [[S('officer'), 'idle', 'neutral']], {sit: true, seed: COMMANDER, gaze: head(SOL_H)});
      break;
    }
    case 'order': {   // the commander gives the order: never surrender
      fx.cOrder = card(f, w('order', 'কখনো'));
      add('jpm2', [DESK_H[0], 0, DESK_H[2] - 0.74], [[S('order'), 'talk', 'angry'], [w('order', 'কখনো') - 2, 'point', 'angry']],
        {sit: true, seed: COMMANDER, talk: true, gaze: head(SOL_H)});
      add('jpm1', SOL_H, [[S('order'), 'proud', 'proud']], {seed: SOLDIER, ...gz(f, [[0, head(DESK_H, 1.15)], [w('order', 'surrender'), [MAP_H[0], MAP_H[1], MAP_H[2]]]])});
      break;
    }
    case 'island': {   // Lubang: he walks up the sand from the landing boat
      fx.c1944 = card(f, S('island') + 2);
      const a = S('island'), e = w('island', 'পাঠানো'), p = lin(f, a, e, LAND0, LAND1);
      add('jpm1', p, [[a, 'walk', 'neutral'], [e, 'idle', 'proud']], {seed: SOLDIER, pace: speed(a, e, LAND0, LAND1) / 0.61,
        ...gz(f, [[0, [p[0] - 2, 1.4, p[2] - 3]], [e, [SIGN_S[0], 1.75, SIGN_S[2]]]])});
      break;
    }
    case 'return': {   // 1974: his old commander lands on the same shore with the order paper
      const a = S('return'), e = w('return', 'নিয়ে'), p = lin(f, a, e, LAND0, LAND1);
      add('jpm2', p, [[a, 'walk', 'neutral'], [e, 'present', 'neutral']], {seed: COMMANDER, pace: speed(a, e, LAND0, LAND1) / 0.61,
        ...gz(f, [[0, [p[0] - 2, 1.4, p[2] - 3]], [e, 'cam']])});
      break;
    }
    case 'world': {   // the world changes: a family round a new TV, a man on the moon
      fx.tv = f < w('world', 'TV') ? 0 : f < w('world', 'চাঁদে') ? 1 : 2;
      const scr: V3 = [SCREEN[0], SCREEN[1], SCREEN[2]];
      add('jpw1', FAM[0], [[S('world'), 'idle', 'happy'], [w('world', 'চাঁদে'), 'idle', 'surprised']], {sit: true, seed: 31.2, gaze: scr});
      add('aud1', FAM[1], [[S('world'), 'idle', 'neutral'], [w('world', 'চাঁদে') + 2, 'idle', 'surprised']], {sit: true, seed: 32.6, gaze: scr});
      add('kid', KID, [[S('world'), 'idle', 'happy'], [w('world', 'পা') - 2, 'cheer', 'grin']], {seed: 33.9, gaze: scr});
      break;
    }
    // ---------------- the jungle ----------------
    case 'alone': {   // alone in the leaves with his rifle; "29" on the word
      fx.c29 = card(f, w('alone', '29'));
      add('jpm1', SOL, [[S('alone'), 'idle', 'worried']], {seed: SOLDIER, ...gz(f, [[0, [SOL[0] - 3, 1.3, SOL[2] + 4]], [w('alone', '29') - 4, 'cam']])});
      rifleBy(SOL);
      break;
    }
    case 'leaflets': {   // a plane crosses the sky, leaflets flutter down: "WAR IS OVER"
      fx.leaf = 1; fx.cWar = card(f, w('leaflets', 'War', 2));
      add('jpm1', SOL, [[S('leaflets'), 'idle', 'surprised']], {seed: SOLDIER, ...gz(f, [[0, [SOL[0] + 2, 12, SOL[2] - 4]], [w('leaflets', 'War', 2), [LEAF_HERO[0], 1.2, LEAF_HERO[2]]]])});
      rifleBy(SOL);
      break;
    }
    case 'trick': {   // he looks at the leaflet: an enemy trick - and slips back toward the hide
      fx.leaf = 1;
      const a = w('trick', 'জঙ্গলে'), e = S('years'), p = lin(f, a, e, SOL, SOL_HIDE);
      add('jpm1', p, [[S('trick'), 'think', 'neutral'], [w('trick', 'শত্রুর') - 2, 'cross', 'angry'], [a, 'walk', 'angry']],
        {seed: SOLDIER, pace: speed(a, e, SOL, SOL_HIDE) / 0.61, ...gz(f, [[0, [LEAF_HERO[0], 0, LEAF_HERO[2]]], [w('trick', 'শত্রুর'), 'cam'], [a, [SOL_HIDE[0] - 2, 1.3, SOL_HIDE[2] - 2]]])});
      if (f < a) rifleBy(SOL, -1);
      break;
    }
    case 'years': {   // years pass by the hide; his companions leave one by one
      add('jpm1', SOL_HIDE, [[S('years'), 'idle', 'tired'], [w('years', 'চলে') + 4, 'slump', 'sad']], {seed: SOLDIER, ...gz(f, [[0, 'cam'], [w('years', 'একে', 1) + 2, head(COMP[0])], [w('years', 'মারা'), 'cam']])});
      rifleBy(SOL_HIDE, -1);
      const a1 = w('years', 'একে', 1), a2 = w('years', 'একে', 2), e = S('decades');
      const p1 = lin(f, a1, e, COMP[0], COMP_OFF[0]), p2 = lin(f, a2, e, COMP[1], COMP_OFF[1]);
      add('jpm1', p1, [[S('years'), 'idle', 'tired'], [a1, 'walk', 'sad']], {seed: C1, pace: speed(a1, e, COMP[0], COMP_OFF[0]) / 0.61, ...gz(f, [[0, head(SOL_HIDE)], [a1, [COMP_OFF[0][0] - 3, 1.4, COMP_OFF[0][2] - 2]]])});
      add('jpm1', p2, [[S('years'), 'idle', 'tired'], [a2, 'walk', 'sad']], {seed: C2, pace: speed(a2, e, COMP[1], COMP_OFF[1]) / 0.61, ...gz(f, [[0, head(SOL_HIDE)], [a2, [COMP_OFF[1][0] + 3, 1.4, COMP_OFF[1][2] - 2]]])});
      break;
    }
    case 'holdout': {   // still in the jungle, still on patrol
      const a = S('holdout'), e = S('traveller'), p = lin(f, a, e, PATROL0, PATROL1);
      add('jpm1', p, [[a, 'walk', 'angry']], {seed: SOLDIER, pace: speed(a, e, PATROL0, PATROL1) / 0.61, gaze: [p[0] + 4, 1.4, p[2] + 1]});
      break;
    }
    case 'traveller': {   // 1974: a young traveller walks in; the soldier steps out of the leaves
      fx.c1974 = f < w('traveller', 'Norio') ? card(f, S('traveller') + 2) : 0;   // the 1974 card makes way for the name card (it stands in front of it)
      fx.cSuzuki = card(f, w('traveller', 'Norio'));
      const a = S('traveller'), e = w('traveller', 'তাঁকে'), p = lin(f, a, e, TRAV0, TRAV1);
      add('youngman', p, [[a, 'walk', 'happy'], [e, 'idle', 'surprised']], {seed: TRAVELLER, pace: speed(a, e, TRAV0, TRAV1) / 0.61, ...gz(f, [[0, [p[0] - 3, 1.4, p[2] - 2.5]], [e, head(SOL_OUT1)]])});
      const a2 = w('traveller', 'তাঁকে'), e2 = S('condition'), q = lin(f, a2, e2, SOL_OUT0, SOL_OUT1);
      add('jpm1', q, [[S('traveller'), 'idle', 'angry'], [a2, 'walk', 'angry']], {seed: SOLDIER, pace: speed(a2, e2, SOL_OUT0, SOL_OUT1) / 0.61, gaze: head(p)});
      break;
    }
    case 'condition': case 'commander': {   // "I lay down my arms only when my commander orders it"
      const c = b === 'condition';
      if (!c) fx.thought = card(f, w('commander', 'commander'));
      add('jpm1', SOL_OUT1, c ? [[S('condition'), 'talk', 'angry'], [w('condition', 'অস্ত্র') - 2, 'cross', 'angry']] : [[S('commander'), 'think', 'neutral']],
        {seed: SOLDIER, talk: c, ...gz(f, c ? [[0, head(TRAV1)]] : [[0, head(TRAV1)], [w('commander', 'commander') + 3, [SOL_OUT1[0] - 2, 2.6, SOL_OUT1[2] + 4]]])});
      add('youngman', TRAV1, [[S(b), 'idle', 'worried']], {seed: TRAVELLER, gaze: head(SOL_OUT1)});
      rifleBy(SOL_OUT1, -1);
      break;
    }
    case 'reading': case 'rifle': case 'ending': {   // the commander reads the order; after 29 years he lays the rifle down
      const r = b === 'reading', down = w('rifle', 'নামিয়ে');
      if (r) fx.c29b = card(f, w('reading', '29'));
      if (b === 'ending') fx.cEnd = card(f, w('ending', '29'));
      add('jpm2', CMD_J, r ? [[S('reading'), 'talk', 'neutral']] : [[S(b), 'idle', 'neutral']], {seed: COMMANDER, talk: r, gaze: head(SOL_OUT1)});
      add('jpm1', SOL_OUT1, r ? [[S('reading'), 'proud', 'neutral'], [w('reading', '29') - 2, 'idle', 'sad']]
        : b === 'rifle' ? [[S('rifle'), 'idle', 'sad'], [down + 20, 'proud', 'tired']] : [[S('ending'), 'proud', 'tired']],
        {seed: SOLDIER, ...gz(f, b === 'rifle' ? [[0, head(CMD_J)], [down - 4, [SOL_OUT1[0] - 0.4, 0, SOL_OUT1[2] + 0.3]], [down + 24, head(CMD_J)]] : [[0, head(CMD_J)]])});
      rifleBy(SOL_OUT1, -1, b === 'rifle' ? ease(k01(f, down, down + 20)) : b === 'ending' ? 1 : 0);
      break;
    }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
