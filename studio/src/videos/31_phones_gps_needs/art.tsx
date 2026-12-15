import React, {useEffect, useMemo} from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';
import {NOINK} from '../../engine/look/ink';
import {lookToon} from '../../engine/look/look';

export const INK='#201c33', NAVY='#152844', GOLD='#ffbc32', SUN='#ffdf75';
export const ICE='#61caff', BLUE='#196cec', CREAM='#fff4d5', TEAL='#15665e';
export const TAU=2*Math.PI;
export type Pen=CanvasRenderingContext2D;
export type Point=[number,number];

export function box(g:Pen,x:number,y:number,w:number,h:number,r:number,fill:string,edge='',lw=4) {
  g.beginPath(); g.roundRect(x,y,w,h,r);
  g.fillStyle=fill; g.fill();
  if(edge){g.strokeStyle=edge; g.lineWidth=lw; g.stroke();}
}
export function dot(g:Pen,x:number,y:number,r:number,fill:string,edge='',lw=4){
  g.beginPath(); g.arc(x,y,r,0,TAU);
  g.fillStyle=fill; g.fill();
  if(edge){g.strokeStyle=edge; g.lineWidth=lw; g.stroke();}
}
export function line(g:Pen,points:Point[],color:string,w:number){
  g.beginPath(); g.moveTo(...points[0]);
  for (const p of points.slice(1)) g.lineTo(...p);
  g.strokeStyle=color; g.lineWidth=w; g.stroke();
}
export function label(g:Pen,text:string,x:number,y:number,size:number,color:string){
  g.fillStyle=color; g.textBaseline='middle'; g.textAlign='center';
  g.font='900 '+size+'px "Archivo Black", Arial, sans-serif'; g.fillText(text,x,y);
}
export function dial(g:Pen,x:number,y:number,r:number,rim=TEAL,hand=0){
  g.save(); g.translate(x,y); g.scale(r/100,r/100);
  dot(g,0,0,96,rim,INK,8);
  dot(g,0,0,80,CREAM,'#b87d41',7);
  for(let j=0;j<12;j++){
    line(g,[[0,-67],[0,j%3===0?-52:-60]],INK,j%3===0?7:4); g.rotate(TAU/12);
  }
  line(g,[[-32,-20],[0,0]],INK,13);
  g.rotate(hand*TAU); line(g,[[0,0],[45,-27]],INK,9);
  dot(g,0,0,9,'#ee6635',INK,4); g.restore();
}
// The peaked tick is shared by the atomic clock, the signal stamp and both timing instruments.
export function tick(g:Pen,x:number,y:number,r:number,color=GOLD){
  g.save(); g.translate(x,y); g.scale(r,r);
  const trail:Point[]=[[-1,0],[-0.35,0],[-0.12,-0.9],[0.15,0.64],[0.37,0],[1,0]];
  line(g,trail,INK,0.33); line(g,trail,color,0.19); g.restore();
}
export function wheel(g:Pen,x:number,y:number,r:number,day:number){
  g.save(); g.translate(x,y); g.scale(r/100,r/100);
  dot(g,0,0,96,'#344a73',CREAM,6);
  g.rotate(TAU*day);
  g.beginPath(); g.arc(0,0,91,-Math.PI/2,Math.PI/2); g.fillStyle='#e6a546'; g.fill();
  dot(g,49,0,19,'#fff1a4');
  for(let i=0;i<8;i++){
    const a=i*TAU/8;
    line(g,[[49+26*Math.cos(a),26*Math.sin(a)],[49+32*Math.cos(a),32*Math.sin(a)]],CREAM,5);
  }
  dot(g,-48,0,26,'#d6edff'); dot(g,-38,-9,23,'#344a73');
  dot(g,0,0,7,CREAM); g.rotate(-TAU*day);
  line(g,[[0,-107],[0,-78]],CREAM,9); g.restore();
}

