import {K, type Props, type Take, type Setup, type Kick, type Flash, type Whip} from '../../engine/camera/takes_api';
import {FPS, S} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {teacher} from './stage';
import {BOOK, PALETTE, PORT, FOLDER, MARK, FLANK, PERCH_Y, SKIN, ROW, w, pitch, type Beat} from './layout';

const section=(x:number,y:number,rx:number,ry:number): Props[string] =>
  [[SKIN+x,ROW+y,0.013],[rx,ry,0.086]];
const table=(x:number,y:number,z:number,rx:number,rz:number): Props[string] =>
  [[x,y,z],[rx,0.048,rz]];
const crystal=-pitch(0.55)/2;
export const PROPS: Props = {
  perch:[[0,PERCH_Y+0.574,-0.008],[0.626,0.287,0.088]],
  glance:[[0.177,PERCH_Y+0.619,0],[0.423,0.229,0.075]],
  shoulder:[[0.016,FLANK+0.025,0.018],[0.189,0.154,0.058]],
  lens:[[MARK,FLANK,0.018],[0.156,0.15,0.041]],
  resting:[[MARK,FLANK-0.03,0.018],[0.166,0.16,0.041]],
  flank:[[0.012,FLANK+0.06,0.012],[0.183,0.146,0.045]],
  stripe:[[0.025,FLANK+0.033,0.012],[0.166,0.115,0.044]],
  beam:[[0.017,PERCH_Y+0.671,0.02],[0.588,0.284,0.06]],
  rayTip:[[0.508,PERCH_Y+0.571,0.034],[0.37,0.198,0.066]],
  pages:table(BOOK,0.948,0,0.468,0.334),
  question:table(BOOK+0.213,0.95,-0.105,0.214,0.149),
  drawing:table(BOOK+0.214,0.95,0.007,0.209,0.123),
  pouches:table(BOOK+0.213,0.95,0.057,0.19,0.112),
  dabs:table(PALETTE-0.014,0.957,-0.057,0.174,0.118),
  mixing:table(PALETTE-0.025,0.958,0.03,0.19,0.12),
  palette:table(PALETTE+0.074,0.96,-0.016,0.345,0.242),
  research:table(FOLDER,0.69,0,0.31,0.289),
  year:table(FOLDER,0.69,-0.105,0.216,0.083),
  stamp:table(FOLDER,0.69,0.08,0.235,0.083),
  scope:[[PORT,0.953,-0.231],[0.225,0.284,0.125]],
  port:[[PORT+0.042,0.958,-0.165],[0.225,0.194,0.048]],
  deep:section(0,0.18,0.411,0.38), band:section(-0.025,0.075,0.334,0.161),
  few:section(crystal,0,0.302,0.19), one:section(crystal,0,0.135,0.116),
  network:section(0,-0.075,0.771,0.344),
  incoming:section(-0.29,0.414,0.417,0.394), hit:section(crystal,0.197,0.349,0.234),
  path:section(-0.035,0.389,0.605,0.401), pair:section(0,0.04,0.314,0.154),
  close:section(0,0.027,0.234,0.133), blue:section(-0.06,0.146,0.285,0.216),
  yellow:section(0.071,0.264,0.336,0.242), surface:section(0.095,0.387,0.436,0.294),
  relaxed:section(0,0.257,0.486,0.41), pulled:section(0,0.041,0.391,0.213),
  spectrum:section(0.022,0.35,0.556,0.418),
};

// The solver takes voice seconds. Use the same rounded word frames as the puppets.
// Lead by the whole move, so each camera arrives on the word.
const on=(beat:Beat,word:string)=>w(beat,word)/FPS;
const travel=(frames:number,move:Setup['move']='arc'):Partial<Setup> =>
  ({lead:frames/FPS,dur:frames/FPS,move});
