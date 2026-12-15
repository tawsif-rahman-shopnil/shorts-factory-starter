import {cl, ease, FPS, S, shotAt, T, TOTAL, type V3} from '../../engine/core/clock';
import {EXPR, LOOKS, SHAPES, type Expr, type Who} from '../../engine/chars/charparts';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {ANCESTOR, CHESTNUT, rooms, VIEWER, type Beat} from './layout';

export {TOTAL, shotAt};
export const sceneOf = (f: number) => rooms[shotAt(f).name as Beat];

// Register the generic ancestor under a separate texture key so the kit man keeps his cap.
export const forebear = 'forebear29' as Who;
LOOKS[forebear] = {...LOOKS.man, hat:undefined, hairStyle:'kid', hair:'#592d23',
  mustache:false, main:CHESTNUT, second:CHESTNUT, accent:CHESTNUT};
SHAPES[forebear] = {...SHAPES.man};
const query = 'query29' as Expr, listening = 'listening29' as Expr;
EXPR[query] = {e:'wide', b:'smirk', m:'line'};
EXPR[listening] = {e:'dot', b:'up', m:'smile'};

type Target = NonNullable<PersonP['gaze']>;
function gz(f: number, first: Target, ...moves: [number,Target,number][]) {
  let gaze0 = first, gaze = first, gk = 1;
  for (const [at, next, frames] of moves) {
    if (at>f) break;
    gaze0 = gaze;
    gaze = next;
    gk = cl((f-at)/frames);
  }
  return {gaze0,gaze,gk};
}

const marks = new Map<string, number>();
function w(beat: Beat, word: string, occurrence=1) {
  const key = [beat,word,occurrence].join('/');
  if (!marks.has(key)) marks.set(key, Math.round(T(beat,word,occurrence)*FPS));
  return marks.get(key)!;
}

export type Fx = {
  beat: Beat; rise: number[]; bumps: number[]; glint: number[]; strain: number;
  wind: number; eye: number; fur: number; shelter: number; curl: number;
  quilt: number; reach: number; shadow: number; ears: number; arch: number;
  tail: number; arm: number; phone: number; door: number; chill: number; glance: number;
};
export type Stage = {
  people: PersonP[]; carts: CartP[]; cars: CarP[]; meters: MeterP[]; things: Things;
  clock: number; extra: string[]; nStoryCars: number; fx: Fx;
};

const seeArm: V3 = [VIEWER[0]+0.74,0.8,VIEWER[2]];
const seePhone: V3 = [VIEWER[0]-0.72,0.9,VIEWER[2]];
const hem: V3 = [VIEWER[0]+0.08,0.52,VIEWER[2]];
const rival: V3 = [ANCESTOR[0]+1,0.82,-0.34];

