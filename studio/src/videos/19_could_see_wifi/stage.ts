import {cl, ease, FPS, S, shotAt, T, TOTAL, type V3} from '../../engine/core/clock';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {BULB, CAR, DIVIDER, ORIGIN, PHONE, RESIDENT, SITTING_VIEWER} from './layout';

export {TOTAL, shotAt};
export function sceneOf(f: number) {
  switch (shotAt(f).name) {
    case 'wall': return 'partition';
    case 'faint': case 'torch': return 'sitting';
    case 'mast': case 'crossing': case 'night': return 'block';
    default: return 'study';
  }
}

const w = (beat: string, word: string) => Math.round(T(beat, word) * FPS);
const cue = {
  no: w('gap', 'নয়'), such: w('gap', 'এমন'), filled: w('gap', 'ভরা'),
  see: w('gap', 'দেখতে'), gone: w('gap', 'না'),
  wifi: w('radio', 'WiFi'), radio: w('radio', 'radio'), wave: w('radio', 'wave'),
  like: w('light', 'মতোই'), em: w('light', 'electromagnetic'), human: w('light', 'চোখ'),
  invisible: w('light', 'না'), close: w('blink', 'করুন'), open: w('blink', 'চোখ'),
  follow: w('blink', 'দেখতে'), now: w('blink', 'পাচ্ছে'),
  glow: w('sun', 'জ্বলত'), small: w('sun', 'ছোট্ট'), sun: w('sun', 'সূর্যের'),
  pond: w('ripples', 'পুকুরে'), stone: w('ripples', 'ঢিল'), landed: w('ripples', 'হয়েছে'),
  stop: w('wall', 'কিছুটা'), partial: w('wall', 'আটকাত'), next: w('wall', 'ঘরে'),
  weak: w('faint', 'দুর্বল'), anew: w('faint', 'এবার'), own: w('faint', 'নিজের'),
  eyes: w('faint', 'চোখে'), seen: w('faint', 'দেখতেন'),
  phone: w('torch', 'phone'), tiny: w('torch', 'ছোট্ট'), torch: w('torch', 'টর্চ'),
  mobile: w('mast', 'mobile'), tower: w('mast', 'tower-এর'), shine: w('mast', 'আলো'),
  neighbour: w('crossing', 'router'), car: w('crossing', 'গাড়ি'), sat: w('crossing', 'satellite'),
  colour: w('crossing', 'রঙিন'), meet: w('crossing', 'ঢেউ'),
  evening: w('night', 'রাতেও'), dark: w('night', 'অন্ধকার'), never: w('night', 'না'),
  internet: w('signals', 'WiFi'), dial: w('signals', 'Radio'), tv: w('signals', 'TV'),
  pin: w('signals', 'GPS'), all: w('signals', 'সব'),
  sea: w('sea', 'সমুদ্রে'), swim: w('sea', 'কাটছি'), blink: w('sea', 'চোখ'),
  fade: w('sea', 'সেটা'), end: w('sea', 'না'),
};

function gz(f: number, begin: number, end: number, gaze0: V3, gaze: V3) {
  return {gaze0, gaze, gk: cl((f - begin) / (end - begin))};
}

