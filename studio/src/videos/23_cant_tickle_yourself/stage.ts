import {cl, ease, FPS, S, shotAt, T, TOTAL, type V3} from '../../engine/core/clock';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {BASE_Z, FLANK, MARK, STAND, lab, leverTip, padCentre, rooms, type Beat, type Room} from './layout';

export {TOTAL, shotAt};
export const sceneOf = (f: number) => rooms[shotAt(f).name as Beat];
type EyeLine = NonNullable<PersonP['gaze']>;
type Contact = {who: PersonP['who']; side: -1 | 1; palm: V3; weight: number};
export type Fx = {
  beat: Beat; room: Room; contacts: Contact[]; nod: number; lift: number;
  brim: number; highlight: number; swing: number; trace: number;
  slide: number; lever: number; pad: number;
  site: V3; ring: number; ink: number; curl: number; ripple: number; strength: number; dot: number;
};
export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number; fx: Fx;
};

const w = (beat: Beat, word: string) => Math.round(FPS * T(beat, word));
const tickle = w('try', 'কাতুকুতু'), wait = w('try', 'করুন');
const why = w('watch', 'কারণ'), brain = w('watch', 'brain'), eyes = w('watch', 'নজর');
const back = w('locate', 'পেছনে'), lobe = w('locate', 'cerebellum');
const swing = w('move', 'movement'), send = w('move', 'cerebellum'), ahead = w('move', 'আগে');
const destination = w('forecast', 'অনুভূতি'), finger = w('match', 'আঙুল'), touch = w('match', 'লাগে');
const ours = w('quiet', 'আমরাই'), again = w('quiet', 'অনুভূতিটা'), reduce = w('quiet', 'কমিয়ে'), gone = w('quiet', 'দেয়');
const other = w('friend', 'অন্য'), feint = w('friend', 'দিলে'), guess = w('friend', 'Brain');
const change = w('surprise', 'আঙুল'), surprise = w('surprise', 'surprise-টাই');
const setup = w('test', 'test-ও'), release = w('test', 'করেছেন');
const first = w('sync', 'কাতুকুতু'), repeat = w('sync', 'movement-এ');
const stop = w('delay', 'delay'), late = w('delay', 'অনুভূতি');
const prediction = w('miss', 'prediction'), replay = w('miss', 'না');
const retry = w('callback', 'কাতুকুতু'), blank = w('callback', 'নয়'), sneak = w('callback', 'brain-এর'), payoff = w('callback', 'অবাক');

// The rig eases gk between the two world targets, including turns to camera.
function gz(f: number, at: number, gaze0: EyeLine, gaze: EyeLine, frames = 12) {
  return {gaze0, gaze, gk: cl((f - at) / frames)};
}
const belly: V3 = [0.38, MARK[1], 0.05];
const partner: V3 = [0.66, 1.06, 0.09];
const demoSpot: V3 = [0, 0, 0];
const labSpot: V3 = lab(0, 0, 0);

