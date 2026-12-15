import React, {useEffect, useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import type {V3} from '../../engine/core/clock';
import type {G} from './ink';

const plane=new THREE.PlaneGeometry(), cube=new THREE.BoxGeometry();
export const stem=new THREE.CylinderGeometry(0.65,1,1,9);
export const crown=new THREE.DodecahedronGeometry(1,0);
const colors=new Map<string,THREE.Material>();
function tone(color:string) {
  if(!colors.has(color)) colors.set(color,lookToon({color}));
  return colors.get(color)!;
}
type Piece = {p:V3; s:V3; m:string|THREE.Material; r?:V3; shape?:THREE.BufferGeometry};
export function Solid({p,s,m,r,shape=cube}:Piece) {
  return <mesh geometry={shape} material={typeof m==='string'?tone(m):m} position={p} rotation={r} scale={s}
    castShadow receiveShadow/>;
}

export function texture(w:number,h:number,draw?:(g:G)=>void) {
  const c=document.createElement('canvas');
  c.width=w; c.height=h;
  if(draw) draw(c.getContext('2d')!);
  const t=new THREE.CanvasTexture(c);
  t.colorSpace=THREE.SRGBColorSpace;
  t.anisotropy=4;
  return t;
}

type CutoutProps = {
  w:number; h:number; p:V3; draw:(g:G)=>void; pixels?:number;
  cast?:boolean; name?:string; depth?:boolean;
};
// Centre-origin drawings use millimetres. Each mounted actor owns one canvas,
// so random frame requests and sequential playback see the same pose.
export function Cutout({p,w,h,pixels=1024,cast=false,name,draw,depth=true}:CutoutProps) {
  const map=useMemo(()=>texture(pixels,Math.round(pixels*h/w)),[w,h,pixels]);
  useEffect(()=>()=>map.dispose(),[map]);
  useMemo(()=>{
    const c=map.image as HTMLCanvasElement,g=c.getContext('2d')!;
    g.setTransform(1,0,0,1,0,0);
    g.clearRect(0,0,c.width,c.height);
    g.save();
    g.translate(c.width/2,c.height/2);
    g.scale(c.width/w,c.height/h);
    g.lineJoin=g.lineCap='round';
    draw(g);
    g.restore();
    map.needsUpdate=true;
  },[map,w,h,draw]);
  return <mesh name={name} position={p} geometry={plane} scale={[w/1000,h/1000,1]} castShadow={cast}>
    <meshBasicMaterial map={map} alphaTest={depth?0.46:0} alphaToCoverage toneMapped={false}
      transparent={!depth} depthWrite={depth}/>
  </mesh>;
}
const contact=new THREE.CircleGeometry(1,48);
export function Shadow({x,z,w,d,opacity=0.22}:{x:number;z:number;w:number;d:number;opacity?:number}) {
  return <mesh position={[x,0.008,z]} rotation={[-Math.PI/2,0,0]} scale={[w,d,1]} geometry={contact}>
    <meshBasicMaterial color="#3e251c" opacity={opacity} transparent depthWrite={false}/>
  </mesh>;
}
