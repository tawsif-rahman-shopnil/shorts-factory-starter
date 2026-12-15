import React,{useMemo} from 'react';
import * as THREE from 'three';
import {cl,ease} from '../../engine/core/clock';
import {particle,puffEnv} from '../../engine/look/particles';
import {air,blue,deep,dot,ink,mist,pi,Solid,tube,water} from './art';
import {indices,portX,valveX} from './layout';
import type {Fx} from './stage';

const ventBubble=particle('research.vent',u=>(0.037+0.071*u)*puffEnv(u));
const charge=particle('research.air',u=>(0.024+0.014*u)*puffEnv(u));
const wake=particle('research.wake',u=>(0.029+0.052*u)*puffEnv(u));

export function Bubble({x,y,z,r}:{x:number;y:number;z:number;r:number}) {
  if(r<0.001) return null;
  return <group position={[x,y,z]} scale={[r,r,1]}>
    {dot(0,0,0,1,mist)}
    {dot(-0.013,-0.066,0.008,0.799,'#36a4bb')}
    {dot(0.25,0.39,0.016,0.306,'#faffff',0.156,-0.62)}
  </group>;
}

export function Bubbles({fx}:{fx:Fx}) {
  if(fx.beat==='exchange') return <group name="escaping air">
    {indices(12).map(i=>{
      const age=fx.ventAge-2.25*i, u=(Math.max(0,age)/31)%1, side=i%2===0?1:-1;
      const x=valveX+side*(0.117+0.201*ease(u*4))+0.111*Math.sin(i+5*u)*u;
      return <Bubble key={i} x={x} y={0.942+1.77*u} z={0.559+0.036*(i%3)}
        r={fx.vent*ventBubble(u)*(0.71+0.3*Math.sin(i*1.76))}/>;
    })}
  </group>;
  if(fx.beat!=='sink' && fx.beat!=='plane' && fx.beat!=='rise') return null;
  const k=fx.beat==='rise'?ease((-fx.y-0.2)/1.25):1;
  return <group name="wake">
    {indices(9).map(i=>{
      const u=(fx.lf/53+0.321*i)%1;
      return <Bubble key={i} x={-2.28-0.737*u+0.064*Math.cos(6*u+i)}
        y={0.182+(0.997+0.393*Math.sin(i*2.3))*u} z={-0.47+0.093*i}
        r={k*wake(u)*(0.85+0.24*Math.cos(i))}/>;
    })}
  </group>;
}

// The grey elbow comes out of the neck and ends just inside the yellow space.
// One finite train of dots follows the elbow and then fans into the air layer.
const hosePoints:[number,number,number][]=[
  [-0.254,0.358,0.606],[-0.183,0.348,0.606],[-0.146,0.257,0.606],[-0.146,0.101,0.606],
  [-0.092,0.026,0.606],
];
const hose=tube(hosePoints,0.034), bore=tube(hosePoints,0.0205).translate(0,0,0.023);
const line=new THREE.CatmullRomCurve3(hosePoints.map(p=>new THREE.Vector3(...p)));
export function AirLine({fx}:{fx:Fx}) {
  return <group name="air transfer">
    <Solid g={hose} c={ink}/>
    <Solid g={bore} c={blue}/>
    {fx.beat==='expel' && indices(13).map(i=>{
      const u=cl((fx.release-i*0.044)/0.469);
      const p=line.getPointAt(cl(u/0.712)), fan=ease((u-0.712)/0.288);
      const x=p.x+(i%2?-1:1)*fan*(0.321+(i%4)*0.124);
      const y=p.y-fan*(0.061+(i%3)*0.033);
      return <group key={i}>{u>0 && u<1 && dot(x,y,0.668+0.009*(i%3),charge(u),air)}</group>;
    })}
  </group>;
}

// Trace a tapered strip along the same curled streamline in either direction.
// Its tail clears the inlet as the last water enters, or follows the jet out.
const flow=new THREE.CatmullRomCurve3([
  [portX,-0.413],[portX,-0.809],[0.067,-1.058],[-0.164,-1.23],
  [-0.446,-1.284],[-0.604,-1.144],[-0.559,-0.965],[-0.388,-0.956],[-0.335,-1.059],
].map(([x,y])=>new THREE.Vector3(x,y,0)));
function stroke(u:number,inward:boolean,weight:number) {
  const vertices:number[]=[], triangles:number[]=[];
  const head=cl(u*1.48), tail=cl(u*1.48-0.48);
  for(const i of indices(49)) {
    const t=i/48, k=tail+(head-tail)*t, a=inward?1-k:k;
    const p=flow.getPointAt(a), v=flow.getTangentAt(a);
    const w=weight*(0.07+0.93*Math.sin(pi*Math.pow(t,1.46))**0.68)*puffEnv(u);
    for(const sign of [-1,1]) vertices.push(p.x+sign*v.y*w,p.y-sign*v.x*w,0);
    const j=i*2;
    if(i) triangles.push(j-2,j-1,j,j-1,j+1,j);
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geo.setIndex(triangles);
  geo.computeVertexNormals();
  return geo;
}
const streamPaint=[deep,water,'#75eaff'].map(color=>new THREE.MeshBasicMaterial({color,side:THREE.DoubleSide}));
export function Curl({fx:{curl,incoming}}:{fx:Fx}) {
  const ribbons=useMemo(()=>curl>0 && curl<1 ?
    [0.108,0.087,0.029].map(width=>stroke(curl,incoming,width)):[],[curl,incoming]);
  React.useEffect(()=>()=>ribbons.forEach(g=>g.dispose()),[ribbons]);
  return <group name="water curl">
    {ribbons.map((g,i)=><Solid key={i} g={g} c={streamPaint[i]} p={[0,0,0.682+i*0.012]}/>)}
  </group>;
}
