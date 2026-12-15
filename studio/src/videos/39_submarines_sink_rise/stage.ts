import {cl, ease, FPS, S, shotAt, T, TOTAL} from '../../engine/core/clock';
import type {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {diveStart, hookDepth, rooms, stopY, type Beat} from './layout';

export {TOTAL, shotAt};
export const sceneOf = (f:number) => rooms[shotAt(f).name as Beat];

const w = (beat:Beat, word:string, n=1) => Math.round(T(beat,word,n)*FPS);
const cue = {
  outline:w('gulp','submarine'), drink:w('gulp','জল'), swallowed:w('gulp','ফেলে'),
  lift:w('spit','ওপরে'), spit:w('spit','উগরে'), clear:w('spit','দেয়'), skin:w('spit','গায়ে'),
  rim:w('ballast','ballast'), named:w('ballast','tank',2),
  crest:w('float','হালকা'), float:w('float','ভাসে'),
  open:w('valve','খুলে'), opened:w('valve','হয়'),
  escape:w('exchange','বেরিয়ে'), and:w('exchange','আর'), rush:w('exchange','হুড়মুড়'),
  full:w('exchange','ঢোকে'), heavy:w('sink','ভারী'), slow:w('sink','ধীরে',2),
  level:w('balance','থামতে'), water:w('balance','জল'), air:w('balance','বাতাসের'),
  measure:w('balance','মাপা'), wing:w('plane','plane'), steer:w('plane','দিক'), trim:w('plane','ঠিক'),
  pressure:w('reserve','চাপের'), release:w('expel','ছেড়ে'), tank:w('expel','tank-এ'),
  push:w('expel','ঠেলে'), out:w('expel','বের'), empty:w('expel','দেয়'),
  light:w('rise','হালকা'), climb:w('rise','উঠে'), top:w('rise','ওপরে'),
  peek:w('fish','সহজ'), swim:w('fish','মাছ'), bladder:w('fish','বায়ুথলি'),
  dip:w('fish','ওঠানামা'), up:w('fish','করে'), giant:w('iron','বিশাল'),
  metal:w('iron','লোহার'), end:w('iron','সংস্করণ'),
};

function motion(f:number, beat:Beat) {
  const room = rooms[beat], lf = f-S(beat), c = cue;
  const phase = (a:number,b:number) => cl((f-a)/(b-a));
  const go = (a:number,b:number) => ease(phase(a,b));
  const tide = (f-S('gulp'))*0.042;
  let x=0, y=0, pitch=0, tilt=0, fill=0, lid=0, curl=0, incoming=true;
  let vent=0, pressure=0, release=0, glint=0;
  const under = beat==='reserve' || beat==='expel';
  const trim = 0.535;
  const heavy = 0.79;
  switch(beat) {
    case 'gulp':
    case 'spit': {
      // A single stroke in both directions. The second camera sees the
      // same depth and fill on the first frame of the reversal.
      const down = 0.46*go(S('gulp')-29,c.drink+2)+0.54*go(c.outline+9,S('spit')+1);
      const up = 0.21*go(c.lift-7,c.spit+5)+0.79*go(c.spit-4,c.skin);
      y = hookDepth*(down-up);
      fill = heavy*(go(c.drink-2,c.swallowed+9)-go(c.spit-4,c.clear+11));
      incoming = beat==='gulp';
      curl = incoming ? phase(c.drink-9,c.swallowed+7) : phase(c.spit-4,c.clear+13);
      break;
    }
    case 'ballast':
      glint=go(c.rim-8,c.named+15);
      break;
    case 'air':
      y=0.038*Math.sin(0.056*lf);
      break;
    case 'float':
      y=0.184*go(S('float')-6,c.crest+5)-0.234*go(c.crest+5,c.float-9)+0.05*go(c.float-9,c.float+3);
      pitch=0.032*Math.sin(0.074*lf)*go(c.float+5,c.float-16);
      break;
    case 'valve':
    case 'exchange':
      lid=go(c.open-3,c.opened+1);
      vent=go(S('exchange')-2,c.escape-6)-go(c.and+9,c.full+9);
      curl=phase(c.rush-12,c.full+9);
      fill=heavy*go(c.rush-6,c.full+10);
      break;
    case 'sink':
    case 'balance': {
      const dive = go(c.heavy-4,c.level);
      y=diveStart+(stopY-diveStart)*dive;
      x=-0.095+0.095*go(S('sink')-12,c.slow);
      pitch=-0.055*(go(c.heavy-7,c.slow)-go(c.slow,c.level));
      // A damped, level meniscus comes to rest on the middle graduation.
      const settle=go(c.water-7,c.air+8), age=Math.max(0,f-c.air);
      const ripple=0.077*Math.sin(age*0.205)*go(c.air-10,c.air+4)*(1-go(c.air,c.measure));
      fill=heavy+(trim-heavy)*settle+ripple;
      break;
    }
    case 'plane': {
      const glide=go(S('plane')-13,S('reserve')+28);
      x=-0.23+0.58*glide;
      y=stopY+0.12*go(c.wing-4,c.trim+4);
      tilt=0.31*(go(c.wing-9,c.steer-3)-go(c.steer-3,c.trim+8));
      pitch=0.071*(go(S('plane')-4,c.wing+7)-go(c.wing+7,c.trim+6));
      break;
    }
    case 'reserve':
    case 'expel':
      pressure=go(c.pressure-10,c.pressure+8)*(1-0.77*go(c.release-1,c.push));
      release=phase(c.release-6,c.push+6);
      fill=trim*(1-0.20*go(c.tank-5,c.push)-0.80*go(c.push,c.empty+9));
      incoming=false;
      curl=phase(c.out-6,c.empty+13);
      break;
    case 'rise': {
      // The top of the sail crosses first. A small overshoot decays
      // before the band returns to the floating waterline.
      const start=go(S('rise')-16,c.light+9);
      const breakSurface=go(c.climb-1,c.top+21);
      y=-3.48+0.65*start+2.96*breakSurface-0.13*go(c.top+21,S('fish')+1);
      pitch=0.045*(go(c.light-6,c.climb+6)-go(c.climb+6,c.top+13));
      break;
    }
    case 'iron':
      glint=go(c.metal-9,c.end+9);
      y=-0.08*go(c.giant-6,c.metal)+0.50*go(c.metal-1,TOTAL+5);
      x=0.115*go(c.giant,TOTAL+6);
      break;
  }
  const final=beat==='iron';
  const out=go(c.peek-10,c.peek+19), swim=go(c.swim-24,c.swim+13);
  const dip=go(c.bladder,c.dip+1), rise=go(c.dip+1,S('iron')+1);
  const follow=go(c.giant-7,TOTAL+6);
  const fishX=final ? 1.23+0.66*follow : -0.865+0.234*out+0.844*swim+0.165*go(c.swim,c.up);
  const fishY=final ? 2.58-1.42*go(c.giant-27,c.metal)+0.49*go(c.metal,TOTAL+2)
    : -0.32+0.24*out+0.37*swim-0.136*dip+0.161*rise;
  const fishPitch=final ? 0.18*Math.sin(Math.PI*follow)
    : 0.16*(out-swim)-0.14*(dip-rise)+0.095*Math.sin(Math.PI*rise);
  return {
    beat, room, lf, x,y,pitch,tilt,fill,lid,curl,incoming,vent,pressure,release,glint,
    tide, spin:(f-S('gulp'))*0.115, ventAge:f-S('exchange'),
    ripple:room==='surface' || beat==='gulp' || beat==='spit' || beat==='air' || under,
    waterline:under ? 2.62 : 0,
    fishX,fishY,fishPitch, tail:Math.sin((f-S('fish'))*0.237),
    bladder:go(c.bladder-8,c.bladder+5),
  };
}
export type Fx=ReturnType<typeof motion>;

export function stage(f:number) {
  const fx=motion(f,shotAt(f).name as Beat);
  return {fx, people:[] as PersonP[], carts:[] as CartP[], cars:[] as CarP[],
    meters:[] as MeterP[], extra:[] as string[], things:{} as Things, clock:10, nStoryCars:0};
}
export type Stage=ReturnType<typeof stage>;
