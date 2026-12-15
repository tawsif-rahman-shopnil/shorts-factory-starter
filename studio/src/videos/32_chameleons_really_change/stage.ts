import {cl, ease, S, shotAt as engineShotAt, TOTAL, type V3} from '../../engine/core/clock';
import {EXPR, LOOKS, SHAPES, type Who, type Expr} from '../../engine/chars/charparts';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {KID, KNOB, RESEARCHER, PORT, FLANK, rooms, type Beat, w} from './layout';

export {TOTAL};
// Recover the integer frame when the voice-clock round trip leaves it an
// epsilon short, e.g. S('geneva') / FPS * FPS = 508.99999999999994.
export const shotAt = (f:number) => engineShotAt(Math.abs(f-Math.round(f))<1e-8 ? Math.round(f) : f);
export const sceneOf = (f: number) => rooms[shotAt(f).name as Beat];

// The studio calls the library's bun and spectacles teacher model "expert".
// Give the coat a separate texture key so the kit itself remains unchanged.
export const teacher = 'teacher32' as Who;
LOOKS[teacher] = {...LOOKS.expert, main:'#fcfaf0', second:'#b7dddb', accent:'#26747b'};
SHAPES[teacher] = {...SHAPES.expert};
const intent = 'intent32' as Expr;
EXPR[intent] = {e:'wide', b:'up', m:'smile'};
function gz(f: number, gaze0: V3, gaze: V3, at: number, frames=16) {
  return {gaze0, gaze, gk:cl((f-at)/frames)};
}

export type Fx = {
  beat:Beat; lift:number; look:number; lid:number; breath:number; shine:number;
  colour:number; window:number; gap:number; bracket:number; focus:number;
  daubs:number; sweep:number; brushLift:number; wheel:number; aperture:number;
  taut:number; isolate:number; flash:number; white:number; out:number;
  pigment:number; glow:number; image:number;
};
export type Stage = {
  people: PersonP[]; carts: CartP[]; cars: CarP[]; meters: MeterP[]; things: Things;
  extra: string[]; clock: number; nStoryCars: number; fx: Fx;
};

