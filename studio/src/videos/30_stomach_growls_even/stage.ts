import {cl, ease, FPS, S, shotAt, T, TOTAL, type V3} from '../../engine/core/clock';
import {EXPR, type Expr} from '../../engine/chars/charparts';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {carried} from './channel';
import {COLLEAGUE, PAPERS, PRESENTER, rooms, WAIST, type Beat} from './layout';

export {TOTAL, shotAt};
export const sceneOf = (f: number) => rooms[shotAt(f).name as Beat];

const cue = new Map<string, number>();
function w(beat: Beat, word: string, n = 1) {
  const key = beat + '/' + word + '/' + n;
  if (!cue.has(key)) cue.set(key, Math.round(T(beat,word,n) * FPS));
  return cue.get(key)!;
}
const finish = Math.round(WORDS[WORDS.length-1][2] * FPS);

type Target = NonNullable<PersonP['gaze']>;
function gz(f: number, first: Target, ...moves: [number,Target,number][]) {
  let gaze0 = first, gaze = first, gk = 1;
  for (const [at, next, frames] of moves) {
    if (at > f) break;
    gaze0 = gaze;
    gaze = next;
    gk = cl((f-at)/frames);
  }
  return {gaze0,gaze,gk};
}

// Keep eyes open for the exchanged glance and the last small smile.
const curious = 'curious30' as Expr, smile = 'smile30' as Expr;
EXPR[curious] = {e:'wide', b:'smirk', m:'line'};
EXPR[smile] = {e:'dot', b:'up', m:'smile'};

export type Fx = {
  beat: Beat; blush: number; ripple: number; gain: number;
  centre: number; pressure: number; width: number; trace: number;
  packet: number; gas: number; flow: number; carry: number;
  clock: number; hand: number; echo: number; damping: number;
};
export type Stage = {
  people: PersonP[]; carts: CartP[]; cars: CarP[]; meters: MeterP[]; things: Things;
  clock: number; extra: string[]; nStoryCars: number; fx: Fx;
};

const audience: V3 = [PRESENTER[0]+0.48,1.08,PRESENTER[2]+0.25];
const partner: V3 = [COLLEAGUE[0],1.17,COLLEAGUE[2]];
const speaker: V3 = [PRESENTER[0],1.03,PRESENTER[2]];

