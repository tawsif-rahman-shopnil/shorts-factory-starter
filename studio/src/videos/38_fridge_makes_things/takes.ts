import {K, type Flash, type Kick, type Props, type Setup, type Take, type Whip} from '../../engine/camera/takes_api';
import {T, type V3} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {bar, closeup, coilX, dryPalm, flake, hotX, mag, mask, pipeZ, rear, wetPalm, type Beat} from './layout';

const box = (p: V3, x: number, y: number, z: number): [V3,V3] => [p,[x,y,z]];
const shelf = (x:number,y:number,rx:number,ry:number) => box([x,y,0.258],rx,ry,0.1);
// Include the full depth of the foreground curls when they cross the cut face.
const pipe = (x:number,y:number,rx:number,ry:number,rz=0.068) => box(
  [closeup[0]+x*mag, closeup[1]+y*mag, closeup[2]+pipeZ*mag],rx*mag,ry*mag,rz*mag);

export const PROPS: Props = {
  door:box([flake[0]-0.03,flake[1]-0.039,0],0.07,0.389,0.357),
  // Leave room for the thermometer and the curl's outer tip as it turns into the coil.
  fruit:shelf(-0.028,1.094,0.291,0.239), hook:shelf(0.043,1.169,0.237,0.137),
  elbow:shelf(0.182,1.113,0.118,0.149), descent:shelf(0.211,0.876,0.115,0.167),
  line:shelf(0.11,0.764,0.325,0.501), scale:shelf(-0.165,1.09,0.26,0.239),
  bulb:shelf(-0.189,1.052,0.173,0.216), source:shelf(-0.024,1.104,0.301,0.259),
  section:box([0.044,0.938,0.17],0.621,0.894,0.265),
  vent:box([0.415,1.022,0.23],0.428,0.455,0.176),
  header:pipe(0.302,1.427,0.267,0.178), ribbon:pipe(0.33,1.49,0.179,0.132),
  shine:pipe(0.301,1.49,0.118,0.105), throttle:pipe(0.149,1.468,0.132,0.136),
  bend:pipe(0.127,1.378,0.133,0.154), entry:pipe(0.204,1.267,0.117,0.12),
  tube:pipe(0.202,1.161,0.142,0.187), bubble:pipe(coilX,1.126,0.091,0.113),
  heat:pipe(0.162,1.105,0.142,0.173,0.101), gas:pipe(0.206,1.058,0.114,0.15,0.101),
  bead:box([wetPalm[0]+0.02,0.861,wetPalm[2]],0.092,0.115,0.055),
  draft:box([wetPalm[0]-0.018,0.848,wetPalm[2]],0.14,0.178,0.056),
  basin:box([wetPalm[0]-0.098,0.842,wetPalm[2]],0.241,0.199,0.095),
  suction:pipe(coilX,0.696,0.136,0.222), intake:pipe(coilX,0.426,0.132,0.199),
  compressor:pipe(0.278,0.267,0.211,0.188), press:pipe(0.273,0.294,0.145,0.121),
  outlet:box([rear,0.452,bar],0.07,0.178,0.132),
  elbowRear:box([rear,0.707,0.201],0.068,0.234,0.202),
  grille:box([rear,0.941,0],0.081,0.617,0.381),
  warm:pipe(hotX,1.359,0.17,0.215), release:pipe(0.579,1.428,0.196,0.2,0.105),
  pool:pipe(0.489,1.456,0.118,0.137,0.105), return:pipe(0.302,1.49,0.211,0.166),
  palm:box([dryPalm[0]-0.101,dryPalm[1],dryPalm[2]],0.149,0.18,0.142),
  magnet:box([mask[0]+0.069,mask[1]+0.037,mask[2]-0.022],0.362,0.239,0.058),
  getaway:box([0.163,1.212,-0.444],0.471,0.274,0.095),
};

