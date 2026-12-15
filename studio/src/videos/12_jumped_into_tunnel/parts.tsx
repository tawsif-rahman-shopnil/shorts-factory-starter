// Stock toy primitives shared by the two scales of the apparatus.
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


const front = new THREE.PlaneGeometry();
type DecalProps = {map: THREE.Texture; p: V3; w: number; h: number; geo?: THREE.BufferGeometry};
export function Decal({map, p, w, h, geo = front}: DecalProps) {
  return <mesh geometry={geo} position={p} scale={[w, h, 1]}>
    <meshBasicMaterial map={map} fog={false} alphaTest={0.45} />
  </mesh>;
}
export function profile(points: [number, number][], start = 0, length = TAU) {
  return new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), 56, start, length);
}
