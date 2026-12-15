import React, {useEffect, useMemo} from 'react';
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type {V3} from '../../engine/core/clock';
import {Art, INK, ink, oval, shape, stroke, toon, type Pen} from './art';
import {airPocket, carried, inside, section} from './channel';
import {BORE, slope} from './layout';
import type {Fx} from './stage';

// Crumbs have rounded, uneven corners, a toasted edge and a pair of pores.
// Keep the meshes shared when the very same bend is full after a meal.
function nugget(variant:number) {
  const geo=new RoundedBoxGeometry(1.84,1.64,1.32,3,0.409);
  const pos=geo.attributes.position;
  for(let i=0;i<pos.count;i++) {
    const x=pos.getX(i), y=pos.getY(i), z=pos.getZ(i);
    const lean=(variant-1)*0.096;
    pos.setXYZ(i,x*(1+lean*y)+0.067*y,y*(0.974+0.1*x)+0.049*x*x,z*(1-0.104*y));
  }
  geo.computeVertexNormals();
  return geo;
}
const shapes=[0,1,2].map(nugget);
const fills=['#ffb337','#ee8d24','#ffc458'].map(toon);
const holes=new THREE.SphereGeometry(1,12,8);
const toast=toon('#a14e18');
const outline=new THREE.MeshBasicMaterial({color:INK,side:THREE.BackSide});
function Crumb({p,size,turn,index,flatten=1}: {p:V3; size:number; turn:number; index:number; flatten?:number}) {
  const i=index%3;
  return <group position={p} rotation={[0,0,turn]}>
    <group scale={[size,size*flatten,size]}>
      <group rotation={[0.16*Math.sin(turn),0.24*Math.cos(turn+index),0]}>
        <mesh geometry={shapes[i]} scale={1.093} material={outline} layers={3}/>
        <mesh geometry={shapes[i]} material={fills[i]} layers={3}/>
        <mesh position={[-0.24,0.19,0.663]} scale={[0.181,0.125,0.052]} geometry={holes} material={toast} layers={3}/>
        <mesh position={[0.216,-0.118,0.679]} scale={[0.084,0.097,0.047]} geometry={holes} material={toast} layers={3}/>
      </group>
    </group>
  </group>;
}

function microbe(g:Pen) {
  ink(g,'M-40 1 Q-66 -17 -71 -1 T-97 3','#c7a5ee',5,2.7);
  for(const s of [1,-1]) {
    g.save(); g.scale(1,s);
    for(const x of [-30,-9,15,35]) stroke(g,'M'+x+' -13 q-7 -10 1 -23',INK,4);
    g.restore();
  }
  shape(g,'M-41 23 Q-65 23 -65 -2 Q-65 -28 -34 -24 L38 -23 Q64 -22 64 1 Q64 27 36 26Z','#70429a',8);
  shape(g,'M-41 10 Q-61 7 -56 -9 Q-52 -20 -32 -18 H35 Q58 -18 57 -3 Q55 15 30 14Z','#ab84ea');
  stroke(g,'M-39 -11 Q-21 -15 7 -10','#f3dcff',6);
  for(const [x,y,r] of [[-31,2,6],[3,6,5],[32,-3,8]]) oval(g,x,y,r,r,'#512d79');
}

const sphere=new THREE.SphereGeometry(1,52,34);
const {position,uv}=sphere.attributes;
for(let i=0;i<uv.count;i++) uv.setXY(i,0.5+0.5*position.getX(i),0.5+0.5*position.getY(i));

function pearl() {
  const c=document.createElement('canvas'); c.width=c.height=512;
  const g=c.getContext('2d')!;
  g.fillStyle=INK; g.fillRect(0,0,512,512);
  g.translate(256,256); g.lineCap='round';
  oval(g,0,0,238,238,'#81d8ee');
  oval(g,0,-28,222,205,'#c7f5f6');
  shape(g,'M-198 33 Q-41 104 201 -23 Q161 142 59 153 Q-133 192 -198 33Z','#a4e8f2');
  stroke(g,'M-98 188 Q-5 233 90 191','#edfff8',19);
  stroke(g,'M-157 -93 Q-121 -157 -50 -165','#ffffff',49);
  oval(g,16,-166,18,18,'white');
  oval(g,147,98,23,16,'#e8ffff',0,INK,-0.71);
  const map=new THREE.CanvasTexture(c);
  map.colorSpace=THREE.SRGBColorSpace; map.anisotropy=4;
  return map;
}

