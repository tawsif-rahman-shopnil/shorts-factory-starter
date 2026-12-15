import {TOTAL, FPS, S, T, shotAt, cl, ease, type V3} from '../../engine/core/clock';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {rooms, type Beat, bedside, wakePhone, chatPhone, highPhone, stall, payment, buyer,
  forkPhone, laptop, queue, watch, seat, relative, elder, videoPhone, rested, television, radio} from './layout';
export {TOTAL, shotAt};
export const sceneOf = (f: number) => rooms[shotAt(f).name as Beat];

const w = (beat: Beat, word: string, n = 1) => Math.round(FPS * T(beat, word, n));
const wake = w('wake','উঠলেন'), load = w('wake','load');
const hypo = w('whatif','hypothetical'), day = w('whatif','24'), dawn = w('whatif','হয়');
const refresh = w('inbox','message'), lift = w('signal','শুধু'), net = w('signal','net');
const pay = w('chai','pay'), pocket = w('cash','পকেটে'), empty = w('cash','নেই');
const cab = w('ride','Cab'), maps = w('ride','Maps'), ask = w('directions','জিজ্ঞেস');
const stop = w('office','বন্ধ'), mail = w('office','Email'), meet = w('office','meeting'), cloud = w('office','cloud');
const ticket = w('airport','booking'), bank = w('bank','Bank-এ');
const hurry = w('news','মানুষ'), tv = w('news','TV'), dial = w('news','radio-র');
const swipe = w('scroll','scrolling'), lower = w('pause','আর'), look = w('pause','ঘটে');
const story = w('family','গল্প'), unlikely = w('globe','প্রায়');
const east = w('networks','আলাদা'), west = w('networks','আলাদা',2), join = w('networks','network');
const reach = w('question','নাকি'), last = w('question','জন্য',2);
const at = (a: V3, b: V3, k: number): V3 =>
  [a[0]+(b[0]-a[0])*k, a[1]+(b[1]-a[1])*k, a[2]+(b[2]-a[2])*k];

type Target = V3 | 'cam';
function gz(f: number, a: Target, ...changes: [number,Target,number?][]) {
  let gaze = a, gaze0 = a, gk = 1;
  for (const [start,to,len=12] of changes) {
    if (f < start) break;
    gaze0 = gaze;
    gaze = to;
    gk = cl((f-start)/len);
  }
  return {gaze,gaze0,gk};
}
type Who = PersonP['who'];
const seed: Partial<Record<Who,number>> = {
  gramin1:17, gramin2:23, gramin3:43, gramin4:19, gramin5:52, gramin6:31,
  chacha:67, babu:13, patni:7,
};
type Contact = {who: Who; side: 1|-1; to: V3; k:number; elbow?:V3};
export type Phone = {centre:V3; rot:V3; side:1|-1; thumb:number; press:number; scroll:number};
export type Fx = {
  beat:Beat; room:ReturnType<typeof sceneOf>; frame:number; contacts:Contact[]; phone?:Phone;
  spin:number; why:number; day:number; dawn:number; refresh:number; scan:number; failed:number;
  pocket:number; cab:number; maps:number; rings:number[]; fault:number; tune:number;
  sleep:number; question:number; groups:number[]; links:number; longitude:number;
};
export type Stage = {
  people:PersonP[]; carts:CartP[]; extra:string[]; cars:CarP[]; meters:MeterP[];
  things:Things; clock:number; nStoryCars:number; fx:Fx;
};