export function stage(f: number): Stage {
  const beat=shotAt(f).name as Beat, start=S(beat);
  const at=(word: string)=>w(beat,word);
  const go=(a: number,b: number)=>ease((f-a)/(b-a));
  const pulse=(a: number,b: number,c: number)=>go(a,b)-go(b,c);
  const people: PersonP[]=[];
  // Rise is in millimetres. Colour runs from leaf green through yellow and orange to red.
  const fx: Fx = {
    beat, lift:0, look:0, lid:0, breath:4*Math.sin((f-start)*0.071), shine:0,
    colour:0, window:0, gap:0.55, bracket:0, focus:1, daubs:0, sweep:0, brushLift:0,
    wheel:0, aperture:1, taut:0, isolate:0, flash:0, white:0, out:0, pigment:0, glow:0, image:0,
  };
  switch(beat) {
    case 'hook': {
      const turn=at('নিয়ে'), tint=at('জানতেন');
      fx.look=go(turn-12,turn+11);
      fx.colour=2*go(tint-10,at('সেটা'));
      fx.lid=pulse(at('হয়তো')-4,at('হয়তো'),at('হয়তো')+5);
      break;
    }
    case 'crystals': {
      const show=at('ক্রিস্টাল');
      fx.look=1;
      fx.window=go(show-18,show+2);
      fx.gap=go(show,w(beat,'বদলায়',2)+5);
      fx.colour=2+fx.gap;
      fx.flash=pulse(show-4,show+6,show+24);
      break;
    }
    case 'oldidea':
      fx.daubs=go(at('রঙের')-12,at('থলি')+2);
      break;
    case 'palette':
      fx.sweep=0.42*go(start,at('মতো')+11)+0.58*go(at('মতো')+11,at('মেশায়')+6);
      fx.brushLift=go(at('মেশায়')+7,at('painter-রা')+13);
      break;
    case 'geneva':
      break;
    case 'discovery': {
      const turn=at('দেখালেন'), clear=at('অন্য');
      fx.wheel=go(start+1,turn+12);
      fx.focus=0.32*fx.wheel+0.68*go(at('আসল'),clear);
      fx.flash=pulse(clear-5,clear+2,clear+17);
      people.push({who:teacher,seed:32,view:'front',dir:1,p:RESEARCHER,
        ...seq(f,[[start,'idle','neutral'],[turn,'idle',intent]],8),
        ...gz(f,KNOB,[PORT,0.977,-0.16],turn-3)});
      break;
    }
    case 'layer':
      fx.aperture=go(start+3,at('চামড়ার')+3);
      fx.glow=pulse(at('চামড়ার'),at('স্তরে'),S('lattice'));
      break;
    case 'lattice': {
      const one=at('nanocrystal'), many=at('জালের');
      fx.isolate=go(start,one)-go(many-20,many+3);
      fx.flash=pulse(one-6,one+9,one+45);
      break;
    }
    case 'light': {
      const hit=at('পড়ে');
      fx.white=go(start,hit);
      fx.flash=pulse(hit-4,hit+3,hit+20);
      fx.out=go(at('আর')-3,at('আসে')+8);
      break;
    }
    case 'spacing':
      fx.white=1-go(start,at('সেটা'));
      fx.out=1-go(at('রং'),at('নির্ভর'));
      fx.bracket=go(at('সেটা')-6,at('করে')+5);
      fx.gap=0.55+0.25*go(at('সেটা'),at('ক্রিস্টালগুলো'))-0.8*go(at('ক্রিস্টালগুলো')+5,at('কাছাকাছি')+5);
      break;
    case 'calm':
      fx.lift=-33*go(start+6,at('শান্ত')+5);
      fx.lid=0.48*go(at('শান্ত')-15,at('থাকলে'));
      fx.look=go(at('শান্ত')-4,at('থাকলে')+7);
      fx.window=go(at('ক্রিস্টালগুলো')-8,at('কাছাকাছি')-3);
      fx.gap=0;
      break;
    case 'green':
      fx.gap=0;
      fx.white=1;
      fx.out=0.238*go(start-5,at('ফেরে')+3)+0.762*go(at('আর'),at('দেখায়')+4);
      fx.pigment=go(at('হলুদ')-6,at('মিশে'));
      fx.glow=pulse(at('আর'),at('pigment-এর'),at('সবুজ'));
      fx.shine=go(at('মিশে')-4,at('সবুজ')+5);
      break;
    case 'alert':
      fx.look=1-go(start,at('বা'));
      fx.lift=-33+56*go(start,at('বা'))+33*go(at('বা'),at('হলে'));
      fx.lid=0.48*(1-go(start,at('গেলে')+8));
      fx.taut=go(at('উত্তেজিত'),at('চামড়া'));
      break;
    case 'stretch':
      fx.taut=go(start-4,at('হয়')+6);
      fx.bracket=go(at('হয়')-3,at('ক্রিস্টালগুলো')+7);
      fx.gap=0.64*go(at('ক্রিস্টালগুলো')+4,at('যায়')+7);
      break;
    case 'warm': {
      const yellow=at('হলুদ'), orange=at('কমলা'), red=at('লাল');
      fx.taut=1;
      fx.white=1;
      fx.out=go(start-3,yellow);
      fx.colour=go(start,yellow)+go(orange-15,orange)+go(red-18,red);
      fx.gap=0.64+0.12*fx.colour;
      fx.shine=go(at('ফিরে'),yellow);
      break;
    }
    case 'selection':
      fx.lift=33;
      fx.colour=3;
      fx.white=go(at('chameleon')+9,at('না'));
      fx.out=0.44*go(at('ঠিক')-5,at('করে')+14);
      fx.flash=pulse(at('ঠিক')-8,at('ঠিক')+3,at('করে')+11);
      break;
    case 'eye': {
      const arrive=at('চোখে');
      fx.lift=33;
      fx.colour=3;
      fx.white=1;
      fx.out=0.44+0.56*go(start,arrive);
      fx.image=go(arrive-5,arrive+5);
      fx.glow=1-go(arrive,at('পাঠাবে')+12);
      people.push({who:'kid',view:'front',dir:1,p:KID,seed:18,act:'idle',expr:intent,
        ...gz(f,[0.055,FLANK+0.03,0],[0.37,FLANK+0.12,0],at('আপনার'))});
      break;
    }
    case 'screen': {
      const live=at('জীবন্ত'), end=at('screen');
      fx.colour=3;
      fx.lift=8+17*pulse(live-14,live+8,end+14);
      fx.shine=go(end-9,end+6);
      fx.look=0.24-0.74*go(live+4,end+2);
      break;
    }
  }
  return {fx,people,extra:[],cars:[],carts:[],meters:[],things:{},clock:10,nStoryCars:0};
}
