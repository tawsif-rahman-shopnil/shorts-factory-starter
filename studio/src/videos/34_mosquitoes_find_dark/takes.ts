import {K, type Take, type Props, type Setup, type Kick, type Whip, type Flash} from '../../engine/camera/takes_api';
import {T, type V3} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {beadX, diamond, pairX, perch, skin, type Beat} from './layout';

// Frame the swept volume of each flight. The lens follows the long arc and
// leaves the small vertical beats of the wings free to move inside the shot.
const box = (p: V3, x: number, y: number, z = 0.047): [V3, V3] => [p,[x,y,z]];
export const PROPS: Props = {
  diamond: box(diamond, 0.154, 0.083, 0.064),
  whorl: box([-0.164,1.059,0.146],0.129,0.084,0.078),
  exhale: box([-0.309,1.09,0.157],0.107,0.142,0.078),
  wisp: box([-0.562,1.368,0.18],0.238,0.161),
  intercept: box([-1.04,1.479,0.21],0.213,0.216),
  bank: box([-0.878,1.463,0.21],0.207,0.23),
  wings: box([-0.932,1.495,0.21],0.324,0.294),
  abdomen: box([-0.891,1.517,0.21],0.293,0.266),
  following: box([-0.785,1.422,0.21],0.336,0.294),
  curtain: box([-1.163,1.47,0.224],0.28,0.195),
  antennae: box([-1.16,1.466,0.224],0.206,0.171),
  current: box([-1.004,1.486,0.224],0.258,0.211),
  pillow: box([-0.539,1.327,0.224],0.29,0.206),
  cuff: box([0.466,0.938,0.16],0.372,0.237,0.17),
  wrist: box([0.086,1.095,0.079],0.46,0.244,0.173),
  curl: box([beadX,1.208,0.045],0.23,0.198,0.099),
  perspiration: box([-0.205,1.285,0.045],0.39,0.271,0.102),
  bead: box([beadX-0.104,1.23,0.052],0.296,0.256,0.121),
  spirals: box([-0.086,1.346,0.044],0.337,0.276,0.114),
  single: box([pairX,1.263,0.037],0.257,0.412,0.075),
  pair: box([0,1.308,0.037],0.502,0.495,0.075),
  compare: box([0,1.157,0.037],0.444,0.286,0.075),
  many: box([pairX,1.143,0.037],0.206,0.21,0.075),
  one: box([-pairX,1.143,0.037],0.212,0.22,0.075),
  flight: box([-0.885,1.514,0.224],0.536,0.537),
  eye: box([-0.806,1.491,0.227],0.108,0.098,0.025),
  search: box([-0.773,1.50,0.227],0.147,0.123,0.03),
  profile: box([-0.763,1.476,0.225],0.28,0.258),
  approach: box([-0.442,1.373,0.232],0.15,0.155,0.057),
  silhouette: box([-0.187,1.233,0.26],0.141,0.163,0.045),
  shoulder: box([0.069,1.006,0.22],0.154,0.122,0.1),
  edge: box([-0.109,1.352,0.044],0.523,0.47,0.163),
  warmth: box([-0.165,1.345,0.044],0.443,0.435,0.154),
  hover: box([-0.126,1.266,0.044],0.334,0.316,0.153),
  overhead: box([0.015,1.234,0],0.454,0.335,0.222),
  choose: box([0.104,1.306,0],0.411,0.364,0.188),
  feet: box([perch,1.235,0],0.321,0.302,0.159),
  rest: box([perch,skin+0.189,0.022],0.365,0.248,0.146),
  mouth: box([perch+0.063,skin+0.129,0.022],0.338,0.212,0.146),
  mark: box([perch+0.011,skin+0.254,0.04],0.337,0.331,0.143),
  raft: box([0,1.278,0.034],0.39,0.28,0.065),
  blood: box([0,1.429,0.057],0.371,0.392,0.076),
  shells: box([0,1.326,0.052],0.341,0.318,0.082),
  buzz: box([0.43,1.382,0.247],0.109,0.118),
  connection: box([-0.308,1.069,0.23],0.127,0.173),
};
const land = (dur: number, lead = dur): Partial<Setup> => ({move: 'arc',dur,lead});
const detail = {sy: 0.168, push: 1.026, dof: 10};
const room = {sy: 0.124, push: 1.017, dof: 12};
const w = (beat: Beat, word: string, n = 1) => T(beat,word,n);

