import React from 'react';
import {cl, ease} from '../../engine/core/clock';
import type {Fx} from './stage';
import {BOOK, PAGE_Y, type Coat} from './layout';
import {BLUE, GOLD, INK, IVORY, RED, box, clip, fill, line, local, oval, pencil, trace, type G} from './ink';
import {BAND, stripes} from './fabric';
import {insect} from './fly';
import {sketch} from './equine';
import {Cutout, Solid} from './surface';

const teal='#276267', pen='#333446', paper='#fff1cd';
type XY=[number,number];
const curve=(count:number,fn:(u:number)=>XY)=>Array.from({length:count+1},(_,i)=>fn(i/count));
function stock(g:G) {
  fill(g,box(-718,-1015,1436,2030,30),paper,12,pen);
  fill(g,'M-712 -973 Q-644 -951 -650 -588 L-649 975 L-712 980 Z','#e7d2a5');
  line(g,'M-624 -943 V942 M-605 -943 V942','#c69061',4);
  for(let i=-8;i<=8;i++){
    const y=i*111;
    fill(g,oval(-678,y,17),'#715547');
    line(g,'M-733 '+(y+4)+' q14 -31 59 -7',INK,21);
    line(g,'M-733 '+y+' q14 -32 59 -7','#ecb755',11);
  }
  line(g,'M-540 -900 H599 M-536 891 H588',teal,6);
  line(g,'M-540 -882 H599','#bd855a',3);
  for(let i=0;i<6;i++)line(g,'M-500 '+(529+i*53)+' h1018','#deca9c',3);
  for(let i=0;i<310;i++){
    const x=Math.sin(i*135.241)*624,y=Math.cos(i*31.17)*1001;
    fill(g,oval(x,y,2.3,1.3),'rgba(118,83,49,0.16)');
  }
}

// The pencil and the partially drawn question mark use the same sampled path.
const hook:[number,number][] = [
  ...curve(26,t=>[-64+132*t, -47-94*4*t*(1-t)]),
  ...curve(20,t=>[68-68*(1-Math.cos(t*Math.PI))/2,-47+96*t]),
];
function question(g:G,x:number,y:number,k:number,t=1,hand=0) {
  local(g,x,y,k,()=>{
    const tip=trace(g,hook,t/0.81,RED,34);
    const f=ease((t-0.81)/0.12);
    if(t>0.91) fill(g,oval(0,107,21*ease((t-0.91)/0.09)),RED);
    if(hand>0) pencil(g,tip.x+1040*(1-hand),tip.y*(1-f)+107*f-220*(1-hand),-0.24,705,0.88);
  },-0.14);
}

function lion(g:G,eyes:number) {
  local(g,-306,-375,1,()=>{
    const mane=`M-166 -186 L-130 -181 Q-118 -249 -45 -225 L-13 -259 L37 -216
      Q119 -246 135 -183 L190 -198 L179 -141 Q251 -121 220 -54 L256 -27
      L224 9 Q252 64 205 99 L208 151 L163 149 Q148 213 93 208 L48 249
      L8 224 L-47 251 L-72 217 Q-163 221 -170 161 L-224 148 L-210 98
      Q-270 72 -235 10 L-259 -40 L-218 -64 Q-244 -118 -174 -139 Z`;
    fill(g,mane,'#ac5734',16,pen);
    for(const s of [-1,1]){
      fill(g,oval(s*119,-106,61),'#f0ae49',13,pen);
      fill(g,oval(s*119,-104,32),'#8a3d31');
      line(g,'M'+(s*193)+' 18 q'+(-s*7)+' 57 '+(-s*46)+' 61',pen,9);
    }
    fill(g,'M-136 -39 Q-155 -163 -39 -143 L0 -150 Q135 -161 153 -51 L134 79 Q112 160 6 156 Q-119 172 -134 66 Z','#f4b857',14,pen);
    for(const s of [-1,1]){
      const x=56*s+12;
      fill(g,oval(x,-35,44,51),IVORY,10,pen);
      fill(g,oval(x+21*eyes,-26,18,25),pen);
      fill(g,oval(x+21*eyes+6,-35,6),IVORY);
      local(g,x,-103+7*s,1,()=>fill(g,'M-51 0 Q-7 -34 52 -9 Q17 -6 -37 13 Z',pen),s*0.31);
    }
    fill(g,'M-68 73 Q-61 2 21 25 Q110 0 112 66 Q104 130 23 106 Q-72 145 -68 73 Z',IVORY,10,pen);
    fill(g,'M-17 18 Q25 1 65 14 Q64 37 25 53 Q-12 37 -17 18 Z',pen);
    line(g,'M25 48 V70 Q2 96 -24 78 M25 70 Q40 89 72 78',pen,9);
    line(g,'M-47 60 L-165 42 M-47 80 L-154 109 M91 56 L186 28 M87 80 L197 94',pen,6);
  },-0.12);
  question(g,-40,-648,0.82);
}
function heating(g:G,t:number) {
  local(g,-305,-637,1,()=>{
    for(let i=0;i<12;i++) local(g,0,0,1,()=>line(g,'M0 -104 L-6 -141','#d98021',16),i*Math.PI/6);
    fill(g,oval(0,0,78),GOLD,12,pen);
    line(g,'M-51 -9 Q-41 -49 1 -54','#fff6ac',15);
  });
  question(g,419,-639,0.93);
  for(let i=0;i<3;i++){
    const u=cl(t*1.25-i*0.11);
    const points=curve(42,q=>[-159+114*i+19*Math.sin(q*8+i),-296-q*(219+55*(i===1?1:0))]);
    trace(g,points,u,IVORY,35);
    const tip=trace(g,points,u,'#157eac',19);
    if(u>0.05) local(g,tip.x,tip.y,ease((u-0.05)/0.28),
      ()=>fill(g,'M-40 18 L-3 -47 L44 16 L1 5 Z','#157eac',5,'#157eac'));
  }
}

