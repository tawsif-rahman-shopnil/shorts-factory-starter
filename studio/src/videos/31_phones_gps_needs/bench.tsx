import React, {useEffect, useMemo} from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';
import {drawPegboard, drawWood} from '../../engine/look/draw';
import {lookToon} from '../../engine/look/look';
import {Ball, BLUE, CREAM, GOLD, ICE, INK, NAVY, Part, Screen, Slab, SUN, TAU,
  box, dial, dot, label, line, tick, wheel, type Pen} from './art';
import {BENCH, KNOB, lerp} from './layout';
import {Module} from './satellite';
import type {Fx} from './stage';

const zero=470, ruler=456;
function arrow(g:Pen,from:number,to:number,y:number,col:string){
  if(Math.abs(to-from)<1) return;
  const head=Math.sign(to-from)*Math.min(21,Math.abs(to-from)/2);
  line(g,[[from,y],[to,y]],col,14);
  line(g,[[to-head,y-0.7*head],[to,y],[to-head,y+0.7*head]],col,13);
}

function comparison(g:Pen,fx:Fx){
  const {beat,day,phase,lag,gain,join,magnify,pair}=fx;
  box(g,2,2,1056,696,52,NAVY,INK,6);
  const offset=(-100*lag+300*gain)*magnify;
  const gold=zero+offset, blue=zero;
  const run=beat==='corrected';
  const left=run?240+450*day:0;
  const ref=run?left:blue, sat=run?left:gold;
  const clockHand=phase*0.24;

  if(beat==='motion'){
    const x=680-462*fx.moving;
    // Clocks have the same height throughout this comparison.
    for(let i=0;i<3;i++) {
      const y=132+38*i, len=(108-i*19)*Math.sin(Math.PI*fx.moving);
      if(len>1) line(g,[[x+92,y],[x+92+len,y]],SUN,9);
    }
    dial(g,x,173,85,GOLD,clockHand-0.085*lag);
    dial(g,862,173,73,BLUE,clockHand);
  }else if(beat==='gravity'){
    // Only altitude differs. Neither case moves across the display.
    g.save();g.beginPath();g.roundRect(17,16,1026,320,44);g.clip();
    dot(g,746,1213,943,'#246499',ICE,11);
    for(const [x,y,w] of [[562,307,84],[756,291,66],[884,319,56]])
      line(g,[[x,y],[x+w,y-2]],'#60b987',28);
    g.restore();
    dial(g,295,110,83,GOLD,clockHand+0.11*gain);
    dial(g,759,204,72,BLUE,clockHand);
  }else if(beat==='combined'){
    const base=zero-100*lag;
    const x=lerp(600,base,join);
    arrow(g,zero,base,158,'#ff9053');
    arrow(g,x,x+300*gain,lerp(247,158,join),GOLD);
    dot(g,zero,158,12,ICE);
    if(join>0){
      g.save();g.globalAlpha=join;wheel(g,854,159,108,day);g.restore();
    }
  }else if(beat==='lead'){
    box(g,118,67,552,184,35,'#253f5e','#4d6d86',5);
    label(g,'≈ +38 µs',396,163,99,SUN);
    wheel(g,844,160,103,day);
    line(g,[[blue,361],[blue,319],[gold,319],[gold,361]],CREAM,10);
  }else if(run){
    wheel(g,530,161,119,day);
    line(g,[[133,163],[335,163]],'#486886',7);
    line(g,[[725,163],[927,163]],'#486886',7);
    tick(g,228,163,60);tick(g,827,163,60,ICE);
  }else{
    dial(g,245,171,115,BLUE,clockHand);
    dial(g,816,171,115,GOLD,clockHand);
    g.save();g.globalAlpha=fx.reveal;label(g,'relativity',530,173,55,CREAM);g.restore();
  }

  // Gold reads down to the common scale, blue reads up. No discontinuity at zero.
  line(g,[[80,ruler],[980,ruler]],'#6886a7',7);
  for(let i=0;i<=36;i++){
    const x=80+i*25, r=i%4===0?22:11;
    line(g,[[x,ruler-r],[x,ruler+r]],'#90abc1',i%4===0?6:3);
  }
  line(g,[[100,ruler-64],[sat,ruler-64],[sat,ruler]],GOLD,9);
  line(g,[[100,ruler+80],[ref,ruler+80],[ref,ruler]],ICE,9);
  tick(g,sat,ruler-64,46); tick(g,ref,ruler+80,46,ICE);
  dot(g,sat,ruler,13,GOLD,INK,4); dot(g,ref,ruler,10,ICE,INK,3);
  dial(g,106,ruler-64,42,GOLD,clockHand+offset/1600);
  dial(g,106,ruler+80,42,BLUE,clockHand);
  if(run){
    g.save();g.globalAlpha=pair;
    dot(g,ref,ruler,59,'rgba(53,132,255,.18)',BLUE,19);
    dot(g,ref,ruler,31,BLUE,CREAM,8);g.restore();
  }
}

