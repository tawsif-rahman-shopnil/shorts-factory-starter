import {K,type Setup,type Take,type Props,type Kick,type Flash,type Whip} from '../../engine/camera/takes_api';
import {T,type V3} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {blockX,blockY,crackX,crackY,datum,modelX,spillway,type Beat} from './layout';

// The box depths include the near glass, force arrows and the return of
// the gunwale. All heights except for the tabletop are relative to water.
const box=(x:number,y:number,z:number,rx:number,ry:number,rz:number):[V3,V3]=>
  [[x,datum+y,z],[rx,ry,rz]];
const page=(x:number,z:number,rx:number,rz:number)=>box(x,0.202,z,rx,0.211,rz);
const tank=(x:number,y:number,rx:number,ry:number)=>box(x,y,0.23,rx,ry,0.653);
const cut=(x:number,y:number,rx:number,ry:number)=>box(x,y,0.061,rx,ry,0.266);
const boat=box(0.058,1.25,0.04,3.017,1.326,1.065);
const band=box(0.931,0.241,0.846,0.931,0.201,0.174);
const open=cut(0,-0.142,1.923,1.139);
export const PROPS:Props={
  iron:box(-1.021,0.727,-0.115,0.683,0.253,0.369),
  edge:box(-0.026,0.682,0,0.684,0.383,0.301),
  impact:box(0.361,0.281,0,0.724,0.76,0.26),
  submerged:box(0.451,-1.042,0,0.67,0.857,0.279),
  reflection:box(0.4,-0.097,0,1.031,0.488,0.306),
  water:box(1.54,0.068,1.632,1.034,0.109,0.861),
  boat, band, surge:box(0.583,0.813,0.224,2.644,1.168,0.867),
  ink:page(-1.064,0.986,0.643,0.529),
  unfurl:page(-0.351,0.943,1.008,0.929),
  border:page(1.496,0.164,0.929,1.314),
  laurel:page(1.368,-2.114,1.014,0.859),
  signature:page(0,-1.759,1.879,0.767),
  basin:page(0,0.02,1.678,1.204),
  thread:tank(blockX,0.226,1.744,1.334),
  contact:tank(blockX,0.026,0.906,1.018),
  pouring:tank(1.281,-0.904,1.182,1.483),
  catch:tank(spillway,-1.539,0.828,0.996),
  block:tank(blockX,blockY,0.698,0.794),
  lift:tank(blockX,-1.221,0.932,1.083),
  collected:tank(1.749,-1.598,1.072,0.794),
  pair:tank(0.604,-1.194,2.426,1.165),
  cap:box(0.195,0.574,0.489,0.219,0.214,0.113),
  shank:tank(0.181,0.474,0.511,0.561),
  lip:tank(0.674,-0.038,0.868,0.717),
  bead:box(1.543,-0.12,0.33,0.556,0.658,0.188),
  droplet:box(spillway,-1.813,0.324,0.714,0.553,0.217),
  tiny:tank(0.062,-0.611,0.564,0.607),
  unequal:tank(0.079,-0.939,0.736,0.77),
  point:tank(-0.021,-1.851,0.583,0.519),
  stem:box(2.468,0.491,0.209,0.647,0.457,0.563),
  fore:box(1.71,0.655,0.13,1.683,0.674,0.914),
  hold:box(1.412,0.798,0.024,1.464,0.825,0.984),
  rim:cut(1.439,0.512,0.699,0.656),open,
  curl:cut(0,-0.099,1.216,0.641),
  near:cut(-1.183,0.155,0.976,1.021),
  keel:cut(0,-0.694,1.467,0.671),
  far:cut(1.199,-0.089,0.99,1.107),
  model:tank(modelX,0.759,1.64,1.163),
  immersed:tank(modelX+0.213,0.022,1.789,1.304),
  cascade:tank(1.064,-0.862,1.437,1.49),
  level:tank(spillway,-1.246,0.982,0.877),
  balance:tank(modelX,-0.611,1.639,1.567),
  grain:page(-0.744,-0.04,0.611,0.764),
  ironwork:page(-0.617,0.058,0.868,0.93),
  comparison:page(0,0.036,1.811,1.457),
  flank:cut(1.223,0.186,1.052,1.066),
  below:cut(1.362,-0.226,0.657,0.696),
  hole:cut(crackX-0.095,crackY,0.437,0.389),
  stream:cut(0.878,-0.503,1.067,0.718),
  flooded:cut(0,-0.397,2.025,1.651),
  going:cut(0,-1.218,2.152,1.771),
  gone:cut(0,-2.524,2.013,1.689),
};
const w=(b:Beat,word:string,n=1)=>T(b,word,n);
const move=(dur:number,lead=dur):Partial<Setup>=>({move:'arc',lead,dur});
const wide={sy:0.111,push:1.016,dof:6};
const detail={sy:0.173,push:1.032,dof:5};
const level={sy:0.164,push:1.013,dof:4,arc:0};
const overhead={sy:0.133,push:1.021,dof:4,arc:1};
// The name and bow reveals start about three frames after the cut.
// Let the word-timed move ease in without a separate opening push or arc.
const revealStart:Partial<Setup>={settle:[0,0.4],push:1,arc:0};
const match={...revealStart,push:1.01,sy:0.137,dof:4};
export const TAKES:Take[]=[
  {name:'drop',why:'Roll along the grain, follow the point below the pier and return to the ring.',keys:[
    K(R.drop,'prop:iron','CU',-12,13,36,{...wide,arc:7}),
    K(w('drop','জলে'),'prop:edge','MCU',3,5,36,{...wide,...move(1.23,1.146),arc:3}),
    K(w('drop','ডুবে'),'prop:impact','MCU',2,1,38,{...detail,...move(0.595,0.525),arc:-2}),
    K(w('drop','যাবে'),'prop:submerged','MCU',0,-3,38,{...detail,...move(0.605,0.218),arc:2}),
    K(w('drop','আর'),'prop:reflection','CU',1,3,38,{...wide,...move(1.17,0.026),arc:4}),
  ]},
  {name:'ship',why:'The bow reflection gives way to the whole freighter and then its orange stripe.',keys:[
    K(R.ship,'prop:water','MCU',13,27,38,{...wide,arc:4}),
    K(w('ship','জাহাজ'),'prop:boat','CU',21,10,39,{...wide,...move(1.223),arc:-9}),
    K(w('ship','ভাসে'),'prop:surge','MCU',12,9,38,{...wide,...move(1.031,0.84),arc:3}),
    K(w('ship','কীভাবে'),'prop:band','MCU',5,10,34,{...detail,...move(1.244,0.418),arc:-4,push:1.064}),
  ]},
  {name:'scroll',why:'Match the blue line and follow the rolling spindle to the meander.',keys:[
    K(R.scroll,'prop:ink','CU',-2,86,35,{...overhead,arc:2}),
    K(w('scroll','প্রায়'),'prop:unfurl','MCU',0,86,35,{...overhead,...move(1.27,0.83)}),
    K(w('scroll','আগে'),'prop:border','MCU',3,82,36,{...overhead,...move(1.23,1.07),arc:-2}),
  ]},
  {name:'name',why:'Follow the border across the heading, then look down to the drawn tank.',keys:[
    K(R.name,'prop:laurel','MCU',-2,85,36,{...overhead,...revealStart}),
    K(w('name','Archimedes'),'prop:signature','CU',0,87,36,{...overhead,...move(1.161),arc:0}),
    K(w('name','Archimedes')+1.986,'prop:basin','CU',1,86,36,{...overhead,...move(1.304),arc:-1}),
  ]},
  {name:'spill',why:'Follow the thread through the surface and around the spillway to the cup.',keys:[
    K(R.spill,'prop:thread','MCU',-6,6,38,{...wide,arc:4}),
    K(w('spill','নামলে'),'prop:contact','MCU',1,3,36,{...detail,...move(1.2),arc:2}),
    K(w('spill','সরিয়ে'),'prop:pouring','MCU',4,4,38,{...wide,...move(1.37),arc:2,sy:0.222}),
    K(w('spill','দেয়'),'prop:catch','MS',3,5,36,{...detail,...move(0.94,0.209),arc:2,sy:0.252}),
  ]},
  {name:'lift',why:'See the space beneath the block, follow the lift, then swing to the cup.',keys:[
    K(R.lift,'prop:block','MCU',-7,-8,36,{...detail,arc:3}),
    K(w('lift','ওপরের'),'prop:lift','MS',-4,-3,36,{...detail,...move(0.975,0.613),sy:0.232,arc:5}),
    K(w('lift','ঠিক'),'prop:collected','MCU',5,4,37,{...detail,...move(1.16,0.779),arc:-3,move:'pullpush',bump:0.32}),
  ]},
  {name:'measure',why:'See only the collected water and its weight, then read both forces at once.',keys:[
    K(R.measure,'prop:collected','MCU',0,0,36,{...level}),
    K(w('measure','সমান'),'prop:pair','MCU',0,0,37,{...level,...move(1.16),push:1.064}),
  ]},
  {name:'solid',why:'Turn from the round end to the point, then catch the small bead leaving the lip.',keys:[
    K(R.solid,'prop:cap','MCU',-1,1,34,{...detail,arc:2}),
    K(w('solid','নিরেট'),'prop:shank','MCU',3,1,34,{...detail,...move(1.054),arc:-3}),
    K(w('solid','খুব'),'prop:lip','MCU',-2,3,35,{...detail,...move(0.769,0.725),arc:3}),
    K(w('solid','সামান্য'),'prop:bead','MS',2,2,34,{...detail,...move(0.818,0.145),arc:3,sy:0.18}),
    K(w('solid','সরায়'),'prop:droplet','MCU',1,4,34,{...detail,...move(0.71,0.131),arc:2,sy:0.202}),
  ]},
  {name:'sink',why:'Compare the short lift to the weight and tilt down with the point.',keys:[
    K(R.sink,'prop:tiny','MCU',-4,-2,36,{...detail,arc:3}),
    K(w('sink','বেশি'),'prop:unequal','MS',0,0,36,{...level,...move(0.786),sy:0.252}),
    K(w('sink','ডোবে'),'prop:point','MCU',1,2,35,{...detail,...move(1.209,0.367),arc:3}),
  ]},

  {name:'bow',why:'Match the point to the stem and crane over the lip of the hold.',keys:[
    K(R.bow,'prop:stem','MS',34,11,35,{...detail,...revealStart}),
    K(w('bow','জাহাজ'),'prop:fore','MS',35,16,38,{...wide,...move(1.132,0.232),arc:5,sy:0.181}),
    K(w('bow','নয়'),'prop:hold','MS',56,41,39,{...wide,...move(1.25),arc:-7,crane:6}),
  ]},
  {name:'air',why:'Widen from the orange rim to the empty cavity. Let the single curl cross it.',keys:[
    K(R.air,'prop:rim','MCU',13,6,37,{...detail,arc:-4}),
    K(w('air','ফাঁপা'),'prop:open','CU',1,2,38,{...wide,...move(1.255),arc:-3}),
    K(w('air','বাতাসে'),'prop:curl','MCU',-3,2,36,{...detail,...move(1.236,0.532),arc:5}),
  ]},
  {name:'bowl',why:'Follow the thin wall from one rim to the opposite rim. Show the entire bowl.',keys:[
    K(R.bowl,'prop:near','MCU',0,0,36,{...level}),
    K(w('bowl','আছে'),'prop:keel','CU',0,0,36,{...level,...move(0.675,0.707)}),
    K(w('bowl','একটা'),'prop:far','MCU',0,0,36,{...level,...move(0.521,0.326)}),
    K(w('bowl','বাটির'),'prop:open','CU',0,0,36,{...level,...move(0.817,0.591),push:1.029}),
  ]},
  {name:'volume',why:'Lower the striped model and trace the large flow into the same catch cup.',keys:[
    K(R.volume,'prop:model','CU',-4,5,38,{...wide,arc:4}),
    K(w('volume','নামলে'),'prop:immersed','MCU',1,4,38,{...wide,...move(1.105,0.53),arc:2}),
    K(w('volume','পাহাড়ের'),'prop:cascade','MCU',6,5,38,{...wide,...move(1.128,0.817),arc:-3,sy:0.208}),
    K(w('volume','বিপুল'),'prop:catch','MS',4,4,36,{...detail,...move(0.886,0.47),arc:2,sy:0.24}),
    K(w('volume','জল'),'prop:level','MCU',3,5,36,{...detail,...move(0.865,0.643),arc:-3}),
  ]},
  {name:'balance',why:'Travel back from the reading to the floating model and hold both arrows level.',keys:[
    K(R.balance,'prop:level','MCU',-3,2,36,{...detail,arc:3}),
    K(w('balance','জাহাজের'),'prop:balance','CU',0,0,37,{...level,...move(1.571),move:'pullpush',bump:0.34,push:1.036,sy:0.21}),
  ]},
  {name:'afloat',why:'Match the height of the stripe and back away as ripples pass the steady bow.',keys:[
    K(R.afloat,'prop:band','MCU',4,9,35,{...match,arc:2}),
    K(w('afloat','ভেসে'),'prop:boat','CU',18,11,38,{...wide,...move(1.321),arc:9,push:1.018}),
  ]},
  {name:'shape',why:'Same hatch on both pieces of iron, different outlines on the reveal.',keys:[
    K(R.shape,'prop:grain','MCU',-5,84,34,{...overhead,arc:4}),
    K(w('shape','লোহায়'),'prop:ironwork','MCU',-1,86,35,{...overhead,...move(1.282),arc:1}),
    K(w('shape','আকারে'),'prop:comparison','CU',0,87,37,{...overhead,...move(0.963),arc:1}),
  ]},
  {name:'hole',why:'Go down the stripe to the break below water and stay with the swelling bead.',keys:[
    K(R.hole,'prop:flank','MCU',6,3,37,{...wide,arc:-3}),
    K(w('hole','জাহাজের'),'prop:below','MCU',2,1,36,{...detail,...move(0.821),arc:-2}),
    K(w('hole','ফুটো'),'prop:hole','MS',0,0,34,{...detail,...move(0.843,0.702),arc:-4,push:1.056}),
  ]},
  {name:'flood',why:'Follow the rush, rise with the escaping air and descend with the keel past the opening ring.',keys:[
    K(R.flood,'prop:stream','MCU',-3,1,36,{...detail,arc:2}),
    K(w('flood','জায়গা'),'prop:flooded','MCU',2,2,38,{...wide,...move(1.151,0.995),arc:-3}),
    K(w('flood','পেরেক'),'prop:going','MCU',0,1,38,{...wide,...move(1.214),arc:1}),
    K(w('flood','যায়'),'prop:gone','MCU',1,-2,38,{...wide,...move(1.108,0.633),arc:-3,push:1.032}),
  ]},
];
export const KICKS:Kick[]=[];
export const WHIPS:Whip[]=[];
export const FLASHES:Flash[]=[];
