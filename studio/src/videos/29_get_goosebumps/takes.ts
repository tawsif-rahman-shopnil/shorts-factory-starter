import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {VIEWER} from './layout';
import {forebear} from './stage';

const [x,,z] = VIEWER;
export const PROPS: Props = {
  first:[[-0.495,1.424,0],[0.37,0.301,0.29]],
  row:[[-0.077,1.433,0],[1.002,0.418,0.34]],
  shaft:[[0.111,1.256,0.018],[0.513,0.351,0.067]],
  root:[[0.036,1.102,0.018],[0.454,0.29,0.067]],
  muscle:[[0.034,1.086,0.018],[0.428,0.165,0.065]],
  triggers:[[0.064,1.386,0.04],[0.524,0.56,0.092]],
  upright:[[0.064,1.41,0.018],[0.416,0.483,0.067]],
  pores:[[0,1.405,0],[0.829,0.327,0.345]],
  gap:[[0.346,1.465,0],[0.353,0.31,0.273]],
  shoulder:[[0,1.41,0.02],[0.534,0.298,0.276]],
  pocket:[[-0.065,1.405,0.11],[0.352,0.229,0.183]],
  collar:[[0,1.39,0.255],[0.926,0.41,0.139]],
  shadow:[[74.655,0.92,-0.44],[0.31,0.387,0.048]],
  outline:[[74,0.674,0],[0.544,0.37,0.094]],
  cat:[[x,0.439,z],[0.567,0.435,0.07]],
  bare:[[-0.386,1.321,0],[0.486,0.216,0.269]],
  far:[[0.66,1.334,0],[0.518,0.254,0.264]],
  middle:[[0.104,1.28,0],[0.344,0.174,0.247]],
  reminder:[[-0.219,1.38,0.018],[0.847,0.433,0.092]],
  phone:[[x-0.47,0.96,z+0.012],[0.102,0.171,0.078]],
  wrist:[[x+0.431,0.806,z+0.037],[0.103,0.165,0.042]],
};

