import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T, type V3} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {wakePhone, bedside, chatPhone, highPhone, teaClock, cup, upi, payment, buyer,
  forkPhone, display, flight, kiosk, bankSign, watch, television, radio, videoPhone, ball, rested} from './layout';

// Sizes here describe the actual object in world space, including the depth
// of the case when tilted. A screen close-up can have its own focus area.
const mobile = (p:V3):[V3,V3] => [p,[0.103,0.174,0.069]];
export const PROPS:Props = {
  loader:mobile(wakePhone), clock:[bedside,[0.301,0.3,0.08]],
  hub:[[bedside[0],bedside[1],bedside[2]+0.064],[0.235,0.235,0.02]],
  sunrise:[[bedside[0]-0.151,bedside[1]+0.145,0.1],[0.114,0.118,0.017]],
  conversation:mobile(chatPhone), bars:mobile(highPhone),
  nine:[teaClock,[0.267,0.27,0.064]], tea:[[cup[0],cup[1]+0.096,cup[2]],[0.102,0.11,0.102]],
  code:[upi,[0.113,0.16,0.042]], payment:mobile(payment),
  pocket:[[buyer[0]+0.178,0.495,buyer[2]+0.068],[0.099,0.099,0.069]],
  map:mobile(forkPhone), route:[[0.9,1.049,14.19],[0.25,0.235,0.057]],
  laptop:[display,[0.319,0.195,0.068]], flight:[flight,[0.555,0.211,0.048]],
  booking:[kiosk,[0.308,0.325,0.034]], bank:[bankSign,[1.61,0.311,0.084]],
  watch:[watch,[0.075,0.075,0.04]],
  feed:mobile([-0.216,0.915,6.29]), tv:[television,[0.643,0.412,0.047]],
  radio:[radio,[0.293,0.21,0.06]], reels:[videoPhone,[0.112,0.176,0.138]],
  sphere:[ball,[0.235,0.235,0.22]], earth:[ball,[0.191,0.193,0.211]],
  sleeping:[rested,[0.111,0.038,0.181]],
};
const land=(dur:number) => ({move:'dolly' as const,dur,lead:dur});
const arc=(dur:number) => ({move:'arc' as const,dur,lead:dur});
const trio=['patni','gramin1','gramin2'];
const line=['prop:bank','babu','gramin5','gramin6','gramin3','gramin4','prop:watch'];
export const TAKES:Take[] = [
  {name:'wake',why:'Share pillow height with the sleeper, then follow his eyes to the ring.',keys:[
    K(R.wake,['gramin1','prop:loader'],'MCU',-9,2,44,{sy:0.105,arc:7,push:1.045,dof:9}),
    K(T('wake','phone'),'prop:loader','MS',-22,11,36,{...land(0.91),sy:0.205,arc:-4,push:1.018}),
  ]},
  {name:'whatif',why:'The stalled circle becomes a dial. Widen to both halves of the day.',keys:[
    K(R.whatif,'prop:hub','MS',4,5,37,{arc:-7,push:1.042,sy:0.166}),
    K(T('whatif','24'),'prop:clock','MCU',-9,8,42,{...arc(0.86),sy:0.14,arc:6,push:1.018}),
    K(T('whatif','হয়'),'prop:sunrise','WS',2,3,39,{...land(0.66),sy:0.347,arc:4,push:1.034}),
  ]},
  {name:'inbox',why:'Peek past his shoulder into the empty green pane.',keys:[
    K(R.inbox,['gramin1','prop:conversation'],'MCU',8,14,42,{sx:0.051,sy:0.1,arc:-3,push:1.023}),
    K(T('inbox','WhatsApp-এ'),'prop:conversation','MS',4,14,36,{...land(0.62),sy:0.18,arc:-7,push:1.035}),
  ]},
  {name:'signal',why:'Reverse toward the window and follow his raised arm, then his glance.',keys:[
    K(R.signal,'arms:gramin1','MS',15,4,41,{sy:0.074,arc:-9,push:1.03}),
    K(T('signal','net'),['gramin1','prop:bars'],'CU',-4,6,38,{...arc(0.77),sy:0.123,arc:-5,push:1.014}),
    K(T('signal','সকাল'),['gramin1','prop:clock'],'MCU',-14,4,50,{...land(0.58),sy:0.071,push:1.009}),
  ]},
  {name:'chai',why:'Drop from nine to the steaming tea. Meet the phone beside the UPI stand.',keys:[
    K(R.chai,['prop:nine','chacha'],'MCU',-6,5,41,{arc:3,sy:0.134,push:1.02}),
    K(T('chai','চা-ওয়ালাকে'),['chacha','prop:tea'],'MS',-11,12,41,{...land(0.74),sy:0.181,arc:4,push:1.018}),
    K(T('chai','UPI-তে'),['prop:code','prop:payment'],'CU',-6,11,37,{...land(0.61),sy:0.149,arc:-6,push:1.029}),
  ]},
  {name:'cash',why:'Red verdict. Reveal the other hand turning the cloth pocket inside out.',keys:[
    K(R.cash,'prop:payment','MS',-6,6,35,{arc:3,sy:0.20,push:1.02}),
    K(T('cash','পকেটে'),['gramin1','prop:payment','prop:pocket'],'MCU',-9,7,42,
      {move:'dolly',lead:0.42,dur:0.92,sy:0.094,arc:4,push:1.017}),
    K(T('cash','নেই'),'prop:pocket','WS',8,10,42,{...land(0.73),sy:0.361,arc:-5,push:1.031}),
  ]},
  {name:'ride',why:'The fork fills the top of the frame above the same stalled phone.',keys:[
    K(R.ride,'prop:map','EWS',-9,25,55,{sy:0.14,arc:9,crane:-6,dof:3,push:1.026}),
    K(T('ride','Cab'),'prop:map','MS',3,17,38,{...arc(0.83),sx:-0.06,sy:0.191,arc:-5,push:1.021}),
    K(T('ride','Maps'),'prop:map','MCU',-4,20,35,{...arc(0.54),sx:-0.06,sy:0.084,push:1.012,arc:8}),
  ]},
  {name:'directions',why:'Lower the dead map and follow a real pointing hand.',keys:[
    K(R.directions,['gramin1','gramin3'],'FS',-13,13,43,{sy:0.176,arc:8,push:1.021,dof:5}),
    K(T('directions','জিজ্ঞেস'),['gramin1','gramin3','prop:route'],'CU',7,19,45,
      {...arc(0.71),arc:12,crane:6,sy:0.02,push:1.019,dof:4}),
  ]},
  {name:'office',why:'Look past both wrists to the three services, one after another.',keys:[
    K(R.office,['gramin1','prop:laptop'],'MCU',27,10,41,{sy:0.108,sx:-0.094,arc:-4,push:1.036,dof:6}),
    K(T('office','Email'),'prop:laptop','MCU',34,10,42,{...land(0.84),sy:0.135,sx:-0.017,arc:-5,crane:-3,push:1.025,dof:8}),
  ]},
  {name:'airport',why:'Another stalled display. Pull up to the plane and the booking kiosk.',keys:[
    K(R.airport,'prop:booking','MCU',7,6,38,{sy:0.094,arc:-5,push:1.019}),
    K(T('airport','Airport-এ'),['prop:flight','prop:booking'],'MS',-13,4,44,
      {...arc(0.88),sy:0.144,push:1.048,arc:10,dof:7}),
  ]},
  {name:'bank',why:'Show the red watch with the worried customer, then reveal the whole line under the bank sign.',keys:[
    K(R.bank,['gramin4','prop:watch'],'CU',15,7,36,{sy:0.134,push:1.013,arc:2}),
    K(T('bank','Bank-এ'),line,'MCU',17,10,48,{...land(0.57),sy:0.044,arc:-3,push:1.006,dof:4}),
    K(T('bank','লাইন'),line,'CU',12,14,45,{...arc(0.77),sx:-0.032,sy:0.095,arc:-6,push:1.006,dof:5}),
  ]},
  {name:'news',why:'From the blank feed follow the rush left, then slide from TV to the dial.',keys:[
    K(R.news,['gramin1','prop:feed'],'MCU',-3,7,36,{sy:0.105,arc:-7,push:1.025}),
    K(T('news','মানুষ'),['gramin2','patni','prop:tv'],'CU',-6,10,46,{...land(1.01),sx:0.056,sy:0.133,push:1.015,dof:5}),
    K(T('news','TV'),'prop:tv','CU',3,7,37,{...land(0.66),sy:0.13,arc:1,push:1.013,dof:7}),
    K(T('news','radio-র'),'prop:radio','MCU',-5,11,36,{...land(0.49),sy:0.132,arc:8,push:1.04}),
  ]},
  {name:'scroll',why:'A thumb climbs. The frame beneath it never moves.',keys:[
    K(R.scroll,['gramin1','prop:reels'],'MCU',-11,14,43,{sy:0.119,push:1.033,arc:6}),
    K(T('scroll','reels'),'prop:reels','MS',-28,37,38,{...arc(0.86),sy:0.206,arc:6,push:1.021}),
  ]},
  {name:'pause',why:'Take the phone to the low table, then find his new eye-line.',keys:[
    K(R.pause,'prop:reels','MS',-27,41,37,{sy:0.219,arc:5,push:1.016}),
    K(T('pause','তখন'),'prop:sleeping','WS',-8,47,40,
      {move:'dolly',lead:0.61,dur:1.04,sy:0.345,sx:-0.222,arc:-4,dof:8,push:1.007}),
    K(T('pause','ঘটে'),'gramin1','MCU',-9,6,41,{...land(0.94),sx:-0.19,arc:6,push:1.034}),
  ]},
  {name:'family',why:'Pull back into a shallow arc, then favour the open hand as the others lean in.',keys:[
    K(R.family,'gramin1','CU',-5,3,39,{arc:3,push:1.015}),
    K(T('family','বসে'),trio,'MS',-9,5,40,{...land(0.91),sy:0.19,arc:6,push:1.022,dof:6}),
    K(T('family','গল্প'),trio,'MCU',4,7,42,{...arc(0.65),sy:0.118,arc:11,push:1.031,dof:7}),
  ]},
  {name:'globe',why:'Echo the question on the dial. The rim fades and points of light remain.',keys:[
    K(R.globe,'prop:sphere','CU',-11,42,40,{sy:0.232,arc:12,crane:3,push:1.036,dof:13}),
  ]},
  {name:'networks',why:'Orbit the lit clusters before drifting down the stem to the sleeping phone.',keys:[
    K(R.networks,'prop:earth','MCU',15,44,41,{sy:0.152,arc:-14,crane:-4,push:1.034}),
    K(T('networks','network'),'prop:earth','MCU',-5,39,37,{...arc(0.71),sy:0.179,arc:-7,push:1.026}),
    K(T('networks','প্রশ্নটা'),'prop:sleeping','WS',-16,50,42,
      {move:'dolly',lead:0.13,dur:1.13,sy:0.302,arc:8,dof:8,push:1.022}),
  ]},
  {name:'question',why:'Reprise the pillow shot, stop short of picking up the phone and meet the viewer.',keys:[
    K(R.question,[...trio,'prop:sleeping'],'CU',-4,4,48,{sy:0.065,arc:6,push:1.017,dof:4}),
    K(T('question','নাকি'),'prop:sleeping','WS',-9,38,43,{...land(0.89),sy:0.208,arc:11,push:1.036,dof:8}),
    K(T('question','জন্য',2),'gramin1','CU',-3,4,39,{...land(0.91),arc:3,push:1.029}),
  ]},
];
export const KICKS:Kick[]=[];
export const WHIPS:Whip[]=[];
export const FLASHES:Flash[]=[];
