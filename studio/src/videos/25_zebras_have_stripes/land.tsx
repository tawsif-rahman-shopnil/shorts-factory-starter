import React, {useEffect, useMemo} from 'react';
import * as THREE from 'three';
import {LOOK_SKY, lookToon} from '../../engine/look/look';
import type {Mats} from '../../engine/kits/grocery/store';
import {FLANK, RACK, WILD, type Room} from './layout';
import {fill, line, oval} from './ink';
import {Solid, crown, stem, texture} from './surface';

// Azamgarh's repeated sky and painted ground, with a low ridge instead of
// city buildings. Position variation is seeded once per landscape.
const random = (n:number) => () => (n=(n*16807+11)%2147483647)/2147483647;
const horizon=new THREE.CylinderGeometry(118,118,148,72,1,true);
const ground=new THREE.PlaneGeometry(214,214);
function sky(dry:boolean) {
  const s=LOOK_SKY.day,r=random(63);
  const tex=texture(3072,768,g=>{
    const gradient=g.createLinearGradient(0,0,0,768);
    s.stops.forEach(([t,c])=>gradient.addColorStop(t,dry&&t>0.7?'#ffe8bd':c));
    g.fillStyle=gradient;g.fillRect(0,0,3072,768);
    for(let i=0;i<18;i++){
      const x=160+r()*2720,y=326+r()*246,w=44+r()*81;
      fill(g,oval(x,y+7,w*1.37,w*0.17),s.cloudShade);
      for(let j=-2;j<=2;j++) fill(g,oval(x+j*w*0.43,y-(2-Math.abs(j))*w*0.082,w*0.55,w*(0.14+r()*0.15)),s.cloud);
    }
    for(let i=0;i<2;i++){
      const color=(dry?['#b89c73','#c9a667']:['#839e85','#71976f'])[i];
      for(let x=-120;x<3200;x+=112)fill(g,oval(x,700+i*29,230,81+r()*48),color);
    }
  });
  tex.wrapS=THREE.RepeatWrapping;tex.repeat.set(3,1);
  return tex;
}
function grass(dry:boolean) {
  const rand=random(48);
  const map=texture(512,512,g=>{
    g.fillStyle=dry?'#db9d49':'#89af5c';g.fillRect(0,0,512,512);
    for(let i=0;i<96;i++){
      const x=rand()*512,y=rand()*512;
      fill(g,oval(x,y,10+rand()*60,6+rand()*19),i%2?'rgba(73,63,33,0.059)':'rgba(255,251,181,0.085)');
    }
    for(let i=0;i<64;i++){
      const x=rand()*512,y=rand()*512;
      line(g,'M'+x+' '+y+' l7 -5 m0 5 l4 -9','rgba(63,58,30,0.15)',1.9);
    }
  });
  map.wrapS=map.wrapT=THREE.RepeatWrapping;map.repeat.set(42,42);
  return lookToon({map});
}

