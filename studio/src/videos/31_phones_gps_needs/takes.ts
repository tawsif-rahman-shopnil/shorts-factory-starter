import {K, type Flash, type Kick, type Props, type Setup, type Take, type Whip} from '../../engine/camera/takes_api';
import {T, type V3} from '../../engine/core/clock';
import {BENCH, FACE, KNOB, PHONE, SKY} from './layout';
import {SHOT_REAL as R} from './timeline';

// Boxes describe the part of each object carrying the action. All lens moves
// between boxes are solved by the same eased, portrait-format kit camera.
const local=(origin:V3,x:number,y:number,z:number,rx:number,ry:number,rz=0.015):[V3,V3]=>
  [[origin[0]+x,origin[1]+y,origin[2]+z],[rx,ry,rz]];
const orbit=(x:number,y:number,w:number,h:number,z=0.1,depth=0.1)=>local(SKY,x,y,z,w,h,depth);
const screen=(x:number,y:number,w:number,h:number)=>local(PHONE,x,y,0.085,w,h);
const panel=(x:number,y:number,w:number,h:number)=>local(BENCH,x,y,0.19,w,h);
export const PROPS:Props={
  corner:[[0.481,0.916,8.057],[0.174,0.237,0.072]],
  map:[[0.481,0.849,8.058],[0.107,0.122,0.049]],
  banks:[[0.476,0.858,8.058],[0.099,0.089,0.052]],
  post:[FACE,[0.148,0.148,0.045]],
  home:[[0.455,0.856,8.06],[0.087,0.103,0.045]],
  lowering:[[0.488,0.732,8.06],[0.131,0.182,0.052]],
  stitch:[[0.031,0.486,8.078],[0.151,0.144,0.025]],
  marker:orbit(-0.16,-0.58,0.215,0.19),
  altitude:orbit(0.002,0.238,0.873,0.962),
  west:orbit(-0.402,1.023,0.835,0.36),
  constellation:orbit(0,1.01,0.937,0.745),
  panels:orbit(0.127,1.022,0.85,0.385),
  bay:orbit(0,0.52,0.693,0.415,0.34,0.15),
  clock:orbit(0,0.52,0.332,0.22,0.356,0.106),
  sending:orbit(-0.36,0.887,0.655,0.431),
  downlink:orbit(-0.03,0.211,0.876,0.968),
  origin:orbit(0.33,0.825,0.65,0.375),
  stamp:orbit(0.119,0.659,0.354,0.204),
  packet:orbit(0.035,0.384,0.285,0.164),
  arrival:orbit(-0.138,-0.399,0.465,0.3),
  path:orbit(0.408,0.81,0.609,0.453),
  beam:orbit(0.178,0.206,0.867,0.931),
  aerial:screen(0,0.771,0.52,0.28),
  four:screen(0,1.244,1.263,1.03),
  paths:screen(0,1.302,1.238,0.925),
  handset:screen(0,0.147,0.533,0.669),
  bars:screen(0,0.238,0.397,0.355),
  district:screen(-0.007,0.267,0.43,0.392),
  fix:screen(-0.253,0.309,0.208,0.235),
  clockBank:screen(-0.216,0.329,0.249,0.24),
  river:screen(-0.025,0.319,0.394,0.331),
  towers:screen(0.012,0.296,0.356,0.255),
  dial:panel(-0.285,1.419,0.175,0.16),
  plate:panel(0,1.365,0.599,0.396),
  scale:panel(0,1.261,0.482,0.339),
  pair:panel(0.184,1.337,0.383,0.245),
  lag:panel(-0.009,1.239,0.453,0.315),
  high:panel(-0.032,1.342,0.428,0.273),
  gain:panel(0.059,1.246,0.442,0.354),
  offsets:panel(0,1.258,0.491,0.325),
  sum:panel(0.112,1.274,0.392,0.326),
  lead:panel(0.012,1.302,0.408,0.309),
  bench:panel(0,1.141,0.757,0.624),
  adjust:[KNOB,[0.207,0.148,0.032]],
  run:panel(0,1.26,0.459,0.31),
  locked:panel(0.16,1.134,0.154,0.133),
};
const travel=(duration:number,sy=0.125,push=1.026,arc=2):Partial<Setup>=>({
  move:'arc',lead:duration,dur:duration,sy,push,arc,dof:7,
});
const start=(sy=0.125,push=1.026,arc=2):Partial<Setup>=>({sy,push,arc,dof:7});