// Each live instrument repaints its own texture from the entire frame state, including on seeks.
const sheet=new THREE.PlaneGeometry(1,1);
type ScreenP={p:V3; width:number; height:number; pixels:Point; draw:(g:Pen)=>void; name:string};
export function Screen({p,width,height,pixels:[w,h],draw,name}:ScreenP){
  const map=useMemo(()=>{
    const c=document.createElement('canvas'); c.width=w; c.height=h;
    const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace;
    t.anisotropy=4; return t;
  },[w,h]);
  useEffect(()=>()=>map.dispose(),[map]);
  const g=(map.image as HTMLCanvasElement).getContext('2d')!;
  g.clearRect(0,0,w,h); g.save(); g.lineJoin=g.lineCap='round'; draw(g); g.restore();
  map.needsUpdate=true;
  return <mesh name={name} geometry={sheet} position={p} scale={[width,height,1]} layers={NOINK}>
    <meshBasicMaterial map={map} alphaTest={0.45} fog={false} toneMapped={false}/>
  </mesh>;
}

const paints=new Map<string,THREE.Material>();
export function paint(color:string,lit=false){
  const key=color+lit;
  if(!paints.has(key)) paints.set(key,lit?lookToon({color}):
    new THREE.MeshBasicMaterial({color,fog:false,toneMapped:false}));
  return paints.get(key)!;
}
const cube=new THREE.BoxGeometry(), disc=new THREE.CylinderGeometry(1,1,1,48);
const ball=new THREE.SphereGeometry(1,24,16);
type Part={p:V3;s:V3|number;color:string;rot?:V3;lit?:boolean;geo?:THREE.BufferGeometry};
export function Part({p,s,color,rot=[0,0,0],lit=false,geo=cube}:Part){
  return <mesh geometry={geo} material={paint(color,lit)} position={p} scale={s}
    rotation={rot} castShadow={lit} receiveShadow={lit} dispose={null}/>;
}
export const Ball=(props:Part)=><Part {...props} geo={ball}/>;
export const Disc=(props:Part)=><Part rot={[Math.PI/2,0,0]} {...props} geo={disc}/>;
export function Slab({p,s:[w,h,d],r,color,lit=true}:{p:V3;s:V3;r:number;color:string;lit?:boolean}){
  const geo=useMemo(()=>{
    const shape=new THREE.Shape(), x=w/2, y=h/2;
    shape.moveTo(-x+r,-y); shape.lineTo(x-r,-y); shape.quadraticCurveTo(x,-y,x,-y+r);
    shape.lineTo(x,y-r); shape.quadraticCurveTo(x,y,x-r,y);
    shape.lineTo(-x+r,y); shape.quadraticCurveTo(-x,y,-x,y-r);
    shape.lineTo(-x,-y+r); shape.quadraticCurveTo(-x,-y,-x+r,-y);
    return new THREE.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false,curveSegments:6}).translate(0,0,-d/2);
  },[w,h,d,r]);
  useEffect(()=>()=>geo.dispose(),[geo]);
  return <Part p={p} s={1} geo={geo} color={color} lit={lit}/>;
}
export function Rod({a,b,r,color}:{a:V3;b:V3;r:number;color:string}){
  const v=new THREE.Vector3(...b).sub(new THREE.Vector3(...a)), length=v.length();
  if(length<0.0001) return null;
  const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());
  // The ink pass skips the dial and signal cards. Keep their posts and paths
  // on the same layer so hidden edges cannot be drawn over the artwork.
  return <mesh layers={NOINK} position={new THREE.Vector3(...a).lerp(new THREE.Vector3(...b),0.5)}
    scale={[r,length,r]} quaternion={q} geometry={disc} material={paint(color)} dispose={null}/>;
}
export function Hoop({p,r,tube,color,rot=[0,0,0]}:{p:V3;r:number;tube:number;color:string;rot?:V3}){
  return <mesh position={p} rotation={rot} material={paint(color)} scale={r}>
    <torusGeometry args={[1,tube/r,8,64]}/>
  </mesh>;
}
