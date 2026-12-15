// Shared print and toon helpers adapted from story 34. Prints use 1000 local units.
import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import type {V3} from '../../engine/core/clock';

export const ink = '#2c2029', cream = '#fff1cc', white = '#fffdf5', gold = '#ffd23d';
export const navy = '#21375a', blue = '#405b80', orange = '#ff853e', cyan = '#46e6f4';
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
// Static ink is cached across frames.
const surfaces = new Map<Print, Map<number, THREE.CanvasTexture>>();
function texture(draw: Print, resolution: number) {
  let sizes = surfaces.get(draw);
  if (!sizes) { sizes = new Map(); surfaces.set(draw, sizes); }
  let tex = sizes.get(resolution);
  if (!tex) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = resolution;
    const g = canvas.getContext('2d')!;
    g.scale(resolution / 1000, resolution / 1000);
    g.lineCap = 'round'; g.lineJoin = 'round';
    draw(g);
    tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    sizes.set(resolution, tex);
  }
  return tex;
}

const quad = new THREE.PlaneGeometry(1, 1);
type Card = {draw: Print; p: V3; w: number; h?: number; rot?: number; tint?: string;
  res?: number; opacity?: number; cast?: boolean; mirror?: boolean; name?: string};
export function Art({draw, p, w, h = w, rot = 0, tint = '#ffffff', res = 512,
  opacity = 1, cast = false, mirror = false, name}: Card) {
  if (w < 0.0001 || h < 0.0001) return null;
  return <mesh name={name ?? draw.name} geometry={quad} position={p} scale={[mirror ? -w : w, h, 1]}
    rotation={[0, 0, rot]} castShadow={cast} layers={3}>
    <meshBasicMaterial map={texture(draw, res)} color={tint} alphaTest={opacity < 1 ? 0.003 : 0.42}
      opacity={opacity} transparent={opacity < 1} depthWrite={opacity === 1} toneMapped={false}
      alphaToCoverage side={THREE.DoubleSide} fog={false} />
  </mesh>;
}

const cube = new THREE.BoxGeometry(), sphere = new THREE.SphereGeometry(1, 20, 14);
const drum = new THREE.CylinderGeometry(1, 1, 1, 40);
const paints = new Map<string, THREE.Material>();
function material(col: string, lit = true) {
  const key = col + lit;
  if (!paints.has(key)) paints.set(key, lit ? lookToon({color: col}) :
    new THREE.MeshBasicMaterial({color: col, fog: false}));
  return paints.get(key)!;
}
type Part = {p: V3; s?: V3 | number; col: string; rot?: V3; lit?: boolean; geo?: THREE.BufferGeometry};
export const Solid = ({p, s = 1, col, rot = [0, 0, 0], geo = cube, lit = true}: Part): React.ReactElement =>
  <mesh position={p} scale={s} rotation={rot} geometry={geo} material={material(col, lit)}
    castShadow={lit} receiveShadow={lit} dispose={null} />;
export const Ball = (props: Part) => <Solid {...props} geo={sphere} />;
export const Drum = (props: Part) => <Solid {...props} geo={drum} />;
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


export function Panel({p,w,h,d,r,col,lit}: {p: V3; w: number; h: number; d: number; r: number; col: string; lit?: boolean}) {
  return <Solid p={p} col={col} lit={lit} geo={rounded(w,h,d,r)}/>;
}

// Moving traces are drawn directly on the glass or in front of the section.
// Their drawing coordinates are in scene metres with positive y pointing up.
export function Surface({p, w, h, px, draw, name, clear = true}: {
  p: V3; w: number; h: number; px: number; draw: Print; name: string; clear?: boolean;
}) {
  const {g, map} = React.useMemo(() => {
    const c = document.createElement('canvas');
    c.width = px; c.height = Math.round(px*h/w);
    const g = c.getContext('2d')!;
    const map = new THREE.CanvasTexture(c);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;
    return {g, map};
  }, [w,h,px]);
  React.useEffect(() => () => map.dispose(), [map]);
  g.save();
  g.clearRect(0,0,g.canvas.width,g.canvas.height);
  g.translate(g.canvas.width/2,g.canvas.height/2);
  g.scale(g.canvas.width/w,-g.canvas.height/h);
  g.lineCap = g.lineJoin = 'round';
  draw(g);
  g.restore();
  map.needsUpdate = true;
  return <mesh name={name} position={p} scale={[w,h,1]} geometry={quad} layers={3}>
    <meshBasicMaterial map={map} toneMapped={false} fog={false} transparent={clear} depthWrite={!clear}/>
  </mesh>;
}

export function trace(g: Pen, from: number, to: number, y: (x: number) => number,
  colour: string, width: number, outline = true) {
  if (to <= from || width < 0.0002) return;
  const count = Math.ceil((to-from)*650);
  g.beginPath();
  for (let j=0; j<=count; j++) {
    const x = from + (to-from)*j/count;
    if (j) g.lineTo(x,y(x)); else g.moveTo(x,y(x));
  }
  if (outline) paint(g,null,width*1.65,ink);
  else {
    g.save();
    g.globalAlpha *= 0.14;
    paint(g,null,width*2.35,colour);
    g.restore();
  }
  paint(g,null,width,colour);
}
