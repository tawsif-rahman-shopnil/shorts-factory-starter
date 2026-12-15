import React from 'react';
import * as THREE from 'three';
import {dot, Glint, outline, Solid, sphere, tube} from './art';
import {indices, stopY, surfaceY} from './layout';
import type {Fx} from './stage';

// Adapt the daylight and underwater gradients of 05_miss_unsinkable_woman
// to a side elevation. The ripple and both gradients form one continuous
// surface behind the hull so a descending boat never disappears into a disc.
const stops:[number,string][]=[
  [-48,'#102f50'],[-8,'#123c58'],[-4.6,'#185878'],[-2.3,'#1e6f86'],[-1.05,'#308fa1'],
  [-0.36,'#3fa6b0'],[-0.16,'#65c9c8'],[-0.055,'#9fe0dc'],[-0.036,'#e2fff7'],
  [0.014,'#f6ffff'],[0.025,'#51aeba'],[0.048,'#68c9d2'],[0.117,'#72cbdb'],
  [0.145,'#d6ecf6'],[0.24,'#c8dcef'],[0.99,'#a9cdf0'],[3.55,'#5f9ae2'],[8,'#2f6fd0'],[48,'#2659b0'],
];
const swell=(x:number)=>0.05*Math.sin(x*2.8)+0.022*Math.sin(x*6.4+1)+0.019*Math.cos(1.3*x);
function waterBackdrop(surface:boolean) {
  const pts:number[]=[], cols:number[]=[], faces:number[]=[];
  const count=385;
  const rows:[number,string][]=surface?stops:[
    [-48,'#12344e'],[-7,'#153b5b'],[-4.5,'#195273'],[-3.1,'#1e6f86'],
    [-1.9,'#267f94'],[-0.8,'#308fa0'],[0.25,'#3fa6b0'],[1.3,'#47b1ba'],
    [2.45,'#65c7c3'],[3.67,'#9fe0dc'],[7,'#c6f5e7'],[48,'#c6f5e7'],
  ];
  rows.forEach(([y,tone],row)=>{
    const base=new THREE.Color(tone), shaft=new THREE.Color('#ddffec');
    for(const i of indices(count)) {
      const x=i===0?-64:i===count-1?64:(i-192)/15;
      const offset=surface ? swell(x)*Math.max(0,1-Math.abs(y)*1.38) : 0;
      pts.push(x,y+offset,0);
      const s=x-0.422*y+0.27;
      const v=0.61*Math.cos(s*2.43)+0.36*Math.sin(s*4.75)+0.24*Math.sin(s*8.1);
      const sky=surface && y>=-0.055;
      const light=sky?0:Math.max(0,Math.min(1,1+y/(surface?3.2:5.3)))*0.12*Math.max(0,v);
      const c=base.clone().lerp(shaft,light);
      cols.push(c.r,c.g,c.b);
      const n=row*count+i;
      if(row && i) faces.push(n-count-1,n-count,n,n-count-1,n,n-1);
    }
  });
  const g=new THREE.BufferGeometry();
  g.setIndex(faces); g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(cols,3)); g.computeVertexNormals();
  return g;
}
const shore=waterBackdrop(true), depth=waterBackdrop(false);
const colours=new THREE.MeshBasicMaterial({vertexColors:true,fog:false});
const puff=new THREE.Shape();
puff.moveTo(-1,0);
puff.bezierCurveTo(-1.05,0.12,-0.87,0.2,-0.651,0.173);
puff.bezierCurveTo(-0.671,0.36,-0.469,0.424,-0.366,0.339);
puff.bezierCurveTo(-0.246,0.797,0.328,0.586,0.316,0.279);
puff.bezierCurveTo(0.56,0.402,0.642,0.121,0.644,0.091);
puff.quadraticCurveTo(0.984,0.119,1,0);
puff.quadraticCurveTo(0.22,-0.096,-1,0);
const cloud=new THREE.ShapeGeometry(puff,14);
const ripple=new THREE.Shape();
ripple.moveTo(-1,0); ripple.quadraticCurveTo(-0.15,0.52,1,0.11); ripple.quadraticCurveTo(0,0.98,-1,0);
const crest=new THREE.ShapeGeometry(ripple,10);
export function Sea({fx}:{fx:Fx}) {
  const t=fx.tide, drift=0.37*Math.sin(0.72*t);
  if(!fx.ripple) return <Solid name="open sea" g={depth} c={colours} p={[drift*0.46,0,-5.74]}/>;
  return <group name="surface" position={[drift,surfaceY+fx.waterline,-1.21]}>
    <Solid g={shore} c={colours}/>
    <Solid g={cloud} p={[-2.01-0.42*drift,1.51,0.08]} s={[1.43,1.28,1]} c="#fffaf1"/>
    <Solid g={cloud} p={[1.97-0.48*drift,0.941,0.09]} s={[1.12,0.801,1]} c="#f4fcff"/>
    {dot(1.44-0.74*drift,2.268,0.071,0.426,'#fff0bc')}
    {indices(33).map(i=>{
      const x=(i%11-5)*0.885+0.306*Math.cos(i*4.5)+0.113*Math.sin(t+i);
      const y=-0.144-Math.floor(i/11)*0.22+0.045*Math.sin(i*4+t)+swell(x)*0.63;
      return <Solid key={i} g={crest} c={i%3?'#a3e5db':'#328fa7'}
        p={[x,y,0.023+0.009*(i%4)]} s={[0.23+0.122*Math.sin(i*2.31+t),0.118,1]}/>;
    })}
    {[-2.49,-1.39,0.465,1.376,2.39].map((x,i)=>
      <Glint key={i} p={[x,swell(x),0.079]} k={0.086*(0.55+0.45*Math.cos(i*5.4+t*2))}/>)}
  </group>;
}