export function stage(f: number) {
  const {name, lf, t} = shotAt(f);
  const up = (a: number, b: number) => ease((f - a) / (b - a));
  const people: PersonP[] = [], cars: CarP[] = [];
  const woman: PersonP = {who: 'youngwoman', seed: 178.5, p: RESIDENT, view: 'front', dir: 1};
  const fx = {
    name, lf, t, room: sceneOf(f), field: 0, pass: 0, trace: 0, gold: 0, sun: 0,
    point: 0, radius: 0, weak: 0, torch: 0, tower: 0, home: 0, car: 0, sat: 0,
    meeting: 0, dim: 0, dial: 0, tv: 0, pin: 0, overlap: 0, swell: 0,
  };

  switch (name) {
    case 'gap':
      people.push({...woman, ...seq(f, [[S(name), 'idle', 'neutral']]), gaze: BULB});
      fx.pass = cl((f - cue.no) / (cue.such - cue.no));
      fx.field = up(cue.no + 11, cue.filled) * (1 - up(cue.see - 2, cue.gone + 4));
      break;
    case 'radio':
      fx.field = up(S(name), cue.wifi);
      fx.trace = up(cue.wifi + 3, cue.wave + 6);
      fx.pass = up(cue.radio - 16, cue.wave + 10);
      break;
    case 'light':
      fx.trace = 1 - up(cue.human - 4, cue.invisible);
      fx.gold = up(cue.em - 4, cue.em + 16) * fx.trace;
      fx.pass = up(cue.like, cue.human);
      break;
    case 'blink':
      // seq changes the drawn eyelids halfway through its six-frame blend.
      people.push({...woman, ...seq(f, [[S(name), 'idle', 'neutral'], [cue.close - 3, 'idle', 'closed'],
        [cue.open - 3, 'idle', 'surprised']]),
        ...gz(f, cue.follow - 4, cue.now + 17, ORIGIN, [-1.21, 1.08, 0.43])});
      fx.pass = cl((f - cue.open) / (cue.now + 22 - cue.open));
      fx.field = up(cue.open, cue.follow) * (1 - up(cue.now + 12, S('sun')));
      break;
    case 'sun':
      fx.field = up(S(name), cue.glow);
      fx.sun = 0.19 * up(cue.glow, cue.small) + 0.81 * up(cue.small + 4, cue.sun + 10);
      break;
    case 'ripples':
      fx.sun = 1 - up(S(name), cue.pond - 8);
      fx.field = 1;
      fx.point = up(cue.pond + 4, cue.stone) * (1 - up(cue.stone + 2, cue.landed));
      fx.radius = 2.17 * cl((f - cue.stone) / (S('wall') - cue.stone));
      break;
    case 'wall': {
      // The *same* radius reaches both faces. Only the transmitted arc loses intensity.
      const end = DIVIDER - ORIGIN[0];
      fx.radius = 2.17 + (end - 2.17) * up(S(name) - 7, cue.stop + 4)
        + 2.64 * up(cue.stop, cue.next + 10);
      fx.weak = 0.41 * up(cue.stop, cue.partial + 3);
      break;
    }
    case 'faint':
      fx.pass = 0.56 * up(S(name) - 9, cue.anew + 8) + 0.44 * up(cue.anew - 8, cue.seen + 14);
      fx.weak = (0.48 - 0.19 * up(cue.weak, cue.anew)) * (1 - up(cue.seen + 3, S('torch')));
      people.push({...woman, p: SITTING_VIEWER,
        ...seq(f, [[S(name), 'idle', 'worried'], [cue.own - 8, 'idle', 'surprised']]),
        ...gz(f, cue.own - 9, cue.eyes + 14, [DIVIDER, 1.02, 0.08], PHONE)});
      break;
    case 'torch':
      fx.point = up(cue.phone, cue.tiny);
      fx.torch = up(cue.tiny, cue.torch + 9);
      break;
    case 'mast':
      fx.tower = up(cue.mobile, cue.tower + 6);
      fx.pass = up(cue.tower - 6, cue.shine + 16);
      break;
    case 'crossing':
      fx.home = up(S(name) - 5, cue.neighbour + 4);
      fx.car = up(cue.car - 5, cue.car + 11);
      fx.sat = up(cue.sat - 3, cue.sat + 21);
      fx.pass = up(cue.neighbour, cue.colour);
      fx.meeting = up(cue.colour - 6, cue.meet) * (1 - up(cue.meet + 2, S('night')));
      break;
    case 'night':
      fx.dim = 0.56 * up(cue.evening, cue.dark) + 0.44 * up(cue.dark, cue.never + 4);
      fx.tower = fx.home = fx.car = fx.sat = 1;
      fx.pass = 1 + 0.64 * t;
      break;
    case 'signals':
      fx.field = 1 - up(cue.internet + 4, cue.dial + 15);
      fx.dial = up(cue.dial - 2, cue.dial + 16);
      fx.tv = up(cue.tv - 7, cue.tv + 8);
      fx.pin = up(cue.pin - 5, cue.pin + 8);
      fx.overlap = up(cue.pin, cue.all);
      break;
    case 'sea':
      people.push({...woman, ...seq(f, [[S(name), 'idle', 'surprised'],
        [cue.blink - 3, 'idle', 'closed'], [cue.blink + 5, 'idle', 'neutral']]),
        ...gz(f, cue.sea - 5, cue.swim + 10, [-1.16, 0.86, 0.22], BULB)});
      fx.field = 1 - up(cue.fade, cue.end);
      fx.swell = up(S(name), cue.sea + 4) * fx.field;
      break;
  }
  if (fx.room === 'block') cars.push({p: CAR, ry: 0, col: '#cd4f43'});
  return {fx, people, cars, carts: [] as CartP[], meters: [] as MeterP[], extra: [] as string[],
    things: {} as Things, clock: 0, nStoryCars: cars.length};
}
export type Stage = ReturnType<typeof stage>;
export type Fx = Stage['fx'];
