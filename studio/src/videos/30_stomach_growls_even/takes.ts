import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T as w} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {depth, DIAL, floorY, WAIST} from './layout';

// Centre the camera on the open face of a section, including the contents in front of it.
const bend = (x:number, radius:number, dy=0): Props[string] =>
  [[x,floorY(x)+dy,depth(x)],[radius,0.36,0.19]];

export const PROPS: Props = {
  waist:[WAIST,[0.175,0.107,0.08]],
  organ:[[-0.03,2.86,0],[1.87,1.71,0.32]],
  stomach:[[0.025,3.23,0],[1.495,1.34,0.32]],
  outlet:[[-0.62,2.09,-0.03],[1.36,1.08,0.28]],
  dial:[DIAL,[0.37,0.37,0.085]],
  grain:bend(-0.465,0.593), clean:bend(0.375,0.654),
  muscle:bend(-0.45,0.541), tighten:bend(0.365,0.546),
  pocket:bend(-0.43,0.713), pool:bend(0.015,0.645), carry:bend(0.54,0.575),
  bubble:bend(-0.34,0.417), throat:bend(0,0.365), release:bend(0.315,0.527,0.085),
  vibration:bend(0.24,0.686,0.158), specimen:bend(0.035,1.097,0.187),
  front:bend(-0.759,0.532), gather:bend(-0.3,0.542), specks:bend(0.094,0.572),
  crumbs:bend(0.152,0.384,-0.064), rods:bend(0.429,0.394,-0.073),
  cleared:bend(0.809,0.703), hollow:bend(-0.514,0.466),
  bend:bend(-0.105,0.96,0.025), bounce:bend(0.123,0.632,0.009),
  loud:bend(0.348,0.822,0.13), meal:bend(-0.072,0.601), muffled:bend(0.257,0.467),
};