export function stage(f: number): Stage {
  const beat = shotAt(f).name as Beat, start = S(beat);
  const at = (word: string,n=1) => w(beat,word,n);
  const go = (a: number,b: number) => ease((f-a)/(b-a));
  const pulse = (a: number,b: number,c: number) => go(a,b)-go(b,c);
  const people: PersonP[] = [];
  function actor(who: Who, actions: Parameters<typeof seq>[1], eyes: ReturnType<typeof gz>) {
    const viewer = who==='youngwoman';
    people.push({who, p:viewer ? VIEWER : ANCESTOR, seed:viewer ? 29 : 17, dir:1, view:'front',
      ...seq(f,actions,8), ...eyes});
  }
  const fx: Fx = {
    beat, rise:[0,0,0], bumps:[0,0,0], glint:[0,0,0], strain:0, wind:0, eye:0,
    fur:0, shelter:0, curl:0, quilt:0, reach:0, shadow:0, ears:0, arch:0, tail:0,
    arm:0, phone:0, door:0, chill:0, glance:0,
  };
  switch (beat) {
    case 'ripple': {
      const ripple = [at('কাঁটা'), at('দেওয়া')+5, at('আপনার')+3], effort = at('চেষ্টা');
      fx.bumps = ripple.map(t=>go(t-6,t+8));
      fx.rise = ripple.map(t=>0.76*go(t-3,t+11)+0.24*go(effort-7,effort+6));
      fx.glint = ripple.map(t=>pulse(t-3,t+7,t+23));
      break;
    }
    case 'puzzle': {
      const turn = at('করার'), brow = at('পারে');
      fx.arm = 0.39+0.61*go(start,turn+9)-0.08*go(brow,S('root'));
      fx.glance = go(turn-7,turn+12);
      actor('youngwoman',[[start,'idle',listening],[turn-6,'idle','surprised'],[brow-5,'idle',query]],
        gz(f,hem,[start+2,seeArm,19]));
      break;
    }
    case 'root': {
      const mark = at('muscle');
      fx.glint[1] = pulse(at('ক্ষুদে')-6,mark+3,mark+23);
      break;
    }
    case 'pull': {
      const fright = at('ভয়'), tug = at('টেনে'), vertical = at('দাঁড়িয়ে');
      fx.wind = go(start-6,fright+4);
      fx.eye = pulse(fright-6,fright+6,at('এই')+10);
      fx.strain = go(tug-6,at('ধরে')+3);
      fx.rise[1] = 0.45*fx.strain+0.55*go(at('ধরে')-1,vertical+3);
      fx.bumps[1] = go(tug,vertical+7);
      fx.glint[1] = pulse(at('muscle')-5,tug,at('আর'));
      break;
    }
    case 'bumps': {
      const tips = [at('ছোট'),at('ছোট',2),at('দানা')];
      fx.rise = [1,1,1];
      fx.bumps = tips.map(t=>0.16+0.84*go(t-8,t+6));
      fx.glint = tips.map(t=>pulse(t-4,t+4,t+18));
      break;
    }
    case 'ancestor':
      actor(forebear,[[start,'idle','neutral'],[at('পূর্বপুরুষদের')-5,'idle',query]],
        gz(f,[74.28,1,-0.5],[at('আমাদের'),[73.26,0.7,0],20]));
      break;
    case 'cold':
      fx.wind = go(at('ঠান্ডায়')-22,at('ভেতরে')+5);
      fx.fur = go(at('ফুলে')-8,at('উঠলে')+15);
      fx.shelter = 0.33*go(at('ফুলে'),S('warmth'));
      break;
    case 'warmth':
      fx.fur = 1;
      fx.shelter = 0.33+0.67*go(start,at('থাকত')+10);
      fx.curl = go(start-10,at('একটা')+4);
      fx.wind = go(start-13,at('গরম')+13);
      fx.quilt = go(at('গরম')-7,at('জ্যাকেটের')+12);
      fx.reach = go(at('জ্যাকেটের')-3,at('মতো')+8);
      break;
    case 'alarm': {
      const fear = at('ভয়'), stiff = at('খাড়া');
      fx.shadow = go(start-2,at('লোম')-5);
      fx.fur = go(stiff-6,at('শরীরটাকে')+6);
      actor(forebear,[[start,'idle','neutral'],[fear+3,'idle','surprised'],[stiff,'idle','angry']],
        gz(f,[73.55,0.7,0],[fear+2,rival,13]));
      break;
    }
    case 'bigger':
      fx.fur = 1;
      fx.shadow = 1-go(at('শত্রুকে')-6,at('দেখাতে')+18);
      actor(forebear,[[start,'idle','angry'],[at('ভয়')-5,'idle','rage'],[at('দেখাতে')+13,'idle','smirk']],
        gz(f,[74.08,0.29,1.55]));
      break;
    case 'cat': {
      const anger = at('রেগে'), fluff = at('ফুলে'), echo = at('একদম');
      fx.ears = go(anger-4,at('গেলে')+5);
      fx.arch = go(at('গেলে')-6,at('উঠতে')+7);
      fx.tail = go(fluff-6,at('দেখেছেন')+3);
      fx.glance = pulse(echo-7,echo+2,echo+12);
      break;
    }
    case 'sparse':
      fx.glint[1] = 0.5*go(at('কিন্তু'),at('এখনও')+7);
      break;
    case 'memory': {
      const tug = at('মনে'), recall = at('রেখেছে');
      fx.strain = go(tug-9,recall+5);
      fx.bumps[1] = go(tug-5,recall+11);
      fx.rise[1] = go(tug-6,recall+9);
      fx.glint[1] = 0.5+0.5*go(start,tug)-go(recall,at('তাই'));
      break;
    }
    case 'screen': {
      const fear = at('ভয়ের'), look = at('দেখে'), shiver = at('কাঁটা');
      fx.phone = 1-0.7*go(look,shiver+8);
      fx.door = go(fear-5,at('সিনেমা')+12);
      fx.arm = go(look+1,shiver+3);
      fx.chill = go(shiver-5,shiver+9);
      fx.glance = 0.4+0.6*go(look,shiver+4);
      actor('youngwoman',[[start,'idle',listening],[fear-2,'idle','worried'],[shiver-6,'idle','surprised']],
        gz(f,seePhone,[look+2,seeArm,16]));
      break;
    }
    case 'jacket': {
      const collar = at('জ্যাকেট'), reach = at('চেষ্টা'), end = at('করছে');
      fx.arm = 1-0.89*go(at('আপনার')+3,at('পুরোনো')-3);
      fx.chill = 1-go(at('শরীর'),collar);
      fx.glance = 1-0.9*go(at('আপনার'),at('শরীর')+6)+0.9*go(reach-5,end);
      fx.quilt = go(at('একটা')-8,collar+11);
      fx.reach = go(reach-12,reach+4)-0.22*go(reach+4,end+3);
      actor('youngwoman',[[start,'idle','surprised'],[at('শরীর')-7,'idle',listening],
        [collar-5,'idle',query],[reach+1,'idle','smirk']],gz(f,seeArm,[at('আপনার'),'cam',22],[reach-9,hem,14]));
      break;
    }
  }
  return {people,fx,cars:[],meters:[],carts:[],extra:[],things:{},clock:9,nStoryCars:0};
}