export const TAKES: Take[] = [
  {name:'hook',why:'Start on the coil and push along the glance to the changing stripe and fixed green leaf.',keys:[
    K(R.hook,'prop:perch','CU',-7,4,36,{sy:0.154,push:1.031,arc:6}),
    K(on('hook','ঠিক'),'prop:glance','CU',4,2,34,{...travel(34),sy:0.139,push:1.017,arc:3})]},
  {name:'crystals',why:'Enter the marked patch, leaving the red skin visible around the lens.',keys:[
    K(R.crystals,'prop:glance','CU',5,3,35,{sy:0.135,push:1.037,arc:-4}),
    K(on('crystals','না'),'prop:shoulder','CU',-3,2,33,{...travel(34),sy:0.126,push:1.012,arc:-2}),
    K(w('crystals','বদলায়',2)/FPS,'prop:lens','CU',0,1,31,{...travel(35),sy:0.118,arc:3,push:1.018})]},
  {name:'oldidea',why:'Drift across the spine, then descend from the question to the painted pouches.',keys:[
    K(R.oldidea,'prop:pages','CU',-10,68,37,{arc:8,crane:4,sy:0.168,push:1.038,dof:9}),
    K(on('oldidea','ভাবত'),'prop:question','CU',0,76,36,{...travel(32),sy:0.261,push:1.015,arc:2,dof:7}),
    K(on('oldidea','চামড়ায়'),'prop:drawing','CU',3,73,34,{...travel(46,'dolly'),sy:0.183,push:1.009,arc:2,dof:7}),
    K(on('oldidea','থলি'),'prop:pouches','CU',4,76,32,{...travel(19),sy:0.196,push:1.011,arc:-2,dof:6})]},
  {name:'palette',why:'Match the two colours and open up to the hand at the end of the stroke.',keys:[
    K(R.palette,'prop:dabs','CU',-5,73,36,{arc:5,sy:0.139,push:0.972,dof:6}),
    K(on('palette','মেশায়'),'prop:mixing','CU',2,68,37,{...travel(29),sy:0.156,push:1.006,arc:1,dof:7}),
    K(on('palette','painter-রা'),'prop:palette','CU',8,64,37,{...travel(22),sy:0.128,arc:6,crane:-4,push:0.976,dof:8})]},
  {name:'geneva',why:'Date first, then read the full place stamp on the cover.',keys:[
    // Match the rounded word frame here. The engine's default span starts a frame late.
    K(S('geneva')/FPS,'prop:research','CU',-9,69,36,{arc:5,sy:0.168,push:1.014,dof:9}),
    K(on('geneva','2015'),'prop:year','CU',-2,74,34,{...travel(26),sy:0.272,push:1.011,arc:2,dof:5}),
    K(on('geneva','Switzerland-এর'),'prop:stamp','CU',3,72,34,{...travel(33,'dolly'),sy:0.13,arc:-5,push:1.031,dof:6}),
    K(on('geneva','Geneva-র'),'prop:stamp','CU',-4,77,32,{...travel(22),sy:0.186,arc:1,push:1.009,dof:6})]},
  {name:'discovery',why:'Keep the researcher and the scope together through the turn of the wheel.',keys:[
    K(R.discovery,[teacher,'prop:scope'],'CU',8,6,38,{arc:-6,sy:0.146,push:1.013,dof:11})]},
  {name:'focus',why:'Cut on the reveal to the glass and dial, clear of the researcher’s face.',keys:[
    K(on('discovery','আসল'),'prop:port','CU',24,3,32,{sy:0.14,arc:-2,push:1.019,dof:15})]},
  {name:'layer',why:'Match the circular field to a section through the crescent.',keys:[
    K(R.layer,'prop:deep','CU',0,0,38,{arc:-4,sy:0.137,push:1.019,dof:8}),
    K(on('layer','স্তরে'),'prop:band','CU',6,3,35,{...travel(31,'dolly'),sy:0.119,push:1.031,arc:3,dof:9})]},
  {name:'lattice',why:'Study one fixed bevel before revealing the staggered rows.',keys:[
    K(R.lattice,'prop:few','CU',10,5,35,{arc:-3,sy:0.158,push:1.018,dof:6}),
    K(on('lattice','nanocrystal'),'prop:one','CU',-6,3,36,{...travel(24),sy:0.198,push:1.035,arc:-7,crane:-4,dof:6}),
    K(on('lattice','জালের'),'prop:network','CU',7,6,37,{...travel(45),sy:0.226,arc:9,push:0.966,dof:10})]},
  {name:'light',why:'Follow white light down to a facet, then back up along the return path.',keys:[
    K(R.light,'prop:incoming','CU',-7,1,36,{sy:0.189,arc:4,push:1.015,dof:8}),
    K(on('light','পড়ে'),'prop:hit','CU',-2,4,35,{...travel(24,'dolly'),sy:0.185,arc:3,push:1.018,dof:8}),
    K(on('light','আসে'),'prop:path','CU',6,2,37,{...travel(39),sy:0.114,arc:4,push:1.021,dof:9})]},
  {name:'spacing',why:'Backtrack the ray, then measure the distance between facing edges.',keys:[
    K(R.spacing,'prop:path','CU',-5,4,36,{sy:0.156,arc:6,push:1.024,dof:10}),
    K(on('spacing','নির্ভর'),'prop:pair','CU',6,3,34,{...travel(38),sy:0.162,arc:-4,push:1.017,dof:7}),
    K(on('spacing','কাছাকাছি'),'prop:close','CU',0,1,32,{...travel(35),sy:0.213,arc:-4,push:1.018,dof:7})]},
  {name:'calm',why:'The toes stay put as the back settles. Match the pair beneath the crescent.',keys:[
    K(R.calm,'prop:perch','CU',-6,4,36,{sy:0.177,arc:8,push:1.019}),
    K(on('calm','ক্রিস্টালগুলো'),'prop:glance','CU',5,1,35,{...travel(29),sy:0.145,arc:-3,push:1.014}),
    K(on('calm','কাছাকাছি'),'prop:resting','CU',-2,1,33,{...travel(23),sy:0.188,arc:-5,push:1.03})]},
  {name:'green',why:'Follow the blue return through yellow granules and see the surface turn green.',keys:[
    K(R.green,'prop:blue','CU',-9,1,34,{sy:0.165,push:1.034,arc:8,dof:8}),
    K(on('green','হলুদ'),'prop:yellow','CU',2,3,35,{...travel(33,'dolly'),sy:0.196,push:1.025,arc:5,dof:8}),
    K(on('green','সবুজ'),'prop:surface','CU',-4,5,36,{...travel(37),sy:0.204,push:1.024,arc:-5,dof:7})]},
  {name:'alert',why:'Keep both grips visible until the animal arches, then close on the flank.',keys:[
    K(R.alert,'prop:perch','CU',6,3,37,{sy:0.18,push:1.028,arc:-10}),
    K(on('alert','চামড়া'),'prop:flank','CU',-2,1,34,{...travel(31),sy:0.176,arc:6,push:1.019})]},
  {name:'stretch',why:'Flatten the curved surface and keep both ends of the widening bracket in view.',keys:[
    K(R.stretch,'prop:relaxed','CU',5,2,36,{sy:0.166,arc:-6,push:1.034,dof:9}),
    K(on('stretch','ক্রিস্টালগুলো'),'prop:close','CU',-3,0,32,{...travel(29),sy:0.203,arc:4,push:1.008,dof:7}),
    K(on('stretch','যায়'),'prop:pulled','CU',4,2,34,{...travel(30),sy:0.203,arc:4,push:0.985,dof:9})]},
  {name:'warm',why:'Stay with a single return band through yellow, orange and red.',keys:[
    K(R.warm,'prop:pulled','CU',7,2,36,{sy:0.153,arc:-3,push:1.012,dof:8}),
    K(on('warm','হলুদ'),'prop:spectrum','CU',1,2,35,{...travel(25),sy:0.16,arc:-3,push:1.012,dof:9}),
    K(on('warm','কমলা'),'prop:spectrum','CU',-6,1,33,{...travel(19),sy:0.132,arc:-2,push:1.01,dof:9}),
    K(on('warm','লাল'),'prop:surface','CU',-3,3,34,{...travel(23),sy:0.204,push:1.026,arc:6,dof:8})]},
  {name:'selection',why:'Return to the stripe and reveal the one beam leaving the flank.',keys:[
    K(R.selection,'prop:stripe','CU',-4,0,34,{sy:0.156,push:0.979,arc:3}),
    K(on('selection','না'),'prop:beam','CU',4,3,36,{...travel(40),sy:0.14,push:0.966,arc:5}),
    K(on('selection','ঠিক'),'prop:perch','CU',0,2,37,{...travel(32),sy:0.136,arc:-5,push:1.014})]},
  {name:'eye',why:'Travel right with the reflection and frame the entire cap and face on arrival.',keys:[
    K(R.eye,'prop:rayTip','CU',-4,1,36,{sy:0.32,arc:5,push:1.014}),
    K(on('eye','চোখে'),'kid','CU',4,2,36,{...travel(46,'dolly'),sx:0.024,sy:-0.072,arc:-7,push:1.028,dof:17})]},
  {name:'screen',why:'Repeat the opening silhouette. The lit scales resolve before the last frame.',keys:[
    K(R.screen,'prop:perch','CU',-8,4,36,{sy:0.156,push:1.016,arc:7}),
    K(on('screen','জীবন্ত'),'prop:perch','CU',5,2,34,{...travel(30),sy:0.116,push:1.022,arc:5})]},
];
export const KICKS: Kick[]=[];
export const WHIPS: Whip[]=[];
export const FLASHES: Flash[]=[];
