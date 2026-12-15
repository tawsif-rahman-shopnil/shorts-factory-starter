import {cl, ease, FPS, S, shotAt, T, TOTAL, type V3} from '../../engine/core/clock';
import {EXPR, type Expr} from '../../engine/chars/charparts';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CartP} from '../../engine/kits/grocery/store';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import {ENGINEER, FACE, KNOB, OWNER, rooms, travel, type Beat} from './layout';

export {TOTAL, shotAt};
export const sceneOf = (f:number) => rooms[shotAt(f).name as Beat];

const cues = new Map<string,number>();
function w(beat:Beat, word:string) {
  const key = beat+'/'+word;
  if (!cues.has(key)) cues.set(key, Math.round(T(beat,word)*FPS));
  return cues.get(key)!;
}

function gz(f:number, first:V3, ...moves:[number,V3,number][]) {
  let gaze0=first, gaze=first, gk=1;
  for (const [at,next,frames] of moves) {
    if (at>f) break;
    gaze0=gaze; gaze=next; gk=cl((f-at)/frames);
  }
  return {gaze0,gaze,gk};
}

const puzzled='puzzled31' as Expr, pleased='pleased31' as Expr;
EXPR[puzzled]={b:'smirk',e:'wide',m:'o'};
EXPR[pleased]={b:'up',e:'dot',m:'smile'};
const glass:V3=[0.41,0.79,8.06], sky:V3=[-0.78,4,7.5];

export type Fx = {
  beat:Beat; t:number; phase:number; ring:number; drift:number; spread:number;
  reveal:number; day:number; tuck:number; climb:number; stamp:number; pulses:number[];
  inbound:number[]; bars:number[]; moving:number; lag:number; gain:number; join:number;
  magnify:number; tune:number; pair:number;
};
export type Stage = {
  people:PersonP[]; carts:CartP[]; extra:string[]; cars:CarP[]; meters:MeterP[];
  things:Things; clock:number; nStoryCars:number; fx:Fx;
};

