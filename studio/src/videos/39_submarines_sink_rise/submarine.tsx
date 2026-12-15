import React from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';
import {brass, blue, cream, cylinder, deep, dot, glass, Glint, gold, ink, lemon, mist, orange,
  outline, pi, round, Solid, sphere, tube} from './art';
import {faceZ, fin, indices, valveX} from './layout';
import {CrossSection, LongSection} from './tanks';
import type {Fx} from './stage';

// Turn the entire shell about the swim axis. Every colour band shares its two
// edge circles with the adjacent pieces, including in the open-sided view.
const R=0.86, stern=-1.3, bow=1.15;
const openAngle=Math.acos(faceZ/R);
function turn(profile:number[][],angle=0) {
  return new THREE.LatheGeometry(profile.map(([x,r])=>new THREE.Vector2(r,x)),
    72,angle,2*(pi-angle)).rotateZ(-pi/2);
}
const back=turn([[-2.105,0],[-2.105,0.143],[-2.06,0.237],[-1.962,0.378],[-1.81,0.586],
  [-1.658,0.731],[-1.5,0.823],[-1.38,0.855],[stern,R]]);
const drum=turn([[stern,R],[bow,R]]);
const opened=turn([[stern,R],[bow,R]],openAngle);
const axial=turn([[stern,R],[0,R]]);
const nose=(a:number,b:number,n:number) => turn(indices(n+1).map(i=>{
  const angle=a+(b-a)*i/n;
  return [bow+0.98*Math.sin(angle),R*Math.cos(angle)];
}));
const rings:[THREE.BufferGeometry,string][]=[
  [nose(0,0.053,3),gold],[nose(0.053,0.082,2),ink],
  [nose(0.082,0.327,9),blue],[nose(0.327,0.36,2),ink],[nose(0.36,pi/2,31),lemon],
];
const sectionCap=new THREE.CircleGeometry(R,72);
const rudder=outline([[-1.99,0.225],[-2.056,0.733],[-1.992,0.827],[-1.858,0.797],[-1.461,0.434]],0.112);
const blade=outline([[-0.045,0.036],[-0.086,0.236],[-0.05,0.365],[0.053,0.405],
  [0.105,0.316],[0.078,0.172],[0.03,0.04]],0.042);
const mast=tube([[-0.53,1.225,0],[-0.53,1.511,0],[-0.487,1.592,0],[-0.353,1.607,0],[-0.274,1.607,0]],0.064);
function Sail() {
  return <group name="sail">
    <Solid g={mast} c={deep} lit/>
    <Solid g={cylinder} p={[-0.278,1.607,0]} r={[0,0,-pi/2]} s={[0.084,0.116,0.084]} c={orange} lit/>
    <Solid g={round(0.963,0.532,0.6,0.155)} p={[-0.419,0.979,0]} c={gold} lit/>
    <Solid g={round(0.79,0.19,0.549,0.086)} p={[-0.384,1.205,0]} c={deep} lit/>
    <Solid g={round(0.85,0.148,0.615,0.071)} p={[-0.393,1.344,0]} c={lemon} lit/>
    <Solid g={round(0.321,0.067,0.028,0.013)} p={[-0.248,1.242,0.277]} c={glass}/>
  </group>;
}
function Tail({spin}:{spin:number}) {
  return <group name="stern">
    <Solid g={rudder} c={blue} lit/>
    <Solid g={rudder} r={[pi,0,0]} c={blue} lit/>
    <Solid g={cylinder} p={[-2.171,0,0]} s={[0.088,0.236,0.088]} r={[0,0,pi/2]} c={deep} lit/>
    <group position={[-2.243,0,0]} rotation={[spin,0,0]}>
      {indices(3).map(i=><group key={i} rotation={[i*2*pi/3,0,0]}>
        <Solid g={blade} r={[0,1.107,0]} c={orange} lit/>
      </group>)}
      <Solid g={sphere} s={[0.139,0.131,0.131]} c={brass} lit/>
    </group>
  </group>;
}
function Port({p,yaw=0,r}:{p:V3;yaw?:number;r:number}) {
  return <group name="observation window" position={p} rotation={[0,yaw,0]}>
    <Solid g={cylinder} s={[r,0.128,r]} r={[pi/2,0,0]} c={ink} lit/>
    {dot(0,0,0.073,r*0.886,cream)}
    {dot(0,0,0.082,r*0.78,deep)}
    {dot(0.009,0.014,0.091,r*0.662,'#2b93bc')}
    {dot(0.018,0.042,0.1,r*0.478,glass,r*0.392,0.62)}
    {dot(0.053,0.08,0.109,r*0.226,mist,r*0.086,-0.51)}
    {dot(-0.07,0.026,0.109,r*0.074,cream)}
  </group>;
}