const pair = ['babu','gramin3','prop:waist'];
const twoShot = {sy:0.166, sx:-0.167, arc:4, push:1.023};
const face = {sy:0.025,sx:0.081,push:1.013,arc:-6,dof:22};
const matched = {sy:0.158,arc:-4,push:1,dof:10,settle:[0,0.45] as [number,number]};
// Lead is the travel time. The camera settles at the word and keeps drifting.
export const TAKES: Take[] = [
  {name:'hush', why:'Keep the listener visible until he looks up, then follow her eyes.',keys:[
    K(R.hush,pair,'MS',6,8,38,{...twoShot,sy:0.221}),
    K(w('hush','পেট'),pair,'CU',12,6,37,{move:'arc',lead:0.4,dur:0.47,sy:0.145,push:1.014,arc:3}),
    K(w('hush','গুড়গুড়')+0.98,'gramin3','MS',-9,3,36,
      {move:'dolly',lead:0.68,dur:0.68,sy:0.041,arc:-5,push:1.024})]},
  {name:'blush',why:'A sideways glance and a raised eyebrow. Leave the sari in view.',keys:[
    K(R.blush,'gramin3','CU',-4,3,35,face),
    K(w('blush','জানেন'),'gramin3','MCU',-11,5,38,
      {move:'arc',dur:0.81,lead:0.83,arc:-4,sy:0.034,push:1.025})]},
  {name:'clean',why:'Match the curved border to the stomach and descend to the last crumb.',keys:[
    K(R.clean,'prop:organ','CU',10,4,36,{arc:-9,sy:0.139,push:1.02,dof:12}),
    K(w('clean','পরিষ্কার'),'prop:grain','CU',-7,5,38,
      {move:'dolly',lead:1.18,dur:1.15,sy:0.123,arc:5,push:1.012,dof:9}),
    K(w('clean','করছে')+0.78,'prop:clean','CU',5,6,38,
      {move:'arc',lead:1.12,dur:1.12,sy:0.125,arc:2,push:1.009,dof:9})]},
  {name:'wall',why:'Trace the inside of the bend to three successive bands.',keys:[
    K(R.wall,'prop:organ','CU',-9,3,39,{sy:0.142,arc:6,push:1.018}),
    K(w('wall','অন্ত্রের'),'prop:outlet','CU',-2,5,38,
      {move:'arc',lead:0.75,dur:0.73,sy:0.16,push:1.021,arc:5}),
    K(w('wall','muscle'),'prop:muscle','CU',7,7,36,
      {move:'dolly',lead:0.9,dur:0.89,sy:0.161,push:1.015,arc:3,dof:10}),
    K(w('wall','সারাক্ষণ'),'prop:tighten','CU',-8,3,36,
      {move:'arc',lead:1.55,dur:1.54,sy:0.166,push:1.009,arc:-5,dof:9})]},
  {name:'push',why:'Move right with the pressure front, the liquid and finally the air pocket.',keys:[
    K(R.push,'prop:pocket','CU',-13,8,40,{arc:8,sy:0.136,push:1.023,dof:11}),
    K(w('push','তরল'),'prop:pool','CU',-2,4,37,
      {move:'arc',lead:1.09,dur:1.06,arc:5,sy:0.137,push:1.022,dof:11}),
    K(w('push','দেয়')+0.65,'prop:carry','CU',9,4,37,
      {move:'dolly',lead:1.31,dur:1.28,arc:4,sy:0.151,push:1.018,dof:10})]},
  {name:'pinch',why:'Follow the same pearl through the narrowing, then reveal the arcs.',keys:[
    K(R.pinch,'prop:bubble','CU',-8,5,35,{sy:0.184,push:1.012,arc:4,dof:7}),
    K(w('pinch','চেপে'),'prop:throat','CU',2,2,34,
      {move:'arc',lead:1.13,dur:1.12,sy:0.206,push:1.008,arc:3,dof:7}),
    K(w('pinch','আওয়াজ'),'prop:release','CU',8,4,37,
      {move:'dolly',lead:1.29,dur:1.26,sy:0.105,push:0.98,arc:4,dof:11})]},
  {name:'name',why:'The second ripple reaches full span as the caption supplies its name.',keys:[
    K(R.name,'prop:vibration','CU',15,5,38,{arc:-8,sy:0.088,push:0.975,dof:10}),
    K(w('name','borborygmi'),'prop:specimen','CU',-6,4,39,
      {move:'arc',lead:1.41,dur:1.39,sy:0.091,push:1.022,arc:-8,dof:13})]},
  {name:'empty',why:'Swing past the outlet to uncover the empty stomach and the dial.',keys:[
    K(R.empty,'prop:throat','MCU',-18,6,39,{arc:9,sy:0.175,push:0.951,dof:9}),
    K(w('empty','twist'),'prop:organ','CU',5,3,40,
      {move:'arc',lead:1.08,dur:1.08,sy:0.141,arc:7,push:1.016,dof:13}),
    K(w('empty','কয়েক'),['prop:stomach','prop:dial'],'MCU',7,2,37,
      {move:'arc',lead:0.82,dur:0.81,sy:0.27,sx:0.027,push:0.993,arc:-12,dof:13})]},
  {name:'wave',why:'Track the leading edge of a deeper contraction toward the specks.',keys:[
    K(R.wave,'prop:front','CU',-15,4,36,{arc:6,sy:0.195,push:1.021,dof:9}),
    K(w('wave','চলে'),'prop:gather','CU',-3,3,37,
      {move:'arc',lead:1.38,dur:1.36,sy:0.203,arc:5,push:1.018,dof:9}),
    K(w('wave','থাকা'),'prop:specks','CU',6,6,38,
      {move:'dolly',lead:0.87,dur:0.84,sy:0.175,push:1.012,arc:3,dof:10})]},
  {name:'sweep',why:'Ride low beside the crumbs and violet rods, then uncover the cleared floor.',keys:[
    K(R.sweep,'prop:crumbs','CU',-9,8,34,{sy:0.2,arc:6,push:1.015,dof:8}),
    K(w('sweep','ব্যাকটেরিয়া'),'prop:rods','CU',4,6,35,
      {move:'arc',lead:0.77,dur:0.77,sy:0.196,arc:4,push:1.013,dof:8}),
    K(w('sweep','পাঠায়')+0.47,'prop:cleared','CU',11,6,39,
      {move:'dolly',lead:1.29,dur:1.26,sy:0.154,arc:6,push:0.982,dof:10})]},
  {name:'echo',why:'Back out of the empty channel, follow the rebounds and rise with the sound.',keys:[
    K(R.echo,'prop:hollow','CU',-22,8,39,{sy:0.178,push:0.978,arc:11,dof:9}),
    K(w('echo','ফাঁপা'),'prop:bend','CU',-5,7,40,
      {move:'arc',lead:1.1,dur:1.08,sy:0.129,arc:7,push:1.016,dof:11}),
    K(w('echo','প্রতিধ্বনি'),'prop:bounce','CU',3,4,38,
      {move:'dolly',lead:0.84,dur:0.82,sy:0.179,arc:2,push:1.009,dof:8}),
    K(w('echo','জোরে'),'prop:loud','CU',9,5,37,
      {...matched,move:'arc',lead:0.69,dur:0.66})]},
  {name:'fed',why:'Repeat the bend after a meal and go closer as the sound dies among the crumbs.',keys:[
    K(R.fed,'prop:loud','CU',5,5,37,matched),
    K(w('fed','ডাকে'),'prop:meal','CU',-8,3,36,
      {move:'arc',lead:1.02,dur:1.02,sy:0.159,arc:4,push:1.019,dof:10}),
    K(w('fed','ভিড়ে'),'prop:muffled','CU',4,3,35,
      {move:'dolly',lead:1.19,dur:1.16,sy:0.029,push:1.012,arc:5,dof:7})]},
  {name:'returnroom',why:'Match the fading gold at her waist and recover the original two-shot.',keys:[
    K(R.returnroom,'gramin3','MS',-15,3,37,{sy:0.045,sx:0.023,push:0.973,arc:-3}),
    K(w('returnroom','বার'),pair,'MS',6,8,38,
      {...twoShot,sy:0.221,move:'arc',lead:0.77,dur:0.77})]},
  {name:'reply',why:'Repeat the close-up. Let her lift her chin and deliver the line.',keys:[
    K(R.reply,'gramin3','CU',-4,3,35,face),
    K(w('reply','Cleaning'),'gramin3','CU',-7,1,36,
      {move:'arc',lead:1.1,dur:1.09,sx:0.092,sy:0.04,push:1.017,arc:5,dof:23})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
