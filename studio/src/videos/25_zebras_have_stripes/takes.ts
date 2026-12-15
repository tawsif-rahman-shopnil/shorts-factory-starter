import {K, type Take, type Props, type Kick, type Flash, type Whip} from '../../engine/camera/takes_api';
import {FPS, SHOT_REAL as R, T, type V3} from '../../engine/core/clock';
import {BUCKLE, CONTACT, FLANK, FOLD, logCover, page, RACK, savanna, STALL, TIP} from './layout';

// Each key frames an actual object, a detail on the page, or the space swept
// out by a moving subject. Depth includes the lifted fabric and the pencil.
const bounds = (p:V3,x:number,y:number,z=0.015):Props[string] => [p,[x,y,z]];
const drawing = (x:number,y:number,w:number,h:number) => bounds(page(x,y,0.015),w/1000,h/1000,0.042);
export const PROPS: Props = {
  clasp:bounds(BUCKLE,0.39,0.413,0.11),
  muzzle:bounds([0.46,1.44,0],0.65,0.61),
  disguise:bounds([0.08,1.02,0],1.055,1.04),
  fork:bounds([-0.308,0.956,0],0.304,0.298),
  inkFork:drawing(-150,-218,114,131),
  sketch:drawing(0,-217,569,531),
  question:drawing(-28,-410,557,358),
  tangle:drawing(0,-240,593,512),
  lion:drawing(22,-281,594,487),
  sun:drawing(0,-283,592,508),
  arrows:drawing(26,-340,531,412),
  closedBook:bounds(page(-9,0,-0.035),0.77,1.055,0.088),
  date:bounds([0,logCover[1]+0.131,logCover[2]],0.147,0.085,0.032),
  cover:bounds(logCover,0.30,0.42,0.066),
  farm:bounds([0,1.40,-0.48],1.61,1.42,0.5),
  plainFolds:bounds([RACK-FOLD*0.725,0.52,0.05],0.485,0.235,0.055),
  threeFolds:bounds([RACK,0.65,0.04],1.054,0.366,0.066),
  lifted:bounds([RACK+FOLD,0.54,0.05],0.493,0.441,0.085),
  firstCoat:bounds([0,1,0],1.038,1.024),
  fabric:bounds([0.033,1.024,0],0.745,0.428),
  pair:bounds([STALL*0.5,1,-0.22],2.184,1.032,0.246),
  other:bounds([STALL,0.97,-0.44],1.024,1.02),
  pencil:bounds([-0.081,0.942,0.104],0.209,0.141,0.046),
  tip:bounds(TIP,0.144,0.117,0.047),
  hedge:bounds([-2.70,1.43,-1.57],0.471,0.345,0.24),
  chase:bounds([-0.79,1.30,-0.11],1.089,0.713,0.34),
  gap:bounds([-0.62,1.19,0.04],0.72,0.54,0.20),
  approach:bounds([FLANK-0.315,1.48,0.036],1.057,0.688,0.056),
  bank:bounds([FLANK-0.305,1.56,0.036],0.859,0.635,0.056),
  profile:bounds([FLANK-0.154,1.606,0.04],0.788,0.535,0.061),
  strike:bounds([CONTACT[0]-0.265,1.57,0.044],0.602,0.495,0.056),
  rebound:bounds([FLANK-0.215,1.665,0.044],0.821,0.562,0.056),
  cluster:drawing(0,-248,470,502),
  samples:drawing(0,-202,527,565),
  lone:drawing(0,161,354,154),
  animal:bounds(savanna(0,1.016),1.085,1.055,0.073),
  shoulder:bounds(savanna(0.136,1.211),0.339,0.301,0.07),
  forkUp:bounds(savanna(0.242,1.16),0.343,0.355,0.04),
  ear:bounds(savanna(0.402,1.614),0.669,0.462,0.083),
  fur:bounds(savanna(-0.057,1.01),0.944,0.637,0.06),
};
const land = (dur:number) => ({move:'arc' as const,dur,lead:dur});
const field = {sy:0.129,arc:3,dof:12,push:1.018};
const paper = {sy:0.142,arc:2,dof:6,push:1.022};
const detail = {sy:0.116,arc:2,dof:14,push:1.025};
const both = (at:number, dur:number) => K(at,'prop:pair','CU',-2,9,40,
  {...field,...land(dur),arc:3,sy:0.091,push:1.009,crane:1.2});

