import {cl, ease, FPS, S, shotAt, T, TOTAL, type V3} from '../../engine/core/clock';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CartP} from '../../engine/kits/grocery/store';
import type {Things, CarP, MeterP} from '../../engine/kits/downtown/street';
import {ac, listener, rooms, station, tau, type Beat} from './layout';

export {shotAt, TOTAL};
export const sceneOf = (f: number) => rooms[shotAt(f).name as Beat];
const w = (beat: Beat, word: string, n = 1) => Math.round(T(beat, word, n) * FPS);
const cue = {
  phones: w('leak','headphone'), through: w('leak','আটকায়'), no: w('leak','না'),
  answer: w('leak','শব্দের'), more: w('reply','আরও'),
  air: w('air','বাতাসের'), first: w('air','উঁচু-নিচু'), next: w('air','উঁচু-নিচু',2),
  picture: w('crest','ভাবুন'), wave: w('crest','ঢেউ'), high: w('crest','ওপরে'),
  other: w('trough','আরেকটা'), low: w('trough','নিচে'), two: w('trough','দুটো'),
  question: w('trough','হয়'), cross: w('sum','কাটাকুটি'), almost: w('sum','প্রায়'), zero: w('sum','শূন্য'),
  arch: w('headset','headphone'), rim: w('headset','এটাই'),
  small: w('port','ছোট্ট'), mic: w('port','microphone'),
  every: w('listen','প্রতি'), outside: w('listen','বাইরের'), hear: w('listen','শোনে'),
  chip: w('invert','chip'), fast: w('invert','দ্রুত'), exact: w('invert','একদম'), flip: w('invert','উল্টো'),
  cone: w('driver','speaker'), ear: w('driver','কানে'), music: w('driver','গানের'),
  reversed: w('quiet','উল্টো'), meet: w('quiet','মিলে'), silence: w('quiet','নিস্তব্ধতা'),
  best: w('steady','সবচেয়ে'), good: w('steady','ভালো'), long: w('steady','টানা'),
  plane: w('hum','plane-এর'), engine: w('hum','engine'), or: w('hum','বা'), vent: w('hum','AC-র'),
  sudden: w('speech','আওয়াজ'), voice: w('speech','কারও'), talk: w('speech','কথা'),
  full: w('horn','পুরোপুরি'), hard: w('horn','কঠিন'), means: w('horn','মানে'),
  continuous: w('inside','সারাক্ষণ'), war: w('inside','যুদ্ধ'),
  back: w('peace','আর'), win: w('peace','জয়ের'), name: w('peace','নাম'), peace: w('peace','শান্তি'),
};

function gz(f: number, begin: number, end: number, gaze0: V3, gaze: V3) {
  const gk = cl((f - begin) / (end - begin));
  // Keep the three-quarter pose while the pupils follow the sound to the right.
  return {gaze0, gaze, gk, turn: -0.36 + 0.32 * ease(gk), look: -0.82 + 1.57 * ease(gk)};
}

function cast(f: number, beat: Beat): PersonP[] {
  if (rooms[beat] !== 'bench') return [];
  const pose = beat === 'leak'
    ? seq(f, [[S(beat)-9,'idle','neutral'],[cue.through-4,'idle','surprised']],8)
    : seq(f, [[S(beat)-9,'idle','neutral'],[cue.win-3,'idle','smug'],[cue.peace-4,'idle','closed']],8);
  const lookAtCup: V3 = [listener[0]+0.28, 1.05, 0.12];
  const gaze = beat === 'leak'
    ? gz(f, cue.phones+2, cue.no+4, ac, lookAtCup)
    : gz(f, cue.back, cue.name, ac, lookAtCup);
  return [{who:'youngwoman', p:listener, seed:35, view:'front', ...pose, ...gaze}];
}

