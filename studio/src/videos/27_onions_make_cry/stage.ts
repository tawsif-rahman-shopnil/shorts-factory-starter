import {cl, ease, FPS, S, shotAt, T, TOTAL, type V3} from '../../engine/core/clock';
import {EXPR, type Expr} from '../../engine/chars/charparts';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CartP} from '../../engine/kits/grocery/store';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import {COOK, COLD, PALM, RINGS, rooms, type Beat} from './layout';

export {TOTAL, shotAt};
export const sceneOf = (f: number) => rooms[shotAt(f).name as Beat];

type Gaze = NonNullable<PersonP['gaze']>;
function gz(f: number, start: Gaze, ...turns: [number, Gaze, number][]) {
  let gaze0 = start, gaze = start, gk = 1;
  for (const [at, next, duration] of turns) {
    if (f < at) break;
    gaze0 = gaze;
    gaze = next;
    gk = cl((f-at)/duration);
  }
  return {gaze0, gaze, gk};
}

// Mix the kit's existing eyes, wedges and mouths so she can smile with open eyes.
function expression(id: string, e: typeof EXPR.neutral.e, b: typeof EXPR.neutral.b, m: typeof EXPR.neutral.m) {
  const key = ('onion27_' + id) as Expr;
  EXPR[key] = {e,b,m};
  return key;
}
const smile = expression('smile','dot','up','smile');
const wince = expression('wince','closed','worried','o');
const watch = expression('watch','dot','smirk','line');
const wary = expression('wary','half','smirk','line');
const pinch = expression('pinch','lid','worried','wavy');

const marks = new Map<string, number>();
function w(beat: Beat, word: string, n = 1) {
  const k = [beat,word,n].join('/');
  if (!marks.has(k)) marks.set(k, Math.round(FPS*T(beat,word,n)));
  return marks.get(k)!;
}

export type Fx = {
  beat: Beat; gas: number; tail: number; tear: number; roll: number; farTear: number;
  reflection: number; enterLayer: number; stopL: number; stopR: number; shadow: number; split: number;
  contacts: number[]; bug: number; retreat: number; startle: number;
  bulb: V3; release: number; travel: number; cut: number; slide: number;
  cloth: number; settle: number;
};
export type Stage = {
  people: PersonP[]; carts: CartP[]; cars: CarP[]; meters: MeterP[]; things: Things;
  clock: number; extra: string[]; nStoryCars: number; fx: Fx;
};

