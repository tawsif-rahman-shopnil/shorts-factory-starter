import React from 'react';
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type {V3} from '../../engine/core/clock';
import {lookToon} from '../../engine/look/look';

export const pi=Math.PI, ink='#252035', brass='#ad581f', gold='#f7aa24', lemon='#ffcd38';
export const deep='#173957', blue='#126795', glass='#4fc6d7', mist='#cefff3';
export const air='#ffe99a', cream='#fff4d6', orange='#f8752e', water='#1979db';
export const disc=new THREE.CircleGeometry(1,48);
export const sphere=new THREE.SphereGeometry(1,24,16);
export const cylinder=new THREE.CylinderGeometry(1,1,1,40);
const paints=new Map<string,THREE.Material>();
function paint(c:string,lit:boolean) {
  const k=c+(lit?'toon':'flat');
  if(!paints.has(k)) paints.set(k,lit ? lookToon({color:c},0.28) :
    new THREE.MeshBasicMaterial({color:c,fog:false,toneMapped:false}));
  return paints.get(k)!;
}
type Part={g:THREE.BufferGeometry; c:string|THREE.Material; p?:V3; s?:V3; r?:V3;
  lit?:boolean; name?:string; shadow?:boolean};
export function Solid({g,c,p,s,r,name,lit=false,shadow=lit}:Part) {
  return <mesh name={name} position={p} scale={s} rotation={r} geometry={g}
    material={typeof c==='string'?paint(c,lit):c} receiveShadow={lit} castShadow={shadow} dispose={null}/>;
}
const shapes=new Map<string,THREE.BufferGeometry>();
function cached(k:string,build:()=>THREE.BufferGeometry) {
  if(!shapes.has(k)) shapes.set(k,build());
  return shapes.get(k)!;
}
export const round=(w:number,h:number,d:number,r:number) =>
  cached('box'+[w,h,d,r],()=>new RoundedBoxGeometry(w,h,d,3,r));
export function pill(w:number,h:number,r=Math.min(w,h)/2) {
  return cached('pill'+[w,h,r],()=>{
    const x=w/2, y=h/2, a=x-r, b=y-r;
    const sh=new THREE.Shape();
    sh.moveTo(-a,-y);
    sh.lineTo(a,-y); sh.absarc(a,-b,r,-pi/2,0,false);
    sh.lineTo(x,b); sh.absarc(a,b,r,0,pi/2,false);
    sh.lineTo(-a,y); sh.absarc(-a,b,r,pi/2,pi,false);
    sh.lineTo(-x,-b); sh.absarc(-a,-b,r,pi,pi*1.5,false);
    return new THREE.ShapeGeometry(sh,12);
  });
}
export function dot(x:number,y:number,z:number,rx:number,c:string,ry=rx,angle=0) {
  return <Solid g={disc} c={c} p={[x,y,z]} s={[rx,ry,1]} r={[0,0,angle]}/>;
}
export function tube(v:V3[],radius:number,segments=32) {
  const curve=new THREE.CatmullRomCurve3(v.map(p=>new THREE.Vector3(...p)));
  return new THREE.TubeGeometry(curve,segments,radius,10);
}
export function outline(points:[number,number][],thickness=0) {
  const sh=new THREE.Shape(points.map(([x,y])=>new THREE.Vector2(x,y)));
  if(!thickness) return new THREE.ShapeGeometry(sh);
  const g=new THREE.ExtrudeGeometry(sh,{depth:thickness,bevelSegments:3,bevelSize:0.023,bevelThickness:0.017});
  return g.translate(0,0,-thickness/2);
}
const shine=new THREE.Shape();
shine.moveTo(0,1);
for(let i=0;i<4;i++) {
  const a=i*pi/2, x=Math.cos(a), y=Math.sin(a);
  shine.quadraticCurveTo(0.09*(x+y),0.09*(x-y),x,-y);
}
const star=new THREE.ShapeGeometry(shine,9);
export function Glint({p,k}:{p:V3;k:number}) {
  if(k<0.001) return null;
  return <Solid g={star} c="#fffce8" p={p} s={[k*0.82,k*1.21,1]} r={[0,0,-0.18]}/>;
}