export const TAKES: Take[] = [
  {name: 'hide', why: 'The first breath slips over the tucked edge and hooks around the gold stitch.', keys: [
    K(R.hide,'gramin4','MCU',-8,2,35,{sx:0.255,sy:0.024,arc:4,push:1.035}),
    K(w('hide','শ্বাস'),'gramin4','CU',-3,1,34,{...land(0.94),sx:0.109,sy:0.039,arc:2,push:1.012}),
    K(w('hide','পারবেন'),['gramin4','prop:diamond'],'CU',2,6,36,{...room,...land(0.88),arc:-5,crane:-3}),
  ]},
  {name: 'found', why: 'Ride the leading dots across the moonlit pane, then follow the bank.', keys: [
    K(R.found,'prop:wisp','MCU',6,1,34,{...detail,arc:-4}),
    K(w('found','ওরা'),'prop:intercept','MCU',1,0,33,{...detail,...land(1.01),arc:-2}),
    K(w('found','খুঁজে'),'prop:bank','CU',-2,3,33,{...detail,...land(0.82,0.06),arc:-3}),
  ]},
  {name: 'hunter', why: 'Arc along the striped abdomen into the upstream turn.', keys: [
    K(R.hunter,'prop:wings','MCU',-9,6,33,{...detail,arc:5}),
    K(w('hunter','শিকারির'),'prop:abdomen','CU',-1,3,32,{...detail,...land(0.81),arc:6,push:1.015}),
    K(w('hunter','ধাপে',2),'prop:following','MCU',6,-3,35,{...detail,...land(0.84),arc:6,crane:5,push:1.055}),
    K(w('hunter','করে'),'prop:following','CU',10,2,32,{...detail,...land(0.85,0.31),arc:-6}),
  ]},
  {name: 'breath', why: 'Two breaths from the same profile, with a tighter view of the first cluster.', keys: [
    K(R.breath,['gramin4','prop:exhale'],'MCU',4,3,33,{...room,arc:-2}),
    K(w('breath','carbon'),['gramin4','prop:whorl'],'CU',-3,1,31,{...room,...land(0.54),sy:0.184,arc:-4,push:1.033}),
    K(w('breath','প্রতিটা'),['gramin4','prop:whorl'],'CU',-7,3,31,{...room,...land(0.83),sy:0.175,arc:4,push:0.977}),
    K(w('breath','CO2'),['gramin4','prop:exhale'],'MCU',1,7,35,{...room,...land(1.04),arc:3}),
  ]},
  {name: 'current', why: 'Catch the strand at the curtain and track against its drift.', keys: [
    K(R.current,'prop:curtain','MS',-5,1,33,{...room,arc:4}),
    K(w('current','গন্ধ'),'prop:antennae','MCU',0,2,32,{...detail,...land(0.8),arc:2}),
    K(w('current','বাতাসের'),'prop:current','MCU',3,4,35,{...detail,...land(0.72),arc:1}),
    K(w('current','স্রোত'),'prop:pillow','MCU',6,3,36,{...detail,...land(1.45,0.54),arc:3}),
  ]},
  {name: 'scent', why: 'Tilt up from the green seam to the first loop rising off the wrist.', keys: [
    K(R.scent,'prop:cuff','MCU',13,15,34,{...detail,arc:-6,crane:-5}),
    K(w('scent','ধাপ'),'prop:wrist','CU',5,8,34,{...detail,...land(1.05),arc:-5}),
    K(w('scent','গন্ধ'),'prop:curl','MCU',-2,2,32,{...detail,...land(0.92),arc:-2}),
  ]},
  {name: 'sweat', why: 'Find the highlight on the bead and climb with its gold curls.', keys: [
    K(R.sweat,'prop:perspiration','CU',-6,5,33,{...detail,arc:4}),
    K(w('sweat','ঘাম'),'prop:bead','CU',-1,1,31,{...detail,...land(0.91),arc:4,push:1.018}),
    K(w('sweat','রাসায়নিকের'),'prop:spirals','CU',5,3,33,{...detail,...land(1.17),arc:-4}),
  ]},
  {name: 'patterns', why: 'Pull back until the two cuffs and contrasting spirals share the same scale.', keys: [
    K(R.patterns,'prop:single','MCU',6,3,35,{...detail,arc:-3}),
    K(w('patterns','মানুষের'),'prop:pair','MCU',0,1,36,{...detail,...land(0.81),arc:-1,push:1.016}),
    K(w('patterns','আলাদা'),'prop:pair','CU',-1,1,34,{...detail,...land(0.75),arc:2,push:1.009}),
  ]},
  {name: 'bites', why: 'Cross from several rosy bumps to a single spot on the other wrist.', keys: [
    K(R.bites,'prop:compare','CU',1,4,34,{...detail,arc:1}),
    K(w('bites','বেশি'),'prop:many','MCU',6,6,33,{...detail,...land(0.67),arc:-5,push:1.043}),
    K(w('bites','কম'),'prop:one','MCU',-4,2,34,{...detail,...land(1.1),arc:1}),
  ]},
  {name: 'eye', why: 'Glide into the mint eye and follow the moving reflection of the window.', keys: [
    K(R.eye,'prop:flight','CU',-4,3,34,{...detail,arc:2}),
    K(w('eye','চোখ'),'prop:eye','CU',1,0,29,{...detail,...land(1.03),arc:2,push:1.029,dof:5}),
    K(w('eye','আশেপাশের'),'prop:search','CU',4,2,31,{...detail,...land(0.88),arc:-5,dof:6}),
    K(w('eye','দেখে'),'prop:profile','MCU',-4,4,32,{...detail,...land(0.94),arc:-3}),
  ]},
  {name: 'shape', why: 'Approach the dark contour across the cream pillow.', keys: [
    K(R.shape,['gramin4','prop:approach'],'MCU',-10,5,38,{...room,arc:7,push:1.04}),
    K(w('shape','অন্ধকার'),['gramin4','prop:silhouette'],'CU',-2,1,35,{...room,...land(1.27),arc:6}),
    K(w('shape','দিকে'),['gramin4','prop:shoulder'],'CU',7,6,33,{...room,...land(1.12),arc:2}),
  ]},
  {name: 'heat', why: 'Drop from hovering height to the narrow band on the warm edge.', keys: [
    K(R.heat,'prop:edge','CU',-7,3,35,{...detail,arc:3}),
    K(w('heat','তাপ'),'prop:warmth','CU',-2,1,33,{...detail,...land(0.6),arc:5}),
    K(w('heat','আপনার'),'prop:hover','CU',5,3,33,{...detail,...land(1.06),arc:4}),
  ]},
  {name: 'landing', why: 'Look down the curved wrist as the insect tests a site and alights.', keys: [
    K(R.landing,'prop:overhead','CU',-12,40,36,{...detail,arc:9,crane:-4}),
    K(w('landing','বেছে'),'prop:choose','CU',1,33,35,{...detail,...land(1.17),arc:6}),
    K(w('landing','বসবে'),'prop:feet','CU',10,24,34,{...detail,...land(1.29,1.41),arc:1}),
  ]},
  {name: 'female', why: 'Side view holds the feet and tip in frame as the wings fold.', keys: [
    K(R.female,'prop:rest','CU',-5,4,34,{...detail,arc:3}),
    K(w('female','কামড়ায়'),'prop:mouth','CU',-1,1,31,{...detail,...land(0.71),arc:3}),
    K(w('female','স্ত্রী'),'prop:mark','CU',3,3,32,{...detail,...land(0.74),arc:3}),
  ]},
  {name: 'eggs', why: 'Rise to meet the drop and drift down to the illuminated outlines.', keys: [
    K(R.eggs,'prop:raft','MCU',-7,3,34,{...detail,arc:5}),
    K(w('eggs','রক্তের'),'prop:blood','CU',-1,1,33,{...detail,...land(0.93),sy:0.204,arc:3}),
    K(w('eggs','protein'),'prop:shells','CU',4,5,32,{...detail,...land(0.76,0.29),arc:2}),
  ]},
  {name: 'echo', why: 'A single eye opens. Return to the gold diamond and the unbroken trail.', keys: [
    K(R.echo,['gramin4','prop:buzz'],'MCU',9,4,35,{...room,arc:-5,push:1.04}),
    K(w('echo','কানের'),'gramin4','CU',3,1,33,{sx:-0.055,sy:0.016,...land(0.8),arc:-3,push:1.022}),
    K(w('echo','পিঁ'),'gramin4','CU',-2,2,32,{sx:0.012,sy:0.052,...land(0.74),arc:-2,push:1.029}),
    K(w('echo','বুঝবেন'),['gramin4','prop:diamond'],'MCU',-4,5,36,{...room,...land(0.74,0.31),arc:3}),
    K(w('echo','নিঃশ্বাস'),['gramin4','prop:connection'],'CU',1,3,34,{...room,...land(0.81),arc:3}),
  ]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