export const TAKES: Take[] = [
  {name:'disguise',why:'Start with the fitting. Reveal the muzzle and coat, then follow the backward glance.',keys:[
    K(R.disguise,['mechanic','prop:clasp'],'CU',-6,7,36,{...field,push:0.987}),
    K(T('disguise','ঘোড়াকে'),['mechanic','prop:muzzle'],'CU',1,5,37,{...field,...land(0.7),push:1.014}),
    K(T('disguise','zebra'),['mechanic','prop:disguise'],'MCU',4,7,39,{...field,...land(0.39),sy:0.173,arc:-5,push:1.022}),
    K(T('disguise','প্রশ্নের'),'prop:fork','CU',-5,4,35,{...detail,...land(1.12),push:1.029})]},
  {name:'why',why:'Match the Y in the cloth to a drawn Y and uncover the muzzle and pencil.',keys:[
    K(R.why,'prop:inkFork','CU',-5,4,35,{...paper,push:0.972}),
    K(T('why','গায়ে'),'prop:sketch','CU',2,4,38,{...paper,...land(1.28),push:1.003}),
    K(T('why','কেন'),'prop:question','CU',-3,1,37,{...paper,...land(0.73),arc:4})]},
  {name:'predator',why:'Several outlines compete for the gaze of one puzzled lion.',keys:[
    K(R.predator,'prop:tangle','MCU',5,5,38,{...paper,arc:-4}),
    K(T('predator','শিকারি'),'prop:lion','CU',-2,2,36,{...paper,...land(1.16),push:1.018})]},
  {name:'cooling',why:'Turn the leaf, rise with the arrows and pull back to close the diary.',keys:[
    K(R.cooling,'prop:sun','MCU',-4,4,39,{...paper,arc:4}),
    K(T('cooling','ঠান্ডা'),'prop:arrows','CU',3,1,36,{...paper,...land(0.68),arc:-2}),
    K(T('cooling','কিন্তু')-9/FPS,'prop:sun','MCU',0,3,38,{...paper,...land(0.63),push:1.014}),
    // Widen from the unobstructed sketch to the whole book as the cover swings shut.
    K(T('cooling','কিন্তু'),'prop:closedBook','CU',-1,1,37,{...paper,move:'dolly',lead:3/FPS,dur:15/FPS,sy:0.04,push:1.006})]},
  {name:'farm',why:'Step back from the date to the country, then let the farm fill the frame.',keys:[
    K(R.farm,'prop:date','CU',-3,1,34,{...paper,sy:-0.261,push:1.014}),
    K(T('farm','England-এর'),'prop:cover','MCU',-11,3,35,{...paper,...land(0.95)}),
    K(T('farm','farm-এ'),'prop:farm','MCU',-4,8,43,{...field,...land(1.08),arc:3,sy:0.046})]},
  {name:'trial',why:'Truck along three identical folds. Rise with the third.',keys:[
    K(R.trial,'prop:plainFolds','CU',-8,5,37,{...field,arc:4}),
    K(T('trial','মজার'),['prop:threeFolds','mechanic'],'CU',-2,8,39,{...field,...land(0.77),arc:2}),
    K(T('trial','experiment'),['prop:lifted','mechanic'],'MCU',1,9,36,
      {...field,move:'dolly',lead:0.41,dur:0.84,push:1.01})]},
  {name:'striped',why:'The hanging hem straightens. Leave pasture for the long caption, then reveal the second stall.',keys:[
    K(R.striped,'prop:firstCoat','CU',-3,9,40,{...field,sy:0.209,push:1.009}),
    K(T('striped','সাদা-কালো'),'prop:fabric','MCU',-1,5,36,{...field,...land(0.98),sy:0.079,push:1.008}),
    both(T('striped','coat'),0.84)]},
  {name:'plain',why:'Keep the viewing axis and travel through white to black.',keys:[
    K(R.plain,'prop:pair','CU',-2,9,40,{...field,sy:0.091}),
    K(T('plain','সাদা'),'prop:firstCoat','CU',-3,9,40,{...field,...land(0.4)}),
    K(T('plain','কালো'),'prop:other','CU',-1,9,40,{...field,...land(0.68)}),
    both(T('plain','coat'),0.89)]},
  {name:'watch',why:'Use the pencil as a pointer into the pasture. Hold its tip for the crossing.',keys:[
    K(R.watch,'prop:pencil','MCU',3,2,32,{...detail,arc:-4,dof:18}),
    K(T('watch','মাছিরা'),'prop:tip','CU',-2,1,34,{...detail,...land(1.18),arc:3,push:1.01})]},
  {name:'surprise',why:'Follow the off-screen flight in her glasses and settle on the raised brows.',keys:[
    K(R.surprise,'teacher','MS',-7,3,37,{arc:6,push:1.022,sy:0.078}),
    K(T('surprise','অবাক'),'teacher','MCU',4,3,36,{...land(1.18),arc:-6,push:1.057,sy:0.041})]},
  {name:'approach',why:'Stay alongside the fly as the distant blanket grows ahead.',keys:[
    K(R.approach,'prop:hedge','MCU',-4,2,39,{...field,push:1,arc:0,settle:[0,0.4]}),
    K(T('approach','আসছিল'),'prop:chase','CU',-6,4,38,{...field,...land(1.22),arc:3}),
    K(T('approach','কিন্তু'),'prop:gap','CU',2,5,36,{...field,...land(0.93)})]},
  {name:'wobble',why:'Preserve the flight direction. The target changes as the fly banks.',keys:[
    K(R.wobble,'prop:approach','CU',-3,2,37,{...detail,arc:3}),
    K(T('wobble','গুলিয়ে'),'prop:bank','CU',2,0,34,{...detail,...land(1.12),arc:-4})]},
  {name:'speed',why:'A locked cloth edge gives the extending feet a fixed reference.',keys:[
    K(R.speed,'prop:profile','CU',0,0,34,{...detail,arc:0,push:1,settle:[0,0.4]})]},
  {name:'bump',why:'Tight on contact. Follow the rebound far enough to see the followers miss.',keys:[
    K(R.bump,'prop:strike','CU',1,1,35,{...detail,arc:-2,push:1.016}),
    K(T('bump','উড়ে'),'prop:rebound','CU',-2,3,37,{...detail,...land(0.52),push:0.963})]},
  {name:'landings',why:'Compare equal swatches before circling the single striped landing.',keys:[
    K(R.landings,'prop:cluster','CU',-4,5,36,{...paper,arc:3,sy:0.175}),
    K(T('landings','বসেছিল'),'prop:samples','MCU',3,2,38,{...paper,...land(1.11),sy:0.153}),
    K(T('landings','কম'),'prop:lone','CU',-2,0,35,{...paper,...land(0.73),push:1.033})]},
  {name:'bite',why:'Establish the savanna and push into the shoulder contact.',keys:[
    K(R.bite,'prop:animal','MCU',-5,7,39,{...field,arc:4,sy:0.121}),
    K(T('bite','কামড়ে'),'prop:shoulder','CU',3,4,36,{...detail,...land(0.99),arc:-5})]},
  {name:'fashion',why:'Repeat the fitting angle. From the fork tilt up to the swinging tag and ear.',keys:[
    K(R.fashion,'prop:forkUp','CU',-6,7,36,{...field,arc:3,push:0.975}),
    K(T('fashion','হয়তো'),'prop:ear','CU',3,4,36,{...field,...land(1.04),arc:-4,push:1.013})]},
  {name:'net',why:'Follow the stripe into a mesh, then release to the animal for the last deflection.',keys:[
    K(R.net,'prop:ear','CU',-2,4,36,{...detail,push:1.013}),
    K(T('net','বানানো'),'prop:fur','CU',2,3,35,{...detail,...land(0.89),sy:0.155,arc:-4}),
    K(T('net','শুধু'),'prop:animal','CU',-4,6,39,{...field,...land(0.93),arc:5,sy:0.147})]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
