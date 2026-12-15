import React, {useEffect, useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import type {V3} from '../../engine/core/clock';
import type {G} from './ink';

const cube = new THREE.BoxGeometry(), plane = new THREE.PlaneGeometry();
export const round = new THREE.CylinderGeometry(1, 1, 1, 48);
const paint = new Map<string, THREE.Material>();
function tone(m: string | THREE.Material) {
  if (typeof m !== 'string') return m;
  if (!paint.has(m)) paint.set(m, lookToon({color: m}));
  return paint.get(m)!;
}
type Piece = {p: V3; s: V3; m: string | THREE.Material; r?: V3; shape?: THREE.BufferGeometry};
export function Block({p,s,m,r,shape = cube}: Piece) {
  return <mesh position={p} rotation={r} scale={s} geometry={shape} material={tone(m)} castShadow receiveShadow/>;
}
export function Floor({m}: {m: THREE.Material}) {
  return <mesh position={[0, 0, 1]} scale={[16, 28, 1]} geometry={plane} rotation={[-Math.PI/2, 0, 0]}
    material={m} receiveShadow/>;
}

type PrintProps = {
  w: number; h: number; p: V3; draw: (g: G) => void; pixels?: number;
  vertical?: boolean; relief?: THREE.BufferGeometry;
};
// One texture per mounted sheet. Redraw on changes of the actual drawing function,
// including any frame-dependent values in its closure. Never cache a frame by beat.
export function Print({w,h,p,draw,pixels = 1536,vertical,relief}: PrintProps) {
  const map = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = pixels; c.height = Math.round(pixels*h/w);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    return tex;
  }, [w,h,pixels]);
  useEffect(() => () => map.dispose(), [map]);
  useMemo(() => {
    const c = map.image as HTMLCanvasElement, g = c.getContext('2d')!;
    g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,c.width,c.height);
    g.save(); g.translate(c.width/2,c.height/2); g.scale(c.width/w,c.height/h);
    g.lineJoin = g.lineCap = 'round';
    draw(g);
    g.restore();
    map.needsUpdate = true;
  }, [map,draw,w,h]);
  return <mesh position={p} rotation={vertical ? [0,0,0] : [-Math.PI/2,0,0]}
    scale={relief ? [1,1,1] : [w/1000,h/1000,1]} geometry={relief ?? plane} castShadow={!!relief}>
    <meshBasicMaterial map={map} toneMapped={false} alphaTest={0.45} alphaToCoverage/>
  </mesh>;
}

// Each chip sits on its broad side. The asymmetric facets catch the key light
// differently when the camera sweeps past, even on the smallest pieces.
const chip = (() => {
  const geom = new THREE.DodecahedronGeometry(1,0);
  const xyz = geom.getAttribute('position');
  for (let i = 0; i < xyz.count; i++) {
    const [x,y,z] = [xyz.getX(i), xyz.getY(i), xyz.getZ(i)];
    xyz.setXYZ(i, x*1.03 - 0.17*y, Math.max(0, (y+0.52)/1.46), z*0.86 + 0.16*x);
  }
  geom.computeVertexNormals();
  return geom;
})();
export function Chip({x,z,y,r,h,angle,m}: {x:number; z:number; y:number; r:number; h:number; angle:number; m:string}) {
  return <Block shape={chip} p={[x,y,z]} s={[r,h,r]} r={[0,angle,0]} m={m}/>;
}
