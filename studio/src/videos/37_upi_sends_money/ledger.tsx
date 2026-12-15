import React from 'react';
import {Art, Solid, circle, cream, deep, flat, ink, label, line, pill, rounded, useDrawing, white, type Pen} from './art';
import {aqua, beacon, emblem, gold, jade, lock, orange, paper, response} from './marks';
import {bankX} from './layout';
import type {Fx} from './stage';

const backing=pill(2.31,2.49,0.174,0.214);
const slip=pill(1.225,0.584,0.044,0.067);
const withdrawal='#b63022', deposit='#007356';
function ledger(g: Pen,fx: Fx,left: boolean) {
  const color=left?jade:orange, lamp=left?aqua:gold;
  rounded(g,0,0,1140,1230,105,ink);
  rounded(g,14,14,1112,1202,91,color);
  rounded(g,46,40,1048,238,77,deep);
  emblem(g,201,159,108,left?'phone':'tea');
  label(g,'BANK',633,166,146,white,514);
  circle(g,974,156,58,ink);circle(g,974,156,42,'#587082');
  const on=left?fx.wireL:fx.wireR;
  if(on>0) beacon(g,974,156,68*on,lamp);
  // Cream paper and two separate leaves, with the bottom ruled row reserved
  // for the signed entry. The debit checks never appear on the receiving book.
  rounded(g,62,331,1016,819,60,ink);rounded(g,74,318,992,796,41,'#caa578');
  rounded(g,84,303,972,774,41,paper);
  for(let j=0;j<5;j++) {
    const y=372+144*j;
    circle(g,119,y,29,ink);line(g,[[53,y],[119,y]],deep,31);
    line(g,[[56,y-5],[112,y-5]],cream,10);
  }
  for(const y of [630,702,774,846,918,990]) line(g,[[180,y],[990,y]],'#cfdbd1',7);
  if (left) {
    const centres=[277,700];
    for(const [i,x] of centres.entries()) {
      const k=i===0?fx.lockTest:fx.balanceTest;
      rounded(g,x-101,379,388,196,47,'#dbe5d7');
      if(k>0) {g.save();g.globalAlpha=k;rounded(g,x-101,379,388,196,47,'#ffe298');g.restore();}
      circle(g,x+177,477,67,'#9cacae');circle(g,x+177,477,54,paper);
      if(fx.checked>0) response(g,x+177,477,77*fx.checked);
    }
    lock(g,277,462,102);
    for(let j=0;j<3;j++) {
      const y=519-j*43;
      rounded(g,621,y,151,35,13,ink);rounded(g,628,y+1,137,25,10,gold);
    }
    circle(g,690,420,51,ink);circle(g,690,420,41,gold);circle(g,690,420,23,orange);
  } else {
    emblem(g,311,467,110);
    for(const [j,w] of [425,318,461].entries()) line(g,[[493,411+j*57],[493+w,411+j*57]],'#91a39d',23);
  }
  rounded(g,222,779,697,333,41,ink);rounded(g,232,790,677,312,34,'#dfd7bc');
  rounded(g,247,808,649,283,26,'#fff8e4');
}
function slipFace(g: Pen,left: boolean,k: number) {
  const col=left?withdrawal:deposit;
  rounded(g,0,0,612,292,31,ink);
  rounded(g,8,8,596,276,26,left?'#ffcf9b':'#aff5cf');
  rounded(g,23,22,566,249,16,paper);
  const x=306+62*k;
  label(g,'10',x,154,239,col,336);
  if(k>0) {
    line(g,[[162-58*k,150],[162+58*k,150]],col,35);
    if(!left) line(g,[[162,150-58*k],[162,150+58*k]],col,35);
  }
}
function Slip({left,post,appear,hit}:{left:boolean;post:number;appear:number;hit:number}) {
  const map=useDrawing(612,292,g=>slipFace(g,left,post));
  return <group name="bank posting" position={[0,0.25+0.234*(1-post),0.644-0.392*(1-post)]}
    rotation={[-Math.PI/2,0,0.092*(1-post)]} scale={appear*(1+0.035*hit)}>
    <Solid geo={slip} c={left?withdrawal:deposit}/>
    <Art name="signed slip" map={map} w={1.224} h={0.584} p={[0,0,0.03]}/>
  </group>;
}
export function Ledger({fx,side}:{fx:Fx;side:1|-1}): React.ReactElement {
  const left=side===-1, post=left?fx.debit:fx.credit, appear=left?fx.slipL:fx.slipR;
  const map=useDrawing(1140,1230,g=>ledger(g,fx,left));
  return <group position={[side*bankX,0,0]} name={left?'phone bank':'cup bank'}>
    <Solid geo={backing} p={[0,0.107,0]} rot={flat} c={left?jade:orange}/>
    <Art name="ledger page" p={[0,0.202,0]} rot={flat} w={2.28} h={2.46} map={map}/>
    {appear>0 && <Slip left={left} post={post} appear={appear} hit={left?fx.debitHit:fx.creditHit}/>}
  </group>;
}
