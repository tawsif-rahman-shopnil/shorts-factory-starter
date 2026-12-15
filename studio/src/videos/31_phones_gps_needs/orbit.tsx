import React, {useEffect, useMemo} from 'react';
import * as THREE from 'three';
import {ease, type V3} from '../../engine/core/clock';
import {atlas, stars, texture} from './atlas';
import {Ball, CREAM, GOLD, Hoop, ICE, INK, NAVY, Rod, Screen, SUN, TAU, TEAL, box,
  dial, dot, label, line, paint, tick, type Pen} from './art';
import {FAN, GROUND, PHONE, RECEIVER, SKY, lerp, mix, orbitY} from './layout';
import {Handset} from './phone';
import {Satellite} from './satellite';
import type {Fx} from './stage';

function locator(g:Pen,x:number,y:number,r:number){
  g.save();g.translate(x,y);g.scale(r/100,r/100);
  dot(g,0,0,71,'#213c59',ICE,15); dot(g,0,0,29,CREAM);
  for(let i=0;i<4;i++){
    line(g,[[0,-108],[0,-53]],ICE,13); g.rotate(TAU/4);
  }
  g.restore();
}

function Space(){
  const starMap=useMemo(()=>texture(2048,2048,stars),[]);
  useEffect(()=>()=>starMap.dispose(),[starMap]);
  return <mesh position={[0,0,-9]} name="star field">
    <planeGeometry args={[29,29]}/>
    <meshBasicMaterial map={starMap} fog={false} toneMapped={false}/>
  </mesh>;
}

function Earth(){
  const land=useMemo(()=>texture(3072,1536,atlas),[]);
  useEffect(()=>()=>land.dispose(),[land]);
  return <group position={[0,-2.48,-0.6]} name="Earth">
    <mesh rotation={[0.16,-0.4,0.87]}>
      <sphereGeometry args={[1.8,96,64]}/>
      <meshBasicMaterial map={land} fog={false}/>
    </mesh>
    <mesh>
      <sphereGeometry args={[1.845,96,64]}/>
      <meshBasicMaterial color="#92e6ff" side={THREE.BackSide} fog={false}/>
    </mesh>
  </group>;
}
function Path({offset=0,slope=0,z=-0.31}:{offset?:number;slope?:number;z?:number}){
  const path=useMemo(()=>new THREE.CatmullRomCurve3(Array.from({length:33},(_,i)=>{
    const x=i/8-2; return new THREE.Vector3(x,offset+orbitY(x)+x*slope,z-0.07*x*x);
  })),[offset,slope,z]);
  return <mesh material={paint(offset===0?'#73c0de':'#446b9d')}>
    <tubeGeometry args={[path,48,0.009,6,false]}/>
  </mesh>;
}

function GroundClock({light}:{light:number}){
  return <group position={GROUND}>
    <Rod a={[0,-0.46,-0.12]} b={[0,-0.056,0]} color={TEAL} r={0.024}/>
    <Screen name="street clock marker" p={[0,0,0.026]} width={0.27} height={0.27}
      pixels={[300,300]} draw={g=>dial(g,150,150,144)}/>
    {light>0&&<Hoop p={[0,0,0.045]} r={0.15+0.09*light} tube={0.012} color={SUN}/>}
  </group>;
}

function Height({fx}:{fx:Fx}){
  const bottom=-0.435, dish=orbitY(GROUND[0])-0.245, top=lerp(bottom,dish,fx.climb);
  return <>
    <Path/>
    <Satellite p={[-0.16,orbitY(-0.16),0]} scale={0.42} tilt={0.065}/>
    <Rod a={[-0.16,bottom,0.1]} b={[-0.16,top,0.1]} r={0.013} color={GOLD}/>
    {Array.from({length:13},(_,i)=>{
      const y=lerp(bottom,dish,i/12);
      const width=(i%3===0?0.074:0.037)*ease((top-y+0.04)/0.04);
      return width>0?<Rod key={i} a={[-0.16-width,y,0.122]} b={[-0.16+width,y,0.122]} r={0.009} color={SUN}/>:null;
    })}
    {fx.reveal>0&&<group scale={fx.reveal} position={[0.33,0.26,0.17]}>
      <Screen name="range gauge" p={[0,0,0]} pixels={[660,174]} width={0.89} height={0.235}
        draw={g=>{box(g,6,6,648,162,45,SUN,INK,12);label(g,'20,000 km',330,91,84,INK);}}/>
    </group>}
  </>;
}
function Fleet({fx}:{fx:Fx}){
  const x=-0.48+0.84*fx.t;
  return <>
    <Path/>
    <Path offset={0.52} slope={0.32} z={-0.88}/>
    <Path offset={-0.58} slope={-0.29} z={-0.76}/>
    <Satellite p={[x,orbitY(x),0]} scale={0.535} tilt={-0.28*x} yaw={0.34-0.55*fx.t}/>
    {[-1,1].map(s=>{
      const u=s*lerp(0.65,0.49,fx.reveal)+x*0.33;
      const slope=s===1?0.32:-0.29;
      return <Satellite key={s} p={[u,orbitY(u)+(s===1?0.52:-0.58)+u*slope,-0.68]}
        scale={0.24} tilt={slope-0.28*u} yaw={-0.21*s}/>;
    })}
  </>;
}

