import React from 'react';
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {lookToon} from '../../engine/look/look';
import type {V3} from '../../engine/core/clock';
import {range} from './layout';

export const ink = '#241f31', enamel = '#f6e7c2', ivory = '#fff8dd', ocean = '#234961';
export const steel = '#86acb9', teal = '#10c9c2', mint = '#a2fff1', brass = '#e59838';
export const orange = '#ef5422', gold = '#ffce43', hot = '#fff49c';
export const pi = Math.PI;
export const ball = new THREE.SphereGeometry(1,24,16);
export const can = new THREE.CylinderGeometry(1,1,1,32);
export const disk = new THREE.CircleGeometry(1,40);
const cube = new THREE.BoxGeometry(1,1,1);
const materials = new Map<string,THREE.Material>();
type Paint = string | THREE.Material;
function paint(c:Paint, flat:boolean) {
  if(typeof c!=='string') return c;
  const key = c+(flat?'flat':'lit');
  if(!materials.has(key)) materials.set(key,flat ?
    new THREE.MeshBasicMaterial({color:c,toneMapped:false}) : lookToon({color:c}));
  return materials.get(key)!;
}
type Part = {name?:string; p?:V3; s?:V3; r?:V3; g?:THREE.BufferGeometry;
  c:Paint; flat?:boolean; shadow?:boolean};
export function Solid({name,p,s,r,g=cube,c,flat=false,shadow=!flat}:Part) {
  return <mesh name={name} position={p} scale={s} rotation={r} geometry={g} material={paint(c,flat)}
    receiveShadow={!flat} castShadow={shadow} dispose={null}/>;
}
const boxes = new Map<string,THREE.BufferGeometry>();
export function rounded(x:number,y:number,z:number,r:number) {
  const k = [x,y,z,r].join('/');
  if(!boxes.has(k)) boxes.set(k,new RoundedBoxGeometry(x,y,z,2,r));
  return boxes.get(k)!;
}
export function tube(points: V3[], radius:number, smooth=false) {
  const curve = new THREE.CatmullRomCurve3(points.map(v=>new THREE.Vector3(...v)));
  if(smooth) return new THREE.TubeGeometry(curve,points.length*8,radius,12);
  const path = new THREE.CurvePath<THREE.Vector3>();
  const vs = curve.points;
  let last = vs[0];
  for (let i=1;i<vs.length-1;i++) {
    const v=vs[i], a=vs[i-1], b=vs[i+1];
    const rad=Math.min(v.distanceTo(a)*0.49,v.distanceTo(b)*0.49,radius*3.8);
    const start=v.clone().lerp(a,rad/v.distanceTo(a)), end=v.clone().lerp(b,rad/v.distanceTo(b));
    path.add(new THREE.LineCurve3(last,start));
    path.add(new THREE.QuadraticBezierCurve3(start,v,end));
    last=end;
  }
  path.add(new THREE.LineCurve3(last,vs[vs.length-1]));
  return new THREE.TubeGeometry(path,Math.max(16,Math.ceil(path.getLength()/radius*1.65)),radius,12);
}

// Cut strips perpendicular to a smooth centreline. Pointed ends and a tighter
// turn at the head make this readable even as the curl rolls into the coil.
function ribbon(points:V3[], width:number) {
  const shape = new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
  const vertices:number[]=[], index:number[]=[];
  for (const i of range(81)) {
    const u=i/80, p=shape.getPointAt(u), v=shape.getTangentAt(u);
    const r=width*(0.13+0.87*Math.sin(pi*Math.pow(u,1.36))**0.52);
    for (const side of [-1,1]) vertices.push(p.x+side*v.y*r,p.y-side*v.x*r,0);
    const j=i*2;
    if(i) index.push(j-2,j-1,j,j-1,j+1,j);
  }
  const g=new THREE.BufferGeometry();
  g.setIndex(index); g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  g.computeVertexNormals();
  return g;
}
const hook:V3[] = [[-0.011,-0.08,0],[0.017,-0.041,0],[-0.016,0.008,0],
  [-0.01,0.051,0],[0.022,0.071,0],[0.044,0.054,0],[0.036,0.032,0],[0.02,0.036,0]];
const curl = ribbon(hook,0.0135), core = ribbon(hook,0.0066);
export function Heat({p,k=1,angle=0,yaw=0,stretch=1}:{p:V3;k?:number;angle?:number;yaw?:number;stretch?:number}) {
  if(k<0.006) return null;
  return <group name="hooked heat" position={p} rotation={[0,yaw,angle,'YXZ']} scale={[k,k*stretch,1]}>
    <Solid g={curl} c={orange} flat/>
    <Solid p={[0,0,0.007]} g={core} c={gold} flat/>
  </group>;
}
const ray = ribbon([[-0.015,0,0],[0,0.001,0],[0.015,0,0]],0.0035);
export function Glint({p,k}:{p:V3;k:number}) {
  if(k<0.005) return null;
  return <group name="glint" position={p} scale={[k,k,1]} rotation={[0,0,0.2]}>
    <Solid g={ray} c={ivory} flat/>
    <Solid g={ray} p={[0,0,0.006]} s={[1.42,1,1]} r={[0,0,pi/2]} c={ivory} flat/>
  </group>;
}
