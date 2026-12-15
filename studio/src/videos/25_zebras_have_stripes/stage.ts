import {cl, ease, FPS, S, shotAt, T, TOTAL, type V3} from '../../engine/core/clock';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {CART_K} from '../../engine/chars/charparts';
import {mechanic, teacher} from './cast';
import {BITE, BUCKLE, COAT_RISE, CONTACT, FLANK, FOLD, RACK, rooms, savanna, STALL, TIP,
  type Beat, type Horse, type Room} from './layout';

export {TOTAL, shotAt};
export const sceneOf = (f:number) => rooms[shotAt(f).name as Beat];
const w = (beat: Beat, word: string) => Math.round(FPS*T(beat,word));
const muzzle = w('disguise','ঘোড়াকে'), turn = w('disguise','সাজিয়েছিলেন'), ask = w('disguise','প্রশ্নের');
const why = w('why','কেন'), dart = w('predator','বিভ্রান্ত');
const reveal = w('cooling','শরীর'), cool = w('cooling','ঠান্ডা'), close = w('cooling','কিন্তু');
const country = w('farm','England-এর'), farm = w('farm','farm-এ'), lift = w('trial','experiment');
const on = w('striped','পরানো'), bands = w('striped','ডোরাকাটা');
const white = w('plain','সাদা'), black = w('plain','কালো');
const crossing = w('watch','মাছিরা'), result = w('surprise','ফল'), amazed = w('surprise','অবাক');
const coming = w('approach','আসছিল'), near = w('wobble','কাছে'), bank = w('wobble','গুলিয়ে');
const feet = w('speed','কমাতে'), others = w('speed','অনেকেই');
const touch = w('bump','ধাক্কা'), away = w('bump','উড়ে');
const fewer = w('landings','কম'), bite = w('bite','কামড়ে'), warn = w('bite','রোগও');
const label = w('fashion','fashion'), no = w('fashion','নয়');
const weave = w('net','mosquito'), net = w('net','net'), glance = w('net','মাছির'), flick = w('net','জন্য');

export type Animal = {
  kind: Horse; p: V3; size: number; turn: number; ears: number; drop: number;
  sway: number; blink: number; fasten: number; mesh: number;
};
export type Fly = {p: V3; size: number; roll: number; yaw: number; legs: number; wing: number};
export type Fx = {
  beat: Beat; room: Room; animals: Animal[]; flies: Fly[];
  question: number; eyes: number; leaf: number; arrows: number; close: number;
  lower: number; lift: number; unfold: number; pencil: number; impact: number;
  circle: number; dot: number; warning: number; tag: number; swing: number; cross: number;
};
export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number; fx: Fx;
};
function gz(f:number, a:number, b:number, gaze0:V3, gaze:V3) {
  return {gaze0,gaze,gk:cl((f-a)/(b-a))};
}
// Use the rig's two-hand IK bar for the top fold and for the notebook.
function grip(x:number,y:number,z:number,k=1) {
  return {p:[x,0,z-0.3*y] as V3,ry:Math.PI/2,sc:y/CART_K,k};
}

