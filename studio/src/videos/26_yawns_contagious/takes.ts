import {K, type Flash, type Kick, type Props, type Take, type Whip} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, T} from '../../engine/core/clock';
import {book, pad} from './layout';
import {olderKid} from './cast';

// A real page detail projected into a world box. The thin margin includes
// the paper curl and the pencil point as it passes above the sheet.
function detail(sheet: typeof book, x: number, y: number, halfWidth: number, halfHeight: number): Props[string] {
  return [sheet.point(x,y), [halfWidth/1000, (halfHeight*Math.cos(sheet.tilt)+13)/1000,
    (halfHeight*Math.sin(sheet.tilt)+13)/1000]];
}
export const PROPS: Props = {
  word: detail(book,208,-20,189,127),
  bookmark: detail(book,362,-67,58,157),
  paw: detail(book,307,-156,95,78),
  chimps: detail(book,-220,-2,198,168),
  dogs: detail(book,220,-2,198,168),
  spread: detail(book,0,0,432,218),
  blank: detail(pad,0,-102,176,114),
  hats: detail(pad,0,-36,315,174),
  boater: detail(pad,-155,-32,142,105),
  fedora: detail(pad,155,-32,142,105),
  readers: detail(pad,-164,-22,169,171),
  heart: detail(pad,83,-33,98,115),
  link: detail(pad,171,-28,170,132),
  doubt: detail(pad,253,-21,112,143),
  sheet: detail(pad,0,-19,344,187),
};

const land = (dur: number) => ({move:'arc' as const, dur, lead:dur});
const paper = {dof:7, sy:0.14, arc:2.5, push:1.021};
const single = {dof:22, arc:3, push:1.02};
const group = {dof:12, arc:3, sy:0.115, push:1.015};
// The rig measures the cheeks. Leave space for the reader's flared hair
// and for the ends of the hat brims when the pair turn to one another.
const close = {...single, sx:-0.012, sy:-0.045, settle:[0.12,2.5] as [number,number], push:0.978};
const two = {...group, sx:-0.022, sy:0.224, push:1.012};
const pair = ['youngman','youngwoman'];
const trio = ['grandma',...pair];
const opening = (at: number) =>
  K(at,'youngwoman','MCU',177,4,39,{...single,arc:4,sx:-0.07,sy:-0.034,push:1.041});
const family = {sy:0.109,arc:0,push:1,dof:10,settle:[0,0.4] as [number,number]};
const match = {sy:0.093,arc:0,push:1,dof:9,settle:[0,0.4] as [number,number]};

