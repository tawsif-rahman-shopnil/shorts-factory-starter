import {K, type Take, type Kick, type Whip, type Flash, type Props, type Move} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, T} from '../../engine/core/clock';
import {BENCH, BOARD, BOARD_Y, BOOK_Y, CLOCK_FACE, deskX, EASEL, FIRST_X, LEAF, PAPER_Z,
  PICTURE_X, SEA_LEAF, top} from './layout';

const {x,width,height,pitch,cell}=BOARD;
const board=(y: number): Props[string]=>[[x,y,PAPER_Z],[width/2,height/2,0.028]];
const print=(px: number,py=BOOK_Y): Props[string]=>[[px,py,PAPER_Z],[LEAF/2,LEAF/2,0.038]];
export const PROPS: Props = {
  summerBook:[[-0.283,0.386,PAPER_Z],[0.098,0.111,0.071]],
  trail:[[0.043,0.435,0.062],[0.43,0.166,0.132]],
  year:[[0,0.686,0.065],[0.356,0.18,0.105]],
  cover:[[0,BENCH+0.161,0.127],[0.234,0.157,0.035]],
  blank:[[0,BENCH+0.161,0.081],[0.229,0.157,0.036]],
  tabs:[[0,0.825,0.106],[0.227,0.108,0.04]],
  ratioTab:[[-0.113,0.827,0.11],[0.104,0.09,0.028]],
  photoTab:[[0.113,0.827,0.11],[0.104,0.09,0.028]],
  young:board(BOARD_Y('five')), old:board(BOARD_Y('fifty')),
  tile:[[x-4.5*cell,BOARD_Y('fifty')-0.112,PAPER_Z],[0.099,0.088,0.027]],
  comparison:[[x,BOARD_Y('share')+pitch/2,PAPER_Z],[width/2,(pitch+height)/2,0.04]],
  unfolded:[[-0.048,BOOK_Y,0.04],[0.574,0.16,0.123]],
  school:print(FIRST_X[0],top('firsts')+0.166), cycle:print(FIRST_X[1],top('firsts')+0.166),
  surf:print(FIRST_X[2],top('firsts')+0.166),
  brain:[[-0.55,BOOK_Y,0.119],[0.088,0.099,0.04]],
  startFile:print(PICTURE_X[0]), middleFile:print(PICTURE_X[1]), endFile:print(PICTURE_X[2]),
  filed:print(-0.33), pocket:print(0), copies:[[ -0.165,0.727,0.147],[0.326,0.222,0.115]],
  tray:[[0.389,0.662,0.162],[0.181,0.175,0.131]],
  lone:print(-0.608), unfilled:[[0,BOOK_Y,0.038],[0.766,0.164,0.101]],
  closed:print(0),
  // Include the tip and ferrule as the brush works across the painting.
  sketch:[[EASEL[0],EASEL[1],EASEL[2]+0.099],[SEA_LEAF/2,SEA_LEAF/2,0.195]],
  dial:[CLOCK_FACE,[0.356,0.356,0.152]],
  panorama:[[EASEL[0],0.935,0.096],[1.52*SEA_LEAF,0.308,0.109]],
};

for (const name of ['summerBook','trail','young']) PROPS[name][0][0]+=deskX('summer');
for (const name of ['school','cycle','surf']) PROPS[name][0][0]+=deskX('firsts');