// Flatten the air pocket in the local tangent plane. Increasing its length
// and depth takes up the displacement as the upper and lower lips close.
function Bubble({fx}: {fx:Fx}) {
  const map=useMemo(pearl,[]);
  useEffect(()=>()=>map.dispose(),[map]);
  const geo=useMemo(()=>{
    const mesh=sphere.clone(), pos=mesh.attributes.position, point=airPocket(fx);
    for(let i=0;i<pos.count;i++) {
      pos.setXYZ(i,...point(position.getX(i),position.getY(i),position.getZ(i)));
    }
    return mesh;
  },[fx]);
  useEffect(()=>()=>geo.dispose(),[geo]);
  return <mesh name="air pocket" geometry={geo} layers={3}>
    <meshBasicMaterial map={map} toneMapped={false}/>
  </mesh>;
}

function Debris({fx}: {fx:Fx}) {
  return <>{[0.089,0.175,0.263,0.393,0.522,0.645].map((start,i)=>{
    const x=carried(start,fx.centre+0.245+0.093*i), r=section(x,fx);
    const roll=x-start, size=[0.058,0.04,0.053][i%3];
    const lift=(i===1 || i===4?0.049:0)+0.064*Math.sin(Math.min(1,roll*2.4)*Math.PI);
    const turn=Math.atan(slope(x))+0.53*Math.sin(2.41*i+0.35)-roll*(i<3?5.2:2.8);
    const clearance=i<3 ? size*1.17+0.069*r.squeeze : 0.041+0.047*Math.abs(Math.sin(turn));
    // The overlapping antennae sit on separate depth planes, even around the turn.
    const p=inside(r,-r.bore+clearance+lift,i<3 ? 0.039+0.012*i : 0.124-0.018*(i-3));
    return i<3 ? <Crumb key={i} p={p} size={size} index={i} turn={turn}/> :
      <Art key={i} name="rod" p={p} angle={turn} w={211} h={93} pixels={480} draw={microbe}/>;
  })}</>;
}

function Meal({fx}: {fx:Fx}) {
  return <>{[-1,0,1].map(row=>Array.from({length:23},(_,i)=>{
    const j=i+23*(row+1), x=(i-11)*0.155+row*0.039+fx.packet;
    const r=section(x,fx), phase=Math.cos(8.23*j);
    const p=inside(r,r.bore*(0.633*row+0.064*phase),0.037+0.025*Math.sin(j*2.11));
    const turn=0.36*Math.sin(4.8*j)+0.3*r.squeeze+Math.atan(slope(x));
    return <Crumb key={j} index={j} p={p} size={0.077+0.006*phase}
      turn={turn} flatten={r.bore/BORE}/>;
  }))}</>;
}

export function Contents({fx}: {fx:Fx}) {
  const {beat,packet:x}=fx;
  const r=section(x,fx);
  switch(beat) {
    case 'clean':
      return <Crumb p={inside(r,-r.bore+0.098+0.103*r.squeeze,0.032)}
        size={0.085} turn={-4*(x+0.45)} index={0}/>;
    case 'push': {
      const near=section(carried(-0.266,x-0.093),fx);
      const far=section(carried(-0.064,x+0.037),fx);
      return <>
        <Crumb p={inside(near,-near.bore+0.089+0.08*near.squeeze,0.051)}
          size={0.072} turn={0.24-4.81*near.x} index={2}/>
        <Crumb p={inside(far,-far.bore+0.054,0.063)} size={0.046} turn={-0.52-6.1*far.x} index={1}/>
        <Bubble fx={fx}/>
      </>;
    }
    case 'pinch':
    case 'name': return <Bubble fx={fx}/>;
    case 'wave':
    case 'sweep': return <Debris fx={fx}/>;
    case 'fed': return <Meal fx={fx}/>;
    default: return null;
  }
}