export function stage(f:number): Stage {
  const beat=shotAt(f).name as Beat;
  const lf=f-S(beat);
  const people:PersonP[] = [], contacts:Contact[] = [];
  const add = (who:Who, p:V3, pose:Partial<PersonP>) =>
    people.push({who, p, seed:seed[who], view:'front', dir:1, ...pose});
  const hand = (who:Who, side:1|-1, to:V3, k=1, elbow?:V3) => contacts.push({who,side,to,k,elbow});
  const motion = (a:number,b:number) => ease((f-a)/(b-a));
  const tap = (t:number) => motion(t-6,t)*(1-motion(t+2,t+9));
  const fx:Fx = {
    beat, room:sceneOf(f), frame:beat==='cash' ? f-S('chai') : lf, contacts,
    spin:(beat==='pause' ? f-S('scroll') : lf) * Math.PI * 2 / 53, why:motion(hypo-4,hypo+7),
    day:motion(day-13,day+10), dawn:motion(day+5,dawn+17),
    refresh:1-motion(refresh-10,refresh+7), scan:motion(pay-8,pay+2), failed:motion(S('cash'),S('cash')+6),
    pocket:motion(pocket+2,empty-4), cab:motion(cab-7,cab+3), maps:motion(maps-5,maps+5),
    rings:[mail,meet,cloud].map(t=>motion(t-4,t+5)), fault:motion(ticket-9,ticket+7),
    tune:motion(dial-9,dial+16), sleep:motion(lower+11,lower+25),
    question:motion(S('globe')-1,S('globe')+12)*(1-motion(unlikely,unlikely+19)),
    groups:[motion(east-4,east+5),motion(west-4,west+5)], links:motion(join-3,join+18),
    longitude:-0.42 + 0.12*motion(S('globe'),S('networks')) - 0.24*motion(S('networks'),join+26),
  };
  // In a grip the wrist meets the back of the case, with the thumb curling around its edge.
  const phone = (centre:V3, side:1|-1, rot:V3, press=0, scroll=0, grip=1, thumb=grip) => {
    fx.phone={centre,rot,side,thumb,press,scroll};
    if (grip > 0) hand('gramin1',side,[centre[0]+side*0.078,centre[1]-0.081+scroll*0.104,centre[2]-0.046-scroll*0.022],grip);
  };

  switch (beat) {
    case 'wake': {
      const rise=motion(wake-5,wake+13);
      add('gramin1',[0,-0.063*(1-rise),0],{sit:true,
        ...seq(f,[[S('wake'),'slump','closed'],[wake-3,'idle','surprised'],[load,'idle','worried']]),
        ...gz(f,[-0.29,0.7,0.1],[wake-1,wakePhone])});
      phone(wakePhone,1,[-0.166,-0.315,-0.045],tap(load));
      break;
    }
    case 'whatif':
      add('gramin1',seatAtBed,{sit:true,act:'idle',expr:'worried',gaze:bedside});
      break;
    case 'inbox':
      // Keep the forearm behind the case throughout the over-the-shoulder push.
      add('gramin1',[-0.131,0,chatPhone[2]+0.03],{sit:true,view:'back',act:'idle',gaze:chatPhone});
      phone(chatPhone,1,[-0.24,0.04,-0.034],tap(w('inbox','WhatsApp-এ')));
      break;
    case 'signal': {
      const up=motion(lift-7,net+2);
      const p=at([-0.285,0.872,0.227],highPhone,up);
      add('gramin1',seatAtBed,{sit:true,...seq(f,[
        [S('signal'),'idle','worried'],[net-3,'idle','smirk'],[net+12,'idle','surprised']]),
        ...gz(f,p,[w('signal','সকাল')-15,bedside])});
      phone(p,-1,[-0.13,0.12,0.04+0.08*up]);
      break;
    }
    case 'chai':
    case 'cash': {
      const scan=motion(w('chai','UPI-তে')-19,pay-6);
      const p=at([buyer[0]-0.195,0.688,2.672],payment,scan);
      add('chacha',[stall[0]-0.542,0,1.485],{...seq(f,[
        [S('chai'),'idle','proud'],[S('cash'),'idle','worried']]),gaze:buyer});
      add('gramin1',buyer,{...seq(f,[[S('chai'),'idle','neutral'],
        [S('cash'),'idle','surprised'],[pocket,'idle','worried'],[empty-4,'idle','sad']]),
        ...gz(f,p,[pocket-4,[buyer[0]+0.57,0.46,2.66]],[empty, [stall[0]-0.542,1,1.48]])});
      phone(p,-1,[-0.09,-0.065,0.038],tap(pay));
      if (beat==='cash') hand('gramin1',1,[buyer[0]+0.125+0.148*fx.pocket,0.492+0.075*fx.pocket,
        buyer[2]+0.084],motion(pocket-11,pocket+2));
      break;
    }
    case 'ride':
      // First-person insert, then back across the axis to the two people at the fork.
      phone(forkPhone,1,[-0.32,-0.018,0.026],tap(cab)+tap(maps),0,0,1);
      break;
    case 'directions': {
      const down=motion(S('directions'),w('directions','মানুষকে'));
      const other:V3=[0.398,0,14.19], road:V3=[3.62,1,10.05];
      const p=at([-0.239,0.909,14.505],[-0.317,0.524,14.426],down);
      add('gramin1',[-0.51,0,14.275],{talk:f<ask,...seq(f,[[S('directions'),'idle','worried'],
        [ask,'idle','surprised'],[ask+21,'idle','proud']]),...gz(f,p,[S('directions')+4,other],[ask+3,road])});
      phone(p,1,[-0.25,-0.09,-0.12*down]);
      add('gramin3',other,{...seq(f,[[S('directions'),'idle','neutral'],[ask-6,'point','proud']]),
        talk:f>=ask && f<ask+23,...gz(f,[-0.51,1,14.27],[ask-7,road,16])});
      break;
    }
    case 'office': {
      add('gramin1',[laptop[0]-0.338,0.015,laptop[2]+0.636],
        {view:'back',act:'idle',gaze:laptop});
      // Keep both elbows outside the desk edge and the forearms above the keys.
      const [x,y,z]=laptop;
      for(const s of [-1,1] as const) {
        const typing=(1-motion(stop-9,stop))*0.017*(1+s*Math.sin((f-stop)*0.84));
        hand('gramin1',s,[x-0.164+s*0.101,y+0.067+typing,z+0.273],1,
          [x-0.23+s*0.13,y+0.06,z+0.49]);
      }
      break;
    }
    case 'airport': break;
    case 'bank': {
      const line:Who[]=['babu','gramin5','gramin6','gramin3','gramin4'];
      line.forEach((who,i)=>{
        const target:V3=i?queue[i-1]:[queue[0][0]+0.47,1,0];
        add(who,queue[i],{act:i===2?'slump':'idle',expr:i===0?'neutral':i===3?'sad':'worried',
          ...gz(f,i===4?watch:target,[bank+4+i*3,target])});
      });
      hand('gramin4',-1,[watch[0]-0.012,watch[1]+0.031,watch[2]-0.042]);
      break;
    }
    case 'news': {
      const p:V3=[-0.216,0.915,6.29];
      add('gramin1',seat,{sit:true,...seq(f,[[S('news'),'idle','worried'],
        [w('news','পাবেন')-4,'idle','surprised']]),...gz(f,p,[w('news','কোথায়'),television])});
      phone(p,-1,[-0.16,-0.06,0.057]);
      // Ease over six frames at each end. The middle of the walk is at constant ground speed.
      const cross = (who:Who, from:number, end:number, z:number, a:number, b:number, target:V3) => {
        const dt=cl(f-a,0,b-a), len=b-a, ramp=6, speed=(from-end)*FPS/(len-ramp);
        const distance=dt<ramp ? dt*dt/(2*ramp) :
          dt>len-ramp ? len-ramp-(len-dt)**2/(2*ramp) : dt-ramp/2;
        add(who,[from-distance*speed/FPS,0,z],{view:'side',dir:-1,pace:speed/0.61,gaze:target,
          ...seq(f,[[S('news'),'idle','worried'],[a,'walk','surprised'],[b-ramp,'idle','neutral']])});
      };
      cross('gramin2',-1.79,-4.118,6.317,hurry-26,tv-3,television);
      cross('patni',-0.742,-1.525,6.505,hurry-12,tv-5,radio);
      break;
    }
    case 'scroll': case 'pause': case 'family': case 'globe': case 'networks': case 'question': {
      // One continuous seating plan and one placement of the phone through the entire night.
      const setDown=motion(lower-12,lower+20);
      const p=at(videoPhone,rested,setDown);
      p[1]+=0.052*Math.sin(setDown*Math.PI);
      const release=motion(lower+14,lower+26);
      const lean=motion(lower-10,lower+15)*(1-motion(lower+22,look+5));
      const listen=motion(story-3,story+18);
      const hesitate=motion(reach-4,reach+16)*(1-0.42*motion(reach+21,last-4));
      const shift=listen*0.042+hesitate*0.052;
      add('gramin1',[seat[0]+shift,0,seat[2]+0.126*lean+shift],{sit:true,
        ...seq(f,[[S('scroll'),'idle','tired'],[lower,'idle','neutral'],[look-5,'idle','surprised'],
          [story,'idle','happy'],[reach-5,'idle','worried'],[last-6,'idle','neutral']]),
        ...gz(f,p,[look-12,elder],[reach-9,p],[last-13,'cam',13])});
      phone(p,1,[-0.52-(Math.PI/2-0.52)*setDown,-0.318*(1-setDown),-0.05-0.035*setDown],
        0,motion(swipe-11,S('pause')),1-release);
      if(beat==='question') hand('gramin1',1,[rested[0]+0.04,rested[1]+0.117,rested[2]-0.131],hesitate);
      if (beat!=='scroll' && beat!=='pause') {
        add('patni',[relative[0]+0.052*listen,0,relative[2]+0.055*listen],{sit:true,
          ...seq(f,[[S('family'),'idle','proud'],[story+4,'idle','happy']]),gaze:elder});
        add('gramin2',elder,{sit:true,dir:-1,
          ...seq(f,[[S('family'),'idle','proud'],[story-4,'talk','happy'],[S('globe')-15,'idle','proud'],
            [S('question'),'talk','happy'],[reach-38,'idle','proud']]),
          talk:(f>=story && f<S('globe')-12)||(f>=S('question') && f<reach-6),
          ...gz(f,relative,[story+16,seat],[reach-5,relative])});
      }
    }
  }
  return {people, carts:[], extra:[], cars:[], meters:[], things:{}, clock:beat==='chai'||beat==='cash'?9:7,nStoryCars:0,fx};
}
const seatAtBed:V3 = [0,0,0];
