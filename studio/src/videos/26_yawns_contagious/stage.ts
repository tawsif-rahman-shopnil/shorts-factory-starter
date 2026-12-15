import {cl, ease, FPS, S, shotAt, T, TOTAL, type V3} from '../../engine/core/clock';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {bright, curious, heavy, inhale, listening, olderKid, pressed, smile, yawning} from './cast';
import {BESIDE, book, CHILD, EXPERT, FRIEND, GRANDMA, pad, paw, places, question, READER,
  ribbon, tipAt, type Beat} from './layout';

export {TOTAL, shotAt};
export const sceneOf = (f: number) => places[shotAt(f).name as Beat];

type EyeLine = NonNullable<PersonP['gaze']>;
type Actions = Parameters<typeof seq>[1];
export type Acting = {
  jaw?: number; lift?: number; chin?: number; roll?: number; brow?: number;
  brim?: number; down?: number; unison?: number;
};
export type Actor = PersonP & {acting: Acting};
export type Pencil = {x: number; y: number; depth: number; angle: number};
export type Fx = {
  beat: Beat; sound: number; ink: number; pencil?: Pencil;
  incline: number; pulse: number; chimps: [number, number]; dogs: [number, number];
};
export type Stage = {
  people: Actor[]; fx: Fx; carts: CartP[]; cars: CarP[]; meters: MeterP[];
  things: Things; extra: string[]; clock: number; nStoryCars: number;
};

const marks = new Map<string, number>();
function w(beat: Beat, word: string, n = 1) {
  const key = beat + '/' + word + n;
  if (!marks.has(key)) marks.set(key, Math.round(FPS * T(beat, word, n)));
  return marks.get(key)!;
}
function gz(f: number, first: EyeLine, ...turns: [number, EyeLine, number?][]) {
  let gaze0 = first, gaze = first, gk = 1;
  for (const [at, next, span = 12] of turns) {
    if (f < at) break;
    gaze0 = gaze;
    gaze = next;
    gk = cl((f - at) / span);
  }
  return {gaze0, gaze, gk};
}
const eyes = ([x,,z]: V3, y = 1.05): V3 => [x, y, z];
const straw = eyes(FRIEND, 1.28), reader = eyes(READER), grandma = eyes(GRANDMA);
const print = book.point(208, -20);
const up: V3 = [0.49, 3.2, 18.1];

