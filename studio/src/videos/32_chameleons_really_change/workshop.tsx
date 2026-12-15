import React from 'react';
import {FACE, LOOKS} from '../../engine/chars/charparts';
import {ease, cl} from '../../engine/core/clock';
import {Art, Block, INK, ink, oval, rect, shape, stroke, type Pen} from './art';
import {profile} from './animal';
import {Bench} from './bench';
import {BOOK, PALETTE, GREEN, GOLD} from './layout';
import {tint} from './motifs';
import type {Fx} from './stage';

const BLUE='#327acb';
function daub(g:Pen,x:number,y:number,c:string,k:number) {
  g.save(); g.translate(x,y); g.scale(k,k);
  oval(g,3,10,48,27,'#5d282a50');
  shape(g,'M-49 9 Q-46 -21 -21 -21 Q12 -23 12 -38 C14 -15 55 -15 45 11 '+
    'Q30 38 -9 31 Q-55 30 -49 9Z',c,5);
  stroke(g,'M-32 -1 Q-27 -8 -12 -9',tint('#ffffff',c,0.35),7);
  shape(g,'M-34 16 Q5 36 38 5 Q33 33 -21 25Z','#51223851');
  g.restore();
}

function paper(g:Pen,fx:Fx) {
  for(const s of [-1,1]) {
    g.save(); g.scale(s,1);
    shape(g,'M0 -241 Q66 -289 425 -263 L436 254 Q87 239 0 274Z','#d6b987',6);
    stroke(g,'M20 250 Q176 223 431 232','#947550',3);
    shape(g,'M0 -258 Q53 -295 417 -273 L422 222 Q147 207 0 244Z','#fcf1ce',6);
    shape(g,'M4 -255 Q65 -288 116 -276 Q24 -273 34 234 L4 241Z','#dfc29d');
    stroke(g,'M19 -237 Q14 -79 26 202','#a6895f',3);
    g.restore();
  }
  shape(g,'M350 -275 L417 -211 L417 -273Z','#ba925b',4);
  shape(g,'M350 -275 Q363 -219 352 -209 L417 -211Z','#efd4a7',5);
  stroke(g,'M-407 -241 H-72 M-405 187 L-80 198','#b8795f',3);
  // Botanical pencil studies on the facing page. No invented text.
  for(let j=0;j<3;j++) {
    g.save(); g.translate(-325+64*j,132-j*91); g.rotate(-0.35+j*0.47);
    shape(g,'M0 0 Q-52 -137 100 -174 Q109 -28 0 0Z','#ebe0b0',5,'#5c765f');
    stroke(g,'M-14 31 L83 -145 M36 -65 l-5 -42 M53 -94 l30 3','#597466',4);
    g.restore();
  }
  const pencil='#475875';
  stroke(g,'M-63 -103 Q-224 -208 -325 -155','#a68b6c',4);
  stroke(g,'M179 -198 C185 -243 266 -246 260 -200 C257 -170 212 -184 216 -142',pencil,13);
  oval(g,215,-119,9,9,pencil);
  g.setLineDash([5,10]); stroke(g,'M204 -112 Q110 -113 132 -59',pencil,4); g.setLineDash([]);
  g.save(); g.translate(213,2); g.scale(0.305,0.305); profile(g,true); g.restore();
  for(const s of [-1,1]) {
    const x=226+66*s,k=0.24+0.76*fx.daubs;
    stroke(g,'M'+(x-27*s)+' 31 Q'+x+' 52 '+x+' 82',pencil,3);
    daub(g,x,118,tint('#f4dfb2',s<0?BLUE:GOLD,k),0.87);
    stroke(g,'M'+(x-12)+' 80 l24 3',INK,5);
  }
}