function Workbench(){
  // The grocery workshop's planked table and framed pegboard, lowered to kit hand height.
  const mat=useMemo(()=>({
    top:lookToon({map:drawWood('#b47b47',{planks:4,seed:1})}),
    dark:lookToon({map:drawWood('#713f2b',{planks:3,seed:2})}),
    peg:lookToon({map:drawPegboard()}),
  }),[]);
  useEffect(()=>()=>Object.values(mat).forEach(m=>{m.map?.dispose();m.dispose();}),[mat]);
  const timber=(p:V3,s:V3,key:string,m=mat.dark)=><mesh key={key} position={p} material={m}
    castShadow receiveShadow><boxGeometry args={s}/></mesh>;
  return <>
    <Part p={[0,2,-1.54]} s={[14,12,0.16]} color="#457678" lit/>
    <Part p={[0,-0.061,0.3]} s={[14,0.122,8]} color="#86654e" lit/>
    <mesh material={mat.peg} position={[-0.17,1.42,-1.396]} receiveShadow>
      <planeGeometry args={[3.57,1.785]}/>
    </mesh>
    {[0.49,2.35].map((y,i)=>timber([-0.17,y,-1.37],[3.68,0.069,0.086],'rail'+i))}
    {timber([0.18,0.48,-0.014],[1.86,0.074,0.856],'worktop',mat.top)}
    {[-0.67,1.03].map(x=>[-0.34,0.32].map(z=>timber([x,0.22,z],[0.10,0.44,0.10],x+':'+z)))}
    {timber([0.18,0.372,0.31],[1.61,0.127,0.065],'apron')}
    {timber([0.18,0.14,-0.02],[1.56,0.054,0.64],'shelf')}
    {[-1.42,-1.19,-0.97,0.98,1.2].map((x,i)=>
      <group key={x} position={[x,1.65-0.13*(i%2),-1.33]}>
        <Part p={[0,0,0]} s={[0.034,0.41,0.036]} color="#b5c3bd" lit/>
        <Slab p={[0,-0.22,0.02]} s={[0.098,0.24,0.078]} r={0.04}
          color={i%2?'#bc5236':'#1c686b'}/>
      </group>)}
  </>;
}

export function Bench({fx}:{fx:Fx}){
  return <group position={BENCH}>
    <Workbench/>
    <Slab p={[0,0.561,0]} s={[1.426,0.075,0.63]} r={0.034} color={INK}/>
    <Slab p={[0,1.195,-0.028]} s={[1.362,1.178,0.32]} r={0.105} color="#163344"/>
    <Slab p={[0,1.195,0.131]} s={[1.305,1.111,0.032]} r={0.078} color="#39757a"/>
    <Slab p={[0,1.24,0.158]} s={[1.128,0.765,0.04]} r={0.068} color={INK}/>
    <Screen name="test instrument" p={[0,1.24,0.19]} width={1.06} height={0.7}
      pixels={[1060,700]} draw={g=>comparison(g,fx)}/>
    <Screen name="instrument plate" p={[0,1.681,0.163]} width={0.685} height={0.108}
      pixels={[822,130]} draw={g=>{
        box(g,6,6,810,118,25,SUN,INK,12);
        for(const x of [53,769]) dot(g,x,65,15,'#9c6334',INK,5);
        label(g,'Einstein',411,70,92,INK);
      }}/>
    <group position={[KNOB[0]-BENCH[0],KNOB[1],KNOB[2]-0.0616]} scale={0.7}>
      <Module phase={fx.phase} tune={fx.tune}/>
    </group>
    {[0,1,2].map(i=><Ball key={i} p={[0.24+i*0.095,0.749,0.157]} s={0.029}
      color={i===2&&fx.tune===1?'#4df9b8':i===0?GOLD:'#12384a'}/>)}
  </group>;
}