function sample(g:G,y:number,kind:Coat,marks:XY[],circle=0) {
  local(g,0,y,1,()=>{
    const square=box(-465,-139,930,278,28);
    fill(g,box(-455,-124,930,278,28),'#d5b27f');
    fill(g,square,kind==='black'?BAND:IVORY,13,pen);
    if(kind==='striped') clip(g,square,()=>{
      local(g,0,746,0.72,()=>stripes(g));
    });
    g.setLineDash([19,19]);
    line(g,box(-443,-117,886,234,18),kind==='white'?'#c0a682':'#c89654',5);
    g.setLineDash([]);
    for(const [x,y0] of marks) local(g,x,y0,kind==='striped'?0.36:0.31,
      ()=>insect(g,0,0.4,0.33,true),x*0.003);
    if(circle>0) trace(g,curve(76,u=>[110*Math.cos(u*6.65-0.9),-3+96*Math.sin(u*6.65-0.9)]),circle,RED,16);
  });
}
function observations(g:G,fx:Fx) {
  sample(g,-568,'white',[[-341,-23],[-198,70],[-117,-59],[26,24],[206,-39],[349,49]]);
  sample(g,-203,'black',[[-330,51],[-215,-51],[-67,47],[94,-43],[239,40],[336,-32]]);
  sample(g,162,'striped',[[0,10]],fx.circle);
}

export function cover(g:G) {
  fill(g,box(-730,-1023,1460,2046,54),teal,20);
  fill(g,box(-617,-966,1293,1932,29),'#f6dba0',15,INK);
  line(g,box(-580,-925,1210,1850,23),'#986038',9);
  line(g,'M-666 -970 V966','#64b8a6',16);
  local(g,7,-339,1,()=>{
    fill(g,box(-493,-234,986,453,23),IVORY,15,pen);
    line(g,'M-402 -171 H401 M-391 156 H396',BLUE,9);
    g.font='900 296px "Archivo Black",sans-serif'; g.textAlign='center';g.textBaseline='middle';
    g.fillStyle=pen;g.fillText('2019',0,4,738);
    fill(g,box(-501,624,1002,292,20),teal,14,pen);
    g.fillStyle=IVORY;g.font='900 182px "Archivo Black",sans-serif';g.fillText('England',0,771,889);
  });
  line(g,'M-373 777 Q-243 721 -122 764 M127 750 Q249 702 376 761','#ab7139',9);
  local(g,0,753,0.62,()=>insect(g,0,0.56,0));
}

function predator(g:G,fx:Fx) {
  sketch(g,296,-130,0.31);
  sketch(g,136,113,0.36);
  sketch(g,271,307,0.32);
  lion(g,fx.eyes);
}
function leaf(g:G,fx:Fx) {
  stock(g);
  if(fx.beat==='landings') { observations(g,fx); return; }
  if(fx.beat==='why') {
    sketch(g,0,290,0.49);
    question(g,-337,-626,1.13,fx.question,fx.pencil);
    return;
  }
  if(fx.beat==='cooling'){
    sketch(g,26,298,0.464);
    heating(g,fx.arrows);
  }
  // The shadow, underside and moving diagonal crease cross the same corner
  // on the two sides of the cut. The previous drawing stays on its own leaf.
  if(fx.leaf<1){
    const edge=1656-3376*fx.leaf;
    const region='M-757 -1043 H730 V'+(edge-730)+' L-757 '+(edge+757)+' Z';
    clip(g,box(-717,-1010,1434,2020,29),()=>{
      clip(g,region,()=>{
        if(fx.beat==='cooling') stock(g);
        predator(g,fx);
      });
      const fold=Math.min(212,fx.leaf*867);
      const a=edge-727, b=edge-1018;
      line(g,'M727 '+(a+17)+' L'+(b+17)+' 1018','rgba(72,45,37,0.22)',32);
      fill(g,'M727 '+a+' L'+b+' 1018 L'+(b-fold)+' 1018 Q'+(b-39)+' '+(1018-fold)+' 727 '+(a-fold)+' Z','#f2d597',8,'#a07553');
    });
  }
}

export function Notebook({fx}:{fx:Fx}) {
  return <group name="field book" position={[BOOK,PAGE_Y,0]}>
    <Solid p={[0,0,-0.305]} s={[11,15,0.35]} m="#74503c"/>
    <Solid p={[0,0,-0.102]} s={[1.516,2.107,0.034]} m={teal}/>
    <Solid p={[0,0,-0.047]} s={[1.452,2.048,0.057]} m="#eac789"/>
    <Solid p={[-0.732,0,-0.045]} s={[0.086,2.088,0.077]} m={BLUE}/>
    <Cutout name="cream paper" w={1500} h={2050} p={[0,0,0]} pixels={fx.beat==='why'?2688:1920}
      draw={g=>leaf(g,fx)}/>
    {fx.close>0 && <group position={[-0.735,0,0.03]} rotation={[0,-Math.PI*(1-fx.close),0]}>
      <Solid p={[0.736,0,0]} s={[1.461,2.05,0.019]} m={teal}/>
      <Cutout name="closing cover" w={1500} h={2080} p={[0.736,0,0.02]} pixels={1664} draw={cover}/>
    </group>}
  </group>;
}