function board(g:Pen) {
  const silhouette='M-248 19 C-272 -222 192 -233 255 -56 C291 60 164 215 -17 149 '+
    'Q-85 120 -166 131 Q-241 116 -248 19Z';
  shape(g,silhouette,'#ac6636',9);
  g.translate(0,-9); shape(g,silhouette,'#f1cb8c',6);
  stroke(g,'M-215 -46 Q-115 -196 76 -158','#ffedae',7);
  oval(g,170,78,37,27,'#743d29',6,INK,-0.6);
  oval(g,173,81,29,20,'#965631',0,INK,-0.6);
  daub(g,-102,-35,BLUE,1.07); daub(g,31,-35,GOLD,1.07);
}
function tip(t:number) {
  if(t<0.42) return [-115+153*t/0.42,-44+14*Math.sin(t*Math.PI/0.42)];
  const u=cl((t-0.42)/0.58);
  return [38-114*Math.sin(u*Math.PI)+61*u,-44+113*(1-(1-u)**3)+16*Math.sin(u*Math.PI)];
}
function paint(g:Pen,t:number) {
  if(!t) return;
  for(let i=0;i<76 && i/76<t;i++) {
    const u=i/76,v=Math.min((i+1)/76,t);
    const a=tip(u),b=tip(v);
    const c=tint(BLUE,GREEN,ease((u-0.3)/0.27));
    const path='M'+a.join(' ')+' L'+b.join(' ');
    stroke(g,path,c,32+10*Math.sin(Math.PI*u));
    stroke(g,'M'+a[0]+' '+(a[1]-9)+' L'+b[0]+' '+(b[1]-9),tint(c,'#fffcb1',0.32),5);
  }
}
function brush(g:Pen,fx:Fx) {
  const [x,y]=tip(fx.sweep),lift=fx.brushLift;
  g.translate(x+35*lift,y-62*lift); g.rotate(-0.77-0.14*lift+0.1*Math.sin(Math.PI*fx.sweep));
  g.save(); g.translate(9,12+19*lift);
  stroke(g,'M1 0 H377','#582b2844',36); g.restore();
  const load=tint(BLUE,GREEN,ease((fx.sweep-0.3)/0.27));
  shape(g,'M0 0 Q29 -25 67 -16 L72 17 Q29 24 0 0Z','#713932',5);
  shape(g,'M0 0 Q23 -20 45 -14 Q37 -4 48 11 Q24 18 0 0Z',load,3);
  ink(g,'M94 0 L348 0','#b94a27',24,4);
  rect(g,60,-18,54,36,4,'#91c3cf',5);
  stroke(g,'M64 -8 H103','#effcfc',5);
  stroke(g,'M100 -13 V14',INK,3);
  // Only the painter's cuff and hand enter this overhead shot.
  const shirt=LOOKS.man.main;
  shape(g,'M254 24 Q325 47 395 62 L709 127 L699 260 L349 150 Q278 126 222 64Z',shirt,8);
  shape(g,'M278 67 Q341 118 650 175 L643 235 L334 139 L258 90Z','#c4ac89');
  shape(g,'M252 9 L308 40 L269 117 L212 77Z','#fff2d0',7);
  stroke(g,'M281 36 L246 98','#b4906b',4);
  oval(g,226,11,53,52,FACE,9);
  shape(g,'M189 45 Q216 53 261 16 Q250 66 210 56Z','#ddd8e2');
  oval(g,201,-14,24,18,FACE,6,INK,-0.42);
}

export function Workshop({fx}:{fx:Fx}) {
  return <>
    <Bench/>
    <Block name="cloth cover" p={[BOOK,0.933,0]} dim={[0.912,0.024,0.588]} bevel={0.009} mat="#22545c"/>
    <group position={[BOOK,0.954,0]} rotation={[-Math.PI/2,0,0]}>
      <Art name="open sketchbook" w={962} h={628} pixels={2912} draw={g=>paper(g,fx)}/>
    </group>
    <group position={[PALETTE,0.932,0]} rotation={[-Math.PI/2,0,0]}>
      <Art name="paint palette" w={594} h={428} pixels={1880} draw={board}/>
      <Art name="wet paint" w={450} h={324} pixels={1344} p={[0,0,0.009]} draw={g=>paint(g,fx.sweep)}/>
      {fx.beat==='palette' && <Art name="painter and brush" w={1712} h={1190} pixels={2944}
        p={[0,0,0.018+fx.brushLift*0.045]} draw={g=>brush(g,fx)}/>}
    </group>
  </>;
}