export function stage(f:number): Stage {
  const beat = shotAt(f).name as Beat, start = S(beat), lf = f-start;
  const over = (a:number,b:number) => ease((f-a)/(b-a));
  const pulse = (a:number,b:number,c:number) => over(a,b)-over(b,c);
  const people: PersonP[] = [];
  const fx: Fx = {
    beat, room:rooms[beat], animals:[], flies:[], question:0, eyes:0, leaf:0, arrows:0, close:0,
    lower:0, lift:0, unfold:0, pencil:0, impact:0, circle:0, dot:0, warning:0, tag:0, swing:0, cross:0,
  };
  function horse(kind:Horse,p:V3,opts:Partial<Animal>={}) {
    const phase = lf + (kind === 'bay' || kind === 'sand' ? 37 : 0);
    fx.animals.push({kind,p,size:1,turn:0,ears:0,drop:1,fasten:1,mesh:0,
      sway:Math.sin(phase*0.074),blink:1-ease(Math.abs(phase-82)/4),...opts});
  }
  function fly(p:V3,size:number,roll:number,legs=0,yaw=0,wing=1) {
    fx.flies.push({p,size,roll,legs,yaw,wing:wing*Math.sin(1.16*lf+fx.flies.length*2.4)});
  }

  switch (beat) {
    case 'disguise': {
      horse('chestnut',[0,0,0],{fasten:over(start,muzzle-12),turn:over(muzzle+4,turn),
        ears:over(turn-13,turn+1)-0.45*over(ask-15,ask)});
      people.push({who:mechanic,seed:17,p:[-0.99,0,0.17],view:'front',
        ...seq(lf,[[-15,'point','neutral'],[muzzle-start-13,'cross','proud']],10),
        ...gz(f,muzzle-9,muzzle+8,BUCKLE,[0.67,1.65,0])});
      break;
    }
    case 'why':
      fx.question=over(why-10,why+15);
      fx.pencil=over(why-29,why-10)-over(why+15,S('predator')-2);
      break;
    case 'predator':
      fx.eyes=-0.75+1.7*over(dart-8,dart-2)-1.65*over(dart+1,dart+7)+1.35*over(dart+8,dart+15);
      fx.leaf=0.38*over(dart+3,S('cooling'));
      break;
    case 'cooling':
      fx.leaf=0.38+0.62*over(start,reveal);
      fx.arrows=over(cool-8,cool+15);
      fx.close=over(close-6,close+12);
      break;
    case 'farm':
      fx.lower=over(country+10,farm-4);
      horse('chestnut',[-0.245,0,-0.48],{size:0.84,turn:0.18});
      break;
    case 'trial': {
      const x=RACK+FOLD;
      fx.lift=over(lift-11,lift+15);
      fx.unfold=over(lift+2,lift+36);
      people.push({who:mechanic,seed:17,p:[x,0,-0.38],view:'front',
        ...seq(lf,[[0,'idle','neutral'],[lift-start,'idle','proud']]),
        hold:grip(x,0.693+COAT_RISE*fx.lift,0.054,over(lift-31,lift-11)),
        ...gz(f,start+4,lift-12,[RACK-FOLD,0.66,0],[x-0.1,0.86,0])});
      break;
    }
    case 'striped':
      horse('chestnut',[0,0,0],{turn:0.5*over(on,bands),
        drop:0.18+0.43*over(start,on)+0.39*over(on,bands),fasten:over(bands-10,bands+3)});
      horse('bay',[STALL,0,-0.44],{size:0.94,ears:0.62*over(bands,bands+12)});
      break;
    case 'plain':
      horse('brown',[0,0,0],{ears:pulse(white-11,white,white+14)});
      horse('sand',[STALL,0,-0.44],{size:0.94,turn:0.51*over(black,black+19)});
      break;
    case 'watch': {
      people.push({who:teacher,seed:81,p:[-0.71,0,0],view:'front',act:'idle',expr:'neutral',
        hold:grip(-0.71,0.68,0.06),gaze:TIP});
      const u=(f-crossing)/FPS;
      fly([TIP[0]+0.21*u,TIP[1]+0.025+0.031*Math.sin(6*u),TIP[2]+0.028],0.33,0.13*Math.cos(6*u));
      break;
    }
    case 'surprise':
      fx.pencil=over(start,result+4);
      people.push({who:teacher,seed:81,p:[0,0,0],view:'front',
        ...seq(lf,[[0,'idle','neutral'],[amazed-start-4,'idle','surprised']],8),
        ...gz(f,start+5,result+10,[-0.68,1,0.4],[0.69,1.4,0.38]), hold:grip(0,0.694,0.055)});
      break;
    case 'approach': {
      const fromHedge=over(start,coming), toCoat=over(coming,S('wobble')+8);
      const u=0.72*fromHedge+0.28*toCoat;
      // Pass in front of the horse before the wings reach the tail.
      const z=-1.67+1.74*fromHedge+0.1*toCoat;
      horse('chestnut',[0,0,0],{turn:0.45,ears:0.3});
      fly([-2.76+1.91*u,1.42-0.1*u+0.062*Math.sin(0.14*lf),z],
        0.8,0.115*Math.cos(0.14*lf));
      break;
    }
    case 'wobble': {
      const k=over(bank-9,bank+15), u=cl(lf/(S('speed')-start));
      fly([FLANK-1.22+0.63*u,1.57-0.29*over(start,near+10)+0.54*k+0.032*Math.sin(0.14*lf),0.08],
        1.10,-0.16+0.81*pulse(bank-14,bank+2,bank+18));
      break;
    }
    case 'speed':
    case 'bump': {
      // One uninterrupted incident velocity across the change of lens. The feet
      // extend, but the insect covers the same distance on every pre-impact frame.
      const v=(CONTACT[0]-0.155*1.10-(FLANK-0.59))/(touch-S('speed'));
      const rebound=(delay:number,dy:number,size:number,z:number) => {
        const hit=touch+delay, depart=away+delay, dt=f-hit;
        const tilt=over(hit,hit+9), arc=cl((f-depart+5)/46);
        const drift=over(hit,depart), back=over(depart-7,depart+9);
        const x=CONTACT[0]-0.155*size+v*Math.min(0,dt)-0.185*drift-1.63*arc*arc;
        const y=CONTACT[1]+dy+0.036*size-0.00166*Math.min(0,dt)+0.085*drift+0.42*Math.sin(arc*Math.PI);
        fly([x,y,z],size,-0.08+1.04*tilt-1.12*back+0.42*arc,over(feet-8,feet+10)-over(hit+6,depart+8),back);
      };
      rebound(0,0,1.10,0.063);
      const arriving=over(others-15,others+9);
      for (const [delay,dy,size,z] of [[16,0.38,0.68,0.042],[29,-0.29,0.57,0.025]]) {
        rebound(delay,dy,size,z);
        fx.flies[fx.flies.length-1].p[0]-=1.12*(1-arriving);
      }
      fx.impact=pulse(touch-1,touch+2,touch+11);
      break;
    }
    case 'landings':
      fx.circle=over(fewer-10,fewer+14);
      break;
    case 'bite': {
      horse('zebra',savanna(0,0),{ears:0.72*pulse(bite,bite+7,bite+19)});
      const u=over(start,bite);
      fly([BITE[0]-0.078-0.24*(1-u),BITE[1]+0.042+0.26*(1-u),BITE[2]],
        0.53,-0.29,over(bite-19,bite),0,1-0.87*u);
      fx.dot=over(bite-1,bite+6);
      fx.warning=over(warn-4,warn+8);
      break;
    }
    case 'fashion':
      horse('zebra',savanna(0,0),{turn:0.34*over(start,label),ears:0.35});
      fx.tag=over(label-15,label+1);
      fx.swing=0.33*Math.sin((f-label)*0.18)*Math.exp(-Math.max(0,f-label)/26);
      fx.cross=over(no,no+15);
      break;
    case 'net': {
      const mesh=over(weave-14,net+2)-over(net+10,glance-1);
      horse('zebra',savanna(0,0),{mesh,turn:0.34+0.31*over(net,glance),
        ears:0.35+1.02*pulse(flick-4,flick+1,TOTAL-2)});
      const u=cl((f-glance)/26), approach=Math.min(0,f-glance);
      fly(savanna(-0.21+approach*0.028-1.05*u*u,
        1.357+0.00034*approach**2+0.58*u-0.28*u*u,0.05),
        0.72,-0.34+0.73*pulse(glance,glance+5,glance+13),0.92*pulse(glance-10,glance,glance+7),over(glance,glance+7));
      break;
    }
  }
  return {people,fx,carts:[],cars:[],meters:[],things:{},extra:[],clock:0,nStoryCars:0};
}
