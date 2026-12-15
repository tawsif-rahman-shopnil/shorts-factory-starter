// Drawing helpers from 18_mosquitoes_went_extinct.
import React from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';

export const ink = '#30212b', cream = '#fff2cf', white = '#fffaf6', gold = '#ffc24c';
export const teal = '#277c7b', dark = '#193e49', red = '#db3942';
export type Pen = CanvasRenderingContext2D;
export type Print = (g: Pen) => void;
type Colour = string | CanvasGradient;

export function paint(g: Pen, fill: Colour | null, width = 0, edge: Colour = ink) {
  if (fill) {g.fillStyle = fill; g.fill();}
  if (width) {g.strokeStyle = edge; g.lineWidth = width; g.stroke();}
}
export function oval(g: Pen, x: number, y: number, rx: number, ry: number, fill: Colour | null,
  width = 0, edge: Colour = ink, angle = 0) {
  g.beginPath();
  g.ellipse(x, y, rx, ry, angle, 0, 2 * Math.PI);
  paint(g, fill, width, edge);
}
export function box(g: Pen, x: number, y: number, w: number, h: number, radius: number,
  fill: Colour | null, width = 0, edge: Colour = ink) {
  g.beginPath(); g.roundRect(x, y, w, h, radius); paint(g, fill, width, edge);
}
export function path(g: Pen, d: string, fill: Colour | null, width = 0, edge: Colour = ink) {
  const shape = new Path2D(d);
  if (fill) {g.fillStyle = fill; g.fill(shape);}
  if (width) {g.strokeStyle = edge; g.lineWidth = width; g.stroke(shape);}
}
export function gradient(g: Pen, y0: number, y1: number, stops: [number, string][]) {
  const c = g.createLinearGradient(0, y0, 0, y1);
  for (const [q, colour] of stops) c.addColorStop(q, colour);
  return c;
}

export const orange='#ff7b21', navy='#1a3147', mint='#50d8ba';
export function text(g:Pen,s:string,x:number,y:number,size:number,colour:string,maxWidth=2000) {
  g.textAlign='center';
  g.textBaseline='middle';
  g.fillStyle=colour;
  g.font='900 '+size+'px "Archivo Black", sans-serif';
  g.fillText(s,x,y,maxWidth);
}
export function line(g:Pen,x:number,y:number,x1:number,y1:number,col:string,width:number) {
  g.beginPath(); g.moveTo(x,y); g.lineTo(x1,y1); paint(g,null,width,col);
}
export function ring(g:Pen,x:number,y:number,r:number,angle:number,col=orange,width=r*0.25) {
  g.beginPath();
  g.arc(x,y,r,angle,angle+Math.PI*1.58);
  paint(g,null,width,col);
}
export function disc(g:Pen,x:number,y:number,r:number,fill:Colour|null,width=0,edge:Colour=ink) {
  oval(g,x,y,r,r,fill,width,edge);
}
export function plane(g:Pen,x:number,y:number,k:number,col:string,angle=0) {
  g.save(); g.translate(x,y); g.scale(k,k); g.rotate(angle);
  path(g,'M-99 -5 L-64 -10 L-26 -13 L-51 -86 L-34 -86 L13 -14 L71 -13 Q115 0 71 13 L13 14 L-34 86 L-51 86 L-26 13 L-64 10 L-87 34 L-99 34 L-90 0 L-99 -34 L-87 -34 L-64 -10 Z',col);
  g.restore();
}

// A screen owns one texture for its lifetime, including through reverse seeks.
// Redraws always start from the whole state at the current frame.
const quad=new THREE.PlaneGeometry(1,1);
export function Face({p,w,h,pixels,draw,rot=[0,0,0],opacity=1,name}:{
  p:V3;w:number;h:number;pixels:[number,number];draw:Print;rot?:V3;opacity?:number;name?:string;
}) {
  const [nx,ny]=pixels;
  const map=React.useMemo(()=>{
    const canvas=document.createElement('canvas');
    canvas.width=nx; canvas.height=ny;
    const tex=new THREE.CanvasTexture(canvas);
    tex.colorSpace=THREE.SRGBColorSpace;
    tex.anisotropy=6;
    return tex;
  },[nx,ny]);
  React.useLayoutEffect(()=>{
    const g=(map.image as HTMLCanvasElement).getContext('2d')!;
    g.clearRect(0,0,nx,ny);
    g.save(); g.lineJoin='round'; g.lineCap='round';
    draw(g);
    g.restore(); map.needsUpdate=true;
  },[map,draw,nx,ny]);
  React.useEffect(()=>()=>map.dispose(),[map]);
  return <mesh geometry={quad} name={name} position={p} rotation={rot} scale={[w,h,1]} layers={3}>
    <meshBasicMaterial map={map} fog={false} toneMapped={false} alphaTest={opacity===1?0.42:0.005}
      transparent={opacity<1} depthWrite={opacity===1} opacity={opacity}/>
  </mesh>;
}

const solids=new Map<string,THREE.ExtrudeGeometry>();
export function rounded(w:number,h:number,d:number,r:number) {
  const key=[w,h,d,r].join(',');
  const hit=solids.get(key);
  if(hit) return hit;
  const s=new THREE.Shape(), x=w/2,y=h/2;
  s.moveTo(-x+r,-y); s.lineTo(x-r,-y); s.quadraticCurveTo(x,-y,x,-y+r);
  s.lineTo(x,y-r); s.quadraticCurveTo(x,y,x-r,y);
  s.lineTo(-x+r,y); s.quadraticCurveTo(-x,y,-x,y-r);
  s.lineTo(-x,-y+r); s.quadraticCurveTo(-x,-y,-x+r,-y);
  const geo=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:6}).translate(0,0,-d/2);
  solids.set(key,geo);
  return geo;
}
