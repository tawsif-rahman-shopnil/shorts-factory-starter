import React from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {lookColor, lookToon} from '../../engine/look/look';
import type {V3} from '../../engine/core/clock';

export const ink = '#252035', cream = '#fff0c8', steel = '#778594';
export const box = new THREE.BoxGeometry(1, 1, 1);
export const slab = new THREE.PlaneGeometry(1, 1);
export const wheel = new THREE.CylinderGeometry(1, 1, 1, 24);
export const crown = new THREE.SphereGeometry(1, 9, 6);
export const post = new THREE.CylinderGeometry(0.72, 1, 1, 10);
export const flat: V3 = [-Math.PI / 2, 0, 0];
export const across: V3 = [Math.PI / 2, 0, 0];
export const end: V3 = [0, -Math.PI / 2, 0];
export const lengthwise: V3 = [0, 0, Math.PI / 2];

// Azamgarh's palette and one vertex-coloured mesh per rigid assembly.
// The train reuses one coach mesh, including on the long overhead takes.
export class Model {
  private parts: THREE.BufferGeometry[] = [];
  part(g: THREE.BufferGeometry, colour: string, p: V3, size: V3, rot: V3 = [0, 0, 0]) {
    const mesh = g.index ? g.toNonIndexed() : g.clone();
    mesh.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...p),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), new THREE.Vector3(...size)));
    const n = mesh.attributes.position.count, rgb = new Float32Array(3 * n);
    const c = lookColor(colour);
    for (let i = 0; i < n; i++) c.toArray(rgb, i * 3);
    mesh.setAttribute('color', new THREE.BufferAttribute(rgb, 3));
    this.parts.push(mesh);
  }
  block(colour: string, p: V3, size: V3, rot?: V3) {
    this.part(box, colour, p, size, rot);
  }
  finish() {
    return mergeGeometries(this.parts);
  }
}

const assemblies = new Map<string, THREE.BufferGeometry>();
const paint = lookToon({vertexColors: true});
export function Solid({id, build, p, rot}: {
  id: string; build: (m: Model) => void; p?: V3; rot?: V3;
}) {
  if (!assemblies.has(id)) {
    const m = new Model();
    build(m);
    assemblies.set(id, m.finish());
  }
  return <mesh name={id} geometry={assemblies.get(id)} material={paint} position={p} rotation={rot}
    castShadow receiveShadow dispose={null}/>;
}

export type Pen = CanvasRenderingContext2D;
type Draw = (g: Pen, w: number, h: number) => void;
const maps = new Map<string, THREE.CanvasTexture>();
export function texture(id: string, w: number, h: number, draw: Draw) {
  const key = id + '/' + w + '/' + h;
  const cached = maps.get(key);
  if (cached) return cached;
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const g = canvas.getContext('2d')!;
  g.lineCap = g.lineJoin = 'round';
  draw(g, w, h);
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  maps.set(key, t);
  return t;
}
export function Panel({p, rot, w, h, map, bright = false, name}: {
  p: V3; rot?: V3; w: number; h: number; map: THREE.Texture; bright?: boolean; name: string;
}) {
  const material = React.useMemo(() => bright
    ? new THREE.MeshBasicMaterial({map, alphaTest: 0.45, toneMapped: false})
    : lookToon({map, alphaTest: 0.45}), [map, bright]);
  return <mesh name={name} geometry={slab} position={p} rotation={rot} scale={[w, h, 1]}
    material={material} receiveShadow dispose={null}/>;
}
export function rect(g: Pen, x: number, y: number, w: number, h: number, r: number, c: string, line = 0, edge = ink) {
  g.beginPath(); g.roundRect(x, y, w, h, r);
  g.fillStyle = c; g.fill();
  if (line) { g.lineWidth = line; g.strokeStyle = edge; g.stroke(); }
}
export function stroke(g: Pen, points: number[][], colour: string, width: number) {
  g.beginPath();
  points.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y));
  g.lineWidth = width; g.strokeStyle = colour; g.stroke();
}
export function circle(g: Pen, x: number, y: number, r: number, col: string) {
  g.beginPath(); g.arc(x, y, r, 0, 2 * Math.PI); g.fillStyle = col; g.fill();
}
export function ramp(g: Pen, h: number, ...colours: string[]) {
  const grad = g.createLinearGradient(0, 0, 0, h);
  colours.forEach((colour, i) => grad.addColorStop(i / (colours.length - 1), colour));
  return grad;
}
export function rand(seed: number) {
  return () => ((seed = (seed * 16807 + 11) % 2147483647) / 2147483647);
}