// A swept hydroplane with a rounded leading edge. The entire foil, including
// the blue tip, rotates on its root as the camera orbits above it.
const wing=outline([[-0.398,0.105],[0.412,0.105],[0.24,-0.687],
  [0.136,-0.889],[-0.252,-0.889],[-0.329,-0.797]],0.096);
const tip=outline([[-0.255,-0.917],[0.132,-0.917],[0.076,-0.97],[-0.225,-0.97]],0.109);
function Foil({tilt}:{tilt:number}) {
  return <group name="diving plane" position={[fin.x,fin.y,fin.z]} rotation={[0,0,tilt]}>
    <Solid g={cylinder} s={[0.152,0.306,0.152]} r={[pi/2,0,0]} c={deep} lit/>
    <Solid g={wing} r={[-pi/2,0,0]} c={gold} lit/>
    <Solid g={tip} r={[-pi/2,0,0]} c={blue} lit/>
  </group>;
}
function Vent({k}:{k:number}) {
  return <group name="vent" position={[valveX,0,0.395]}>
    <Solid g={cylinder} p={[0,0.753,0]} s={[0.15,0.215,0.15]} c={deep} lit/>
    <Solid g={cylinder} p={[0,0.846,0]} s={[0.185,0.08,0.185]} c={gold} lit/>
    <Solid g={cylinder} p={[0,0.893,0]} s={[0.132,0.023,0.132]} c={ink}/>
    <group position={[0,0.96+0.212*k,0]}>
      <Solid g={cylinder} p={[0,-0.147,0]} s={[0.032,0.284,0.032]} c={glass} lit/>
      <Solid g={cylinder} s={[0.212,0.096,0.212]} c={ink} lit/>
      <Solid g={sphere} p={[0,0.048,0]} s={[0.21,0.082,0.21]} c={orange} lit/>
      <Solid g={sphere} p={[0.038,0.095,0.108]} s={[0.065,0.016,0.03]} c={cream}/>
    </group>
  </group>;
}
export function Submarine({fx}:{fx:Fx}) {
  if(fx.beat==='ballast') return <group name="transverse cut">
    <group rotation={[0,-pi/2,0]}>
      <Solid g={back} c={gold} lit/>
      <Solid g={axial} c={gold} lit/>
      <Sail/>
    </group>
    <CrossSection fx={fx}/>
  </group>;
  const cut=fx.room==='section';
  return <group name="research sub" position={[fx.x,fx.y,0]} rotation={[0,0,fx.pitch]}>
    <Solid g={back} c={gold} lit/>
    <Solid g={cut?opened:drum} c={gold} lit/>
    {rings.map(([g,c],i)=><Solid key={i} g={g} c={c} lit/>)}
    <Sail/>
    <Tail spin={fx.spin}/>
    <Port p={[1.806,0.018,0.639]} yaw={0.684} r={0.252}/>
    <Vent k={fx.lid}/>
    {cut ? <>
      <Solid g={sectionCap} p={[stern,0,0]} r={[0,pi/2,0]} c={brass} lit/>
      <Solid g={sectionCap} p={[bow,0,0]} r={[0,-pi/2,0]} c={brass} lit/>
      <LongSection fx={fx}/>
    </> : <>
      <Port p={[-0.953,0.049,0.846]} r={0.259}/>
      <Port p={[-0.161,0.049,0.846]} r={0.259}/>
      <Port p={[0.631,0.089,0.84]} r={0.23}/>
      <Foil tilt={fx.tilt}/>
    </>}
    {fx.beat==='iron' && <Glint p={[-1.35+2.88*fx.glint,0.636,0.716]} k={0.236*Math.sin(pi*fx.glint)}/>}
  </group>;
}
