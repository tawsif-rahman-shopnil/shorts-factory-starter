import React from 'react';
import {Face, type Pen, line, box, path, disc, oval, text, gradient, rounded, cream,
  gold, mint, ink, navy, red, white} from './art';
import {Rod, Drum, Solid, TAU} from './models';
import {television, radio} from './layout';
import type {Fx} from './stage';

function broadcast(g:Pen,fx:Fx) {
  box(g,0,0,960,612,38,gradient(g,0,612,[[0,'#16547c'],[1,'#20214a']]));
  g.save(); g.clip();
  g.translate(453,291); g.rotate(-0.23);
  disc(g,0,0,223,'#327fbe',11,'#8bebff');
  g.save();g.clip();
  const shift=fx.spin*21;
  for(const i of [-1,0,1]) {
    g.save();g.translate((shift%550)+550*i,0);
    path(g,'M-180 -104 L-130 -175 L-58 -159 L-71 -97 L23 -107 L38 -43 L-35 -21 L-60 66 L-106 81 L-134 12 L-184 3 Z M77 -156 L125 -199 L242 -157 L203 -103 L112 -86 Z M109 -57 L178 -33 L208 66 L107 100 L72 189 L47 89 Z',mint);
    g.restore();
  }
  for(const r of [72,159]) oval(g,0,0,r,223,null,4,'#bcf5f6');
  for(let j=-2;j<=2;j++) line(g,-231,j*74,231,j*74,'#c8f5ff',3);
  g.restore();
  oval(g,0,0,327,58,null,14,gold);
  g.restore();
  box(g,0,474,960,138,0,red);
  text(g,'NEWS',480,551,115,white);
}
function tuner(g:Pen,fx:Fx) {
  box(g,0,0,908,565,54,'#e0a565',16,ink);
  disc(g,246,298,196,'#38323a',22,navy);
  for(let i=-5;i<=5;i++) {
    const half=Math.sqrt(160*160-(i*29)**2);
    line(g,246-half,298+i*29,246+half,298+i*29,'#a7917b',11);
  }
  box(g,506,76,336,170,19,navy,13);
  for(let i=0;i<15;i++) line(g,536+i*20,108,536+i*20,i%3?138:163,cream,8);
  line(g,558+201*fx.tune,109,558+201*fx.tune,221,gold,14);
  text(g,'FM',773,200,44,cream);
  for(const x of [587,766]) {
    disc(g,x,386,65,cream,14);
    const a=x===587?-0.88+fx.tune*1.89:0.33;
    line(g,x,386,x+Math.sin(a)*42,386-Math.cos(a)*42,red,14);
  }
  text(g,'RADIO',683,499,54,ink);
}
function Radio({fx}:{fx:Fx}) {
  return <group name="Radio" position={radio}>
    <Solid p={[0,0,-0.103]} geo={rounded(0.64,0.415,0.201,0.049)} col="#773c29"/>
    <Face p={[0,0,0.009]} w={0.602} h={0.374} pixels={[908,565]} draw={g=>tuner(g,fx)}/>
    <Rod a={[0.167,0.185,-0.143]} b={[0.333,0.676,-0.141]} r={0.012} col="#8e969f"/>
    {[-1,1].map(i=><Drum key={i} p={[0.206*i,-0.233,-0.098]} s={[0.056,0.055,0.061]} col={ink}/>)}
    {fx.beat==='news' && <Face p={[0.132,0.37,0.018]} w={0.427} h={0.278} pixels={[492,320]}
      draw={g=>{
        for(let i=0;i<3;i++) {
          g.beginPath(); g.arc(246,334,102+68*i+12*Math.sin(fx.spin*2.2-i),-TAU*0.35,-TAU*0.15);
          g.lineWidth=22;g.strokeStyle=gold;g.stroke();
        }
      }} opacity={fx.tune}/>}
  </group>;
}
export function Console({fx}:{fx:Fx}) {
  return <>
    <group position={[-2.803,0,5.552]} name="Teak console">
      <Solid p={[0,0.283,0]} s={[2.369,0.42,0.648]} col="#713e30"/>
      <Solid p={[0,0.521,0]} s={[2.465,0.064,0.756]} col="#c87938"/>
      {[-1,1].map(i=><Solid key={i} p={[i*0.576,0.279,0.342]} s={[1.121,0.36,0.025]} col="#ae6236"/>)}
    </group>
    <group position={television} name="Television">
      <Solid p={[0,0,-0.072]} geo={rounded(1.353,0.876,0.133,0.063)} col={navy}/>
      <Face p={[0,0,0.008]} w={1.26} h={0.793} pixels={[960,612]} draw={g=>broadcast(g,fx)}/>
      {[-1,1].map(i=><Rod key={i} a={[i*0.364,-0.405,-0.08]} b={[i*0.467,-0.55,0.059]}
        r={0.026} col={ink}/>)}
    </group>
    <Radio fx={fx}/>
  </>;
}
