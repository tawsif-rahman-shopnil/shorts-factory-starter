import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import type {V3} from '../../engine/core/clock';

// Toon primitives and seekable canvas surfaces from the airplane windows story.
export const ink = '#281f30', cream = '#fff1d6', deep = '#1b324b', teal = '#24e3cb';
export const red = '#db3b35', amber = '#ffb43c', silver = '#b1cdd5', white = '#fffdf5';
export const sea = '#186e79', navy = '#263f5b', tau = Math.PI*2;
export const flat: V3 = [-Math.PI / 2, 0, 0];
export const across: V3 = [Math.PI / 2, 0, 0];
export const axial: V3 = [0, 0, -Math.PI / 2];
const cube = new THREE.BoxGeometry(1, 1, 1);
const sheet = new THREE.PlaneGeometry(1, 1);
export const cylinder = new THREE.CylinderGeometry(1, 1, 1, 48);
export const disc = new THREE.CircleGeometry(1, 80);
export const orb = new THREE.SphereGeometry(1, 24, 16);
const colours = new Map<string, THREE.Material>();
function material(c: string, lit: boolean) {
  const key = c + '/' + lit;
  if (!colours.has(key)) colours.set(key, lit ? lookToon({color: c})
    : new THREE.MeshBasicMaterial({color: c, toneMapped: false, fog: false}));
  return colours.get(key)!;
}
type Part = {
  name?: string; p?: V3; rot?: V3; s?: V3; c: string; geo?: THREE.BufferGeometry;
  lit?: boolean; cast?: boolean;
};
export function Solid({name, p, rot, s, c, geo = cube, lit = true, cast = lit}: Part) {
  return <mesh name={name} geometry={geo} material={material(c, lit)} position={p} rotation={rot}
    scale={s} castShadow={cast} receiveShadow={lit} dispose={null}/>;
}
export function polygon(points: number[][], thickness: number, bevel = 0) {
  const shape = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
  shape.closePath();
  return new THREE.ExtrudeGeometry(shape, {depth: thickness, bevelEnabled: bevel > 0,
    bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2}).translate(0, 0, -thickness / 2);
}

export function pill(w: number, h: number, depth: number, r: number) {
  const path = new THREE.Shape(), x = w/2, y = h/2;
  path.moveTo(-x+r,-y);
  path.lineTo(x-r,-y); path.quadraticCurveTo(x,-y,x,-y+r);
  path.lineTo(x,y-r); path.quadraticCurveTo(x,y,x-r,y);
  path.lineTo(-x+r,y); path.quadraticCurveTo(-x,y,-x,y-r);
  path.lineTo(-x,-y+r); path.quadraticCurveTo(-x,-y,-x+r,-y);
  return new THREE.ExtrudeGeometry(path,{depth,bevelEnabled:false,curveSegments:7}).translate(0,0,-depth/2);
}

export function Rod({a,b,r,c,lit = true}: {a: V3; b: V3; r: number; c: string; lit?: boolean}) {
  const d = new THREE.Vector3(...b).sub(new THREE.Vector3(...a)), len = d.length();
  if (len < 0.0001) return null;
  const turn = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());
  return <group position={[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2]} quaternion={turn}>
    <Solid geo={cylinder} c={c} s={[r,len,r]} lit={lit}/>
  </group>;
}

