import {cl, ease, FPS, S, shotAt, T, TOTAL, type V3} from '../../engine/core/clock';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CartP} from '../../engine/kits/grocery/store';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import {cast, postX, postZ} from './layout';

export {TOTAL, shotAt};
export function sceneOf(f: number) {
  switch (shotAt(f).name) {
    case 'hook': case 'gather': case 'count': case 'turn':
    case 'home': case 'needs': case 'payoff': return 'square';
    default: return 'model';
  }
}

const w = (beat: string, word: string, n = 1) => Math.round(T(beat, word, n) * FPS);
const cue = {
  look: w('hook', 'বিলিয়ন'), together: w('hook', 'একসাথে'), up: w('hook', 'লাফ'),
  shake: w('question', 'কেঁপে'), toy: w('question', 'মজার'),
  physics: w('test', 'physics'), lock: w('test', 'check'),
  gather: w('gather', 'জড়ো'), ready: w('gather', 'গোনা'),
  three: w('count', '3'), two: w('count', '2'), one: w('count', '1'), jump: w('count', 'Jump'),
  press: w('push', 'ধাক্কা'), law: w('push', 'Newton-এর'), release: w('push', 'বলে'),
  tiny: w('recoil', 'একটু'), reverse: w('recoil', 'উল্টো'), move: w('recoil', 'সরবে'),
  crowd: w('mass', 'মানুষের'), total: w('mass', 'মোট'), more: w('mass', 'বেশি'),
  travel: w('width', 'সরবে'), atom: w('width', 'atom-এর'), less: w('width', 'কম'),
  descend: w('landing', 'নামার'), closing: w('landing', 'সঙ্গে', 2), touch: w('landing', 'আবার'),
  glint: w('calm', 'কিছুই'), calm: w('calm', 'না'),
  relief: w('turn', 'আসল'), worry: w('turn', 'সমস্যা'), stuck: w('turn', 'পরে'),
  all: w('home', 'সবাই'), home: w('home', 'বাড়ি'),
  bottle: w('needs', 'জল'), bus: w('needs', 'transport'),
  squeeze: w('payoff', 'নাড়িয়ে'),
};
const ramp = (f: number, a: number, b: number) => ease((f - a) / (b - a));
function gz(f: number, at: number, gaze0: V3, gaze: V3, frames = 13) {
  return {gaze0, gaze, gk: cl((f - at) / frames)};
}

// All heights are displacements from the planted soles. Slow the replay as
// the jumpers approach the apex so the viewer has time to see the gap.
function motion(f: number) {
  const {name, t} = shotAt(f), room = sceneOf(f);
  const r = (a: number, b: number) => ramp(f, a, b);
  const fx = {
    name, t, room, air: 0, bend: 0, backswing: 0, liftEyes: 0, faceExit: 0,
    rim: 1, angle: 0, press: 0, forces: 0, shoe: 0, lens: 0, shift: 0,
    tilt: 0, measure: 0, zoom: 0, shine: 0, highlight: 0,
  };
  switch (name) {
    case 'hook': case 'count': {
      const first = name === 'hook';
      const launch = first ? cue.up : cue.jump, dip = first ? cue.together : cue.one;
      const wind = first ? dip - 5 : cue.two;
      fx.liftEyes = r((first ? wind : cue.three) - 2, (first ? wind : cue.three) + 12);
      fx.backswing = r(wind, wind + 14) * (1 - r(launch - 8, launch - 1));
      fx.bend = r(dip - 2, Math.min(dip + 16, launch - 6)) * (1 - r(launch - 6, launch));
      const u = cl((f - launch) / (first ? 16 : S('push') - launch));
      fx.air = 0.51 * u * (2 - u);
      break;
    }
    case 'question':
      fx.air = 0.48 + 0.03 * r(S(name), cue.shake);
      fx.rim = r(cue.toy - 11, cue.toy + 13);
      fx.angle = 1.34;
      break;
    case 'test':
      fx.angle = 1.34 * (1 - r(cue.physics - 3, cue.lock));
      break;
    case 'push':
      fx.press = r(cue.press - 12, cue.press + 8) * (1 - r(cue.release - 5, cue.release));
      fx.forces = r(cue.law - 8, cue.law + 4) * (1 - r(cue.release - 5, cue.release));
      fx.shoe = 0.29 * r(cue.release, S('recoil') + 1);
      break;
    case 'recoil':
      fx.air = 0.16 + 0.35 * r(S(name) - 5, cue.tiny + 3);
      fx.lens = r(S(name) + 3, cue.reverse);
      fx.shift = r(cue.reverse + 1, cue.move + 6);
      break;
    case 'mass': {
      const fall = r(cue.crowd - 8, cue.total + 15);
      fx.tilt = 0.505 * fall + 0.03 * Math.sin(Math.PI * r(cue.total, cue.more));
      break;
    }
    case 'width':
      fx.lens = fx.shift = 1;
      fx.measure = r(S(name) + 4, cue.travel + 8);
      fx.zoom = r(cue.atom - 7, cue.less + 3);
      break;
    case 'landing': {
      const u = cl((f - cue.descend + 10) / (cue.touch - cue.descend + 10));
      fx.air = 0.51 * (1 - u * u);
      fx.bend = 0.68 * r(cue.touch, cue.touch + 5) * (1 - r(cue.touch + 5, cue.touch + 16));
      fx.lens = 1;
      fx.shift = 1 - r(cue.closing, cue.touch);
      break;
    }
    case 'calm':
      fx.shine = r(cue.glint - 6, cue.calm + 13);
      break;
    case 'turn':
      fx.bend = 0.78 * (1 - r(S(name) - 1, cue.relief + 1));
      fx.faceExit = r(cue.worry - 4, cue.worry + 10);
      break;
    case 'home': fx.faceExit = r(cue.all - 5, cue.home + 7); break;
    case 'needs':
      fx.faceExit = 1;
      fx.highlight = r(cue.bottle - 10, cue.bottle) + r(cue.bus - 10, cue.bus)
        + r(cue.bus + 7, S('payoff') - 8);
      break;
    case 'payoff': fx.faceExit = 1; break;
  }
  return fx;
}
export type Fx = ReturnType<typeof motion>;