function Tree({x,z,dry,k}:{x:number;z:number;dry:boolean;k:number}) {
  return <group position={[x,0,z]} scale={k} name={dry?'acacia':'oak'}>
    <Solid p={[0,1.57,0]} s={[0.238,3.14,0.255]} m="#70402a" shape={stem} r={[0,0,0.068]}/>
    {[-1,1].map(s=><Solid key={s} p={[0.76*s,2.69,0]} s={[0.139,2.38,0.157]} m="#72422b"
      r={[0,0,-0.884*s]} shape={stem}/>)}
    {Array.from({length:7},(_,i)=>{
      const dx=i-3;
      const x=dry?dx*0.855:dx*0.48;
      const y=dry?3.89-0.043*dx*dx:4.4-0.134*dx*dx;
      return <Solid key={i} p={[x,y+0.12*Math.sin(i*6.9),Math.sin(i*4.88)*0.83]} shape={crown}
        r={[0.11*i,0.37*i,0]} s={dry?[1.46,0.507,1.27]:[1.28,1.31,1.20]}
        m={(dry?['#79843d','#8b9449','#616c39']:['#52884c','#80a750','#457450'])[i%3]}/>;
    })}
  </group>;
}
const gable=(()=>{
  const outline=new THREE.Shape();
  outline.moveTo(-2.8,0); outline.lineTo(2.8,0); outline.lineTo(0,1.48);outline.closePath();
  return new THREE.ExtrudeGeometry(outline,{bevelEnabled:false,depth:3.945});
})();
// A continuous ridge gives each layer a single front face across both slopes.
function roofProfile(span:number,thickness:number) {
  const ridge=4.72, eave=ridge-span*1.48/2.8, h=thickness/2;
  const outline=new THREE.Shape();
  outline.moveTo(-span,eave+h);
  outline.lineTo(0,ridge+h);
  outline.lineTo(span,eave+h);
  outline.lineTo(span,eave-h);
  outline.lineTo(0,ridge-h);
  outline.lineTo(-span,eave-h);
  outline.closePath();
  return new THREE.ExtrudeGeometry(outline,{bevelEnabled:false,depth:1});
}
const roof=roofProfile(3.04,0.24), fascia=roofProfile(3.05,0.19);
const trim='#f5dca9', wood='#9d5a37';
function Stable({m}:{m:Mats}) {
  return <group name="brick stable" position={[0.54,0,-6.4]}>
    <Solid p={[0,1.585,-2]} s={[5.6,3.17,4]} m={m.facade}/>
    <Solid p={[0,3.16,-3.969]} s={[1,1,1]} shape={gable} m="#ab502e"/>
    <Solid p={[0,0,-4.27]} s={[1,1,4.58]} shape={roof} m="#394451"/>
    <Solid p={[0,0,0.318]} s={[1,1,0.082]} shape={fascia} m={trim}/>
    <Solid p={[0,3.17,0.07]} s={[5.78,0.142,0.077]} m={trim}/>
    {[-1,1].map(s=><group key={s}>
      <Solid p={[s*2.698,1.596,0.054]} s={[0.175,3.172,0.084]} m={trim}/>
      <Solid p={[s*1.903,1.85,0.103]} s={[0.982,1.232,0.163]} m={trim}/>
      <Solid p={[s*1.903,1.85,0.212]} s={[0.762,0.964,0.039]} m="#384952"/>
      <Solid p={[s*1.903,1.85,0.264]} s={[0.052,0.973,0.039]} m={trim}/>
      <Solid p={[s*1.903,1.85,0.314]} s={[0.796,0.055,0.035]} m={trim}/>
    </group>)}
    <Solid p={[0,3.83,0.028]} s={[0.68,0.53,0.054]} m={trim}/>
    <Solid p={[0,3.83,0.083]} s={[0.527,0.397,0.024]} m="#413843"/>
    <Solid p={[0,1.392,0.116]} s={[2.32,2.784,0.21]} m={trim}/>
    <Solid p={[0,1.308,0.299]} s={[2.03,2.616,0.114]} m="#412a2b"/>
    <Solid p={[0,0.667,0.44]} s={[2.07,1.332,0.098]} m="#366b6b"/>
    <Solid p={[0,1.32,0.556]} s={[2.14,0.097,0.072]} m={trim}/>
    {[-1,1].map(s=><Solid key={s} p={[0,0.65,0.55+s*0.044]} r={[0,0,0.539*s]} s={[2.255,0.107,0.043]} m={trim}/>)}
  </group>;
}
function Paddock({m}:{m:Mats}) {
  return <>
    <Stable m={m}/>
    <Tree x={-4.27} z={-7.1} k={0.97} dry={false}/>
    <Tree x={6.33} z={-11.23} k={1.35} dry={false}/>
    <Tree x={-9.2} z={-13.29} k={1.52} dry={false}/>
    {Array.from({length:26},(_,i)=>{
      const x=-15.86+i*1.29;
      return Math.abs(x)<1.85?null:<Solid key={i} shape={crown}
        p={[x,0.47+0.074*Math.cos(i*3.71),-4.02+0.117*Math.sin(i*4.18)]}
        r={[0,0.378*i,0]} s={[1.43,1.017,0.863]} m={i%2?'#508248':'#689747'}/>;
    })}
    <group name="timber gate" position={[0,0,-2.68]}>
      {Array.from({length:15},(_,i)=><Solid key={i} p={[RACK+(i-4.5)*2.29,0.653,0]}
        s={[0.105,1.306,0.115]} m={wood} shape={stem}/>)}
      {[0.54,1.032].map(y=><Solid key={y} p={[0,y,0.144]} s={[36,0.127,0.113]} m="#c78e57"/>)}
      <Solid p={[RACK,0.792,0.258]} s={[2.26,0.128,0.093]} r={[0,0,0.254]} m="#cc9b65"/>
    </group>
  </>;
}

function Prairie() {
  return <>
    <Tree x={WILD-2.64} z={-7.83} dry k={1.04}/>
    <Tree x={WILD+6.34} z={-15.4} dry k={0.79}/>
    <Tree x={WILD+4.22} z={-16.56} dry k={0.43}/>
    {Array.from({length:26},(_,i)=>{
      const x=WILD-8.7+i*0.73,z=-2.07-1.99*Math.sin(4.94*i)**2;
      return <group key={i} position={[x,0,z]}>
        {[-1,0,1].map(j=><Solid key={j} p={[0.071*j,0.098,0.037*j]} r={[0,0,-j*0.39]}
          s={[0.033,0.316+0.084*Math.cos(i+j),0.029]} shape={stem} m={j?'#bc782e':'#f7bf55'}/>)}
      </group>;
    })}
  </>;
}

export function Land({room,m}:{room:Room;m:Mats}) {
  const dry=room==='savanna';
  const x=dry?WILD:room==='flank'?FLANK:0;
  const [s,g]=useMemo(()=>[sky(dry),grass(dry)] as const,[dry]);
  useEffect(()=>()=>{s.dispose();g.map?.dispose();g.dispose();},[s,g]);
  return <group name={room}>
    <mesh position={[x,54,0]} geometry={horizon}>
      <meshBasicMaterial map={s} side={THREE.BackSide} fog={false}/>
    </mesh>
    <mesh geometry={ground} position={[x,0,0]} material={g} rotation={[-Math.PI/2,0,0]} receiveShadow/>
    {room==='paddock' && <Paddock m={m}/>}
    {dry && <Prairie/>}
  </group>;
}
