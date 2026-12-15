import {K, type Props, type Setup, type Take, type Kick, type Whip, type Flash} from '../../engine/camera/takes_api';
import {T, type V3} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {board, deck, field, gauge, glass, paper, rowPitch, track, tyre, yoke, type Beat} from './layout';

const box = (p: V3, x: number, y: number, z: number): [V3,V3] => [p,[x,y,z]];
const card = (x: number, y: number, w: number, h: number) => box([board+x,paper+y,0.008],w,h,0.043);
const table = (x: number, y: number, w: number, h: number, depth: number, z = 0) =>
  box([field+x,deck+y,z],w,h,depth);

export const PROPS: Props = {
  glass: box(glass,0.309,0.289,0.033),
  pane: box(glass,0.167,0.235,0.045),
  indicator: box(gauge,0.257,0.252,0.026),
  bezel: box(gauge,0.342,0.321,0.056),
  cross: box(gauge,0.195,0.201,0.026),
  scale: box([gauge[0],gauge[1]+0.065,gauge[2]],0.118,0.14,0.019),
  grip: box(yoke,0.125,0.128,0.06),
  gear: box([0,0.78,track],0.723,0.651,0.197),
  contact: box([0,0.416,track],0.434,0.439,0.19),
  hub: box([0,tyre,track+0.139],0.206,0.205,0.024),
  badge: box([board,paper+0.568,0.089],0.438,0.411,0.028),
  plaque: box([board,paper+0.03,0.042],0.865,0.998,0.063),
  names: box([board,paper-0.232,0.038],0.752,0.687,0.065),

  transmitters: table(0.086,0.261,0.261,0.265,1.249),
  approach: table(-2.147,1.068,2.457,1.182,1.555),
  noses: table(-1.798,1.394,0.944,0.558,1.413),
  offset: table(-2.73,0.819,2.31,0.918,1.81,-0.209),
  centre: table(-2.18,0.764,2.13,0.845,1.716),
  ticks: table(-1.59,0.611,1.858,0.815,1.75),
  profile: table(-2.21,1.228,2.97,1.386,1.09),
  descent: table(-1.995,1.026,2.5,1.023,1.438),
  height: table(-1.213,0.976,2.074,0.976,1.438),

  rim: card(0,0.659,0.152,0.089),
  pair: card(0,0.038,0.793,0.794),
  lit: card(0,-0.116,0.753,0.693),
  airborne: box([0.41,2.95,0],5.226,1.87,4.358),
  settle: box([0.4,1.894,0],5.209,1.892,4.277),
  behind: box([0.35,1.506,0],5.264,1.636,4.364),
  tail: box([-3.29,2.454,0],2.143,1.505,1.997),
  taxi: box([0.64,1.76,0],5.224,1.76,5.212),
  list: card(0,0,0.879,1.055),
  planeRow: card(-0.033,rowPitch,0.685,0.29),
  fieldRow: card(-0.033,0,0.685,0.304),
  pilotRow: card(-0.033,-rowPitch,0.685,0.292),
  icon: card(-0.246,rowPitch,0.451,0.237),
  landing: table(-0.04,0.707,1.634,0.707,1.438),
  landed: table(0.732,0.398,1.543,0.398,1.438),
  trail: table(-0.62,0.677,3.447,0.827,1.572),
  ladder: table(-1.96,1.374,5.55,1.374,2.34),
};

const w = (beat: Beat, word: string) => T(beat,word);
const move = (dur: number, lead = dur): Partial<Setup> => ({move:'arc',dur,lead});
const print = {sy:0.128, dof:6, push:1.017};
const macro = {sy:0.164, dof:7, push:1.022};
const wide = {sy:0.15, dof:5, push:1.012};
const pilotView = {sy:0.133, dof:6, push:1.015};