function squareCast(f: number, {name}: Fx) {
  return cast.map(({who, row, col, x, z, seed}, i): PersonP => {
    const lead = i === 0, start = S(name);
    const p: PersonP = {who, p: [x, 0, z], seed, bg: row > 0, dir: 1, view: 'front'};
    const left: V3 = [x - 2, 1.1, z], right: V3 = [x + 2, 1.1, z];
    const ahead: V3 = [x + 0.13 * Math.sin(seed), 1.8, z + 0.22];
    const exit: V3 = [Math.min(x - 1.5, postX - 2.6), 1.46, postZ + 0.79];
    const wait = row * 1.45 + Math.abs(col);
    switch (name) {
      case 'hook': case 'count': {
        const first = name === 'hook', launch = first ? cue.up : cue.jump;
        const dip = first ? cue.together : cue.one;
        // Keep the arm arcs within the visible rows. Outer rows still
        // share the wind-up, knee bend, toe-off and flight of the leads.
        const arms = Math.abs(col) <= (first ? 2 : 1.5);
        const glance = first && f < cue.together - 18
          ? gz(f, cue.look - 6 + row, left, right, 12)
          : gz(f, first ? cue.together - 18 : cue.three, first ? right : left, ahead);
        return {...p, ...glance, ...seq(f, [
          [start, 'idle', lead ? 'surprised' : 'neutral'],
          [dip - 3, 'slump', 'worried'], [launch - 6, arms ? 'cheer' : 'idle', lead ? 'grin' : 'happy'],
        ], 6)};
      }
      case 'gather': {
        // Each side feeds its own half-row. Ease the last six frames of
        // travel as the walk blends into a planted stance.
        const walking = row > 0 && Math.abs(col) >= 1.5;
        const stop = cue.gather + 4 + (row % 4) * 3 + (Math.abs(col) > 2 ? 6 : 0);
        const distance = Math.abs(col) > 2 ? 1.58 : 1.23;
        const span = stop - start - 3, v = distance / span;
        const remaining = cl((stop - f) / 6);
        const dx = v * (Math.max(0, stop - f - 6) + 3 * remaining * remaining);
        if (walking) {
          p.p[0] += Math.sign(col) * dx;
          p.pace = v * FPS / 0.61;
        }
        return {...p, ...gz(f, cue.ready - 9 + wait, x < 0 ? right : left, ahead),
          ...seq(f, walking ? [[start, 'walk', 'neutral'], [stop - 6, 'idle', 'happy']]
            : [[start, 'idle', 'neutral'], [cue.ready - 4, 'idle', 'surprised']])};
      }
      case 'turn':
        return {...p, ...gz(f, cue.worry - 5 + wait, ahead, exit),
          ...seq(f, [[start, 'slump', 'happy'], [cue.relief - 8, 'idle', 'happy'],
            [cue.worry - 3 + wait, 'idle', 'worried'], [cue.stuck - 10 + wait, 'idle', 'surprised']], 8)};
      case 'home': case 'needs':
        return {...p, ...gz(f, lead ? cue.worry - 5 : cue.all - 7 + wait * 0.55, ahead, exit),
          ...seq(f, [[start, 'idle', lead ? 'surprised' : 'neutral'],
            [Math.max(start, cue.home - 4 + wait), 'idle', 'worried']], 7)};
      case 'payoff': {
        // The left neighbour goes first. The two half-strides carry every
        // row the same distance and leave the post fixed to the pavement.
        const a = cue.squeeze - 4 + col * 0.56 + row * 0.28, half = 9;
        const stride = 0.61, speed = stride * FPS / (2 * half);
        const phase = cl((f - a) / (2 * half));
        // One full side step cycle. Ease in and out at the two planted feet.
        const step = phase - 0.06 * Math.sin(4 * Math.PI * phase);
        p.p[0] -= stride * step;
        p.pace = speed / 0.61;
        return {...p, ...gz(f, cue.squeeze - 1 + wait * 0.23, exit, right, 12),
          ...seq(f, [[start, 'idle', 'worried'], [a - 4, 'walk', lead ? 'shock' : 'surprised'],
            [a + 2 * half, 'idle', lead ? 'shock' : 'worried']], 4)};
      }
      default: return p;
    }
  });
}

function buildFrame(f: number) {
  const fx = motion(f);
  return {fx, people: fx.room === 'square' ? squareCast(f, fx) : [] as PersonP[],
    carts: [] as CartP[], cars: [] as CarP[], meters: [] as MeterP[], extra: [] as string[],
    things: {} as Things, clock: 10, nStoryCars: 0};
}
export type Stage = ReturnType<typeof buildFrame>;
// Neighbouring camera samples repeatedly visit the same crowd poses.
const recent = new Map<number, Stage>();
export function stage(f: number): Stage {
  const saved = recent.get(f);
  if (saved) return saved;
  const st = buildFrame(f);
  if (recent.size >= 96) recent.delete(recent.keys().next().value!);
  recent.set(f, st);
  return st;
}
