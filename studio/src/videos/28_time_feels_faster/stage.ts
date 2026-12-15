import {cl, ease, FPS, S, shotAt, TOTAL, type V3} from '../../engine/core/clock';
import {EXPR, type Expr} from '../../engine/chars/charparts';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CartP} from '../../engine/kits/grocery/store';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import {BOARD, BOARD_Y, BOXES, deliveries, deskX, EASEL, FIRST_X, LIGHTHOUSE, PAPER_Z,
  PIER, POST_SPEED, rooms, SEA_LEAF, SLOT, w, type Beat} from './layout';

export {TOTAL, shotAt};
export const sceneOf = (f: number) => rooms[shotAt(f).name as Beat];

type Gaze = NonNullable<PersonP['gaze']>;
function gz(f: number, initial: Gaze, ...turns: [number,Gaze,number][]) {
  let gaze0=initial, gaze=initial, gk=1;
  for (const [at,next,length] of turns) {
    if (f<at) break;
    gaze0=gaze;
    gaze=next;
    gk=cl((f-at)/length);
  }
  return {gaze0,gaze,gk};
}

// Keep the kit's pupils visible while the child follows the trail.
const delight='summerDelight' as Expr, blink='summerBlink' as Expr;
EXPR[delight]={e:'wide',b:'up',m:'smile'};
EXPR[blink]={e:'closed',b:'flat',m:'line'};

export type Fx = {
  beat: Beat;
  kite: V3; bank: number; days: number[]; fan: number; fall: number;
  turn: number; tabs: number; gold: number; rise: number;
  file: number[]; span: number; duplicate: number; reject: number;
  drop: number; letters: {draw: number; toss: number; tuck: number}[];
  water: number; aim: number; paint: number; lift: number; swell: number;
};
export type Stage = {
  people: PersonP[]; carts: CartP[]; cars: CarP[]; meters: MeterP[];
  things: Things; extra: string[]; clock: number; nStoryCars: number; fx: Fx;
};