function motion(f: number) {
  const beat = shotAt(f).name as Beat, a = S(beat), lf = f - a;
  const r = (start: number, end: number) => ease((f-start)/(end-start));
  const fx = {
    beat, room: rooms[beat], lf, phase: 0, front: 1, tail: 0, inverse: 0,
    cursor: station.test, points: 0, strip: 0, written: 0, pin: 0, fan: 0,
    burst: 0, speech: 0, noteTime: 0, sum: 0, alignment: 1, cone: 0, diaphragm: 0,
    signal: 0, highlight: 0,
  };
  switch (beat) {
    case 'leak':
      fx.front = 0.13 + 0.87*r(a-3, cue.no+5);
      fx.tail = 0.85*r(cue.phones, cue.answer+6);
      fx.inverse = r(cue.answer-9, cue.answer+10);
      fx.phase = (f-cue.through)*0.2;
      break;
    case 'reply':
      fx.inverse = r(cue.more-4,cue.more+12);
      fx.phase = (f-cue.more)*0.107;
      fx.cone = fx.inverse * Math.cos(fx.phase);
      break;
    case 'air':
      fx.phase = tau*(f-cue.first)/(cue.next-cue.first);
      fx.points = 0.3 + 0.7*r(a,cue.air);
      fx.cursor += -0.3 + 0.23*r(a,cue.first) + 0.21*r(cue.first,cue.next) + 0.11*r(cue.next,S('crest'));
      break;
    case 'crest':
      fx.cursor += -0.28 + 0.09*r(a-4,cue.picture) + 0.19*r(cue.picture,cue.high);
      fx.pin = r(cue.high-7,cue.high+3);
      break;
    case 'trough':
      fx.pin = 1;
      fx.inverse = r(cue.other-6, cue.low);
      fx.strip = r(cue.two-8, cue.question);
      break;
    case 'sum':
      fx.strip = fx.inverse = 1;
      fx.pin = 1-r(a,cue.cross);
      fx.written = 0.06 + 0.94*r(a-6,cue.almost+7);
      fx.cursor += -0.31 + 0.65*fx.written;
      fx.highlight = r(cue.almost-7,cue.zero+3);
      break;
    case 'headset':
      fx.phase = lf*0.135;
      fx.sum = 1-r(cue.arch-11,cue.arch+3);
      fx.highlight = r(cue.rim-10,cue.rim+12);
      break;
    case 'port':
      fx.highlight = r(cue.small-7,cue.mic+2) * (1-r(cue.mic+11,S('listen')+10));
      break;
    case 'listen':
      fx.phase = tau*(f-cue.every)/22;
      fx.diaphragm = Math.cos(fx.phase);
      fx.signal = r(cue.every-4,cue.hear);
      fx.highlight = r(cue.outside-7,cue.hear);
      break;
    case 'invert':
      fx.phase = tau*(f-cue.flip)/29;
      fx.signal = 1;
      fx.highlight = 0.3*r(a,cue.chip) + 0.7*r(cue.fast-7,cue.fast+9);
      fx.inverse = r(cue.exact-6,cue.flip+1);
      fx.diaphragm = Math.cos(fx.phase);
      break;
    case 'driver':
      fx.phase = tau*(f-cue.cone)/21;
      fx.inverse = 1;
      fx.cone = Math.cos(fx.phase);
      fx.front = 0.12 + 0.88*r(cue.cone, cue.ear+6);
      fx.noteTime = f-cue.music+3;
      break;
    case 'quiet':
      fx.phase = (f-cue.meet)*0.135;
      fx.cone = Math.cos(fx.phase);
      fx.inverse = r(cue.reversed-13, cue.reversed+4);
      fx.alignment = r(cue.reversed-6, cue.meet);
      fx.sum = r(cue.meet-1,cue.silence+5);
      fx.noteTime = f-cue.music+3;
      break;
    case 'steady':
      fx.inverse = fx.strip = fx.written = 1;
      fx.phase = (f-cue.good)*0.114;
      fx.cursor += -0.19 + 0.18*r(a,cue.best) + 0.31*r(cue.good,cue.long+17);
      break;
    case 'hum':
      fx.strip = fx.written = fx.inverse = 1;
      fx.phase = (f-S('steady'))*0.114;
      fx.fan = (f-cue.engine)*0.083;
      fx.cursor += 0.27 + (station.jet-station.test-0.27)*r(a-10,cue.plane)
        + (station.vent-station.jet)*r(cue.or-12,cue.vent+6) + 0.16*r(cue.vent+8,S('speech')+4);
      break;
    case 'speech':
      fx.strip = fx.written = fx.inverse = 1;
      fx.speech = r(cue.sudden,cue.talk+10);
      fx.cursor = station.voice - 0.22 + 0.17*r(a-7,cue.sudden) + 0.34*r(cue.sudden-4,S('horn')+4);
      fx.highlight = r(cue.voice-9,cue.voice+3);
      break;
    case 'horn':
      fx.strip = fx.written = fx.inverse = 1;
      fx.burst = r(a-2,cue.full+2);
      fx.cursor = station.car - 0.19 + 0.19*r(a,cue.hard) + 0.26*r(cue.hard,S('inside')+8);
      fx.tail = r(cue.means-5,S('inside')+13);
      break;
    case 'inside':
      fx.phase = tau*(f-cue.continuous)/26;
      fx.inverse = fx.signal = 1;
      fx.cone = fx.diaphragm = Math.cos(fx.phase);
      fx.highlight = r(cue.continuous,cue.war);
      break;
    case 'peace':
      fx.phase = lf*0.13;
      fx.front = 0.36;
      fx.sum = 1-r(cue.back-3,cue.win);
      fx.highlight = 1-r(cue.name,TOTAL);
      break;
  }
  return fx;
}
export type Fx = ReturnType<typeof motion>;
export function stage(f: number) {
  const fx = motion(f);
  return {fx, people: cast(f,fx.beat), carts: [] as CartP[], cars: [] as CarP[],
    meters: [] as MeterP[], extra: [] as string[], things: {} as Things, clock: 9, nStoryCars: 0};
}
export type Stage = ReturnType<typeof stage>;