export function stage(f: number): Stage {
  const beat = shotAt(f).name as Beat, start = S(beat);
  const at = (word: string, n = 1) => w(beat,word,n);
  const go = (a: number, b: number) => ease((f-a)/(b-a));
  const pulse = (a: number, b: number, c: number) => go(a,b)-go(b,c);
  const people: PersonP[] = [];
  const fx: Fx = {
    beat, gas:0, tail:0, tear:0, roll:0, farTear:0, reflection:0,
    enterLayer:0, stopL:0, stopR:0, shadow:0, split:0, contacts:[], bug:0, retreat:0, startle:0,
    bulb:PALM, release:0, travel:0, cut:0, slide:0, cloth:0, settle:0,
  };
  const cook = (actions: Parameters<typeof seq>[1], eyes: ReturnType<typeof gz>, recoil=0, fade=7) => {
    // A small planted recoil. Seed 24 puts the kit blink at the first impact.
    const p: V3 = [COOK[0]+0.036*recoil,0,COOK[2]-0.029*recoil];
    people.push({who:'youngwoman', p, seed:24, dir:1, view:'front', ...seq(f,actions,fade), ...eyes});
  };
  const trace: V3 = [-0.035,1.06,0.2];
  switch (beat) {
    case 'hook': {
      const cry = at('কাঁদায়'), rise = at('পেঁয়াজ',2), hit = at('আক্রমণ');
      fx.tear = go(cry-5,cry+12);
      fx.roll = 0.46*go(cry+8,hit+10);
      fx.gas = go(rise-3,hit);
      fx.tail = go(hit-9,hit+18);
      cook([[start,'idle',smile],[hit-3,'idle',wince],[hit+4,'idle','surprised'],[at('করে')+1,'idle',watch]],
        gz(f,RINGS,[rise+6,trace,14],[at('করে')-3,RINGS,13]),pulse(hit-3,hit+5,hit+21));
      break;
    }
    case 'inside':
    case 'apart':
    case 'split':
    case 'chain': {
      const left = w('apart','আলাদা'), right = w('apart','আলাদা',2);
      const blade = w('split','ছুরি'), pop = w('split','ফাটে'), meet = w('split','মিশে');
      fx.enterLayer = go(S('inside'),w('inside','sulphur-যুক্ত'));
      fx.stopL = go(left-25,left);
      fx.stopR = go(right-24,right);
      fx.shadow = go(blade-4,pop+4);
      fx.split = go(pop-2,pop+14);
      // The first collision in the gap starts three more up the same broken wall.
      // Negative values are approach, zero is contact, positive is the ripple.
      fx.contacts = [meet,w('chain','chain'),w('chain','reaction'),w('chain','তৈরি')]
        .map(t => cl((f-t)/18,-1,1));
      fx.gas = go(w('chain','তৈরি')+2,w('chain','gas'));
      break;
    }
    case 'vapor': {
      const name = at('syn-propanethial-S-oxide'), end = S('sting');
      fx.gas = 0.16+0.44*go(start-10,end-8)+0.09*go(end-27,end);
      fx.tail = 0.17*go(name+12,end);
      break;
    }
    case 'sting': {
      const hit = at('চোখে'), threat = at('বিপদ');
      fx.gas = 0.69+0.31*go(start,hit);
      fx.tail = 0.17+0.68*go(at('উড়ে'),hit+17);
      cook([[start,'idle',watch],[hit-4,'idle','surprised'],[threat-4,'idle',pinch]],
        gz(f,RINGS,[at('উড়ে'),trace,21]),pulse(hit-2,hit+6,hit+23));
      break;
    }
    case 'rinse': {
      const wash = at('ধুয়ে'), flow = at('ঝরাতে'), reflect = at('বিজ্ঞানীরা');
      fx.gas = 1;
      fx.tail = 0.85+0.15*go(wash-3,at('চোখের')+4);
      fx.tear = 0.68*go(start+2,wash+8)+0.32*go(at('চোখের'),flow+8);
      fx.roll = go(flow-3,at('করে')+6);
      fx.reflection = go(reflect-4,at('মনে')+6);
      cook([[start,'idle',pinch],[at('জল')-5,'idle','sad'],[reflect-5,'idle',watch]],
        gz(f,trace,[flow-2,RINGS,21]));
      break;
    }
    case 'defense': {
      const insect = at('পোকা'), stop = at('খেতে'), back = at('না');
      fx.gas = 0.13+0.87*go(at('পেঁয়াজের')-3,insect);
      fx.bug = go(insect-17,stop-3);
      fx.startle = pulse(stop-6,stop+2,back+9);
      fx.retreat = go(back-1,S('chill')-4);
      break;
    }
    case 'chill': {
      const show = at('tip'), before = at('আগে'), fridge = at('fridge-এ'), land = at('রাখুন');
      const lift = pulse(start,show,before), place = go(at('পেঁয়াজ')-4,land);
      const carry = 0.27*go(start+4,before)+0.73*place;
      fx.bulb = [
        PALM[0]+(COLD[0]-PALM[0])*carry,
        PALM[1]+0.066*lift+0.06*Math.sin(Math.PI*place)+(COLD[1]-PALM[1])*go(fridge-4,land),
        PALM[2]+(COLD[2]-PALM[2])*place,
      ];
      fx.release = go(fridge-2,land+12);
      break;
    }
    case 'slice': {
      const sharp = at('ধারালো'), next = at('ব্যবহার'), down = at('করুন');
      fx.gas = 0.11+0.89*go(start,at('gas')+9);
      fx.tail = go(at('কম')+3,sharp+9);
      fx.travel = go(sharp-7,next);
      fx.cut = go(next-2,down+3);
      fx.slide = go(down,at('কোষ')+1);
      break;
    }
    case 'recall': {
      const damp = at('ভিজলে'), side = at('মনে');
      fx.tear = go(at('চোখ')-5,damp+9);
      fx.roll = 0.49*go(damp,side+17);
      fx.farTear = 0.64*go(damp+4,side+12);
      cook([[start,'idle',smile],[damp-6,'idle',watch],[side-4,'idle',wary]],
        gz(f,RINGS,[at('রান্নাঘরে'),trace,15],[damp+2,[-0.55,RINGS[1],RINGS[2]],16]));
      break;
    }
    case 'surrender': {
      const again = at('আপনি',2), raise = at('যুদ্ধে'), yieldAt = at('হারছেন');
      fx.tear = 1;
      fx.farTear = 0.64+0.36*go(start,at('কাঁদছেন'));
      fx.roll = 0.49+0.51*go(start,TOTAL-4);
      fx.cloth = go(again-16,again+8);
      fx.settle = go(yieldAt,TOTAL-1);
      cook([[start,'idle',wary],[at('না')-9,'idle',smile],[again-15,'point',smile],
        [raise+1,'wave',smile]],gz(f,[-0.55,RINGS[1],RINGS[2]],[at('কাঁদছেন'),RINGS,18]),0,14);
      break;
    }
  }
  return {people,fx,carts:[],cars:[],meters:[],things:{},extra:[],clock:10,nStoryCars:0};
}