export const TAKES: Take[] = [
  {name:'dare', why:'Meet her stare and stay for the small catch in her breath.', keys:[
    opening(R.dare),
    K(T('dare','আপনি'),'youngwoman','CU',182,1,36,{...close,...land(0.81),arc:-4}),
    K(T('dare','কেন'),'youngwoman','MCU',176,5,39,{...single,move:'arc',lead:0.14,dur:0.87,arc:2,sx:-0.068,push:1.008}),
  ]},
  {name:'triggers', why:'Travel from the dipping hat through the sound marks to the word on the page.', keys:[
    K(R.triggers,pair,'MCU',166,9,56,{...two,arc:10}),
    K(T('triggers','শুনলে'),pair,'MCU',185,6,54,{...two,...land(0.68),arc:5}),
    K(T('triggers','পড়লেও'),'prop:word','CU',198,12,36,{...paper,...land(0.9),arc:-9,sy:0.122}),
  ]},
  {name:'echo', why:'Hold the full yawn, then reveal her friend pointing back.', keys:[
    K(R.echo,'youngwoman','CU',184,3,37,{...close,arc:-6}),
    K(T('echo','নাম'),pair,'MCU',171,7,54,{...two,...land(0.83),arc:7}),
  ]},
  {name:'why', why:'From the unmarked paper to her brows, then both palms.', keys:[
    K(R.why,'prop:blank','CU',174,56,37,{...paper,push:1.008}),
    K(T('why','Scientist-রা'),'expert','MCU',187,8,41,{...single,move:'arc',lead:0.12,dur:1.01,arc:-6}),
    K(T('why','নিশ্চিত'),'arms:expert','MCU',176,6,42,{...land(0.73),arc:5,sy:0.40,push:1.019}),
  ]},
  {name:'clues', why:'Trace the arch between the two hats. End on the grey brim.', keys:[
    K(R.clues,'prop:hats','CU',174,61,39,{...paper,sy:0.222,arc:4,push:1.038,settle:[0,0.4]}),
    K(T('clues','interesting'),'prop:boater','MCU',181,56,36,{...paper,...land(0.52),sy:0.116}),
    K(T('clues','পাওয়া'),'prop:hats','CU',183,61,38,{...paper,...land(0.84),sy:0.238,push:1.009}),
    K(T('clues','গেছে'),'prop:fedora','CU',178,55,36,{...paper,move:'arc',lead:0.1,dur:0.74,sy:0.35,push:1.01}),
  ]},
  {name:'stranger', why:'Match the fedora, open to the unmoved reader, then find Grandma.', keys:[
    K(R.stranger,'shopper2','CU',180,3,39,{...single,sy:-0.086,arc:2,push:1.006,sx:0.016,settle:[0,0.4]}),
    K(T('stranger','অচেনা'),['shopper2','youngwoman'],'MCU',177,9,56,{...two,...land(0.94),arc:-6,sx:-0.045,sy:0.24,push:1.021}),
    K(T('stranger','মানুষ'),['grandma','shopper2','youngwoman'],'CU',181,19,73,{...family,...land(0.73)}),
  ]},
  {name:'friend', why:'Hold the same row, replacing the fedora with the familiar boater.', keys:[
    K(R.friend,trio,'CU',181,19,73,family),
    K(T('friend','হাই'),pair,'MCU',188,9,55,{...two,...land(0.67),arc:-6}),
    K(T('friend','বেশি'),'youngwoman','CU',175,3,37,{...close,...land(0.64),arc:6}),
  ]},
  {name:'bond', why:'Follow the lean of the sketches. Let the question mark complicate the heart.', keys:[
    K(R.bond,'prop:readers','CU',174,52,37,{...paper,arc:6,push:1.017}),
    K(T('bond','empathy'),'prop:heart','CU',182,55,36,{...paper,...land(0.81),push:1.008}),
    K(T('bond','আর'),'prop:link','CU',186,51,38,{...paper,...land(0.58),arc:-5}),
    K(T('bond','আছে'),'prop:sheet','CU',178,55,40,{...paper,...land(0.79),push:0.985}),
  ]},
  {name:'sync', why:'Move out from one face to three different tilts, then one tilt.', keys:[
    K(R.sync,'youngwoman','MCU',177,5,40,{...single,arc:3,sx:-0.105,settle:[0,0.4]}),
    K(T('sync','অবস্থা'),trio,'CU',174,19,73,{...group,...land(1.05),arc:8,push:1.014}),
  ]},
  {name:'together', why:'Read the common slump and lift head-on. A little cap enters below them.', keys:[
    K(R.together,trio,'CU',180,20,74,{...group,arc:0,sy:0.114,push:1.034}),
    K(T('together','সতর্ক'),trio,'CU',180,19,72,{...group,...land(0.46),arc:0,sy:0.128}),
    K(T('together','মজার'),trio,'CU',185,26,74,{...group,...land(0.63),sy:0.046,arc:-4,push:1.006}),
  ]},
  {name:'little', why:'At cap height, use the orange bookmark and top of the book as a measuring stick.', keys:[
    K(R.little,['youngwoman','kid','prop:bookmark'],'CU',187,4,68,{...group,arc:-7,sy:0.104,push:1.018}),
    K(T('little','হাই'),['youngwoman','kid','prop:bookmark'],'CU',178,2,66,{...match,...land(1.04)}),
  ]},
  {name:'older', why:'Same lens and eye line. The cap clears the book. Follow the look to the paw.', keys:[
    K(R.older,['youngwoman',olderKid,'prop:bookmark'],'CU',178,2,66,match),
    // Include the dogs below the paw so the caption clears the puppy throughout the move.
    K(T('older','নয়'),['prop:paw','prop:dogs'],'CU',179,13,34,{...paper,...land(0.93),arc:2,sy:0.21}),
  ]},
  {name:'animals', why:'One pair per leaf. Pass over the gutter as the first dog opens its mouth.', keys:[
    K(R.animals,'prop:chimps','CU',175,13,37,{...paper,arc:5,push:1.02}),
    K(T('animals','কুকুরের'),'prop:dogs','CU',184,11,37,{...paper,...land(0.56),arc:-4,push:1.026}),
    K(T('animals','গেছে'),'prop:spread','CU',178,12,42,{...paper,move:'arc',dur:0.91,lead:0.13,push:0.979}),
  ]},
  {name:'debate', why:'The point stops short of the question. Rise with it to the lifted eyebrow.', keys:[
    K(R.debate,'prop:sheet','CU',184,61,41,{...paper,arc:-5,sy:0.251,settle:[0,0.4]}),
    K(T('debate','empathy-র'),'prop:link','CU',176,54,36,{...paper,...land(0.83)}),
    K(T('debate','বিতর্ক'),'prop:doubt','MCU',181,55,36,{...paper,...land(0.81),push:1.009}),
    K(T('debate','আছে'),'expert','MCU',174,6,39,{...single,move:'arc',lead:0.23,dur:0.94,arc:5}),
  ]},
  {name:'callback', why:'Repeat the first look, her palm and point, then pull out for one last catch.', keys:[
    opening(R.callback),
    K(T('callback','কতবার'),'youngwoman','MS',181,6,41,{...single,...land(0.51),sx:-0.21,sy:-0.063,arc:-3,push:1.006}),
    K(T('callback','লিখুন'),'youngwoman','MCU',178,4,38,{...single,...land(0.48),sx:-0.067,push:1.032}),
    K(T('callback','আপনি'),pair,'MCU',185,9,59,{...two,move:'arc',lead:0.33,dur:0.78,arc:-5}),
  ]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
