import React from 'react';
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {lookToon} from '../../engine/look/look';
import {drawPegboard,drawWood} from '../../engine/look/draw';
import type {V3} from '../../engine/core/clock';
import {indices} from './layout';

export const pi=Math.PI, ink='#172335', steel='#5b7084', slate='#344b61', silver='#b7d2da';
export const cream='#fff0c7', orange='#fc7128', gold='#ffbb35', foam='#d3ffef';
export const deep='#12516e', teal='#00dbc4', blue='#248fba';
export type XY=[number,number];
export const plane=new THREE.PlaneGeometry(), box=new THREE.BoxGeometry();
export const ball=new THREE.SphereGeometry(1,24,14), disk=new THREE.CircleGeometry(1,48);
export const cyl=new THREE.CylinderGeometry(1,1,1,36);
const paints=new Map<string,THREE.Material>();
export function paint(c:string,lit=false) {
  const key=lit?'toon'+c:c;
  if(!paints.has(key)) paints.set(key, lit?lookToon({color:c},0.23):
    new THREE.MeshBasicMaterial({color:c,fog:false,toneMapped:false}));
  return paints.get(key)!;
}
type Part={g:THREE.BufferGeometry; c:string|THREE.Material; p?:V3; s?:V3; r?:V3;
  lit?:boolean; shadow?:boolean; name?:string};
export function Piece({g,c,p,s,r,lit=false,shadow=lit,name}:Part) {
  return <mesh name={name} geometry={g} position={p} scale={s} rotation={r} dispose={null}
    material={typeof c==='string'?paint(c,lit):c} castShadow={shadow} receiveShadow={lit}/>;
}
export const Box=(p:Omit<Part,'g'>)=><Piece {...p} g={box}/>;
export const Card=(p:Omit<Part,'g'>)=><Piece {...p} g={plane}/>;
export const Dot=(p:Omit<Part,'g'>)=><Piece {...p} g={disk}/>;
export const Oval=(p:Omit<Part,'g'>)=><Piece {...p} g={ball}/>;
export const rounded=(w:number,h:number,d:number,r:number)=>new RoundedBoxGeometry(w,h,d,2,r);
export const face=(pts:XY[])=>new THREE.ShapeGeometry(new THREE.Shape(pts.map(([x,y])=>new THREE.Vector2(x,y))));
export const tube=(pts:V3[],r:number,n=32)=>
  new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))),n,r,8);
export function strip(pts:XY[],width:number) {
  const edge=(side:number)=>pts.map(([x,y],i):XY=>{
    const a=pts[Math.max(0,i-1)], b=pts[Math.min(i+1,pts.length-1)];
    const dx=b[0]-a[0],dy=b[1]-a[1], k=width*side/Math.max(0.0001,2*Math.hypot(dx,dy));
    return [x-dy*k,y+dx*k];
  });
  return face([...edge(1),...edge(-1).reverse()]);
}
export function gradient(stops:[number,string][]) {
  const g=new THREE.PlaneGeometry(1,1,1,stops.length-1);
  const colors:number[]=[];
  stops.slice().reverse().forEach(([t,c],i)=>{
    const v=new THREE.Color(c);
    g.attributes.position.setY(2*i,t-0.5);
    g.attributes.position.setY(2*i+1,t-0.5);
    colors.push(v.r,v.g,v.b,v.r,v.g,v.b);
  });
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  return g;
}
export const tint=new THREE.MeshBasicMaterial({vertexColors:true,fog:false});
export function Glass({p,s,c,opacity,order=1,r}:{p:V3;s:V3;c:string;opacity:number;order?:number;r?:V3}) {
  return <mesh position={p} rotation={r} scale={s} geometry={plane} renderOrder={order}>
    <meshBasicMaterial transparent opacity={opacity} depthWrite={false} color={c} fog={false}/>
  </mesh>;
}
export function canvas(w:number,h:number,draw:(g:CanvasRenderingContext2D)=>void) {
  const c=document.createElement('canvas'); c.width=w;c.height=h;
  const ctx=c.getContext('2d')!;
  ctx.lineJoin='round';ctx.lineCap='round';draw(ctx);
  const tex=new THREE.CanvasTexture(c);
  tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;
  return tex;
}

// Only the grocery workshop surfaces used in this demonstration.
export function benchMaterials() {
  const timber=(c:string,n:number,seed:number,x=1,y=1)=>{
    const map=drawWood(c,{planks:n,seed});
    map.repeat.set(x,y);
    return lookToon({map});
  };
  return {plank:timber('#c28949',2,1), top:timber('#a86f3e',4,1,5,1),
    frame:timber('#784128',3,2,3), boards:timber('#ac7642',5,8,7,7),
    peg:lookToon({map:drawPegboard()})};
}
export type Wood=ReturnType<typeof benchMaterials>;

const flare=face([[0,1],[0.135,0.19],[0.86,0],[0.135,-0.15],[0,-1],[-0.149,-0.15],[-0.8,0],[-0.149,0.19]]);
export function Shine({p,k}:{p:V3;k:number}) {
  return k>0.001?<Piece g={flare} c="#fffbdc" p={p} s={[k,k*1.16,1]} r={[0,0,-0.18]}/>:null;
}
const washer=new THREE.RingGeometry(0.922,1,72);
export function Ring({x,y,z,u,size=1,ratio=0.156}:{x:number;y:number;z:number;u:number;size?:number;ratio?:number}) {
  const a=Math.sin(Math.PI*u);
  if(a<0.001)return null;
  const r=(0.048+1.13*Math.sqrt(u))*size;
  return <mesh geometry={washer} position={[x,y,z]} scale={[r,r*ratio,1]} renderOrder={6}>
    <meshBasicMaterial transparent opacity={Math.min(1,2.65*a)} depthWrite={false} color="#f4ffed" fog={false}/>
  </mesh>;
}

// Turned iron with one flat cap, a bevel and a continuous point. The
// bright facet turns with the shank as the nail rolls across the wood.
const iron=(()=>{
  const profile=[[0,-0.54],[0.055,-0.35],[0.055,0.414],[0.073,0.436],
    [0.134,0.436],[0.151,0.453],[0.151,0.514],[0.132,0.536],[0,0.536]];
  const g=new THREE.LatheGeometry(profile.map(([r,h])=>new THREE.Vector2(r,h)),40);
  const colors:number[]=[];
  for(const i of indices(41))for(const j of indices(profile.length)) {
    const bright=[5,15,22,35].some(k=>i===k||i===k+1);
    const v=new THREE.Color(j>=7?'#b4c6d4':j===4||j===3?slate:
      j===0?ink:bright?'#ebffff':j===6?'#809aaf':'#758ca2');
    colors.push(v.r,v.g,v.b);
  }
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  return g;
})();
const metal=lookToon({vertexColors:true},0.48);
export function Nail({x,y,z,tilt,towards,spin,k=1}:{x:number;y:number;z:number;tilt:number;towards:number;spin:number;k?:number}) {
  return <group name="flat-head iron nail" position={[x,y,z]} rotation={[0,0,tilt]} scale={k}>
    <group rotation={[towards,spin,0]}>
      <Piece g={iron} c={metal} lit/>
      <Piece g={washer} p={[0,0.544,0]} s={[0.109,0.109,1]} r={[-pi/2,0,0]} c={steel}/>
    </group>
  </group>;
}