export function stage(f:number):Stage {
  const {name,t,lf} = shotAt(f), beat=name as Beat, start=S(beat);
  const at=(word:string)=>w(beat,word);
  const go=(from:number,to:number)=>ease((f-from)/(to-from));
  const people:PersonP[]=[];
  const fx:Fx={
    beat,t,phase:lf/FPS, ring:0, drift:0, spread:0, reveal:1, day:0, tuck:0,
    climb:0,stamp:0,pulses:[],inbound:[],bars:[],moving:0,lag:0,gain:0,join:0,
    magnify:1,tune:0,pair:0,
  };

  switch (beat) {
    case 'wrongcity':
    case 'puzzle': {
      const warn=w('wrongcity','Google'), cross=w('wrongcity','Maps'), land=w('wrongcity','ভুল');
      const up=w('puzzle','চলুন'), look=w('puzzle','লাগছে');
      fx.ring=go(warn,cross);
      fx.drift=go(cross,land);
      // The kit's bent arm holds the phone. Pre-roll the lift before frame zero.
      people.push({who:'youngwoman',p:OWNER,seed:31,view:'front',dir:1,
        ...seq(f,[[S('wrongcity')-15,'wink','neutral'],[land-6,'wink','surprised'],
          [w('puzzle','অদ্ভুত')-5,'wink',puzzled],[up-4,'wink','surprised']],10),
        ...gz(f,glass,[look-5,FACE,12],[up-5,sky,18])});
      break;
    }
    case 'height':
      fx.climb=go(at('মাথার'),at('20,000'));
      fx.reveal=go(at('প্রায়')-6,at('20,000')+4);
      break;
    case 'fleet':
      fx.reveal=go(start,at('অনেকগুলো')+6);
      break;
    case 'atomic':
      fx.reveal=go(start,at('প্রতিটায়')+24);
      break;
    case 'position':
    case 'timestamp': {
      // Three distinct transmissions. Keep the last one in flight across the close-up cut.
      const repeat=w('position','বারবার'), here=w('position','এখানে'), now=w('timestamp','এখন');
      fx.phase=(f-S('position'))/FPS;
      fx.pulses=[go(S('position')+3,repeat+25),go(repeat,here-2),
        0.19*go(here-8,now)+0.81*go(now,S('receive')+6)];
      fx.stamp=go(here-7,here+2);
      fx.reveal=go(now-3,w('timestamp','এই')+3);
      break;
    }
    case 'receive': {
      const catchAt=at('ধরে');
      fx.inbound=travel.map(d=>go(catchAt-30*d,catchAt));
      fx.pair=go(catchAt-2,catchAt+9);
      break;
    }
    case 'elapsed':
      fx.bars=travel.map((_,i)=>go(at('হিসেব')+i*10,at('লাগল')-(3-i)*8));
      break;
    case 'fix':
      fx.spread=1-(0.26*go(start,at('বের'))+0.24*go(at('থেকে'),at('হয়')+6)
        +0.25*go(at('হয়'),at('আপনি')+3)+0.25*go(at('আপনি'),at('কোথায়')));
      fx.pair=go(at('ঠিক')-4,at('কোথায়'));
      break;
    case 'relativity':
      fx.reveal=go(at('তাঁর')-12,at('relativity')+6);
      break;
    case 'motion':
      fx.moving=go(start,at('চলে')+11);
      fx.lag=go(at('ঘড়ি'),at('ধীরে')+4);
      break;
    case 'gravity':
      fx.gain=go(at('ঘড়ি')-5,at('দ্রুত')+4);
      break;
    case 'combined':
      fx.lag=go(start,at('মিলিয়ে')+6);
      fx.gain=go(at('মিলিয়ে'),at('ঘড়ি'));
      fx.join=go(at('ঘড়ি'),at('চেয়ে'));
      fx.day=go(at('পৃথিবীর'),at('প্রতিদিন')+10);
      break;
    case 'lead':
      fx.lag=fx.gain=fx.join=fx.day=1;
      fx.magnify=1-0.94*go(at('শুনতে'),at('সামান্য')+7);
      break;
    case 'lightspeed':
      fx.pulses=[0.28*go(at('signal')-6,at('আলোর'))+0.72*go(at('আলোর')-2,at('বেগে')+3)];
      fx.pair=go(at('বেগে')-2,at('বেগে')+9);
      break;
    case 'uncorrected':
    case 'drift': {
      const warn=w('uncorrected','না'), move=w('uncorrected','আপনার'), end=w('drift','যেত');
      fx.ring=go(warn,w('uncorrected','করলে')+2);
      fx.drift=0.16*go(move,S('drift')+7)+0.84*go(S('drift')-6,end);
      fx.day=go(w('uncorrected','location'),end);
      break;
    }
    case 'preset': {
      const reach=at('engineer-রা'), turn=at('থেকেই'), set=at('ঘড়িতে');
      people.push({who:'man',p:ENGINEER,seed:73,view:'front',dir:1,
        ...seq(f,[[start,'slump','neutral'],[reach-4,'point','neutral'],[set,'idle',pleased]],15),
        ...gz(f,[12,1.21,0.14],[reach-4,KNOB,12])});
      fx.tune=go(turn-4,set-2);
      break;
    }
    case 'corrected':
      fx.tune=1;
      fx.day=go(at('correction')-5,at('পরের'));
      fx.pair=go(at('রেখেছেন')+10,at('পরের'));
      break;
    case 'pocket': {
      const lower=at('পকেটে')-7;
      fx.reveal=go(start-5,at('খুললে')+3);
      fx.tuck=go(lower,at('theory')-5);
      people.push({who:'youngwoman',p:OWNER,seed:31,view:'front',dir:1,
        ...seq(f,[[start-14,'wink',pleased],[at('মনে'),'wink','happy'],[lower,'proud',pleased]],
          at('theory')-5-lower),
        ...gz(f,glass,[at('আপনার')-4,[0.09,0.46,8.05],16])});
      break;
    }
  }
  // An expression change must not replay the initial thumb lift.
  for (const p of people) if (p.act==='wink') p.lf=f-S('wrongcity')+15;
  return {people,fx,clock:10+10/60,carts:[],cars:[],meters:[],extra:[],nStoryCars:0,things:{}};
}
