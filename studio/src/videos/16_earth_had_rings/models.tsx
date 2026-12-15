// Toon primitives from 11_earth_stopped_spinning.
import React from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';
import {lookToon} from '../../engine/look/look';

export const TAU = Math.PI * 2;
export const flat: V3 = [Math.PI / 2, 0, 0];
const cube = new THREE.BoxGeometry(), sphere = new THREE.SphereGeometry(1, 20, 14);
const drum = new THREE.CylinderGeometry(1, 1, 1, 40);
const paints = new Map<string, THREE.Material>();
export function paint(col: string, lit = true) {
  const key = col + lit;
  if (!paints.has(key)) paints.set(key, lit ? lookToon({color: col}) :
    new THREE.MeshBasicMaterial({color: col, fog: false}));
  return paints.get(key)!;
}
type Part = {p: V3; s?: V3 | number; col: string; rot?: V3; lit?: boolean; geo?: THREE.BufferGeometry};
export const Solid = ({p, s = 1, col, rot = [0, 0, 0], geo = cube, lit = true}: Part): React.ReactElement =>
  <mesh position={p} scale={s} rotation={rot} geometry={geo} material={paint(col, lit)}
    castShadow={lit} receiveShadow={lit} dispose={null} />;
export const Ball = (props: Part) => <Solid {...props} geo={sphere} />;
export const Drum = (props: Part) => <Solid {...props} geo={drum} />;
export function slab(points: [number, number][], depth: number, bevel = 0) {
  const path = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
  path.closePath();
  return new THREE.ExtrudeGeometry(path, {depth, bevelEnabled: bevel > 0, bevelThickness: bevel,
    bevelSize: bevel, bevelSegments: 2}).translate(0, 0, -depth / 2);
}

const diamond = new THREE.Shape();
diamond.moveTo(0, 1);
for (let i = 0; i < 4; i++) {
  const a = Math.PI * i / 2;
  diamond.quadraticCurveTo(0, 0, Math.cos(a), -Math.sin(a));
}
const spark = new THREE.ShapeGeometry(diamond, 10);
export function Spark({p, r, col = '#fff7c3'}: {p: V3; r: number; col?: string}) {
  if (r <= 0) return null;
  return <Solid p={p} s={r} geo={spark} col={col} lit={false} />;
}

// A round strut between two moving pivots.
export function Rod({a, b, r, col, lit = true}: {a: V3; b: V3; r: number; col: string; lit?: boolean}) {
  const d = new THREE.Vector3(...b).sub(new THREE.Vector3(...a)), length = d.length();
  const centre = new THREE.Vector3(...a).lerp(new THREE.Vector3(...b), 0.5);
  const rotation = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return <mesh geometry={drum} material={paint(col, lit)} scale={[r, length, r]}
    position={centre} quaternion={rotation} castShadow={lit} receiveShadow={lit} dispose={null} />;
}
