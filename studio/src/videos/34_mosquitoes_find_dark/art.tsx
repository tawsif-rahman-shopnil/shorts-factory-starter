// Ink and cached prints from 18_mosquitoes_went_extinct, with the bedroom
// solids from 20_internet_shut_down. Printed coordinates run from 0 to 1000.
import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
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
export function stamp(g: Pen, draw: Print, x: number, y: number, width: number, height = width, angle = 0) {
  g.save(); g.translate(x, y); g.rotate(angle); g.scale(width / 1000, height / 1000); g.translate(-500, -500);
  draw(g); g.restore();
}

// Every print is immutable. Hinges, flight, gaze and contact are mesh transforms,
// so the browser never has to rasterise a changing canvas in the frame loop.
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
// A round strut between two moving pivots.
export function Rod({a, b, r, col, lit = true}: {a: V3; b: V3; r: number; col: string; lit?: boolean}) {
  const d = new THREE.Vector3(...b).sub(new THREE.Vector3(...a)), length = d.length();
  const centre = new THREE.Vector3(...a).lerp(new THREE.Vector3(...b), 0.5);
  const rotation = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return <mesh geometry={drum} material={material(col, lit)} scale={[r, length, r]}
    position={centre} quaternion={rotation} castShadow={lit} receiveShadow={lit} dispose={null} />;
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