export function stage(f: number): Stage {
  const beat=shotAt(f).name as Beat, start=S(beat);
  const at=(word: string,n=1)=>w(beat,word,n);
  const go=(a: number,b: number)=>ease((f-a)/(b-a));
  const people: PersonP[]=[];
  const fx: Fx={
    beat,kite:[0,0,0],bank:0,days:[],fan:0,fall:0,turn:0,tabs:0,gold:0,rise:0,
    file:[],span:0,duplicate:0,reject:0,drop:0,letters:[],water:0,aim:0,paint:0,lift:0,swell:0,
  };
  let clock=10;
  const actor=(who: 'kid'|'man',p: V3,actions: Parameters<typeof seq>[1],gaze: ReturnType<typeof gz>)=>
    people.push({who,p,seed:who==='kid'? 17 : 31,dir:1,view:'front',...seq(f,actions,8),...gaze});

  switch (beat) {
    case 'summer': {
      const lift=at('ছুটি'), last=at('না'), fly=go(at('গরমের')-7,lift+7);
      fx.days=[lift+8,at('হত')+8,at('শেষ')-3,last+4].map(t=>go(t-21,t));
      // The kite takes off from the yellow cover. A fourth pleat opens after the apparent end.
      const edge=-0.191+0.165*fx.days.reduce((d,q)=>d+Math.cos(1.45-1.29*q),0);
      fx.kite=[-0.286+fly*(edge-0.057+0.286),0.397+fly*(0.158+0.03*Math.sin((f-lift)*0.123)),0.163];
      fx.bank=-0.24+fly*(0.53+0.16*Math.sin((f-lift)*0.139));
      actor('kid',[-0.286,0,-0.44],[[start,'idle',delight],[lift-6,'idle','grin'],[at('শেষ')-4,'idle','surprised'],[last,'idle',delight]],
        gz(f,[-0.55,0.44,0.1],[lift-11,fx.kite,13]));
      break;
    }
    case 'blink': {
      const close=at('পলকে'), gone=at('উধাও');
      fx.fan=go(close-3,gone-2);
      fx.fall=go(close+3,gone+4);
      fx.kite=[0.336-0.33*fx.fan,0.83+0.099*Math.sin(fx.fan*Math.PI)-0.17*fx.fall,0.14+0.22*fx.fall];
      fx.bank=0.29+0.12*Math.sin((f-start)*0.11)-0.55*fx.fan;
      actor('man',[-0.109,0,-0.44],[[start,'idle','tired'],[at('বছর')-6,'idle','neutral'],
        [close-4,'idle',blink],[close+3,'idle','surprised']],
        gz(f,fx.kite,[at('একটা')-4,[-0.41,0.63,0.09],17],[at('চোখের')-4,[0.15,0.6,0.1],14]));
      break;
    }
    case 'question':
      fx.turn=go(at('উত্তর')-6,at('নেই')-2);
      break;
    case 'tabs':
      fx.tabs=go(start,at('দুটো')+8);
      break;
    case 'five':
    case 'fifty': {
      const child=beat==='five', glance=at('কাছে'), gold=child ? at('এক') : at('বছর');
      fx.gold=go(gold-9,child ? at('ভাগ')+3 : gold+2);
      actor(child?'kid':'man',[child?-0.572:-0.56,0,-0.44],
        [[start,'idle',child?delight:'neutral'],[glance-5,'idle',child?'surprised':'worried']],
        gz(f,[-0.82,1,0.12],[glance-15,[BOARD.x+0.21,BOARD_Y(beat)+0.1,PAPER_Z],18],
          [gold-18,[child?BOARD.x:BOARD.x-0.198,BOARD_Y(beat)-0.114,PAPER_Z],14]));
      break;
    }
    case 'share':
      fx.gold=1;
      fx.rise=go(at('তাই')-5,at('প্রতিটা')+7);
      break;
    case 'album':
      fx.tabs=1;
      fx.turn=go(at('নতুন')-19,at('নতুন')+6);
      fx.span=go(at('নতুন')-5,at('অভিজ্ঞতা')+15);
      break;
    case 'firsts': {
      const school=at('স্কুল'), bike=at('সাইকেল'), sea=at('সমুদ্র');
      const print=(i:number): V3 => [FIRST_X[i],0.56,PAPER_Z];
      actor('kid',[-0.69,0,-0.44],[[start,'idle',delight],[at('নতুন')-5,'idle','surprised'],[school-10,'idle',delight]],
        gz(f,[-0.96,0.6,0.1],[at('নতুন')-6,print(0),17],[bike-18,print(1),12],[sea-18,print(2),12]));
      break;
    }
    case 'keep':
      fx.file=[at('নতুন'),at('যত্ন')+3,at('রাখে')].map(end=>go(end-22,end));
      break;
    case 'stretch':
      fx.span=go(at('বেশি')-5,at('লম্বা'));
      break;
    case 'route': {
      const x=BOXES[0]-0.353+POST_SPEED*(f-deliveries[0])/FPS;
      // Three strides between letter boxes. Release at the same forward swing each time.
      const seed=(2*Math.PI-1.26-2*Math.PI*((deliveries[0]-9)*POST_SPEED/(FPS*0.61)%1))/2;
      people.push({who:'man',p:[x,0,0],view:'side',dir:1,seed,act:'walk',expr:'tired',pace:POST_SPEED/0.61,
        ...gz(f,[BOXES[0],SLOT,-0.3],[deliveries[0]+7,[BOXES[1],SLOT,-0.3],14])});
      fx.letters=deliveries.map((t,i)=>({
        draw:i===0?1:go(t-38,t-25),toss:go(t-9,t),tuck:go(t,t+11),
      }));
      break;
    }
    case 'repeat':
      fx.duplicate=go(at('বলে')-9,at('জানি'));
      fx.reject=go(at('আর')-4,at('জমায়')+2);
      fx.drop=go(at('জমায়')-4,at('না')+6);
      break;
    case 'empty':
      fx.span=1-go(at('ফুস')-4,at('চলে')+4);
      break;
    case 'paint':
    case 'longer': {
      // Continuous minute hand over the cut and through the last voice frame.
      clock=9.77+0.048*(f-S('paint'))/FPS;
      fx.swell=(f-S('paint'))/FPS;
      if (beat==='paint') {
        const look=at('জায়গা'), stroke=at('শেখা');
        fx.water=go(at('নতুন')-9,look-6);
        fx.aim=go(look-6,look+5);
        fx.paint=go(look+5,stroke+2);
        fx.lift=go(stroke+3,stroke+20);
        actor('man',[PIER-0.78,0,0.401],[[start-16,'point','neutral'],[at('করুন')-7,'point',delight],[stroke+4,'point','proud']],
          gz(f,EASEL,[at('করুন')-5,LIGHTHOUSE,15],[look-2,EASEL,13]));
      } else {
        fx.water=fx.paint=1;
        const lengthen=at('লম্বা');
        fx.lift=go(at('কিন্তু')-3,lengthen+3);
        fx.span=go(lengthen-7,at('অনুভব')+10);
        fx.kite=[EASEL[0]+0.02+fx.span*SEA_LEAF,0.911+0.27*fx.lift+0.04*Math.sin(fx.span*Math.PI),0.181];
        fx.bank=-0.25+0.52*fx.lift+0.13*Math.sin((f-lengthen)*0.12);
      }
      break;
    }
  }
  const dx=deskX(beat);
  if (dx) {
    const world=([x,y,z]:V3): V3=>[x+dx,y,z];
    for (const p of people) {
      p.p=world(p.p);
      if (Array.isArray(p.gaze)) p.gaze=world(p.gaze);
      if (Array.isArray(p.gaze0)) p.gaze0=world(p.gaze0);
    }
  }
  return {people,fx,carts:[],cars:[],meters:[],things:{},extra:[],clock,nStoryCars:0};
}