const stone=new THREE.DodecahedronGeometry(1,0);
const frond=outline([[0,0],[-0.097,0.21],[-0.136,0.616],[-0.091,0.785],[0.025,0.541],[0.06,0.256]]);
const coral=([
  [[0,-1.67,0],[-0.043,-1.21,0],[0.046,-0.876,0],[0,-0.55,0],[0.084,-0.206,0],[-0.005,0,0]],
  [[-0.009,-1.12,0],[0.292,-0.867,0],[0.408,-0.641,0],[0.394,-0.334,0.046]],
  [[0.044,-0.774,0],[-0.216,-0.609,-0.029],[-0.264,-0.39,-0.037],[-0.259,-0.276,-0.066]],
  [[0.358,-0.758,0],[0.642,-0.619,0.01],[0.661,-0.499,-0.028]],
] as [number,number,number][][]).map((path,i)=>{
  const r=[0.088,0.074,0.064,0.052][i];
  return {g:tube(path,r,20),p:path[path.length-1],r};
});
export function Reef({fx}:{fx:Fx}) {
  const close=fx.beat==='fish';
  if(fx.room!=='reef' && fx.beat!=='balance') return null;
  return <group name="coral fork" position={close?[-1.187,-0.052,-0.375]:[2.518,stopY,-1.263]}
    scale={close?0.448:1} rotation={[0,close?0.214:0,0]}>
    <Solid g={stone} p={[2.242,-1.961,-1.139]} s={[2.513,0.545,1.276]} c="#356581" lit/>
    <Solid g={stone} p={[0.007,-1.763,-0.402]} s={[0.824,0.433,0.697]} c="#427f8c" lit/>
    <Solid g={stone} p={[0.551,-1.777,0.172]} s={[0.491,0.346,0.49]} c="#57a698" lit/>
    {indices(6).map(i=><Solid key={i} g={frond} p={[0.813,-1.65,-0.26-0.021*i]}
      r={[0,0,0.963-i*0.364+0.074*Math.sin(fx.tide+i)]}
      s={[1,1.24+0.261*Math.cos(i*2.08),1]} c={i%2?'#25a182':'#127a73'}/>)}
    {coral.map(({g,p,r},i)=><group key={i}>
      <Solid g={g} c="#ef5650" lit/>
      <Solid g={sphere} c="#f56f54" p={p} s={[r,r,r]} lit/>
    </group>)}
  </group>;
}