export const TAKES:Take[]=[
  {name:'wrongcity',why:'Clock over the case. Both riverbanks stay put as the fix jumps.',keys:[
    K(R.wrongcity,'prop:corner','CU',-11.2,-6,18,{...start(-0.15,1.013,-0.4),dof:5,settle:[0.022,0.42]}),
    K(T('wrongcity','Google'),'prop:map','CU',-16,-2,15,travel(0.94,0.007,1.016,-0.72)),
    K(T('wrongcity','ভুল'),'prop:banks','CU',-17,0,14,travel(0.77,-0.026,1.014,-0.45))]},
  {name:'puzzle',why:'Back off the glass to the lifted brow and follow her glance.',keys:[
    K(R.puzzle,'prop:map','MCU',-13.7,-2,15,start(-0.045,1.009,0.35)),
    K(T('puzzle','লাগছে'),['youngwoman','prop:post'],'CU',-6.5,2,35,travel(0.68,0.231,1.018,2.6)),
    K(T('puzzle','দেখি'),['youngwoman','prop:post'],'MCU',3,-7,34,travel(0.84,0.152,1.033,-4))]},
  {name:'height',why:'Follow the measuring line from the small clock to the orbit.',keys:[
    K(R.height,'prop:marker','MCU',-6,5,35,start(-0.12,0.966,4)),
    K(T('height','20,000'),'prop:altitude','CU',5,3,38,travel(1.21,0.19,1.02,3))]},
  {name:'fleet',why:'Arc out across three tracks and close on the leading pair of wings.',keys:[
    K(R.fleet,'prop:west','CU',-14,7,38,start(0.122,1.012,3)),
    K(T('fleet','অনেকগুলো'),'prop:constellation','CU',-4,4,42,travel(0.54,0.139,1.018,3)),
    K(T('fleet','GPS'),'prop:panels','CU',8,-4,36,travel(0.66,0.134,1.018,7))]},
  {name:'atomic',why:'Pass the opening covers and land on the oscillator.',keys:[
    K(R.atomic,'prop:bay','MCU',12,7,39,start(0.147,1.046,-6)),
    K(T('atomic','atomic'),'prop:clock','CU',0,1,33,travel(1.18,0.105,1.024,-4))]},
  {name:'position',why:'Pull out for repeated transmissions and return to the departure mark.',keys:[
    K(R.position,'prop:sending','CU',-9,4,37,start(0.168,1.022,5)),
    K(T('position','বারবার'),'prop:downlink','CU',6,3,39,travel(0.9,0.182,1.017,2)),
    K(T('position','এখানে'),'prop:origin','CU',-4,2,33,travel(0.98,0.147,1.03,3))]},
  {name:'timestamp',why:'Stay on the same signal. Its time of departure stays fixed.',keys:[
    K(R.timestamp,'prop:stamp','CU',-3,0,31,start(0.101,1.019,3)),
    K(T('timestamp','সময়'),'prop:packet','CU',3,-2,30,travel(0.93,0.062,1.01,-2)),
    K(T('timestamp','সময়'),'prop:arrival','CU',-6,6,34,{...travel(1.72,0.145),lead:-0.04})]},
  {name:'receive',why:'Open to four sources above the antenna. All four paths terminate together.',keys:[
    K(R.receive,'prop:aerial','CU',8,6,38,start(-0.028,1.02,-2)),
    K(T('receive','চারটে'),'prop:four','CU',-4,2,39,travel(1.01,0.155,1.016,3)),
    K(T('receive','ধরে'),'prop:paths','CU',3,0,36,travel(0.83,0.178,1.01,-1.5))]},
  {name:'elapsed',why:'Gold departure ticks trace four durations to one blue receive line.',keys:[
    K(R.elapsed,'prop:handset','CU',-10,4,36,start(0.072,1.028,5)),
    K(T('elapsed','কত'),'prop:bars','CU',1,0,32,travel(1.07,0.112,1.019,2))]},
  {name:'fix',why:'Close in as the four measurements pin the fix beside the clock.',keys:[
    K(R.fix,'prop:district','MCU',8,4,36,start(0.095,1.039,-5)),
    K(T('fix','কোথায়'),'prop:fix','MCU',-3,1,32,travel(1.27,0.045,1.038,3))]},
  {name:'relativity',why:'Turn the blue fix into a dial. Reveal the engraved name and tilt to the scale.',keys:[
    K(R.relativity,'prop:dial','CU',-6,4,32,start(0.071,1.015,2)),
    K(T('relativity','Einstein'),'prop:plate','CU',6,1,39,travel(0.98,0.117,1.022,-3)),
    K(T('relativity','relativity'),'prop:scale','CU',-5,3,34,travel(0.93,0.11,1.03,4))]},
  {name:'motion',why:'Track the clock sliding left. Its tick trails the blue reference.',keys:[
    K(R.motion,'prop:pair','CU',7,-1,35,start(0.047,1.013,-4)),
    K(T('motion','ঘড়ি'),'prop:scale','CU',0,1,34,travel(0.85,0.11,1.015,-2)),
    K(T('motion','ধীরে'),'prop:lag','CU',-4,4,33,travel(0.72,0.106,1.016,2))]},
  {name:'gravity',why:'Two stationary clocks at different heights, then the positive offset.',keys:[
    K(R.gravity,'prop:high','MCU',-6,-4,37,start(0.073,1.022,4)),
    K(T('gravity','দ্রুত'),'prop:gain','CU',4,3,34,travel(1.13,0.115,1.023,-4))]},
  {name:'combined',why:'Join the negative and positive intervals and count one turn of the day wheel.',keys:[
    K(R.combined,'prop:offsets','MCU',5,4,37,start(0.121,1.035,-4)),
    K(T('combined','প্রতিদিন'),'prop:sum','CU',-3,1,33,travel(1.42,0.079,1.017,2))]},
  {name:'lead',why:'Read the magnified gap. Pull out as the two marks become nearly inseparable.',keys:[
    K(R.lead,'prop:scale','MCU',-5,2,33,start(0.105,1.018,2)),
    K(T('lead','microsecond'),'prop:lead','CU',1,0,32,travel(0.62,0.077,1.015,1.7)),
    K(T('lead','সামান্য'),'prop:bench','CU',9,6,39,travel(0.96,0.139,0.976,4))]},
  {name:'lightspeed',why:'Pull out for the flight and catch the arrival at the town clock.',keys:[
    K(R.lightspeed,'prop:path','CU',9,3,35,start(0.08,1.029,-3)),
    K(T('lightspeed','আলোর'),'prop:beam','CU',-4,3,40,travel(0.97,0.188,1.01,-2)),
    K(T('lightspeed','বেগে'),'prop:marker','MS',-7,9,35,{...travel(0.94,0.075),lead:-0.03})]},
  {name:'uncorrected',why:'Start at the clock. The broken ring returns before the fix begins to drift.',keys:[
    K(R.uncorrected,'prop:clockBank','CU',-4,2,32,start(0.035,1.026,3)),
    K(T('uncorrected','প্রতিদিন'),'prop:river','MCU',5,1,35,travel(1.12,0.021,1.011,1))]},
  {name:'drift',why:'Hold both landmarks as the amber trail reaches the far bank.',keys:[
    K(R.drift,'prop:district','MCU',-7,4,38,start(0.077,1.032,4)),
    K(T('drift','যেত'),'prop:towers','CU',1,0,33,travel(1.04,0.036,1.025,3))]},
  {name:'preset',why:'Follow the hand to the dial and hold until the adjustment is complete.',keys:[
    K(R.preset,['man','prop:adjust'],'CU',-8,4,34,start(0.146,1.017,-1)),
    K(T('preset','থেকেই'),'prop:adjust','CU',-15.6,4,20,travel(0.96,0.103,1.015,-1))]},
  {name:'corrected',why:'The paired ticks travel together for one day. Match the ring to the phone.',keys:[
    K(R.corrected,'prop:plate','CU',6,5,35,start(0.111,1.017,-1)),
    K(T('corrected','রেখেছেন'),'prop:run','CU',0,1,32,travel(0.87,0.112,1.021,1)),
    K(T('corrected','পরের'),'prop:locked','CU',-2,0,31,travel(0.94,0.028,1.025,1.5))]},
  {name:'pocket',why:'Pull back to her smile, follow the phone down and stay on the stitched clock.',keys:[
    K(R.pocket,'prop:home','MCU',-14,0,14,start(-0.008,1.009,-0.35)),
    K(T('pocket','রাখবেন'),['youngwoman','prop:post'],'CU',-5,3,34,travel(0.75,0.224,1.016,1)),
    K(T('pocket','পকেটে'),'prop:lowering','CU',-17,3,18,travel(0.83,-0.078,1.008,1)),
    K(T('pocket','theory'),'prop:stitch','CU',-2,1,24,{...travel(1.14,0.113,1.046,2.7),
      move:'pullpush',bump:0.68,lead:1.36})]},
];
export const KICKS:Kick[]=[];
export const WHIPS:Whip[]=[];
export const FLASHES:Flash[]=[];
