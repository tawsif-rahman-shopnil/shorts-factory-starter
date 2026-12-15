import {K, type Props, type Setup, type Take, type Flash, type Kick, type Whip} from '../../engine/camera/takes_api';
import {T, type V3} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {ac, axis, glass, height, listener, rail, result, rim, scopeX, stationsAt, type Beat} from './layout';

const box = (p: V3, x: number, y: number, z = 0.04): [V3,V3] => [p,[x,y,z]];
const section = (x: number, y: number, w: number, h: number) => box([x,height+y,0.196],w,h,0.109);
const screen = (x: number, y: number, w: number, h: number) => box([x,y,glass],w,h,0.018);
const {test, jet, vent, voice, car} = stationsAt(scopeX);
export const PROPS: Props = {
  vent: box(ac,0.352,0.136,0.104),
  band: box([listener[0],1.09,0.063],0.372,0.32,0.078),
  near: box([listener[0]+0.248,1.037,0.074],0.106,0.133,0.061),
  // Wave, pointer and lower trace share the same calibrated display.
  air: screen(test-0.08,axis-0.086,0.295,0.183),
  dense: screen(test-0.06,axis-0.084,0.205,0.17),
  loose: screen(test+0.126,axis-0.076,0.22,0.165),
  approach: screen(test-0.105,axis,0.258,0.125),
  cycle: screen(test-0.042,axis,0.175,0.122),
  high: screen(test,axis+0.036,0.13,0.101),
  mirror: screen(test,axis,0.194,0.13),
  compare: screen(test,axis-0.073,0.245,0.193),
  add: screen(test-0.15,axis-0.061,0.248,0.188),
  follow: screen(test+0.055,axis-0.069,0.218,0.195),
  flat: screen(test+0.2,result,0.136,0.057),
  residual: screen(test-0.126,result,0.161,0.071),
  train: screen(test+0.127,axis-0.065,0.298,0.189),
  runway: screen(test+0.31,axis-0.068,0.258,0.188),
  jet: box([jet,rail-0.119,0.149],0.354,0.38,0.136),
  engine: box([jet+0.059,rail+0.106,0.154],0.158,0.147,0.065),
  cooler: box([vent,rail-0.133,0.13],0.352,0.381,0.127),
  louvres: box([vent,rail+0.105,0.116],0.226,0.092,0.088),
  spike: screen(voice-0.13,axis-0.025,0.157,0.139),
  talking: box([voice,rail-0.13,0.131],0.355,0.385,0.132),
  uneven: screen(voice+0.111,axis-0.074,0.199,0.185),
  horn: box([car+0.034,rail-0.084,0.129],0.377,0.345,0.143),
  peak: screen(car,axis-0.084,0.195,0.181),
  remains: screen(car+0.028,result,0.133,0.092),
  tail: screen(car+0.184,result,0.143,0.079),
  // Scale model, then an enlarged slice through the outer cup.
  seam: box([0.519,rim[1],0.332],0.131,0.085,0.071),
  arch: box([0,height+0.235,0.135],1.111,0.777,0.282),
  rim: box(rim,0.353,0.377,0.178),
  edge: box([rim[0]+0.119,rim[1]+0.025,0.321],0.182,0.176,0.077),
  port: box([rim[0]+0.027,rim[1]+0.034,0.376],0.104,0.060,0.038),
  open: section(0.142,0,0.928,0.654),
  pair: section(0.285,0.02,0.531,0.37),
  crest: section(0.389,0.027,0.368,0.266),
  skin: section(-0.971,0,0.272,0.225),
  membrane: section(-0.903,0,0.183,0.175),
  lead: section(-0.715,0,0.224,0.172),
  board: section(-0.497,0,0.377,0.236),
  input: section(-0.641,0,0.18,0.178),
  processor: section(-0.505,0,0.217,0.197),
  output: section(-0.375,0,0.198,0.17),
  driver: section(-0.03,0,0.27,0.312),
  cone: section(0.063,0,0.234,0.256),
  toward: section(0.336,0,0.35,0.271),
  song: section(0.424,0.058,0.394,0.27),
  canal: section(0.702,0,0.232,0.24),
  join: section(0.538,0,0.266,0.207),
  hush: section(0.669,0.034,0.19,0.163),
  inside: section(0.424,0,0.296,0.208),
  cutaway: section(-0.033,0.033,1.13,0.704),
};