// This badge is attached to a travelling wavefront. Neither the hands nor the
// crosshair on the badge use current time after the satellite has sent it.
function Packet({p,size,marked,time}:{p:V3;size:number;marked:number;time:number}){
  if(size<0.001) return null;
  return <group position={p} scale={size}>
    <Screen name="departure stamp" p={[0,0,0.026]} width={0.52} height={0.25} pixels={[624,300]}
      draw={g=>{
        box(g,9,9,606,282,138,NAVY,GOLD,17);
        if(marked>0){g.save();g.globalAlpha=marked;locator(g,122,150,74);g.restore();}
        tick(g,312-(1-marked)*75,150,85);
        if(time>0){g.save();g.globalAlpha=time;dial(g,493,150,93,GOLD,0.17);g.restore();}
      }}/>
  </group>;
}

function Broadcast({fx}:{fx:Fx}){
  const fast=fx.beat==='lightspeed', x=fast?0.42:-0.44+0.19*fx.phase;
  const source:V3=[x,orbitY(x),0];
  return <>
    <Path/>
    <Satellite p={source} scale={0.45} yaw={-0.19} tilt={-0.28*x}/>
    {fx.pulses.map((u,i)=>{
      if(u<=0||u>=1) return null;
      // Emissions have independent launch positions so old pulses cannot follow the sender.
      const sx=fast?0.42:[-0.42,-0.21,0.16][i];
      const from:V3=[sx,orbitY(sx)-0.21,0.03], to:V3=[GROUND[0],GROUND[1]+0.04,GROUND[2]];
      const p=mix(from,to,u), highlight=i===2;
      const env=ease(u/0.08)*ease((1-u)/0.15);
      return <group key={i}>
        <Rod a={from} b={to} r={0.005*env} color="#e2a84b"/>
        {highlight&&fx.stamp>0&&<Screen name="transmission point" p={[sx,orbitY(sx),0.201]}
          width={0.234} height={0.234} pixels={[250,250]}
          draw={g=>{g.globalAlpha=fx.stamp;locator(g,125,125,109);}}/>}
        {fast?<group position={p}>
          <Ball p={[0,0,0.04]} s={0.061*env} color={SUN}/>
          <Rod a={[0,0,0]} b={[0.065,0.157,0]} r={0.022*env} color={GOLD}/>
          <Hoop p={[0,0,0.035]} r={0.102*env} tube={0.012*env} color={GOLD} rot={[0.9,0,-0.4]}/>
          <Screen name="light pulse" p={[0,0,0.119]} width={0.175*env} height={0.157*env}
            pixels={[200,180]} draw={g=>tick(g,100,90,78)}/>
        </group>:<Packet p={p} size={env*(highlight?1:0.58)}
          marked={highlight?fx.stamp:0} time={highlight?fx.reveal:0}/>}
      </group>;
    })}
  </>;
}

export function Orbit({fx}:{fx:Fx}){
  const {beat}=fx;
  return <group position={SKY}>
    <Space/><Earth/>
    {beat==='height'&&<Height fx={fx}/>}
    {beat==='fleet'&&<Fleet fx={fx}/>}
    {beat==='atomic'&&<Satellite p={[0,0.52,0]} scale={1} yaw={-0.04}
      cutaway={fx.reveal} phase={fx.phase}/>}
    {(beat==='position'||beat==='timestamp'||beat==='lightspeed')&&<Broadcast fx={fx}/>}
    {beat!=='atomic'&&<GroundClock light={fx.pair}/>}
  </group>;
}

export function PhoneRoom({fx}:{fx:Fx}){
  return <group position={PHONE}>
    <Space/>
    <Handset fx={fx}/>
    {fx.beat==='receive'&&<>
      {FAN.map((a,i)=>{
        const k=fx.inbound[i], p=mix(a,RECEIVER,k);
        return <group key={i}>
          <Satellite p={a} scale={0.211} tilt={-0.33*a[0]} yaw={0.15*a[0]}/>
          <Rod a={mix(a,RECEIVER,0.091)} b={RECEIVER} r={0.008} color="#5888ab"/>
          {k>0&&<>
            <Rod a={a} b={p} r={0.014} color={GOLD}/>
            <Ball p={p} s={0.043} color={SUN}/>
            {k<0.93&&<Screen name="arrival tick" p={[p[0],p[1],0.13+0.009*i]}
              width={0.154} height={0.138} pixels={[200,180]} draw={g=>{
                g.globalAlpha=ease(k/0.18)*ease((0.93-k)/0.25);tick(g,100,90,78);
              }}/>}
          </>}
        </group>;
      })}
      <Ball p={RECEIVER} s={0.062} color={ICE}/>
      <Hoop p={[0,0.875,0.113]} r={0.09+0.08*fx.pair} tube={0.017} color={ICE}/>
    </>}
  </group>;
}