export function stage(f: number): Stage {
  const {name, t} = shotAt(f), beat = name as Beat, start = S(beat);
  const at = (word: string,n=1) => w(beat,word,n);
  const go = (a: number,b: number) => ease((f-a)/(b-a));
  const people: PersonP[] = [];
  const fx: Fx = {
    beat, blush:0, ripple:0, gain:0, centre:0, pressure:0, width:0.365, trace:0,
    packet:0, gas:0, flow:t, carry:0, clock:0, hand:0, echo:0, damping:0,
  };
  function presenter(poses: Parameters<typeof seq>[1], eyes: ReturnType<typeof gz>, talk=false) {
    people.push({who:'gramin3', seed:23, p:PRESENTER, view:'front', dir:1,
      ...seq(f,poses,10), ...eyes, talk});
  }
  function growl(a:number, peak:number, end:number) {
    fx.ripple = go(a,peak);
    fx.gain = go(a-2,a+5)*(1-go(peak,end));
  }

  switch (beat) {
    case 'hush': {
      const pause=at('হঠাৎ'), sound=at('গুড়গুড়');
      presenter([[start,'point',smile],[pause-1,'idle','neutral'],[sound-4,'slump','surprised'],
        [sound+15,'slump','worried']], gz(f,audience,[pause,partner,13],[sound-2,WAIST,11]));
      fx.blush=go(sound+5,S('blush'));
      growl(sound,sound+24,S('blush')+2);
      break;
    }
    case 'blush': {
      const glance=at('তাই'), brow=at('কিন্তু');
      fx.blush=1-go(glance,brow+11);
      presenter([[start,'slump','worried'],[glance-5,'slump','sad'],[brow-5,'idle',curious],
        [at('জানেন')+3,'slump',curious]],
        gz(f,WAIST,[glance-11,partner,13],[brow-8,'cam',11],[at('জানেন'),WAIST,13]));
      break;
    }
    case 'clean': {
      const sweep=at('পরিষ্কার');
      fx.centre=-0.94+1.44*go(sweep-4,S('wall')-3);
      fx.pressure=0.78*go(at('আসলে'),sweep+3)*(1-go(S('wall')-12,S('wall')+4));
      fx.packet=carried(-0.52,fx.centre+0.225);
      break;
    }
    case 'wall': {
      const band=at('muscle');
      fx.trace=go(at('পেট'),band);
      fx.centre=-0.61+1.17*go(band-4,at('সারাক্ষণ')+15);
      fx.pressure=0.62*go(band-8,band+8)*(1-go(at('সারাক্ষণ'),S('push')));
      fx.width=0.29;
      break;
    }
    case 'push': {
      const collect=at('খাবার'), move=at('সামনে');
      fx.pressure=0.71*go(start-6,at('চাপ')+13);
      fx.centre=-0.96+0.46*go(start,collect)+0.36*go(collect,move)+0.56*go(move-3,S('pinch')-3);
      fx.packet=fx.centre+0.36;
      fx.gas=carried(0.2,fx.packet+0.157);
      break;
    }
    case 'pinch': {
      const tight=at('চেপে'), out=at('বেরোয়'), sound=at('আওয়াজ');
      fx.width=0.32;
      fx.pressure=0.79*go(at('যখন'),tight-2)*(1-go(out+6,sound+2));
      fx.gas=-0.42+0.24*go(start,tight-10)+0.38*go(tight-10,out+7)+0.25*go(out+5,S('name'));
      growl(sound,sound+17,S('name')+4);
      break;
    }
    case 'name': {
      const word=at('borborygmi');
      fx.centre=-0.33+0.59*go(start,word);
      fx.pressure=0.47*(1-go(at('নামও'),word+2));
      fx.gas=0.4+0.38*go(start,word+30);
      growl(at('বৈজ্ঞানিক'),word,S('empty')-1);
      break;
    }
    case 'empty':
      fx.clock=go(at('খালি'),at('কয়েক'));
      fx.hand=go(at('কয়েক')-2,at('পরপর')+9);
      break;
    case 'wave':
    case 'sweep': {
      // One continuous front across the cut. The nearest crumb is caught first.
      const strong=w('wave','শক্তিশালী'), roll=w('wave','cleaning'), clear=w('sweep','ঝেঁটিয়ে');
      fx.width=0.34;
      fx.pressure=0.25+0.69*go(strong-6,roll+3)-0.27*go(S('echo')-15,S('echo')+4);
      fx.centre=-0.94+0.64*go(roll-3,w('wave','এটা')+6)
        +0.21*go(w('wave','চলে'),clear)+1.12*go(clear-3,S('echo')-1);
      fx.carry=go(clear-3,S('echo')-1);
      break;
    }
    case 'echo': {
      const sound=at('আওয়াজটা'), loud=at('জোরে');
      fx.pressure=0.37*(go(at('ফাঁপা'),sound)-go(sound,at('প্রতিধ্বনি')+8));
      fx.centre=-0.62+0.27*go(at('তাই'),sound+5);
      fx.echo=go(sound-4,loud+2);
      growl(loud-4,loud+18,S('fed')+7);
      break;
    }
    case 'fed': {
      const call=at('ডাকে'), crowd=at('ভিড়ে');
      fx.pressure=0.55*(go(at('খাবার'),call)-go(call,at('তখন')));
      fx.centre=-0.72+0.94*go(start,at('খাবারের'));
      fx.damping=go(at('শুধু'),crowd+4);
      fx.packet=0.13*go(at('পরও'),crowd);
      fx.ripple=go(call-2,at('তখন'));
      fx.gain=go(call-2,call+6)*(1-0.71*fx.damping);
      break;
    }
    case 'returnroom': {
      const again=at('ডাকলে'), turn=at('তাই');
      presenter([[start,'slump',curious],[turn-5,'idle','neutral'],[again-5,'slump','surprised']],
        gz(f,WAIST,[turn-6,partner,17],[again-4,WAIST,10]));
      fx.gain=0.29*(1-go(start,at('পড়ে')))+go(again-3,again+3);
      fx.damping=1-go(at('পড়ে'),turn);
      fx.ripple=go(again-3,S('reply')+1);
      break;
    }
    case 'reply': {
      const lift=at('পাবেন'), line=at('Cleaning');
      presenter([[start,'slump','surprised'],[lift-3,'idle',curious],
        [at('শুধু'),'idle',smile]], gz(f,WAIST,[lift-5,partner,16]), f>=line && f<finish);
      break;
    }
  }
  if (rooms[beat]==='meeting') {
    const glance=beat==='returnroom' ? at('ডাকলে') : w('hush','গুড়গুড়');
    people.push({who:'babu', seed:42, p:COLLEAGUE, view:'front', dir:1, sit:true,
      ...seq(f,[[0,'slump','neutral'],[glance-1,'idle',curious]],9),
      ...gz(f,PAPERS,[glance-2,speaker,12])});
  }
  return {people,fx,cars:[],meters:[],carts:[],extra:[],things:{},clock:9,nStoryCars:0};
}
