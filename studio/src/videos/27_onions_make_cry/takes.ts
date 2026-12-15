import {K, type Take, type Props, type Kick, type Whip, type Flash} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, T} from '../../engine/core/clock';
import {CELL, COLD, GARDEN, PALM, RINGS, SECOND, STEP, offset} from './layout';

const cell = (x: number, y: number, w: number, h: number): Props[string] =>
  [offset(CELL,x,y,0.037), [w,h,0.084]];
export const PROPS: Props = {
  onion: [offset(RINGS,0,0.04), [0.158,0.176,0.037]],
  spiral: [offset(RINGS,0.025,0.12), [0.205,0.253,0.065]],
  bent: [offset(RINGS,0.085,0.137,-0.042), [0.231,0.252,0.11]],
  layer: cell(-0.38,0.105,0.514,0.436),
  sulphur: cell(-0.438,0,0.255,0.206),
  row: cell(-0.348,0.03,0.359,0.276),
  enzyme: cell(0.434,0,0.253,0.213),
  wall: cell(0,0,0.585,0.354),
  trapped: cell(0,0,0.357,0.215),
  seam: cell(0,0.379,0.347,0.42),
  break: cell(0,0.014,0.39,0.292),
  joined: cell(0,0,0.218,0.211),
  link1: cell(0,STEP,0.268,0.238),
  link2: cell(0,2*STEP,0.288,0.258),
  link3: cell(0,3*STEP,0.303,0.249),
  edge: cell(0,3*STEP+0.184,0.297,0.327),
  nick: [offset(GARDEN,-0.15,0.053,0.164), [0.293,0.314,0.156]],
  sprout: [offset(GARDEN,-0.064,0.14,0.16), [0.364,0.382,0.167]],
  visitor: [offset(GARDEN,0.11,0.013,0.186), [0.527,0.348,0.15]],
  feelers: [offset(GARDEN,0.068,0.011,0.192), [0.357,0.27,0.15]],
  held: [offset(PALM,0,0.148), [0.194,0.192,0.164]],
  carry: [offset(PALM,-0.194,0.157), [0.215,0.197,0.169]],
  fridge: [[COLD[0]+0.031,0.987,-0.005], [0.523,0.372,0.218]],
  shelf: [offset(COLD,0,0.142), [0.282,0.197,0.166]],
  cold: [offset(RINGS,0,0.068), [0.197,0.204,0.052]],
  steel: [offset(RINGS,0.167,0.183), [0.305,0.206,0.095]],
  cut: [offset(SECOND,0,0.164,0.044), [0.19,0.186,0.078]],
  intact: [offset(SECOND,0.048,0.145,0.102), [0.119,0.104,0.018]],
  // Enclose both the bent-arm reveal and the raised wave above the board.
  cloth: [[0.731,1.04,-0.03],[0.306,0.336,0.142]],
};

const land = (dur: number) => ({move:'arc' as const, lead:dur, dur});
const macro = {dof:7, arc:3, sy:0.145, push:1.023};
const face = {dof:20, arc:3, sy:-0.047, push:0.989};
const pair = ['youngwoman','prop:onion'];
const table = {sy:0.195, sx:-0.033, dof:12, arc:3, push:1.014};
const opening = (at: number) => K(at,pair,'CU',-4,8,39,table);