export function stage(f: number): Stage {
  const beat = shotAt(f).name as Beat, start = S(beat), people: Actor[] = [];
  const fx: Fx = {beat, sound: 0, ink: 0, incline: 0, pulse: 0, chimps: [0, 0], dogs: [0, 0]};
  const at = (word: string, n = 1) => w(beat, word, n);
  const go = (a: number, b: number) => ease((f - a) / (b - a));
  const hold = (a: number, b: number, c: number, d: number) => go(a, b) - go(c, d);
  const nod = (a: number, peak: number, b: number) => hold(a, peak, peak, b);
  function actor(who: PersonP['who'], p: V3, seed: number, actions: Actions, gaze: ReturnType<typeof gz>,
      acting: Acting = {}, dir: 1 | -1 = 1) {
    const person: Actor = {who, p, seed, view:'front', dir, ...seq(f, actions, 7), ...gaze, acting};
    people.push(person);
    return person;
  }
  const read = (actions: Actions, target: ReturnType<typeof gz>, acting: Acting = {}, p = READER) =>
    actor('youngwoman', p, 29, actions, target, acting);
  const pal = (actions: Actions, target = gz(f, reader), acting: Acting = {}) =>
    actor('youngman', FRIEND, 53, actions, target, acting);
  const gran = (actions: Actions, target = gz(f, reader), acting: Acting = {}) =>
    actor('grandma', GRANDMA, 71, actions, target, acting, -1);

  // A preparatory dip, a delayed opening of the jaw and a longer exhale.
  // Amplitude below half keeps the eyes open on the suppressed first yawn.
  function yawn(a: Actor, begin: number, full: number, release: number, end: number, amp = 1) {
    const jaw = amp * hold(begin, full, release, end);
    const lift = hold(begin - 6, full - 2, release, end + 4);
    a.acting.lift = lift * (0.5 + amp * 0.5);
    a.acting.chin = (a.acting.chin ?? 0)*(1-lift) + 0.89*jaw
      - 0.45*nod(begin-8,begin,full) - 0.31*nod(release,end,end+9);
    a.acting.jaw = jaw;
    if (jaw > 0) {
      a.expr = jaw >= 0.49 ? yawning : inhale;
      if (a.from) a.from.expr = a.expr;
    }
  }

  switch (beat) {
    case 'dare': {
      const you = at('আপনি'), almost = at('হাই'), why = at('কেন'), glance = at('বলছি');
      const host = read([[start,'idle',smile], [you-4,'idle',pressed], [why-4,'idle','smirk'],
        [glance-3,'idle',listening]], gz(f,'cam',[glance-4,straw,16]), {
          roll: 0.085 * nod(why-8,why+5,glance+7), brow: 0.012 * nod(you-12,you,you+14),
        });
      yawn(host, almost-9, almost+2, almost+8, why-10, 0.24);
      pal([[start,'idle',smile], [glance+8,'idle',heavy]], gz(f,print));
      break;
    }
    case 'triggers': {
      const seen = at('দেখলে'), heard = at('শুনলে'), again = at('হাই',2), page = at('পড়লেও');
      const dip = nod(start+2,at('তুলতে')-6,seen);
      const friend = pal([[start,'idle',heavy], [heard+8,'idle','closed'], [again-9,'idle',smile]],
        gz(f,print,[heard-3,reader]), {brim: dip, roll: -0.09*dip});
      yawn(friend,at('হাই')-3,seen-2,heard+2,heard+17);
      read([[start,'idle',smile], [seen-5,'idle',bright], [heard-5,'idle',listening],
        [again-4,'idle',curious]], gz(f,straw,[heard-4,eyes(FRIEND,0.94)],[again-7,print,17]), {
          roll: -0.29 * nod(heard-9,heard+9,again+4), chin: -0.94 * go(again-7,page-5),
        });
      fx.sound = hold(heard-5,heard+2,heard+8,again-6);
      break;
    }
    case 'echo': {
      const caught = at('হাই'), name = at('নাম'), point = at('contagious');
      const host = read([[start,'idle',heavy], [name-6,'idle',curious], [point+3,'idle','smirk']],
        gz(f,print,[name-3,straw,15]));
      yawn(host, start-4,caught+1,at('যায়')+3,name-5);
      pal([[start,'idle',smile],[point-10,'point','happy'],[point+16,'idle','smug']]);
      break;
    }
    case 'why': {
      const science = at('Scientist-রা'), doubt = at('নিশ্চিত');
      const aside = go(science,science+29), lift = hold(doubt-10,doubt+1,at('নন'),S('clues')-2);
      fx.pencil = {x:-36+218*aside, y:-77-15*aside-43*lift, depth:10+63*aside+72*lift,
        angle:0.87-0.38*aside-0.13*lift+0.043*Math.sin((f-start)*0.15)};
      actor('expert',EXPERT,11,[[start,'idle',listening],[science+12,'idle',curious],
        [doubt-9,'shrug',pressed],[S('clues')-9,'idle',listening]],
        gz(f,pad.point(-36,-77),[science+7,'cam',22],[S('clues')-18,pad.point(-150,-10),15]),
        {chin: -0.78 + 0.97*aside, brow: 0.015*aside});
      break;
    }
    case 'clues': {
      const clue = at('সূত্র'), end = at('পাওয়া')+5;
      fx.ink = go(clue-13,end);
      const [x,y] = tipAt(fx.ink), away = go(end+1,at('গেছে')+15);
      fx.pencil = {x:x+113*away,y:y-61*away,depth:8+63*away+8*(1-go(start,clue-15)),
        angle:0.76+0.48*fx.ink-0.43*away};
      actor('expert',EXPERT,11,[[start,'idle',listening]],
        gz(f,pad.point(-151,-32),[clue-13,pad.point(155,-32),21]), {chin:-0.93});
      break;
    }
    case 'stranger': {
      const says = at('বলছে'), other = at('অচেনা'), near = at('কাছের');
      const stranger = actor('shopper2',FRIEND,83,[[start,'idle',pressed],[other+7,'idle','neutral']],
        gz(f,book.point(-205,-26)), {brim:nod(start-9,start+3,says)});
      yawn(stranger,start+2,says-3,other-1,at('চেয়ে')-6);
      read([[start,'idle','neutral'],[near-5,'idle',smile]], gz(f,eyes(FRIEND),[near-8,grandma,11]),
        {brow: 0.014*go(near-10,near+2),roll: -0.11*go(near-8,near+6)});
      gran([[start,'idle',smile]]);
      break;
    }
    case 'friend': {
      const hello = at('বন্ধুর'), first = at('হাই'), more = at('বেশি');
      // She is mid-wave on the cut. Settle the hand before the push to the pair.
      actor('grandma',GRANDMA,71,[[start-5,'wave','happy'],[start+5,'idle',smile]],gz(f,reader));
      const friend = pal([[start,'idle',smile],[hello-6,'idle',heavy],[at('মধ্যে'),'idle',smile]],
        gz(f,grandma,[hello-6,reader,15]), {brim:nod(hello-8,hello,first+4)});
      yawn(friend,hello-1,first+3,first+12,at('মধ্যে')-2);
      const host = read([[start,'idle',smile],[at('আমাদের')-2,'idle',heavy],[at('ছড়ায়')+8,'idle',smile]],
        gz(f,grandma,[hello,straw,14]));
      yawn(host,at('মধ্যে')-7,more+3,at('ছড়ায়')+4,S('bond')-4);
      break;
    }
    case 'bond': {
      const link = at('empathy');
      fx.incline = go(at('অনেকে')-3,at('করেন')+5);
      fx.pulse = nod(link-8,link+3,link+22) + 0.38*nod(link+21,link+28,link+43);
      break;
    }
    case 'sync': {
      const same = go(at('অবস্থা')+2,at('sync')+3);
      // The same final roll is in screen space, even on Grandma's mirrored rig.
      const tilt = (first: number): Acting => ({roll:first*(1-same),unison:same,
        chin:-0.48*nod(at('অবস্থা')+3,at('sync'),at('করে')+5)});
      read([[start,'idle',listening],[at('sync')-5,'idle',smile]],gz(f,straw,[at('নিজেদের'),up,22]),tilt(0.11));
      pal([[start,'idle',smile]],gz(f,reader,[at('নিজেদের'),up,22]),tilt(-0.15));
      gran([[start,'idle','smug'],[at('sync')-5,'idle',smile]],gz(f,reader,[at('নিজেদের'),up,22]),tilt(-0.13));
      break;
    }
    case 'together': {
      const tired = at('ক্লান্ত'), alert = at('সতর্ক'), next = at('আরেকটা');
      const rest = hold(start,tired+7,alert-11,alert+2), watch = go(next-6,next+12);
      const stance = (): Actions => [[start,'idle',smile],[tired-6,'slump',heavy],
        [alert-9,'proud',bright],[next-3,'idle',curious]];
      const motion = () => ({unison:1-go(start,tired+9),lift:0.45*nod(alert-8,alert+2,alert+20),
        chin:0.76*hold(alert-10,alert+1,next-6,next+8)-0.57*rest-1.08*watch});
      // A short, eased walk in from the right, with an equal speed on the middle strides.
      const enter = next-7, stop = S('little')-5, distance = 1.46;
      const u = cl(f-enter,0,stop-enter), v = stop-enter-u, stride = distance / (stop-enter-4);
      const x = CHILD[0]-distance+stride*(u<4 ? u*u/8 : v<4 ? stop-enter-4-v*v/8 : u-2);
      const cap: V3 = [x,0.88,CHILD[2]];
      const gaze = () => gz(f,up,[next-5,cap,15]);
      read(stance(),gaze(),motion());
      pal(stance(),gaze(),motion());
      gran(stance(),gaze(),motion());
      const child = actor('kid',[x,0,CHILD[2]],15,[[start,'idle',curious],[enter,'walk',curious],
        [stop-1,'idle',curious]],gz(f,ribbon),{},-1);
      child.view = 'side';
      child.pace = FPS * stride / 0.61;
      break;
    }
    case 'little':
    case 'older': {
      const older = beat === 'older', peak = older ? at('আসে') : at('হাই');
      const turn = older ? at('মানুষ') : at('না');
      const host = read([[start,'idle',heavy],[peak+14,'idle',smile]],
        gz(f,eyes(CHILD,older ? 0.94 : 0.71)),{},BESIDE);
      yawn(host,peak-15,peak+1,peak+10,peak+27);
      // Seed 15 blinks just once in little, after the reader opens her mouth.
      const child = actor(older ? olderKid : 'kid',CHILD,15,[[start,'idle',curious],[turn-6,'idle',smile]],
        gz(f,ribbon,[older ? start : at('মধ্যে')-11,eyes(BESIDE),12],[turn-11,older ? paw : ribbon,13]), {
          chin: 0.53*hold(older ? start : at('মধ্যে')-11,peak-1,turn-11,turn+2)
            - (older ? 0.86 : 0.25)*go(turn-10,turn+3),
          roll: 0.083*nod(peak+5,peak+19,turn+1),
        });
      if (older) yawn(child,at('একটু')-2,at('বড়')+1,at('হলে')+6,at('শুধু')-3);
      break;
    }
    case 'animals': {
      const chimp = at('Chimpanzee'), dog = at('কুকুরের'), both = at('মধ্যেও');
      fx.chimps = [hold(chimp-22,chimp-3,chimp+17,dog+2),hold(chimp+3,chimp+21,dog-2,dog+19)];
      fx.dogs = [hold(dog-7,dog+7,both+15,at('দেখা')+4),hold(both-1,both+16,at('গেছে')+1,S('debate')-1)];
      break;
    }
    case 'debate': {
      const empathy = at('empathy-র'), pause = at('বিতর্ক'), end = at('আছে');
      const follow = go(at('theory'),pause-4), lift = go(pause+5,end+8);
      const hesitate = nod(pause-9,pause-3,pause+3);
      fx.pulse = 0.65*nod(empathy-8,empathy+3,empathy+21);
      // Approach from below so the hand and barrel stay clear of both symbols.
      fx.pencil = {x:170+120*follow+27*lift,y:108-38*follow-13*hesitate-130*lift,
        depth:17-8*hesitate+91*lift,angle:0.21+0.54*follow-0.26*lift};
      actor('expert',EXPERT,11,[[start,'idle',listening],[end-2,'idle','smirk']],
        gz(f,pad.point(86,-30),[empathy+9,question,20],[pause+5,'cam',21]),
        {brow:0.017*lift,chin:-0.91+1.1*lift,roll:-0.086*lift});
      break;
    }
    case 'callback': {
      const ask = at('কতবার'), comment = at('Comment-এ'), drop = at('লিখুন');
      const reveal = at('আপনি'), echo = at('একা');
      const host = read([[start,'idle',smile],[ask-11,'present',listening],[comment-7,'point','smirk'],
        [drop-4,'idle',pressed],[reveal+3,'idle',smile]],gz(f,'cam',[reveal+1,straw,14]),
        {down:hold(comment-8,comment+1,drop-4,drop+4),brow:0.014*nod(start,ask,comment)});
      yawn(host,drop-3,drop+12,reveal-5,reveal+7);
      const friend = actor('youngman',[0.94,0,FRIEND[2]],53,
        [[start,'idle',smile],[reveal-4,'idle',heavy],[echo+8,'idle','closed']],gz(f,reader));
      yawn(friend,reveal-2,echo-1,at('নন')-5,TOTAL-3);
      break;
    }
  }
  return {people,fx,carts:[],cars:[],meters:[],things:{},extra:[],clock:10,nStoryCars:0};
}
