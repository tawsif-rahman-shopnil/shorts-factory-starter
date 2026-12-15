// Toon primitives from 11_earth_stopped_spinning.
import React from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';
import {lookToon} from '../../engine/look/look';
import {STAR} from './layout';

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
export const Solid = ({p, s = 1, col, rot = [0, 0, 0], geo = cube, lit = true}: Part) =>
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

export function LightPoint({p, r, angle, pale = false, tail = 1}: {
  p: V3; r: number; angle: number; pale?: boolean; tail?: number;
}) {
  if (r <= 0) return null;
  const gold = pale ? '#b5edff' : STAR;
  return <group name="light in flight" position={p} rotation={[0, 0, angle]} scale={r}>
    {[1, 2].map(i => tail > 0 && <Ball key={i} p={[-1.99 * i, 0, 0]} s={(i === 1 ? 0.51 : 0.3) * tail}
      col={gold} lit={false} />)}
    <Ball p={[0, 0, 0]} s={1.03} col={gold} lit={false} />
    <Ball p={[-0.09, 0.14, 0.82]} s={0.53} col="#fffcea" lit={false} />
  </group>;
}

// A narrow line in the plane of the diagram, with the tip exactly at b.
export function Line({a, b, width, col}: {a: V3; b: V3; width: number; col: string}) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  if (width < 0.0001 || Math.hypot(dx, dy) < 0.0001) return null;
  return <Solid p={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, a[2]]}
    s={[Math.hypot(dx, dy), width, 0.012]} rot={[0, 0, Math.atan2(dy, dx)]} col={col} lit={false} />;
}