// K accepts real-word timestamps. The camera engine snaps each R entry to S(beat).
// Lead includes the full move so that the new subject arrives on the word.
function land(dur: number, sy=0.15, push=1.02, arc=2, move: Move='arc') {
  return {dur,lead:dur,move,sy,push,arc};
}
export const TAKES: Take[] = [
  {name:'summer',why:'The printed kite leaves the cover and tows the extra fold into view.',keys:[
    K(R.summer,'kid','MCU',-3,3,32,{sy:0.082,push:1.02,arc:4,dof:9}),
    K(T('summer','ছুটি'),['kid','prop:summerBook'],'MS',-5,4,34,{...land(0.65,0.25,0.953,5),sx:-0.215,dof:8}),
    K(T('summer','শেষ'),['kid','prop:trail'],'MCU',5,7,34,{...land(1.32,0.11,1.012,-5),dof:8})]},
  {name:'blink',why:'Keep the dart of red at frame right. The fan vanishes under the blink.',keys:[
    K(R.blink,['man','prop:year'],'MS',0,5,34,{sy:0.23,push:1.01,arc:-4,dof:8,settle:[0,0.4]}),
    K(T('blink','বছর'),['man','prop:year'],'MCU',-8,3,32,{...land(0.88,0.105,1.012,5),dof:8}),
    K(T('blink','পলকে'),'man','MS',-2,2,33,{...land(0.66,0.08,1.045,4),dof:9})]},
  {name:'question',why:'Orbit the question and let the cover swing past the left edge.',keys:[
    K(R.question,'prop:cover','CU',13,7,34,{sy:0.146,push:1.019,arc:-9}),
    K(T('question','পাকা'),'prop:cover','MCU',-12,11,36,land(0.79,0.125,0.97,-3)),
    K(T('question','নেই'),'prop:blank','CU',4,2,34,land(1.9,0.13,1.006,2))]},
  {name:'tabs',why:'Two raised markers. Follow the divided rectangle to the first explanation.',keys:[
    K(R.tabs,'prop:cover','CU',5,3,33,{sy:0.11,push:1,arc:0}),
    K(T('tabs','theory'),['prop:tabs','prop:cover'],'MCU',7,6,35,land(0.96,0.136,1.018,-4)),
    K(T('tabs','অনুপাত'),'prop:ratioTab','MCU',-4,4,31,land(1.04,0.147,1.042,4))]},
  {name:'five',why:'Move from the child to the five full-width strips, then square up to the gold one.',keys:[
    K(R.five,'kid','MCU',-6,3,34,{sy:0.055,sx:-0.09,arc:8,push:1.025}),
    K(T('five','কাছে'),['kid','prop:young'],'MCU',-8,8,37,{...land(0.87,0.135,1.03,6),dof:9}),
    K(T('five','পাঁচ'),'prop:young','CU',-5,6,32,land(1.21,0.17,1.02,5))]},
  {name:'fifty',why:'Hold the full grid beside the adult while his gaze drops to the corner.',keys:[
    K(R.fifty,'man','MCU',-6,3,34,{sy:0.055,sx:-0.09,arc:7,push:1.015}),
    K(T('fifty','কাছে'),['man','prop:old'],'MCU',-7,5,36,{...land(0.88,0.14,1.012,5),dof:9})]},
  {name:'oneYear',why:'Cut on একটা to the single cell and settle as it turns gold on বছর.',keys:[
    K(T('fifty','একটা'),'prop:tile','MS',-10,8,32,{sy:0.225,push:1.05,arc:4,settle:[0.08,T('fifty','বছর')-T('fifty','একটা')]})]},
  {name:'share',why:'Both grids lie in one plane. Keep their left edges and the scale exactly aligned.',keys:[
    K(R.share,'prop:old','CU',0,0,32,{sy:0.15,arc:0,push:1.02}),
    K(T('share','বছর'),'prop:comparison','MS',0,0,32,land(1.37,0.24,1.027,0,'dolly'))]},
  {name:'album',why:'Match the other marker, travel with its hinge and reveal the empty mounts.',keys:[
    K(R.album,'prop:photoTab','CU',7,5,33,{sy:0.149,push:1.012,arc:-6}),
    K(T('album','theory'),['prop:tabs','prop:cover'],'MCU',-6,9,35,land(0.79,0.12,1.019,-4)),
    K(T('album','অভিজ্ঞতা'),'prop:unfolded','MCU',5,7,35,{...land(1.13,0.15,1.028,-4),dof:9})]},
  {name:'firsts',why:'Hold on the eyes during the wide caption, then visit each picture on its noun.',keys:[
    K(R.firsts,'kid','MCU',-5,0.5,32,{sy:0.096,push:1.025,arc:8}),
    K(T('firsts','স্কুল'),'prop:school','MCU',-6,7,32,land(0.45,0.152,1.02,3)),
    K(T('firsts','সাইকেল'),'prop:cycle','MCU',0,4,32,land(0.64,0.152,1.025,3,'dolly')),
    K(T('firsts','সমুদ্র'),'prop:surf','MCU',6,3,32,land(0.7,0.152,1.022,1,'dolly'))]},
  {name:'keep',why:'Track the three prints as their edges slide under the gold corners.',keys:[
    K(R.keep,['prop:brain','prop:startFile'],'MCU',-10,7,35,{sy:0.166,push:1.045,arc:6}),
    K(T('keep','নতুন'),'prop:startFile','MS',-5,5,34,land(0.7,0.181,1.03,4)),
    K(T('keep','যত্ন'),'prop:middleFile','MS',0,5,34,land(0.59,0.181,1.03,4,'dolly')),
    K(T('keep','রাখে'),'prop:endFile','MCU',6,4,34,land(0.66,0.161,1.034,2,'dolly'))]},
  {name:'stretch',why:'Keep the wave on the right as the other prints stretch away from it.',keys:[
    K(R.stretch,'prop:endFile','CU',7,3,32,{sy:0.154,push:1.012,arc:2}),
    K(T('stretch','লম্বা'),'prop:unfolded','MCU',-7,8,36,{...land(1.81,0.13,1.053,9),dof:9})]},
  {name:'route',why:'One lateral track. Give the identical boxes room to enter ahead of his hand.',keys:[
    K(R.route,'man','FS',-4,1,36,{sx:-0.24,sy:0.046,settle:[0.19,0.8],push:0.941,arc:9,track:6,dof:6})]},
  {name:'repeat',why:'A second copy misses the memory pocket and drops into a separate tray.',keys:[
    K(R.repeat,['prop:filed','prop:pocket'],'MCU',-9,7,35,{sy:0.165,push:1.032,arc:7}),
    K(T('repeat','জানি'),'prop:copies','CU',1,4,34,land(0.76,0.148,1.005,3)),
    K(T('repeat','না'),['prop:pocket','prop:tray'],'MCU',10,10,35,land(1.19,0.171,1.043,-3))]},
  {name:'empty',why:'Take the same route backwards along the blank folds, pause and fold them shut.',keys:[
    K(R.empty,'prop:lone','CU',-7,4,33,{sy:0.15,push:0.97,arc:4}),
    K(T('empty','ফাঁকা'),'prop:unfilled','MCU',8,8,36,land(1.97,0.124,1.008,-5)),
    K(T('empty','গেছে'),'prop:closed','MCU',0,4,33,land(0.93,0.147,1.019,3))]},
  {name:'paint',why:'Match the blank mount to the easel. Reveal the tower, then follow the brush.',keys:[
    K(R.paint,'prop:sketch','MCU',-14,4,33,{sy:0.147,push:1.032,arc:-4}),
    K(T('paint','করুন'),['man','prop:sketch'],'MCU',-9,2,35,{...land(1.26,0.148,0.978,-4),dof:6}),
    K(T('paint','জায়গা'),['man','prop:sketch'],'MS',-13,0,37,{...land(0.76,0.224,1.01,1),dof:3}),
    K(T('paint','শেখা'),'prop:sketch','MS',-16,5,32,land(0.89,0.195,1.038,2))]},
  {name:'longer',why:'The clock never rests. Meet the kite again as it frees the new pictures.',keys:[
    K(R.longer,'prop:dial','CU',-6,2,33,{sy:0.167,push:1.037,arc:8}),
    K(T('longer','লম্বা'),['prop:dial','prop:panorama'],'MCU',-7,2,36,{...land(1.05,0.095,1.033,5),dof:5})]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