export const TAKES: Take[] = [
  {name:'hook', why:'Hold the smile and blue drop together, then reveal the curl between the two faces.', keys:[
    opening(R.hook),
    K(T('hook','পেঁয়াজ',2),pair,'MCU',3,11,41,{...table,...land(0.57),arc:-4}),
    K(T('hook','আক্রমণ'),'youngwoman','MCU',-3,5,38,{...face,...land(0.58),sx:0.116,push:1.032}),
  ]},
  {name:'inside', why:'Enter the purple layer and travel from the amber cluster to the teal pocket.', keys:[
    K(R.inside,'prop:layer','CU',-6,4,42,{...macro,arc:5}),
    K(T('inside','sulphur-যুক্ত'),'prop:sulphur','CU',1,1,39,{...macro,...land(0.91)}),
    K(T('inside','রাসায়নিক'),'prop:row','CU',5,3,41,{...macro,...land(0.82),arc:-3}),
    K(T('inside','enzyme'),'prop:enzyme','CU',-4,1,40,{...macro,...land(1.31),arc:2}),
  ]},
  {name:'apart', why:'Reveal the partition, then put both impacts on the same centre line.', keys:[
    K(R.apart,'prop:enzyme','MCU',4,-3,41,macro),
    K(T('apart','ওরা'),'prop:wall','CU',-2,1,40,{...macro,...land(0.85)}),
    K(T('apart','কোষে'),'prop:trapped','MCU',3,3,38,{...macro,...land(0.68),arc:-4}),
  ]},
  {name:'split', why:'Follow the shadow down to the crack and creep into the first contact.', keys:[
    K(R.split,'prop:seam','CU',-4,4,42,{...macro,sy:0.195}),
    K(T('split','ফাটে'),'prop:break','CU',2,1,39,{...macro,...land(0.94),arc:4}),
    K(T('split','মিশে'),'prop:joined','MCU',-4,0,36,{...macro,...land(1.07)}),
  ]},
  {name:'chain', why:'Each new pair takes the ripple higher until it leaves the open edge.', keys:[
    K(R.chain,'prop:joined','MS',1,2,41,macro),
    K(T('chain','chain'),'prop:link1','MCU',-3,0,40,{...macro,...land(0.59)}),
    K(T('chain','reaction'),'prop:link2','MCU',2,-1,39,{...macro,...land(0.69)}),
    K(T('chain','তৈরি'),'prop:link3','MCU',-3,1,39,{...macro,...land(0.82)}),
    K(T('chain','উদ্বায়ী'),'prop:edge','MCU',0,0,40,{...macro,...land(0.61),sy:0.082}),
  ]},
  {name:'vapor', why:'Match the rising tip over the rings. The name falls across the plain board.', keys:[
    K(R.vapor,'prop:onion','MCU',-5,5,36,{...macro,sy:0.217,dof:20,arc:1,push:1.007}),
    K(T('vapor','syn-propanethial-S-oxide'),'prop:spiral','MS',-1,3,36,
      {...macro,move:'arc',lead:0.29,dur:1.32,sy:0.259,dof:21,push:1.009}),
    K(R.sting,'prop:bent','MCU',3,1,37,{...macro,...land(1.08),sy:0.182,dof:20}),
  ]},
  {name:'sting', why:'Pick up the curl moving right and close on the whole face at contact.', keys:[
    K(R.sting,pair,'CU',2,6,38,{...table,arc:-2}),
    K(T('sting','চোখে'),'youngwoman','MCU',-4,3,39,{...face,...land(1.03),sx:0.108,push:1.043}),
    K(T('sting','বিপদ'),'youngwoman','CU',1,2,37,{...face,...land(0.68)}),
  ]},
  {name:'rinse', why:'Keep both eyes in the frame as the tear gathers, rolls and catches the reflection.', keys:[
    K(R.rinse,'youngwoman','MCU',5,3,38,{...face,arc:-5,push:1.041}),
    K(T('rinse','ঝরাতে'),'youngwoman','CU',-3,2,37,{...face,...land(1.04),arc:3,push:0.981}),
    K(T('rinse','বিজ্ঞানীরা'),'youngwoman','CU',2,0,34,
      {...face,move:'arc',lead:0.36,dur:0.95,sy:-0.015,arc:-5,push:0.999}),
  ]},
  {name:'defense', why:'Open the reflected bulb into a garden. Follow the beetle in, then out.', keys:[
    K(R.defense,'prop:nick','MCU',-3,4,40,{...macro,sy:0.127,arc:5}),
    K(T('defense','বাঁচানোর'),'prop:sprout','MCU',3,2,40,{...macro,...land(0.86)}),
    K(T('defense','পোকা'),'prop:visitor','CU',-3,3,42,{...macro,...land(0.84),sx:0.036}),
    K(T('defense','খেতে'),'prop:feelers','MCU',2,1,40,{...macro,...land(0.94),arc:-2}),
    K(T('defense','আসে'),'prop:visitor','MCU',-1,4,42,
      {...macro,move:'arc',lead:0.29,dur:0.69,sy:0.17}),
  ]},
  {name:'chill', why:'Track the bulb in her palm, pull back to the open door, and settle on the blue shelf.', keys:[
    K(R.chill,'prop:held','MCU',-3,6,40,{...macro,sy:0.16,push:0.99,arc:4}),
    K(T('chill','আগে'),'prop:carry','MCU',3,8,39,{...macro,...land(1.37),sy:0.196,arc:-3}),
    K(T('chill','fridge-এ'),'prop:fridge','MCU',6,7,43,{...macro,...land(1.05),sy:0.181,push:1.013}),
    K(T('chill','রাখুন'),'prop:shelf','MS',0,5,40,
      {...macro,move:'arc',lead:0.08,dur:0.56,sy:0.248,push:1.006}),
  ]},
  {name:'slice', why:'Follow the glint from the short cold curl to intact cells in the second cut.', keys:[
    K(R.slice,'prop:cold','MCU',-5,8,37,{...macro,arc:4,sy:0.17}),
    K(T('slice','ধারালো'),'prop:steel','CU',2,5,41,{...macro,...land(0.71),arc:2}),
    K(T('slice','করুন'),'prop:cut','MCU',7,7,38,{...macro,...land(0.85),arc:-3}),
    K(T('slice','ভাঙবে'),'prop:intact','CU',1,3,34,{...macro,...land(0.8),dof:5,sy:0.125}),
  ]},
  {name:'recall', why:'Repeat the first composition, then hold the look back at the onion.', keys:[
    opening(R.recall),
    K(T('recall','চোখ'),'youngwoman','MCU',1,4,39,{...face,...land(0.84),sx:0.11,push:1.038}),
    K(T('recall','রাখবেন'),'youngwoman','CU',-3,3,37,{...face,...land(0.56),arc:3}),
  ]},
  {name:'surrender', why:'Her smile gives away the joke. Make room for the towel and its loose hem.', keys:[
    K(R.surrender,'youngwoman','CU',3,4,39,{...face,arc:-5}),
    K(T('surrender','আপনি',2),['youngwoman','prop:onion','prop:cloth'],'MCU',-1,6,43,
      {...land(0.82),arc:4,push:1.017,sy:0.171,dof:12}),
    K(T('surrender','হারছেন'),['youngwoman','prop:cloth'],'CU',3,3,40,
      {...land(0.76),arc:-3,push:1.009,sy:0.18,dof:14}),
  ]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