// All painted surfaces use the same coordinates as the adjacent geometry.
// Dynamic drawings reuse just one canvas per mounted surface and always redraw
// from the supplied state, so a seek works exactly like sequential playback.
export type Pen = CanvasRenderingContext2D;
export type Draw = (g: Pen, w: number, h: number) => void;
function canvas(w: number, h: number) {
  const el = document.createElement('canvas');
  el.width = w;
  el.height = h;
  const t = new THREE.CanvasTexture(el);
  t.anisotropy = 8;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function drawOn(map: THREE.CanvasTexture, draw: Draw) {
  const el = map.image as HTMLCanvasElement;
  const g = el.getContext('2d')!;
  g.clearRect(0, 0, el.width, el.height);
  g.save();
  g.lineCap = g.lineJoin = 'round';
  draw(g, el.width, el.height);
  g.restore();
  map.needsUpdate = true;
}
const textures = new Map<string, THREE.CanvasTexture>();
export function painted(key: string, w: number, h: number, draw: Draw) {
  if (!textures.has(key)) {
    const t = canvas(w, h);
    drawOn(t, draw);
    textures.set(key, t);
  }
  return textures.get(key)!;
}
export function useDrawing(w: number, h: number, draw: Draw) {
  const map = React.useMemo(() => canvas(w, h), [w, h]);
  drawOn(map, draw);
  React.useEffect(() => () => map.dispose(), [map]);
  return map;
}
type Surface = {
  map: THREE.Texture; name: string; p?: V3; rot?: V3; w?: number; h?: number;
  geo?: THREE.BufferGeometry; lit?: boolean; opacity?: number;
};
export function Art({map, name, p, rot, w = 1, h = 1, geo = sheet, lit = false, opacity}: Surface) {
  const m = React.useMemo(() => {
    const alpha = opacity !== undefined;
    const params = {map, alphaTest: alpha ? 0 : 0.45, transparent: alpha, depthWrite: !alpha, opacity: opacity ?? 1};
    return lit ? lookToon(params) : new THREE.MeshBasicMaterial({...params, toneMapped: false, fog: false});
  }, [map, lit, opacity]);
  React.useEffect(() => () => m.dispose(), [m]);
  return <mesh name={name} geometry={geo} material={m} position={p} rotation={rot} scale={[w, h, 1]}
    castShadow={lit} receiveShadow={lit} dispose={null}/>;
}
export function grad(g: Pen, h: number, ...colours: string[]) {
  const ramp = g.createLinearGradient(0, 0, 0, h);
  colours.forEach((c, i) => ramp.addColorStop(i / (colours.length - 1), c));
  return ramp;
}
export function line(g: Pen, points: number[][], colour: string, width: number) {
  g.beginPath();
  points.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y));
  g.lineWidth = width;
  g.strokeStyle = colour;
  g.stroke();
}
export function fill(g: Pen, points: number[][], colour: string, edge = 0) {
  g.beginPath();
  points.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y));
  g.closePath();
  g.fillStyle = colour;
  g.fill();
  if (edge) { g.lineWidth = edge; g.strokeStyle = ink; g.stroke(); }
}
export function circle(g: Pen, x: number, y: number, r: number, c: string) {
  g.fillStyle = c;
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
}
export function rounded(g: Pen, x: number, y: number, w: number, h: number, r: number, c: string) {
  g.fillStyle = c;
  g.beginPath(); g.roundRect(x, y, w, h, r); g.fill();
}
export function label(g: Pen, word: string, x: number, y: number, px: number, colour: string, width: number) {
  g.font = px + 'px "Archivo Black", sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = colour; g.fillText(word,x,y,width);
}

// Continuous wrap behind every camera angle. The flat winter horizon meets
// distant ground at the same colour even when the lens is down at tyre height.
const dome = new THREE.SphereGeometry(152,40,32);
export function Sky() {
  const map = painted('winter',16,1024,(g,w,h)=>{
    g.fillStyle = grad(g,h,'#5b89aa','#89aebe','#cddde0','#f9ecd6','#d8e1e0','#8da9b1','#8da9b1');
    g.fillRect(0,0,w,h);
  });
  return <mesh geometry={dome}>
    <meshBasicMaterial side={THREE.BackSide} map={map} fog={false} toneMapped={false}/>
  </mesh>;
}

// Long overlapping wisps each make one pass. No resetting sprites.
function mist(g: Pen, w: number, h: number) {
  for (let i=0;i<12;i++) {
    const a = i*2.718;
    g.save();
    g.translate(w*(0.22+0.56*i/11),h*(0.51+0.1*Math.sin(a)));
    g.scale(w*(0.16+0.035*Math.cos(a)),h*(0.25+0.1*Math.sin(2*a)));
    const v = g.createRadialGradient(0,0,0,0,0,1);
    v.addColorStop(0,'rgba(243,246,242,.89)'); v.addColorStop(0.5,'rgba(222,233,233,.56)');
    v.addColorStop(1,'rgba(203,217,225,0)');
    g.fillStyle = v; g.fillRect(-1,-1,2,2);
    g.restore();
  }
}
export function Mist({p,w,h,opacity,yaw=0}: {p: V3; w: number; h: number; opacity: number; yaw?: number}) {
  return <Art name="winter mist" p={p} w={w} h={h} rot={[0,yaw,0]} opacity={opacity}
    map={painted('mist',1024,320,mist)}/>;
}