export const TAKES: Take[] = [
  {name:'fog', why:'Pull off the opaque pane to the searching profile. Follow the glance down.', keys:[
    K(R.fog,'prop:glass','MCU',-3,2,38,{...wide,arc:2,sy:0.236}),
    K(w('fog','Pilot'),['gramin4','prop:pane'],'MCU',-7,4,39,{...pilotView,...move(0.86),arc:4}),
    K(w('fog','না'),['gramin4','prop:indicator'],'CU',6,3,36,{...pilotView,...move(0.93),arc:3}),
  ]},
  {name:'wheels', why:'Keep the near strut in view through compression. Match its spinning hub to the badge.', keys:[
    K(R.wheels,'prop:gear','MCU',-12,5,40,{...wide,arc:5}),
    K(w('wheels','নেমে'),'prop:contact','CU',-5,6,35,{...macro,...move(0.82),arc:3}),
    K(w('wheels','কীভাবে'),'prop:hub','CU',-2,2,33,{...macro,...move(1.07,0.19),arc:3}),
  ]},
  {name:'ils', why:'Keep the badge round on the cut, then reveal the three engraved lines.', keys:[
    K(R.ils,'prop:badge','CU',1,1,33,{...macro,arc:2,settle:[0,0.4]}),
    K(w('ils','Instrument'),'prop:plaque','CU',-5,4,37,{...print,...move(0.77),arc:5}),
    K(w('ils','System'),'prop:names','CU',3,1,34,{...print,...move(1.14),arc:2}),
  ]},
  {name:'beams', why:'Rise above the transmitters with both traces and land on the nose.', keys:[
    K(R.beams,'prop:transmitters','MCU',83,13,39,{...wide,arc:-3,sy:0.03}),
    K(w('beams','দুটো'),'prop:approach','MS',79,23,39,{...wide,...move(1.27,0.37),arc:4,sy:0.217}),
    K(w('beams','হয়'),'prop:noses','MCU',82,17,35,{...wide,...move(0.94),arc:2,sy:0.233}),
  ]},
  {name:'centre', why:'From overhead, the stripe runs up the frame and port is screen left.', keys:[
    K(R.centre,'prop:offset','CU',-93,81,36,{...wide,arc:2}),
    K(w('centre','মাঝ'),'prop:centre','CU',-90,87,34,{...wide,...move(1.34),arc:0}),
    K(w('centre','বাঁয়ে'),'prop:ticks','CU',-90,86,34,{...wide,...move(1.04),arc:1,push:1.008}),
  ]},
  {name:'slope', why:'Turn ninety degrees to see descent and keep the threshold in shot.', keys:[
    K(R.slope,'prop:profile','CU',-7,11,36,{...wide,arc:4}),
    K(w('slope','ঢালে'),'prop:descent','CU',2,8,33,{...wide,...move(1.1),arc:3}),
    K(w('slope','উঁচুতে'),'prop:height','CU',4,6,32,{...wide,...move(1.07),arc:-4,push:1.02}),
  ]},
  {name:'dial', why:'Square up as the bars centre, then look up the steps along the scale.', keys:[
    K(R.dial,'prop:bezel','MCU',4,6,36,{...macro,arc:-2}),
    K(w('dial','এই'),'prop:indicator','CU',0,0,35,{...macro,...move(1.03),arc:0}),
    K(w('dial','দেখায়'),'prop:cross','CU',0,0,34,{...macro,...move(0.68),arc:0}),
    K(w('dial','সিঁড়ি'),'prop:scale','MCU',1,-35,32,{...macro,...move(1.32),arc:2,crane:-4}),
  ]},
  {name:'autoland', why:'Match the amber bar to the card rim and reveal the linked pair.', keys:[
    K(R.autoland,'prop:rim','MCU',-1,-28,32,{...macro,arc:3,crane:6}),
    K(w('autoland','অনেক'),'prop:pair','CU',-8,5,37,{...print,...move(1.18),arc:5}),
    K(w('autoland','autoland'),'prop:lit','CU',1,2,34,{...print,...move(0.89),arc:3}),
  ]},
  {name:'rollout', why:'Stay on the descending main gear, then settle directly behind the red fin.', keys:[
    K(R.rollout,'prop:airborne','MS',-63,6,36,{...wide,arc:-4}),
    K(w('rollout','ছোঁয়'),'prop:settle','MS',-73,7,36,{...wide,...move(1.71),arc:-3,push:1.032}),
    K(w('rollout','সোজা'),'prop:behind','MCU',-90,9,34,{...wide,...move(1.29),arc:0,crane:1}),
  ]},
  {name:'watch', why:'Hold the scan, then open out to the waiting hands and yoke.', keys:[
    K(R.watch,['gramin4','prop:indicator'],'MCU',-8,4,38,{...pilotView,arc:4}),
    K(w('watch','নজর'),'gramin4','MCU',-3,3,37,{...move(0.88),arc:4,sy:0.024,sx:-0.118,dof:9,push:1.018}),
    K(w('watch','দরকার'),['gramin4','prop:grip','prop:indicator'],'CU',5,5,36,{...pilotView,...move(0.83),arc:5}),
  ]},
  {name:'delhi', why:'The terminal name sits just above the fin. Follow the plane past the lamps.', keys:[
    K(R.delhi,'prop:tail','MCU',0,4,33,{...wide,arc:7,dof:3,push:0.979}),
    K(w('delhi','শীতের'),'prop:taxi','MCU',-8,7,36,{...wide,...move(1.08),arc:6}),
    K(w('delhi','flight'),'prop:taxi','MCU',6,5,35,{...wide,...move(1.13),arc:4,push:1.025}),
  ]},
  {name:'three', why:'Descend the one checklist in the order the narrator names its symbols.', keys:[
    K(R.three,'prop:list','MCU',-10,6,37,{...print,arc:3}),
    K(w('three','plane'),'prop:planeRow','CU',-6,3,34,{...print,...move(0.72),arc:2}),
    K(w('three','airport'),'prop:fieldRow','CU',-3,1,34,{...print,...move(0.72),arc:4}),
    K(w('three','pilot'),'prop:pilotRow','CU',3,1,34,{...print,...move(0.92),arc:3}),
  ]},
  {name:'certification', why:'Show all three seals together, then return to the jet silhouette.', keys:[
    K(R.certification,'prop:list','MCU',0,0,35,{...print,arc:0,push:1.024}),
    K(w('certification','certification'),'prop:list','CU',0,0,35,{...print,...move(0.87),arc:0,push:1.008}),
    K(w('certification','বার'),'prop:icon','CU',2,2,32,{...macro,...move(0.77),arc:1}),
  ]},
  {name:'ladder', why:'Match the card jet above the wide caption. Pull back up the approach into the mist.', keys:[
    K(R.ladder,'prop:landing','CU',3,6,33,{...macro,arc:4,push:1.011}),
    K(w('ladder','নামবেন'),'prop:landed','MCU',12,9,34,{...macro,...move(0.77),arc:6}),
    K(w('ladder','পথ'),'prop:trail','MS',75,20,37,{...wide,...move(1.59,1.29),arc:5}),
    K(w('ladder','সিঁড়ি'),'prop:ladder','MS',89,19,38,{...wide,...move(1.62),arc:1,crane:0.7,sy:0.275}),
  ]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
