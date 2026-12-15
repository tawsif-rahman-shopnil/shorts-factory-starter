import {K, type Flash, type Kick, type Props, type Setup, type Take, type Whip} from '../../engine/camera/takes_api';
import {T, type V3} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {bottle, diveStart, fin, hookDepth, originY, pocket, stopY, valveX, type Beat} from './layout';

// Prop boxes include all the relief on the camera side, including the foil
// in the exterior views. The camera rides a series of points on the dive.
const box=(x:number,y:number,z:number,rx:number,ry:number,rz:number):[V3,V3] =>
  [[x,originY+y,z],[rx,ry,rz]];
const whole=(y:number,x=-0.065) => box(x,y+0.24,0.24,2.33,1.38,1.53);
const port=(y:number) => box(0.19,y-0.47,0.53,1.47,1.12,0.42);
const nose=box(1.565,0.01,0.416,0.647,0.91,0.584);
const cell=box(pocket.x,pocket.y,pocket.z,pocket.half+0.048,0.343,0.16);
const orange=box(bottle.x+0.041,bottle.y,bottle.z,0.388,0.178,0.112);
export const PROPS:Props = {
  dipping:whole(-0.28), intake:port(-1.01), low:port(hookDepth), lifted:port(-1.16), nose,
  cabin:box(0,0,0.062,0.377,0.46,0.07),
  section:box(0,0.12,0.036,0.94,1.055,0.124),
  crescent:box(0.44,0,0.069,0.366,0.714,0.073),
  floating:whole(0), air:cell, dots:box(0.155,pocket.y,0.579,0.559,0.311,0.105),
  corner:box(0.55,0.198,0.61,0.763,0.799,0.27),
  valve:box(valveX,0.952,0.43,0.413,0.355,0.294),
  open:box(0.106,0.302,0.53,1.348,1.187,0.327),
  plume:box(valveX,1.47,0.49,0.614,0.823,0.36),
  flow:box(0,-0.42,0.57,1.27,1.16,0.31),
  start:whole(diveStart,-0.165), diving:whole(-0.63,-0.126),
  coral:box(-0.033,stopY+0.337,0.14,2.565,1.49,1.09),
  balance:box(-0.04,stopY+pocket.y,0.57,1.21,0.372,0.22),
  ticks:box(0.62,stopY+pocket.y,0.59,0.417,0.322,0.112),
  level:whole(stopY,-0.21),
  fin:box(fin.x-0.152,stopY+fin.y+0.096,1.216,0.745,0.425,0.549),
  trim:box(fin.x+0.178,stopY+fin.y+0.13,1.216,0.883,0.46,0.557),
  glide:whole(stopY+0.14,0.23),
  light:box(-0.075,0.79,0.2,2.42,2.18,0.867),
  bottle:orange, charge:box(bottle.x,bottle.y,0.602,0.298,0.151,0.08),
  neck:box(-0.244,0.305,0.599,0.346,0.23,0.11),
  trail:box(-0.047,0.059,0.602,0.493,0.37,0.12),
  deep:whole(-3.31), ascent:whole(-2.56),
  peek:box(-0.754,-0.182,0.045,0.672,0.46,0.32),
  swim:box(0.034,0.155,0.065,0.599,0.37,0.17),
  flank:box(0.31,0.26,0.111,0.411,0.274,0.11),
  bladder:box(0.322,0.314,0.119,0.231,0.081,0.062),
  pair:box(-0.015,0.57,0.18,2.411,1.497,0.94),
};

const w=(b:Beat,word:string,n=1) => T(b,word,n);
const move=(dur:number,lead=dur):Partial<Setup> => ({move:'arc',dur,lead});
const wide={sy:0.084,push:1.022,dof:7};
const detail={sy:0.153,push:1.026,dof:5};
const flow={sy:0.174,push:1.012,dof:5};
const match={sy:0.108,push:1.008,dof:5,arc:0,settle:[0,0.4] as [number,number]};