// Lead includes the travel time so the new framing lands on the named word.
export const TAKES: Take[] = [
  {name:'ripple',why:'Skim the crest, then show how little cover three hairs provide.',keys:[
    K(R.ripple,'prop:first','CU',-19,2,37,{push:1.028,arc:11,crane:4,sy:0.05,dof:13}),
    K(T('ripple','শরীরের'),'prop:row','CU',-5,10,39,{move:'arc',lead:1.07,dur:1.04,arc:12,push:1.019,sy:0.056,dof:15})]},
  {name:'puzzle',why:'Come round the wrist to the raised eyebrow.',keys:[
    K(R.puzzle,'arms:youngwoman','MS',13,5,37,{sy:0.15,arc:-9,push:1.039}),
    K(T('puzzle','পারে'),'youngwoman','MS',-6,2,36,{move:'arc',lead:0.83,dur:0.8,arc:-5,push:1.028,sx:-0.135,sy:0.015})]},
  {name:'root',why:'Descend from the inclined shaft into the cut face of the model.',keys:[
    K(R.root,'prop:shaft','CU',8,4,36,{sy:0.17,arc:-4,push:1.024,dof:15}),
    K(T('root','গোড়ায়'),'prop:root','CU',1,1,36,{move:'dolly',lead:0.62,dur:0.64,arc:-3,push:1.025,sy:0.122}),
    K(T('root','muscle'),'prop:muscle','CU',-6,2,34,{move:'arc',lead:0.76,dur:0.75,arc:5,push:1.03,sy:0.105})]},
  {name:'pull',why:'Make space for cold and fear, follow the tug and rise with the tip.',keys:[
    K(R.pull,'prop:triggers','CU',-6,1,37,{arc:9,push:1.024,sy:0.135,dof:12}),
    K(T('pull','muscle'),'prop:root','CU',6,2,35,{move:'dolly',lead:0.7,dur:0.74,sy:0.13,arc:-4,push:1.013}),
    K(T('pull','দাঁড়িয়ে'),'prop:upright','CU',-4,4,36,{move:'arc',lead:0.83,dur:0.84,sy:0.218,arc:-6,push:0.981,dof:15})]},
  {name:'bumps',why:'Let the light travel across the three mounds and enter the empty space.',keys:[
    K(R.bumps,'prop:pores','CU',-17,19,40,{sy:0.07,arc:17,push:1.015,crane:-9,dof:13}),
    K(T('bumps','কেন'),'prop:gap','MCU',4,7,37,{move:'arc',lead:0.78,dur:1.07,arc:5,push:1.03,sy:0.046,dof:11})]},
  {name:'ancestor',why:'The two trunks replace the boundaries of the empty gap.',keys:[
    K(R.ancestor,'arms:'+forebear,'FS',-7,6,40,{arc:4,sy:0.169,push:1.004,settle:[0.24,1.26]}),
    K(T('ancestor','পূর্বপুরুষদের'),'arms:'+forebear,'FS',6,5,37,{move:'arc',lead:0.86,dur:0.86,arc:6,sy:0.18,sx:0.054,push:1.058}),
    K(T('ancestor','ছিল'),forebear,'MS',14,5,37,{move:'arc',lead:0.4,dur:0.61,arc:4,sy:0.015,sx:0.094,push:1.029})]},
  {name:'cold',why:'Move along a densely furred shoulder and duck beneath the tips.',keys:[
    K(R.cold,'prop:shoulder','MCU',-12,12,38,{arc:13,push:1.04,crane:-7,sy:0.05,dof:14}),
    K(T('cold','ভেতরে'),'prop:pocket','CU',7,3,36,{move:'arc',lead:0.95,dur:0.92,arc:3,push:1.013,sy:0.077,dof:13})]},
  {name:'warmth',why:'A single amber loop settles, then becomes the collar seam.',keys:[
    K(R.warmth,'prop:pocket','CU',-4,1,36,{arc:8,push:0.967,sy:0.086,dof:12}),
    K(T('warmth','জ্যাকেটের'),'prop:collar','CU',-7,6,37,{move:'arc',lead:1,dur:1,arc:8,push:1.025,sy:0.055,dof:14})]},
  {name:'alarm',why:'Leave rock face at right for the approaching pointed ears.',keys:[
    K(R.alarm,[forebear,'prop:shadow'],'MCU',-6,5,40,{arc:4,push:1.032,sy:0.089,dof:10}),
    K(T('alarm','খাড়া'),['arms:'+forebear,'prop:shadow'],'CU',4,3,39,{move:'arc',lead:0.8,dur:0.86,arc:5,push:1.017,sy:0.044,dof:10})]},
  {name:'bigger',why:'Rival height. Keep the scale fixed while the outline holds.',keys:[
    K(R.bigger,[forebear,'prop:outline'],'FS',9,-2.6,42,{settle:[0,0.1],arc:-14,push:1,sy:0.315})]},
  {name:'cat',why:'Trace the matching arc through the cat’s spine to its tail.',keys:[
    K(R.cat,'prop:cat','MCU',12,9,38,{arc:-7,push:1.052,sy:0.106,dof:18}),
    K(T('cat','একদম'),'prop:cat','CU',3,4,38,{move:'arc',lead:0.91,dur:0.92,arc:-7,push:1.019,sy:0.101,dof:20})]},
  {name:'sparse',why:'Sweep from the first hair to the last and return to the one in the middle.',keys:[
    K(R.sparse,'prop:bare','MCU',-22,14,38,{arc:9,push:0.978,sy:0.08,dof:14}),
    K(T('sparse','নেই'),'prop:far','MCU',10,8,38,{move:'arc',lead:1.34,dur:1.29,push:1.022,arc:6,sy:0.071,dof:15}),
    K(T('sparse','এখনও'),'prop:middle','CU',4,5,35,{move:'arc',lead:0.95,dur:0.91,arc:-5,push:1.027,sy:0.075,dof:12})]},
  {name:'memory',why:'Repeat the same pivot in profile, backing out to the teal cuff.',keys:[
    K(R.memory,'prop:shaft','CU',4,3,36,{arc:-6,push:1.036,sy:0.081,dof:14}),
    K(T('memory','পরের'),'prop:reminder','CU',-7,7,38,{move:'arc',lead:1.05,dur:1.01,arc:4,push:0.977,sy:0.094,dof:16})]},
  {name:'screen',why:'Hold the phone beside her eyes, then move in the direction of her glance.',keys:[
    K(R.screen,['youngwoman','prop:phone'],'MCU',7,4,37,{arc:-6,push:1.023,sx:-0.068,sy:0.13,dof:24}),
    K(T('screen','কাঁটা'),'youngwoman','MS',-9,5,36,{move:'arc',lead:1.05,dur:1,arc:-5,push:1.02,sy:0.025})]},
  {name:'jacket',why:'Start on the cuff. Give the two zipper edges room to try and fail.',keys:[
    K(R.jacket,'prop:wrist','CU',-22,3,26,{arc:2,push:0.989,sy:0.048,dof:18}),
    K(T('jacket','শরীর'),'arms:youngwoman','MS',-6,4,37,{move:'arc',lead:1.18,dur:1.15,arc:6,sy:0.187,push:1.042}),
    K(T('jacket','জ্যাকেট'),'youngwoman','MS',6,2,36,{move:'arc',lead:0.89,dur:0.9,arc:-9,push:1.047,sy:0.042})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