const w = (beat:Beat, word:string, n=1) => T(beat,word,n);
const move = (dur:number, lead=dur):Partial<Setup> => ({move:'arc',dur,lead});
const near = {sy:0.126,push:1.021,dof:7};
const close = {sy:0.172,push:1.016,dof:5};
const wide = {sy:0.105,push:1.012,dof:6};
const hand = {sy:0.122,push:1.012,dof:7};
// The turned-up ends of the cook's hair extend past the rig's cheek bounds.
const handClose = {...hand,sx:-0.072,push:1.004};
const opening = (b:Beat) => K(R[b],'prop:door','MCU',-96,4,37,{...near,arc:9,push:1.032});
export const TAKES: Take[] = [
  {name:'snowflake',why:'Start on the cold promise. Catch the first curl leaving the apple.',keys:[
    opening('snowflake'),
    K(w('snowflake','না'),'prop:fruit','MCU',-5,5,35,{...near,...move(0.86,0.1),move:'pullpush',bump:0.24,arc:6}),
  ]},
  {name:'theft',why:'Track the hook across the pipe wall and tip down with it.',keys:[
    K(R.theft,'prop:hook','MCU',-6,6,33,{...near,arc:5}),
    K(w('theft','শুনতে'),'prop:elbow','MCU',5,4,32,{...close,...move(0.88),arc:3}),
    K(w('theft','উল্টো'),'prop:descent','MCU',7,1,33,{...close,...move(0.98,0.05),arc:-4}),
    K(w('theft','বুঝি'),'prop:line','CU',-4,5,38,{...wide,...move(0.95,0.64),arc:-3}),
  ]},
  {name:'lessheat',why:'Keep the red bulb and fruit together during each fall.',keys:[
    K(R.lessheat,'prop:source','MCU',4,7,36,{...near,arc:-5}),
    K(w('lessheat','আলাদা'),'prop:scale','CU',-5,3,32,{...near,...move(1.17),arc:3}),
    K(w('lessheat','মানে'),'prop:bulb','MS',2,6,34,{...near,...move(1.2),arc:-4}),
    K(w('lessheat','অভাব'),'prop:bulb','MCU',-3,2,33,{...close,...move(0.82),arc:4}),
  ]},
  {name:'outward',why:'See both sides of the wall as the heat traces the loop.',keys:[
    K(R.outward,'prop:fruit','MCU',-6,6,35,{...near,arc:3}),
    K(w('outward','ভেতরের'),'prop:section','CU',1,4,37,{...wide,...move(1.51),arc:6,sy:0.134}),
    K(w('outward','ফেলে'),'prop:vent','MCU',14,5,36,{...near,...move(0.75),arc:4}),
  ]},
  {name:'liquid',why:'Pick up a glint and follow it through the narrow turn.',keys:[
    K(R.liquid,'prop:header','MCU',8,13,37,{...near,arc:-4}),
    K(w('liquid','তরল'),'prop:ribbon','MCU',2,5,34,{...close,...move(1.05),arc:-4}),
    K(w('liquid','refrigerant'),'prop:shine','MCU',-4,-4,31,{...close,...move(1.04),arc:6}),
    K(w('liquid','পাইপে'),'prop:throttle','MCU',7,5,34,{...near,...move(0.87),arc:2}),
    K(w('liquid','ঘুরে'),'prop:bend','MCU',6,9,35,{...near,...move(0.47),arc:-2}),
    K(w('liquid','বেড়ায়'),'prop:entry','MCU',-4,3,34,{...near,...move(0.66,0.31),arc:-3}),
  ]},
  {name:'evaporation',why:'Stay on the meniscus, then open to the incoming heat.',keys:[
    K(R.evaporation,'prop:tube','MCU',-7,7,34,{...near,arc:5}),
    K(w('evaporation','বাষ্প'),'prop:bubble','MCU',6,1,32,{...close,...move(1.06),arc:-4}),
    K(w('evaporation','বাষ্প',2),'prop:heat','MCU',-5,5,34,{...near,...move(0.96),arc:4}),
    K(w('evaporation','লাগে'),'prop:gas','MCU',3,0,32,{...close,...move(0.73),arc:5}),
  ]},
  {name:'sources',why:'Reveal the food and then the air above the shelf.',keys:[
    K(R.sources,'prop:elbow','MCU',6,4,32,{...close,arc:-3,sx:-0.13}),
    K(w('sources','টেনে'),'prop:source','MCU',-4,7,36,{...near,...move(0.96,0.09),arc:5}),
    K(w('sources','বাতাস'),'prop:source','CU',4,2,35,{...wide,...move(0.89),arc:4}),
  ]},
  {name:'wet_hand',why:'Match the apple to the wet palm. Widen for the shiver.',keys:[
    K(R.wet_hand,'prop:bead','CU',-5,11,31,{...near,arc:4}),
    K(w('wet_hand','বাতাসে'),'prop:draft','MCU',4,9,33,{...near,...move(0.8),arc:2}),
    K(w('wet_hand','লাগে'),['baker','prop:basin'],'MCU',3,7,36,{...hand,...move(0.83),arc:4}),
    K(w('wet_hand','একই'),['baker','prop:draft'],'CU',-4,3,34,{...handClose,...move(0.71),arc:3}),
  ]},
  {name:'squeeze',why:'Drop with the vapour. Hold both piston and outlet in view.',keys:[
    K(R.squeeze,'prop:suction','MCU',7,4,36,{...near,arc:-4}),
    K(w('squeeze','যায়'),'prop:intake','MCU',-5,4,33,{...close,...move(0.97),arc:3}),
    K(w('squeeze','compressor-এ'),'prop:compressor','MCU',-6,7,36,{...near,...move(0.62),arc:6}),
    K(w('squeeze','চেপে'),'prop:press','MCU',4,2,32,{...near,...move(1.11),arc:-5}),
    K(w('squeeze','গরম',2),'prop:press','CU',0,0,32,{...close,...move(0.67),arc:4}),
  ]},
  {name:'grille',why:'Follow one hot bend and resolve the whole zigzag.',keys:[
    K(R.grille,'prop:outlet','MCU',79,5,33,{...near,arc:4}),
    K(w('grille','পেছনের'),'prop:elbowRear','MCU',82,1,35,{...near,...move(1.21),arc:4}),
    K(w('grille','জাল-জাল'),'prop:grille','MCU',96,4,36,{...wide,...move(1.12,0.36),arc:-6,sy:0.083}),
  ]},
  {name:'returnflow',why:'Let heat leave to the right and follow the liquid left.',keys:[
    K(R.returnflow,'prop:warm','MCU',6,5,35,{...near,arc:-4}),
    K(w('returnflow','ছেড়ে'),'prop:release','MCU',-2,3,36,{...near,...move(0.69),arc:-3}),
    K(w('returnflow','তরল'),'prop:pool','MCU',4,7,33,{...close,...move(0.72),arc:3}),
    K(w('returnflow','চক্রটা'),'prop:return','CU',1,4,35,{...near,...move(0.77),arc:-3}),
    K(w('returnflow','আবার',2),'prop:bend','MCU',-5,5,35,{...near,...move(0.63),arc:2}),
    K(w('returnflow','শুরু'),'prop:entry','MCU',3,3,33,{...close,...move(0.7,0.27),arc:3}),
  ]},
  {name:'warmth',why:'Hold the hand off the grille, then orbit back to the source.',keys:[
    K(R.warmth,['baker','prop:palm'],'MCU',34,6,38,{...hand,arc:-4}),
    K(w('warmth','হাত'),['baker','prop:palm'],'CU',23,4,34,{...handClose,...move(0.83),arc:-3}),
    K(w('warmth','চুরি'),'prop:fruit','MCU',-4,5,35,{...near,...move(1.24),move:'pullpush',bump:0.22,arc:5}),
  ]},
  {name:'smuggler',why:'Repeat the first composition. Take the other corner for the disguise.',keys:[
    opening('smuggler'),
    K(w('smuggler','নয়'),'prop:magnet','MCU',-173,3,35,{...near,...move(0.88,0.085),move:'pullpush',bump:0.23,arc:-5}),
    K(w('smuggler','পাচারকারী'),'prop:getaway','CU',-181,1,36,{...near,...move(0.64),arc:-5,push:1.024}),
  ]},
];
export const KICKS: Kick[] = [];
export const FLASHES: Flash[] = [];
export const WHIPS: Whip[] = [];