export const TAKES:Take[]=[
  {name:'gulp',why:'Track the dip, keeping the blue band at the right of the intake.',keys:[
    K(R.gulp,'prop:dipping','CU',-7,3,37,{...wide,arc:5}),
    K(w('gulp','জল'),'prop:intake','MCU',1,1,36,{...flow,...move(1.13),arc:2}),
    K(w('gulp','ফেলে'),'prop:low','MCU',3,1,35,{...flow,...move(0.85,0.42),arc:-2}),
  ]},
  {name:'spit',why:'Reverse the stroke from below and swing along the band.',keys:[
    K(R.spit,'prop:low','MCU',-6,-5,36,{...flow,arc:4}),
    K(w('spit','উগরে'),'prop:lifted','MCU',1,-3,36,{...flow,...move(1.08,0.63),arc:3}),
    K(w('spit','গায়ে'),'prop:nose','MCU',23,6,34,{...detail,...move(1.42),arc:5}),
  ]},
  {name:'ballast',why:'Axial cut. Reveal both crescent pockets and follow the rim on the right.',keys:[
    K(R.ballast,'prop:cabin','MCU',-4,3,35,{...detail,arc:2}),
    K(w('ballast','চারপাশে'),'prop:section','MCU',4,4,38,{...detail,...move(0.82,0.52),arc:4}),
    K(w('ballast','ballast'),'prop:crescent','MS',-3,2,33,{...detail,...move(1.1),arc:5}),
  ]},
  {name:'air',why:'Anchor at the ripple before moving into the pocket of air.',keys:[
    K(R.air,'prop:floating','CU',8,3,38,{...wide,arc:-6}),
    K(w('air','tank-গুলো'),'prop:air','MCU',-5,2,35,{...detail,...move(1.13),arc:3}),
    K(w('air','ভরা'),'prop:dots','MCU',3,0,32,{...detail,...move(0.61),arc:2}),
  ]},
  {name:'float',why:'Back away from the blue band to see the boat ride one swell.',keys:[
    K(R.float,'prop:nose','MCU',17,5,36,{...detail,arc:-4}),
    K(w('float','submarine'),'prop:floating','CU',-9,3,39,{...wide,...move(1.26),arc:8}),
  ]},
  {name:'valve',why:'Travel up the forward edge of the cut to the cap.',keys:[
    K(R.valve,'prop:air','MCU',-7,4,36,{...detail,arc:5}),
    K(w('valve','Tank-এর'),'prop:corner','MCU',5,4,35,{...detail,...move(0.92),arc:3}),
    K(w('valve','valve'),'prop:valve','MS',12,9,34,{...detail,...move(0.95),arc:-9}),
  ]},
  {name:'exchange',why:'Follow the bubbles and tip down to the rush of water.',keys:[
    K(R.exchange,'prop:open','MS',8,5,36,{...detail,arc:-4}),
    K(w('exchange','যায়'),'prop:plume','MS',-4,1,34,{...detail,...move(0.86),sy:0.235,arc:-2}),
    K(w('exchange','হুড়মুড়'),'prop:flow','MCU',-2,1,37,{...flow,...move(1.06,1.03),arc:5}),
  ]},
  {name:'sink',why:'Descend more slowly than the hull so that the coral rises beside the band.',keys:[
    K(R.sink,'prop:start','MCU',6,6,38,{...wide,arc:-7,sy:0.174}),
    K(w('sink','ধীরে',2),'prop:diving','MCU',-3,1,38,{...wide,...move(2.03,1.02),arc:2,sy:0.179}),
  ]},
  {name:'balance',why:'Park on the fork, then take the last reading at the ticks.',keys:[
    K(R.balance,'prop:coral','MCU',0,1,37,{...wide,arc:2,sy:0.188}),
    K(w('balance','বাতাসের'),'prop:balance','MCU',6,3,35,{...detail,...move(1.14),arc:-5}),
    K(w('balance','সাবধানে'),'prop:ticks','MCU',-2,1,33,{...detail,...move(0.98),arc:4}),
  ]},
  {name:'plane',why:'Orbit above the projecting foil. Widen as the boat levels off.',keys:[
    K(R.plane,'prop:level','MCU',7,6,38,{...wide,arc:5}),
    K(w('plane','plane'),'prop:fin','MS',34,24,38,{...detail,...move(1.08),arc:3,sx:0.073}),
    K(w('plane','ঠিক'),'prop:trim','MS',28,16,36,{...detail,...move(0.91),arc:-5}),
    K(w('plane','হয়'),'prop:glide','MCU',13,5,39,{...wide,...move(0.96,0.25),arc:-6}),
  ]},
  {name:'reserve',why:'Start with sunlit water overhead. Find the small orange bottle.',keys:[
    K(R.reserve,'prop:light','MCU',-6,-4,38,{...wide,sy:0.103,arc:3}),
    K(w('reserve','Submarine-এ'),'prop:floating','MCU',2,3,36,{...wide,...move(0.79),sy:0.18,arc:3}),
    K(w('reserve','চাপের'),'prop:bottle','MCU',-4,2,33,{...detail,...move(1.01,0.65),sy:0.201,arc:4}),
    K(w('reserve','tank'),'prop:charge','MS',3,0,32,{...detail,...move(0.61),arc:3}),
  ]},
  {name:'expel',why:'Ride the air down the curved line, then pull out for the familiar curl.',keys:[
    K(R.expel,'prop:bottle','CU',6,3,33,{...detail,arc:-4}),
    K(w('expel','দেওয়া'),'prop:neck','MCU',0,4,33,{...detail,...move(0.71),arc:-2}),
    K(w('expel','tank-এ'),'prop:trail','MCU',-5,3,33,{...detail,...move(0.81),arc:2}),
    K(w('expel','বাতাস',2),'prop:air','MCU',3,2,35,{...detail,...move(0.85),arc:2}),
    K(w('expel','বের'),'prop:flow','MCU',-3,0,36,{...flow,...move(0.99),arc:-3}),
  ]},
  {name:'rise',why:'Track the climb until the sail reaches the ripple. Match the floating profile.',keys:[
    K(R.rise,'prop:deep','CU',-6,3,37,{...wide,arc:4}),
    K(w('rise','আর'),'prop:ascent','MCU',2,0,38,{...wide,...move(1.18),arc:2}),
    K(w('rise','ওপরে'),'prop:floating','CU',-3,3,39,{...wide,...move(1.31,0.592),arc:5}),
  ]},
  {name:'fish',why:'Track an orange fish out of the coral. Finish on its pale oval.',keys:[
    K(R.fish,'prop:peek','MCU',-4,2,34,{...detail,arc:4}),
    K(w('fish','মাছ'),'prop:swim','MCU',3,3,35,{...detail,...move(1.16,0.84),arc:-2}),
    K(w('fish','বায়ুথলি'),'prop:flank','MCU',-3,1,33,{...detail,...move(0.65),arc:3}),
    K(w('fish','করে'),'prop:bladder','MS',0,0,34,{...match,...move(0.55,0.33),sy:0.195}),
  ]},
  {name:'iron',why:'Match the oval, reveal the size difference and follow both arcs to the last frame.',keys:[
    K(R.iron,'prop:air','MS',0,0,34,{...match,arc:3,push:1.024,sy:0.195}),
    K(w('iron','বিশাল'),'prop:pair','CU',-5,4,38,{...wide,...move(1.24,0.93),arc:9,sy:0.126}),
  ]},
];
export const KICKS:Kick[]=[];
export const WHIPS:Whip[]=[];
export const FLASHES:Flash[]=[];