const w = (beat: Beat, word: string, n = 1) => T(beat,word,n);
const land = (dur: number, lead = dur): Partial<Setup> => ({move:'arc',dur,lead});
const glassView = {sy:0.21, push:1.019, dof:5};
const detail = {sy:0.166, push:1.023, dof:7};
const whole = {sy:0.163, push:1.012, dof:11};
const bookend = {sy:0.142, sx:-0.062, push:0.993, dof:9};
export const TAKES: Take[] = [
  {name:'leak', why:'Follow the vent down to the fitted rim. Leave both eyes clear for the double take.', keys:[
    K(R.leak,['youngwoman','prop:vent'],'CU',3,4,39,{...bookend,arc:3}),
    K(w('leak','headphone'),['youngwoman','prop:band'],'MCU',6,3,36,{...whole,...land(0.67,0.52),arc:3}),
    K(w('leak','না'),['youngwoman','prop:near'],'MCU',10,2,35,{...detail,...land(0.77),arc:4,push:0.985}),
    K(w('leak','শব্দের'),['youngwoman','prop:band'],'CU',14,1,33,{...whole,...land(0.67,0.46),sx:-0.041,arc:-4}),
  ]},
  {name:'reply', why:'Introduce the section, then ride the two waves from the cone.', keys:[
    K(R.reply,'prop:open','CU',-6,5,38,{...whole,arc:3}),
    K(w('reply','আরও'),'prop:pair','MCU',1,2,36,{...detail,...land(0.99),arc:5}),
    K(w('reply','দিয়ে'),'prop:crest','CU',7,1,34,{...detail,...land(1.05,0.42),arc:5,push:1.04}),
  ]},
  {name:'air', why:'Track compressions across two cycles of the pressure wave.', keys:[
    K(R.air,'prop:air','MCU',-9,4,34,{...glassView,arc:6}),
    K(w('air','উঁচু-নিচু'),'prop:dense','CU',-3,2,32,{...glassView,...land(1.2),arc:3}),
    K(w('air','উঁচু-নিচু',2),'prop:loose','CU',3,1,32,{...glassView,...land(0.89),arc:4}),
  ]},
  {name:'crest', why:'Move through one period and pin the cursor at the crest.', keys:[
    K(R.crest,'prop:approach','MCU',8,3,34,{...detail,arc:-5}),
    K(w('crest','ঢেউ'),'prop:cycle','CU',3,1,32,{...detail,...land(1.11),arc:-2}),
    K(w('crest','ওপরে'),'prop:high','CU',0,0,30,{...detail,...land(0.73),arc:-2}),
  ]},
  {name:'trough', why:'Hold the horizontal position for the inverse, then uncover the result strip.', keys:[
    K(R.trough,'prop:cycle','CU',-3,2,32,{...detail,arc:2}),
    K(w('trough','নিচে'),'prop:mirror','MCU',0,0,34,{...detail,...land(1.06),arc:2}),
    K(w('trough','দুটো'),'prop:compare','MCU',4,3,35,{...glassView,...land(0.91,0.55),arc:4,push:0.977}),
  ]},
  {name:'sum', why:'The bottom pen writes only where the pointer has sampled both inputs.', keys:[
    K(R.sum,'prop:add','MCU',-5,3,35,{...glassView,arc:2}),
    K(w('sum','কাটাকুটি'),'prop:follow','MCU',1,2,33,{...glassView,...land(0.91,0.52),arc:2}),
    K(w('sum','শূন্য'),'prop:flat','CU',5,1,30,{...detail,...land(1.01),arc:2}),
  ]},
  {name:'headset', why:'Match the small white trace, reveal the arch, then come around the yellow rim.', keys:[
    K(R.headset,'prop:seam','MCU',6,2,34,{...detail,arc:4,push:0.963}),
    K(w('headset','headphone'),'prop:arch','CU',-9,6,40,{...whole,...land(1.44),arc:5}),
    K(w('headset','এটাই'),'prop:rim','MCU',13,4,36,{...detail,...land(1.08,0.24),arc:6}),
  ]},
  {name:'port', why:'Rake across the yellow edge and settle above the wide caption on clean navy.', keys:[
    K(R.port,'prop:edge','MCU',29,10,33,{...detail,arc:-7}),
    K(w('port','microphone'),'prop:port','CU',9,2,30,{...glassView,...land(1.36),arc:-7,push:1.032}),
  ]},
  {name:'listen', why:'Watch the diaphragm flex and follow the signal into the board.', keys:[
    K(R.listen,'prop:skin','MCU',-7,4,34,{...detail,arc:4}),
    K(w('listen','মুহূর্তে'),'prop:membrane','CU',1,1,32,{...detail,...land(0.64),arc:5}),
    K(w('listen','শোনে'),'prop:lead','MCU',7,6,36,{...detail,...land(1.12),arc:4}),
  ]},
  {name:'invert', why:'Look across the live input pins and arc to their mirrored output.', keys:[
    K(R.invert,'prop:board','MCU',-10,6,34,{...whole,arc:5}),
    K(w('invert','দ্রুত'),'prop:input','CU',-5,2,32,{...detail,...land(1.06),arc:4}),
    K(w('invert','ঢেউয়ের'),'prop:processor','CU',2,6,34,{...detail,...land(0.91),arc:3}),
    K(w('invert','উল্টো'),'prop:output','CU',9,3,33,{...detail,...land(0.92),arc:3}),
    K(w('invert','করে'),'prop:board','CU',4,1,35,{...detail,...land(0.94,0.65),arc:-5}),
  ]},
  {name:'driver', why:'Swing toward the opening of the flexing cone. The melody comes from the same place.', keys:[
    K(R.driver,'prop:driver','MCU',-4,5,34,{...detail,arc:7}),
    K(w('driver','সেটা'),'prop:cone','MCU',17,4,32,{...detail,...land(0.83),arc:4}),
    K(w('driver','কানে'),'prop:toward','MCU',7,2,35,{...detail,...land(0.93,0.5),arc:-4}),
    K(w('driver','গানের'),'prop:song','MCU',0,1,36,{...detail,...land(0.89,0.44),arc:-5,push:1.041}),
  ]},
  {name:'quiet', why:'At the ear the two inputs align. Hold the white remainder as a note goes past.', keys:[
    K(R.quiet,'prop:canal','CU',6,3,33,{...detail,arc:-4}),
    K(w('quiet','উল্টো'),'prop:join','MCU',1,0,35,{...detail,...land(1.02),arc:-3}),
    K(w('quiet','নিস্তব্ধতা'),'prop:hush','CU',-4,1,31,{...detail,...land(0.92),arc:-5,push:1.037}),
  ]},
  {name:'steady', why:'Pull back from the residual to a long train of regular paired peaks.', keys:[
    K(R.steady,'prop:residual','CU',-6,3,32,{...detail,arc:3}),
    K(w('steady','এটা'),'prop:compare','MCU',-2,1,34,{...glassView,...land(1.19),arc:2}),
    K(w('steady','টানা'),'prop:train','MCU',4,3,35,{...glassView,...land(1.19),arc:4}),
  ]},
  {name:'hum', why:'Follow the lower pen along the rail. Identify the fan, then the louvres.', keys:[
    K(R.hum,'prop:runway','MCU',-7,3,33,{...glassView,arc:3}),
    K(w('hum','plane-এর'),'prop:jet','MCU',-2,4,36,{...detail,...land(1.37),arc:2}),
    K(w('hum','engine'),'prop:engine','MCU',3,3,34,{...detail,...land(0.55),arc:3}),
    K(w('hum','AC-র'),'prop:cooler','MCU',6,4,36,{...detail,...land(0.94,0.88),move:'pullpush',bump:0.32,arc:-4}),
    K(w('hum','গুঞ্জন'),'prop:louvres','MCU',0,3,35,{...detail,...land(0.97,0.16),arc:-5,push:0.979}),
  ]},
  {name:'speech', why:'From a sudden spike up to the balloon and down to the jagged response.', keys:[
    K(R.speech,'prop:spike','CU',-5,1,31,{...detail,arc:4}),
    K(w('speech','কারও'),'prop:talking','MCU',1,3,36,{...detail,...land(1.18),arc:4}),
    K(w('speech','কথা'),'prop:uneven','MCU',5,2,34,{...glassView,...land(0.91,0.06),arc:3}),
  ]},
  {name:'horn', why:'Start at the grille. The spike is smaller on the lower channel, but still there.', keys:[
    K(R.horn,'prop:horn','MCU',-7,6,36,{...glassView,arc:4}),
    K(w('horn','পুরোপুরি'),'prop:peak','MCU',-2,4,34,{...glassView,...land(0.77,0.61),arc:2}),
    K(w('horn','কঠিন'),'prop:remains','CU',2,2,32,{...detail,...land(0.89),arc:4}),
    K(w('horn','মানে'),'prop:tail','CU',6,1,32,{...detail,...land(0.9,0.29),arc:3}),
  ]},
  {name:'inside', why:'Move back from the meeting point until the entire signal path fits inside the rim.', keys:[
    K(R.inside,'prop:inside','CU',7,2,32,{...detail,arc:-4}),
    K(w('inside','সারাক্ষণ'),'prop:pair','MCU',2,4,34,{...detail,...land(0.92),arc:-3}),
    K(w('inside','যুদ্ধ'),'prop:cutaway','CU',-6,4,38,{...whole,...land(1.13),arc:-4}),
  ]},
  {name:'peace', why:'Return to the listener. Keep the vent moving through the smile and last quiet frames.', keys:[
    K(R.peace,['youngwoman','prop:band'],'CU',10,2,33,{...whole,sx:-0.042,arc:-3}),
    K(w('peace','আর'),['youngwoman','prop:near'],'MCU',7,2,35,{...detail,...land(0.81,0.28),arc:-3}),
    K(w('peace','নাম'),['youngwoman','prop:vent'],'CU',3,4,39,{...bookend,...land(0.74,0.4),arc:2}),
  ]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
