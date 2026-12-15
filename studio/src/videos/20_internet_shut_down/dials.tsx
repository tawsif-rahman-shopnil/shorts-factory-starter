import React from 'react';
import {Drum, Solid, flat, TAU} from './models';
import type {V3} from '../../engine/core/clock';
import {Face, type Pen, disc, line, text, path, ink, white, orange, navy, cream, red} from './art';
import type {Fx} from './stage';
import {bedside, teaClock, watch} from './layout';

function sun(g:Pen,x:number,y:number,r:number) {
  disc(g,x,y,r,'#ffbd30',6,ink);
  for(let i=0;i<8;i++) {
    const c=Math.cos(i*TAU/8),s=Math.sin(i*TAU/8);
    line(g,x+1.35*r*c,y+1.35*r*s,x+1.61*r*c,y+1.61*r*s,ink,7);
  }
}
function dial(g:Pen,fx:Fx,kind:'bed'|'tea'|'watch') {
  const story=kind==='bed' && fx.beat==='whatif', hour=kind==='tea'?9:kind==='bed'?7:2;
  g.translate(400,400);
  disc(g,0,0,388,cream,19,ink);
  const hand=(a:number,len:number,col:string,w:number)=>line(g,0,0,Math.sin(a)*len,-Math.cos(a)*len,col,w);
  if(story) {
    g.save(); g.globalAlpha=fx.day;
    g.beginPath(); g.arc(0,0,313,Math.PI,TAU); g.strokeStyle='#ffcb55'; g.lineWidth=106; g.stroke();
    g.beginPath(); g.arc(0,0,313,0,Math.PI); g.strokeStyle='#25345c'; g.stroke();
    sun(g,-222,-220,36);
    path(g,'M198 177 A49 49 0 1 0 256 244 Q182 247 198 177',cream);
    for(const [x,y] of [[36,306],[121,271],[-177,264],[-255,172]]) disc(g,x,y,8,white);
    g.restore();
  }
  for(let i=0;i<12;i++) {
    const a=i*TAU/12;
    line(g,Math.sin(a)*239,-Math.cos(a)*239,Math.sin(a)*266,-Math.cos(a)*266,
      i%3===0?red:ink,i%3===0?19:10);
    if(!story && i%3===0) text(g,String(i||12),Math.sin(a)*320,-Math.cos(a)*320,76,ink);
  }
  const fade=story?fx.why:0;
  g.save(); g.globalAlpha=1-fade;
  hand(hour*TAU/12,152,ink,37); hand(0,214,navy,24);
  disc(g,0,0,26,orange,9,ink);
  g.restore();
  if(story) {
    g.save();g.globalAlpha=fade;
    text(g,'?',0,-12,295,navy);
    g.restore();
    g.save();g.globalAlpha=fx.day;
    const a=-Math.PI*0.75+fx.dawn*TAU;
    disc(g,Math.cos(a)*313,Math.sin(a)*313,17,orange,8,white);
    text(g,'24',0,178,74,red);
    g.restore();
  }
}
function Clock({fx,kind,p,r}:{fx:Fx;kind:'bed'|'tea'|'watch';p:V3;r:number}) {
  const h=kind==='watch'?0.024:0.089;
  return <group name={kind+' clock'} position={p}>
    <Drum p={[0,0,0]} rot={flat} s={[r,h,r]} col={kind==='watch'?red:orange}/>
    <Face name="Dial" p={[0,0,h/2+0.008]} w={1.866*r} h={1.866*r}
      pixels={[800,800]} draw={g=>dial(g,fx,kind)}/>
  </group>;
}
export function Alarm({fx}:{fx:Fx}) {
  return <>
    <Clock fx={fx} kind="bed" p={bedside} r={0.291}/>
    {[-1,1].map(i=><Solid key={i} p={[bedside[0]+0.151*i,0.754,bedside[2]]}
      s={[0.052,0.147,0.052]} col={navy} rot={[0,0,0.43*i]}/>)}
  </>;
}
export function TeaClock({fx}:{fx:Fx}) {
  return <>
    <Solid p={[teaClock[0],2.115,1.135]} s={[0.05,0.682,0.058]} col={ink}/>
    <Clock fx={fx} kind="tea" p={teaClock} r={0.257}/>
  </>;
}
export function Wristwatch({fx}:{fx:Fx}) {
  return <>
    <Solid p={[watch[0],watch[1],watch[2]-0.028]} rot={[0,0,-0.16]} s={[0.068,0.179,0.03]} col={navy}/>
    <Clock fx={fx} kind="watch" p={watch} r={0.074}/>
  </>;
}
