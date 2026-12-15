import React from 'react';
import * as THREE from 'three';
import {cl, type V3} from '../../engine/core/clock';
import {lookToon} from '../../engine/look/look';

export const INK = '#291e32', PAPER = '#fff1cf', BLUE = '#1467ae', FOAM = '#aaedff';
export const FLAT: V3 = [-Math.PI / 2, 0, 0];
export const SIDE: V3 = [0, 0, Math.PI / 2];
export const BOX = new THREE.BoxGeometry();
export const PLANE = new THREE.PlaneGeometry();
export const BALL = new THREE.SphereGeometry(1, 16, 11);
export const CYL = new THREE.CylinderGeometry(1, 1, 1, 20);
export const CONE = new THREE.ConeGeometry(1, 1, 14);
export const RING = new THREE.TorusGeometry(1, 0.045, 6, 36);
export const seqN = (n: number) => Array.from({length: n}, (_, i) => i);
export const noise = (i: number) => {
  const n = Math.sin((i + 75.37) * 127.1) * 43758.5453;
  return n - Math.floor(n);
};
export const cycle = (t: number) => t - Math.floor(t);
export const plus = (p: V3, x: number, y: number, z: number): V3 => [p[0] + x, p[1] + y, p[2] + z];

const colors = new Map<string, THREE.Material>();
export function color(c: string) {
  if (!colors.has(c)) colors.set(c, lookToon({color: c}));
  return colors.get(c)!;
}
export function flat(c: string, opacity = 1) {
  const key = 'ink-' + c + opacity;
  if (!colors.has(key)) colors.set(key, new THREE.MeshBasicMaterial({color: c,
    transparent: opacity < 1, opacity, depthWrite: opacity === 1, side: THREE.DoubleSide}));
  return colors.get(key)!;
}
export type Pen = CanvasRenderingContext2D;
type Draw = (g: Pen, w: number, h: number) => void;
// Only immutable illustrations are cached. The meter, water, page and tag move in 3D.
export function paint(key: string, w: number, h: number, draw: Draw, lit = false) {
  const id = 'art-' + key + lit;
  if (!colors.has(id)) {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const g = canvas.getContext('2d')!;
    g.lineJoin = g.lineCap = 'round';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    draw(g, w, h);
    const map = new THREE.CanvasTexture(canvas);
    map.anisotropy = 8;
    map.colorSpace = THREE.SRGBColorSpace;
    const params = {map, alphaTest: 0.45, side: THREE.DoubleSide};
    colors.set(id, lit ? lookToon(params) : new THREE.MeshBasicMaterial(params));
  }
  return colors.get(id)!;
}
export function text(g: Pen, s: string, x: number, y: number, size: number, c = INK, max = 2000) {
  g.fillStyle = c;
  g.font = size + 'px "Archivo Black", sans-serif';
  g.fillText(s, x, y, max);
}
export function ellipse(g: Pen, x: number, y: number, a: number, b: number, c: string, rot = 0) {
  g.fillStyle = c;
  g.beginPath();
  g.ellipse(x, y, a, b, rot, 0, 2 * Math.PI);
  g.fill();
}
export function line(g: Pen, points: number[][], c: string, weight: number) {
  g.beginPath();
  points.forEach(([x,y], i) => i ? g.lineTo(x,y) : g.moveTo(x,y));
  g.lineWidth = weight;
  g.strokeStyle = c;
  g.stroke();
}
export function polygon(g: Pen, points: number[][], c: string) {
  g.beginPath();
  points.forEach(([x,y], i) => i ? g.lineTo(x,y) : g.moveTo(x,y));
  g.closePath();
  g.fillStyle = c;
  g.fill();
}
export function dropIcon(g: Pen, x: number, y: number, r: number, c: string) {
  g.save();
  g.translate(x,y);
  g.scale(r,r);
  g.fillStyle = c;
  g.beginPath();
  g.moveTo(0,-1.65);
  g.bezierCurveTo(-0.28,-1.09,-1,-0.45,-1,0.18);
  g.bezierCurveTo(-1,1.42,1,1.42,1,0.18);
  g.bezierCurveTo(1,-0.45,0.28,-1.09,0,-1.65);
  g.fill();
  ellipse(g,-0.53,0.26,0.12,0.3,'#ffffff',-0.32);
  g.restore();
}

type PartProps = {p: V3; s: V3 | number; r?: V3; c: string | THREE.Material; geo?: THREE.BufferGeometry; cast?: boolean};
export function Part({p, s, r = [0,0,0], c, geo = BOX, cast = true}: PartProps) {
  return <mesh geometry={geo} material={typeof c === 'string' ? color(c) : c}
    position={p} scale={s} rotation={r} castShadow={cast} receiveShadow />;
}
export function Oval(props: PartProps) {return <Part {...props} geo={BALL} />;}
export function Rod(props: PartProps) {return <Part {...props} geo={CYL} />;}
export function Card({p, w, h, c, r = [0,0,0]}: {p: V3; w: number; h: number; c: THREE.Material; r?: V3}) {
  return <Part p={p} s={[w,h,1]} r={r} c={c} geo={PLANE} cast={false} />;
}
export function lathe(points: number[][]) {
  return new THREE.LatheGeometry(points.map(([r,y]) => new THREE.Vector2(r,y)), 32);
}
export function curve(points: V3[], r: number) {
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))), 22, r, 7);
}

// A full sphere covers high tilts and the horizon. The dry views have no painted clouds.
function skyGeometry(wet: boolean) {
  const geo = new THREE.SphereGeometry(108, 36, 48);
  const pos = geo.getAttribute('position'), rgb: number[] = [];
  const high = new THREE.Color(wet ? '#476da5' : '#3a88dc');
  const low = new THREE.Color(wet ? '#cae2e8' : '#bfebff');
  for (let i = 0; i < pos.count; i++) {
    const col = low.clone().lerp(high, cl(pos.getY(i) / 56) ** 0.62);
    rgb.push(col.r, col.g, col.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(rgb, 3));
  return geo;
}
const skies = [skyGeometry(false), skyGeometry(true)];
const skyMat = new THREE.MeshBasicMaterial({side: THREE.BackSide, fog: false, vertexColors: true});
export function Sky({x, wet = false}: {x: number; wet?: boolean}) {
  return <mesh geometry={skies[+wet]} material={skyMat} position={[x, 1, 3]} />;
}
