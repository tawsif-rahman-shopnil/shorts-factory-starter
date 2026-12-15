import React, {useEffect, useMemo} from 'react';
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {lookToon} from '../../engine/look/look';
import type {V3} from '../../engine/core/clock';
import type {Paint} from './draw';

const materials = new Map<string,THREE.Material>();
type Mat = THREE.Material|string;
function material(m: Mat) {
  if (typeof m!=='string') return m;
  if (!materials.has(m)) materials.set(m,lookToon({color:m}));
  return materials.get(m)!;
}

export function Block({p,size:[w,h,d],m,r=0,shadow=true}: {
  p:V3; size:V3; m:Mat; r?:number; shadow?:boolean;
}) {
  const geometry=useMemo(()=>r ? new RoundedBoxGeometry(w,h,d,2,r) : new THREE.BoxGeometry(w,h,d),[w,h,d,r]);
  useEffect(()=>()=>geometry.dispose(),[geometry]);
  return <mesh geometry={geometry} material={material(m)} position={p} receiveShadow castShadow={shadow}/>;
}

export function Rod({a,b,r,m,tip=r}: {a:V3; b:V3; r:number; m:Mat; tip?:number}) {
  const base=new THREE.Vector3(...a), end=new THREE.Vector3(...b);
  const v=end.clone().sub(base);
  const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),v.clone().normalize());
  return <mesh position={base.lerp(end,0.5)} quaternion={q} material={material(m)} castShadow receiveShadow>
    <cylinderGeometry args={[tip,r,v.length(),24]}/>
  </mesh>;
}

export function Shade({x,z,y=0.007,w,d}: {x:number; z:number; y?:number; w:number; d:number}) {
  return <mesh position={[x,y,z]} rotation={[-Math.PI/2,0,0]} scale={[w/2,d/2,1]}>
    <circleGeometry args={[1,36]}/><meshBasicMaterial color="#3c212a" opacity={0.28} transparent depthWrite={false}/>
  </mesh>;
}

const plane=new THREE.PlaneGeometry();
type SheetProps={
  p:V3; w:number; h:number; draw:Paint; pixels?:number; angle?:number;
  tint?:string; name?:string; two?:boolean; shadow?:boolean;
};

// Paper artwork uses millimetres, with its origin at the upper left.
// Each physical sheet owns one texture. A seek redraws the current pose directly.
export function Sheet({p,w,h,draw,pixels=640,angle=0,tint='#ffffff',name,two=false,shadow=false}:SheetProps) {
  const map=useMemo(()=>{
    const c=document.createElement('canvas');
    c.width=pixels;
    c.height=Math.round(pixels*h/w);
    const tex=new THREE.CanvasTexture(c);
    tex.colorSpace=THREE.SRGBColorSpace;
    tex.anisotropy=4;
    return tex;
  },[w,h,pixels]);
  useEffect(()=>()=>map.dispose(),[map]);
  useMemo(()=>{
    const c=map.image as HTMLCanvasElement, g=c.getContext('2d')!;
    g.clearRect(0,0,c.width,c.height);
    g.save();
    g.scale(c.width/(1000*w),c.height/(1000*h));
    g.lineJoin=g.lineCap='round';
    draw(g);
    g.restore();
    map.needsUpdate=true;
  },[map,w,h,draw]);
  return <mesh name={name} position={p} rotation={[0,0,angle]} geometry={plane} scale={[w,h,1]}
    castShadow={shadow} layers={3}>
    <meshBasicMaterial color={tint} map={map} side={two?THREE.DoubleSide:THREE.FrontSide}
      alphaTest={0.49} alphaToCoverage toneMapped={false}/>
  </mesh>;
}