export function stage(f: number): Stage {
  const beat = shotAt(f).name as Beat, room = rooms[beat], start = S(beat);
  const fx: Fx = {beat, room, contacts: [], nod: 0, lift: 0,
    brim: 0, highlight: 0, swing: 0, trace: 0,
    slide: 1, lever: 0, pad: 0, site: MARK, ring: 0, ink: 0, curl: 1,
    ripple: 0, strength: 0, dot: 0};
  const people: PersonP[] = [];
  const over = (a: number, b: number) => ease((f - a) / (b - a));
  const hump = (a: number, b: number, c: number) => over(a, b) - over(b, c);
  const hold = (a: number, b: number, c: number, d: number) => over(a, b) - over(c, d);
  const palm = (who: Contact['who'], side: Contact['side'], point: V3, weight = 1) =>
    fx.contacts.push({who, side, palm: point, weight});
  const volunteer = (actions: Parameters<typeof seq>[1], gaze: ReturnType<typeof gz>) => {
    // Seed 49 gives the opening a blink just after the invitation.
    people.push({who: 'youngman', seed: 49, p: room === 'lab' ? labSpot : demoSpot,
      view: 'front', dir: 1, ...seq(f, actions, 7), ...gaze});
  };
  const ring = (at: number, span: number, fade = 7) => {
    fx.ring = 0.121 - 0.078 * over(at - span, at);
    fx.ink = hold(at - span, at - span + 6, at, at + fade);
  };
  const wave = (at: number, big: boolean) => {
    const end = at + (big ? 32 : 19);
    fx.ripple = 0.026 + (big ? 0.218 : 0.05) * over(at, end - 4);
    fx.strength = hold(at - 1, at + 3, at + (big ? 15 : 8), end);
  };
  const flinch = (at: number) => {
    fx.lift = hump(at, at + 6, at + 17) + 0.48 * hump(at + 15, at + 21, at + 32);
    fx.nod = -0.68 * hump(at + 1, at + 9, at + 18) + 0.26 * hump(at + 17, at + 23, at + 32);
  };
  const self = (reach: number, wiggle = 0, weight = 1) => {
    palm('youngman', -1, [-0.223 + 0.256 * reach + 0.013 * wiggle,
      0.503 + 0.122 * reach + 0.047 * wiggle + 0.057 * Math.sin(Math.PI * reach),
      0.108 - 0.05 * reach], weight);
  };

  switch (beat) {
    case 'try': {
      volunteer([[start, 'idle', 'neutral']], gz(f, wait - 13, belly, 'cam'));
      const wiggle = hump(start - 4, start + 6, start + 14) - hump(start + 8, start + 15, start + 22)
        + hump(tickle - 10, tickle - 3, tickle + 3) - hump(tickle + 2, tickle + 8, tickle + 16);
      self(1 - 0.24 * over(tickle + 16, wait), wiggle);
      fx.nod = 0.77 * (1 - over(wait - 11, wait + 2));
      break;
    }
    case 'watch': {
      volunteer([[start, 'idle', 'neutral'], [w('watch', 'না') - 4, 'idle', 'smirk'], [why, 'idle', 'neutral']],
        gz(f, why - 5, 'cam', [1.3, 0.91, 0.04], 26));
      const raise = over(why - 5, eyes);
      people[0].turn = 0.91 * over(why - 5, eyes + 5);
      const out = over(start, brain);
      palm('youngman', -1, [-0.03 - 0.2 * out, 0.59 - 0.24 * out, 0.065], 1 - out);
      palm('youngman', 1, [0.282 + 0.09 * raise, 0.58 + 0.34 * raise, 0.071], over(why - 12, brain));
      fx.nod = 0.35 * hump(why, brain + 6, eyes);
      break;
    }
    case 'locate':
    case 'move':
    case 'forecast': {
      fx.brim = over(back - 13, back + 15);
      fx.highlight = hold(lobe - 25, lobe, send, send + 14);
      fx.swing = 0.66 * over(swing - 12, ahead + 6) + 0.34 * over(ahead + 6, S('match'));
      // The luminous leading edge beats the forearm to the row of buttons.
      fx.trace = 0.82 * over(send - 7, ahead + 7) + 0.18 * over(ahead + 7, destination - 11);
      fx.curl = over(destination - 16, destination + 2);
      fx.ring = 0.078;
      fx.ink = over(destination - 16, destination - 9);
      fx.site = [STAND + MARK[0], MARK[1], 0.092];
      break;
    }
    case 'match': {
      volunteer([[start, 'idle', 'neutral'], [touch + 12, 'idle', 'smug']],
        gz(f, touch + 6, belly, 'cam', 18));
      self(over(finger - 10, touch));
      fx.nod = 0.72 * (1 - over(touch + 6, touch + 20));
      // Preserve the open ring through the match cut from the stand.
      fx.ring = 0.078 - 0.035 * over(finger - 10, touch);
      fx.ink = 1 - over(touch, touch + 7);
      wave(touch, false);
      break;
    }
    case 'quiet': {
      volunteer([[start, 'idle', 'smug'], [ours - 4, 'idle', 'closed'], [ours + 7, 'idle', 'neutral']],
        gz(f, ours - 20, 'cam', belly));
      fx.nod = hump(ours - 7, ours, ours + 10) + 0.56 * over(ours + 15, again - 5);
      self(1 - 0.71 * hump(ours + 4, again - 15, again) - 0.64 * over(again + 6, reduce + 2),
        0.52 * hump(again, again + 5, again + 11));
      ring(again, 14);
      fx.ripple = 0.029 + 0.051 * over(again, again + 8) - 0.076 * over(again + 8, gone);
      fx.strength = hold(again - 1, again + 3, reduce, gone);
      fx.dot = hold(reduce - 5, gone, gone + 5, S('friend') - 1);
      break;
    }
    case 'friend':
    case 'surprise':
    case 'callback': {
      const last = beat === 'callback', hit = last ? payoff - 12 : surprise;
      const walkFrom = last ? blank - 1 : other - 18, arrive = last ? sneak + 9 : feint - 8;
      const distance = last ? 0.72 : 0.42;
      const rate = distance / (arrive - walkFrom - 4);
      // Four frames to accelerate into a stride, then ease into a planted foot.
      const travel = (a: number, b: number) => {
        const u = Math.max(0, Math.min(b - a, f - a)), tail = b - a - u;
        return rate * (u < 4 ? u * u / 8 : tail < 4 ? b - a - 4 - tail * tail / 8 : u - 2);
      };
      const retreat = last ? hit + 6 : TOTAL;
      const x = 0.611 + distance - travel(walkFrom, arrive) + travel(retreat, retreat + 25);
      const pace = rate * FPS / 0.61;
      const look = last ? gz(f, sneak + 6, 'cam', partner, 17) : gz(f, other - 4, belly, partner, 17);
      volunteer([[start, 'idle', 'neutral'], [hit - 3, 'idle', 'surprised'], [hit + (last ? 14 : 8), 'idle', 'grin']],
        last && f < blank ? gz(f, blank - 17, belly, 'cam') : look);
      people.push({who: 'youngwoman', p: [x, 0, 0.086], seed: 231, pace, view: 'front', dir: 1,
        ...seq(f, [[walkFrom - 20, 'idle', 'smirk'], [walkFrom, 'walk', 'smirk'],
          [arrive - 1, 'idle', 'smirk'], [hit, 'idle', 'happy'],
          [retreat, 'walk', 'happy'], [retreat + 24, 'idle', 'happy']], 6),
        ...gz(f, hit - 8, MARK, [0, 1.08, 0])});
      if (last) {
        self(1 - 0.82 * over(retry + 10, blank + 3), hump(retry - 8, retry, retry + 6)
          - hump(retry + 4, retry + 9, retry + 15), 1 - over(blank - 3, sneak));
        fx.nod = 0.55 * (1 - over(retry + 10, blank));
      }
      const startReach = last ? sneak + 1 : other + 3;
      const bend = last ? over(sneak + 9, hit) : over(change - 6, hit);
      const approach = over(startReach, last ? hit : feint + 13);
      const retract = over(hit + 8, hit + 25);
      const flick = hump(hit, hit + 4, hit + 9) - hump(hit + 5, hit + 9, hit + 13);
      palm('youngwoman', -1, [x - 0.209 - 0.17 * approach - 0.061 * bend + 0.15 * retract,
        0.467 + 0.158 * approach - 0.103 * bend + 0.035 * flick + 0.083 * retract, 0.105 - 0.04 * bend],
        over(startReach, startReach + 14) * (1 - over(hit + 16, hit + 34)));
      if (!last) ring(guess, 33, 10);
      if (f >= hit) {
        fx.site = FLANK;
        wave(hit, true);
        if (last) {
          fx.ripple = 0.033 + 0.164 * over(hit, hit + 12);
          fx.strength *= 1 - over(hit + 5, hit + 11);
        }
        flinch(hit);
      }
      break;
    }
    case 'test':
    case 'sync':
    case 'delay':
    case 'miss': {
      const testing = beat === 'test', synced = beat === 'sync', slow = beat === 'miss';
      const stopAt = slow ? prediction : stop, land = slow ? replay : late;
      const knob = lab(-0.18, 0.54, BASE_Z), pad = lab(0.72, MARK[1], 0.09);
      fx.site = lab(...MARK);
      if (testing) {
        // The doctor pushes the slider from the right and releases it
        // halfway. The volunteer catches it at the left stop.
        fx.slide = over(setup - 15, release + 8);
        const [x, y, z] = padCentre(0), [hx, hy, hz] = leverTip(fx.slide, 0);
        people.push({who: 'hdoctor', p: lab(0.694, 0, -0.04), seed: 157, view: 'front', dir: 1,
          ...seq(f, [[start, 'idle', 'neutral'], [setup - 5, 'idle', 'proud'], [release + 4, 'idle', 'happy']]),
          ...gz(f, setup - 33, lab(x, y, z), lab(hx, hy, hz))});
        const move = over(setup - 37, setup - 16);
        palm('hdoctor', -1, lab(x + 0.012 + (Math.max(hx, 0.32) + 0.046 - x - 0.012) * move,
          y + 0.084 + (hy - y - 0.061) * move + 0.052 * Math.sin(Math.PI * move),
          z + (hz - z) * move), hold(start - 16, start + 12, setup + 4, release - 2));
      } else if (synced) {
        const stroke = (at: number) => hold(at - 21, at, at + 6, at + 23);
        fx.lever = fx.pad = stroke(first) + stroke(repeat);
        const at = f < first + 25 ? first : repeat;
        ring(at, 22);
        wave(at, false);
      } else {
        fx.lever = hold(stopAt - (slow ? 34 : 20), stopAt, land + 3, land + 25);
        fx.pad = hold(land - (slow ? 15 : 18), land, land + 6, land + 25);
        ring(stopAt, slow ? 39 : 22, slow ? 4 : 7);
        wave(land, true);
        if (!slow) flinch(land);
      }
      volunteer(testing || synced ? [[start, 'idle', 'neutral']] :
        [[start, 'idle', 'neutral'], [stopAt + 4, 'idle', 'worried'],
          [land - 3, 'idle', 'surprised'], [land + 7, 'idle', 'grin']],
        testing ? gz(f, setup - 12, pad, knob) : gz(f, synced ? first - 18 : stopAt - 6, knob, pad));
      const [x, y, z] = leverTip(fx.slide, fx.lever);
      palm('youngman', -1, lab(x - 0.034, y + 0.013, z + 0.021), testing ? over(release + 1, S('sync') - 3) : 1);
      break;
    }
  }
  return {people, fx, carts: [], cars: [], meters: [], extra: [], things: {}, clock: 0, nStoryCars: 0};
}
