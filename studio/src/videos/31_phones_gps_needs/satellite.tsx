import React from 'react';
import type {V3} from '../../engine/core/clock';
import {Ball, CREAM, Disc, GOLD, INK, NAVY, Part, Screen, Slab, SUN,
  box, dot, label, line, tick, type Pen} from './art';

function panel(g:Pen){
  box(g,0,0,504,300,18,'#171f40');
  for(let j=0;j<3;j++) for(let i=0;i<5;i++){
    const x=15+i*96, y=15+j*92;
    box(g,x,y,90,86,6,j===2?'#2851ab':'#3478ca','#82c9ee',3);
    line(g,[[x+44,y+5],[x+44,y+80]],'#5b9bd5',4);
  }
  g.fillStyle='rgba(155,227,255,.18)';
  g.beginPath();g.moveTo(225,5);g.lineTo(377,5);g.lineTo(184,294);g.lineTo(29,294);g.fill();
}

function oscillator(g:Pen,phase:number,tuning?:number){
  box(g,8,8,824,524,64,'#de8422',INK,16);
  box(g,24,20,792,472,55,GOLD,SUN,9);
  if(tuning===undefined){
    box(g,87,70,666,151,31,CREAM,INK,10);
    label(g,'atomic clock',420,151,74,INK);
    box(g,66,262,708,184,37,NAVY,INK,12);
    g.save();g.beginPath();g.roundRect(80,270,680,164,27);g.clip();
    for(let i=0;i<4;i++) line(g,[[75,298+i*36],[765,298+i*36]],'#2c4768',4);
    line(g,[[64,356],[776,356]],GOLD,9);
    // Equal spacing and constant scroll rate keep the oscillator independent of the camera.
    for(let i=0;i<16;i++) tick(g,36+185*i-350*phase,356,68);
    g.restore();
  }else{
    for(let i=-5;i<=5;i++){
      const a=i*0.37;
      line(g,[[420+174*Math.sin(a),275-174*Math.cos(a)],[420+211*Math.sin(a),275-211*Math.cos(a)]],INK,14);
    }
    dot(g,420,275,156,INK); dot(g,420,275,130,'#42516e','#716584',11);
    const angle=-1.11+tuning*1.85;
    line(g,[[420,275],[420+110*Math.sin(angle),275-110*Math.cos(angle)]],SUN,32);
    tick(g,135,277,65,NAVY); dot(g,700,275,33,CREAM,INK,10);
    g.save();g.globalAlpha=Math.max(0,5*tuning-4);dot(g,700,275,28,'#47ce94');g.restore();
  }
}

// A gold clock cartridge fits both the satellite bay and the pegboard test station.
export function Module({phase,tune}:{phase:number;tune?:number}){
  return <group name="clock cartridge">
    <Slab p={[0,0,0]} s={[0.6,0.39,0.13]} r={0.045} color="#b8662b"/>
    <Screen name="clock face" p={[0,0,0.088]} width={0.6} height={0.39}
      pixels={[840,540]} draw={g=>oscillator(g,phase,tune)}/>
  </group>;
}

export function Satellite({p,scale,tilt=0,yaw=0,cutaway,phase=0}:{
  p:V3;scale:number;tilt?:number;yaw?:number;cutaway?:number;phase?:number;
}){
  return <group position={p} scale={scale} rotation={[0,yaw,tilt]} name="satellite">
    <Part p={[0,0,-0.02]} s={[1.3,0.103,0.11]} color="#ea9943" lit/>
    {[-1,1].map(sign=><group key={sign} position={[sign*0.84,0,0]} rotation={[0.16,sign*-0.1,0]}>
      <Slab p={[0,0,0]} s={[0.762,0.46,0.082]} r={0.035} color="#31466d"/>
      <Screen name="solar cells" p={[0,0,0.09]} width={0.76} height={0.452}
        pixels={[504,300]} draw={panel}/>
    </group>)}
    <Part p={[0,0.304,0]} s={[0.055,0.165,0.072]} color={CREAM} lit/>
    <Ball p={[0,0.39,0]} s={0.059} color={GOLD} lit/>
    <Disc p={[0,-0.30,0]} s={[0.104,0.18,0.104]} rot={[0,0,0]} color="#704424" lit/>
    <Ball p={[0,-0.39,0]} s={[0.215,0.086,0.16]} color={CREAM} lit/>
    <Ball p={[0,-0.468,0]} s={0.054} color={GOLD}/>
    <Slab p={[0,0,0]} s={[0.715,0.532,0.405]} r={0.082} color="#c7761a"/>
    {cutaway===undefined ? <>
      <Slab p={[0,0,0.217]} s={[0.64,0.466,0.058]} r={0.061} color={GOLD} lit={false}/>
      <Screen name="clock emblem" p={[0,0,0.292]} width={0.43} height={0.42} pixels={[260,260]}
        draw={g=>{dot(g,130,130,115,NAVY,INK,11);tick(g,130,130,87);}}/>
    </> : <>
      <Slab p={[0,0,0.21]} s={[0.655,0.449,0.039]} r={0.033} color={NAVY} lit={false}/>
      <group position={[0,0,0.263]}><Module phase={phase}/></group>
      {[-1,1].map(s=><group key={s} position={[s*(0.165+0.34*cutaway),0,0.403]}>
        <Slab p={[0,0,0]} s={[0.322,0.46,0.05]} r={0.034} color={GOLD}/>
      </group>)}
    </>}
  </group>;
}
