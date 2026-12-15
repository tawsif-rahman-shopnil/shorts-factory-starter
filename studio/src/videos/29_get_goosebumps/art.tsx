import React, {useEffect, useMemo} from 'react';
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {INK} from '../../engine/chars/charparts';
import {type V3} from '../../engine/core/clock';
import {lookToon} from '../../engine/look/look';

export {INK};
export type Pen = CanvasRenderingContext2D;
export type Paint = (g: Pen) => void;
export function shape(g: Pen, d: string, color: string, width=0, edge=INK) {
  const path = new Path2D(d);
  g.fillStyle = color;
  g.fill(path);
  if (width) {
    g.strokeStyle = edge;
    g.lineWidth = width;
    g.stroke(path);
  }
}
export function stroke(g: Pen, d: string, color: string, width: number) {
  g.strokeStyle = color;
  g.lineWidth = width;
  g.stroke(new Path2D(d));
}
export function oval(g: Pen, x: number, y: number, rx: number, ry: number, color: string,
                     width=0, edge=INK, angle=0) {
  g.beginPath();
  g.ellipse(x,y,rx,ry,angle,0,2*Math.PI);
  g.fillStyle = color;
  g.fill();
  if (width) {
    g.strokeStyle = edge;
    g.lineWidth = width;
    g.stroke();
  }
}

const plane = new THREE.PlaneGeometry();
type ArtProps = {
  w: number; h: number; pixels: number; draw: Paint; fade?: number;
  p?: V3; angle?: number; name?: string;
};

// World-space cutouts, in millimetres from the centre, +y down on the paper.
// Redraw the same texture on a new pose or a backwards seek.
export function Art({w,h,pixels,draw,fade,p,angle=0,name}: ArtProps) {
  const map = useMemo(()=>{
    const canvas = document.createElement('canvas');
    canvas.width = pixels;
    canvas.height = Math.round(pixels*h/w);
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  },[w,h,pixels]);
  useEffect(()=>()=>map.dispose(),[map]);
  useMemo(()=>{
    const c = map.image as HTMLCanvasElement, g = c.getContext('2d')!;
    g.clearRect(0,0,c.width,c.height);
    g.save();
    g.translate(c.width/2,c.height/2);
    g.scale(c.width/w,c.height/h);
    g.lineCap = g.lineJoin = 'round';
    draw(g);
    g.restore();
    map.needsUpdate = true;
  },[map,w,h,draw]);
  const soft = fade !== undefined;
  return <mesh name={name} geometry={plane} layers={3} scale={[w/1000,h/1000,1]}
    position={p} rotation={[0,0,angle]}>
    <meshBasicMaterial map={map} toneMapped={false} alphaTest={soft ? 0 : 0.47}
      alphaToCoverage={!soft} transparent={soft} opacity={fade ?? 1} depthWrite={!soft}/>
  </mesh>;
}

const palette = new Map<string,THREE.Material>();
export function toon(c: string) {
  if (!palette.has(c)) palette.set(c,lookToon({color:c}));
  return palette.get(c)!;
}
type BlockProps = {p: V3; dim: V3; mat: THREE.Material|string; bevel?: number; name?: string};
export function Block({p,dim:[w,h,d],mat,bevel=0,name}: BlockProps) {
  const geo = useMemo(()=>bevel ? new RoundedBoxGeometry(w,h,d,2,bevel) : new THREE.BoxGeometry(w,h,d),
    [w,h,d,bevel]);
  useEffect(()=>()=>geo.dispose(),[geo]);
  return <mesh name={name} position={p} geometry={geo} material={typeof mat==='string'?toon(mat):mat}
    castShadow receiveShadow/>;
}

export function Shadow({p,rx,rz,opacity=0.32}: {p: V3; rx: number; rz: number; opacity?: number}) {
  return <mesh position={p} rotation={[-Math.PI/2,0,0]} scale={[rx,rz,1]}>
    <circleGeometry args={[1,44]}/>
    <meshBasicMaterial color="#37182b" transparent opacity={opacity} depthWrite={false}/>
  </mesh>;
}


export function ink(g: Pen, path: string, color: string, width: number, border=6) {
  stroke(g,path,INK,width+2*border);
  stroke(g,path,color,width);
}

export function rect(g: Pen,x: number,y: number,w: number,h: number,r: number,fill: string,line=0) {
  g.beginPath();
  g.roundRect(x,y,w,h,r);
  g.fillStyle=fill;
  g.fill();
  if(line) { g.strokeStyle=INK; g.lineWidth=line; g.stroke(); }
}
