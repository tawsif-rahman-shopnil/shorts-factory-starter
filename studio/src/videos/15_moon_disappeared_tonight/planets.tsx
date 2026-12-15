// Globe surfaces and shading from 13_sun_disappeared_right.
// The parent spindle supplies Earth's tilt in both the model and the orbital view.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import type {V3} from '../../engine/core/clock';
import type {Surfaces} from './surfaces';
import {TAU, Solid} from './models';
import {INK} from './layout';

// Broad bands leave the crater rims and the amber highlights legible at phone size.
const sphere = new THREE.SphereGeometry(1, 80, 48);
function bands(light: V3, colours: [number, string][]) {
  const geo = sphere.clone(), n = geo.getAttribute('normal');
  const axis = new THREE.Vector3(...light).normalize(), v = new THREE.Vector3();
  const rgb = new Float32Array(n.count * 3);
  const palette = colours.map(([edge, hex]) => ({edge, colour: new THREE.Color(hex)}));
  for (let i = 0; i < n.count; i++) {
    const k = v.fromBufferAttribute(n, i).dot(axis);
    const swatch = palette.find(s => k <= s.edge)!;
    swatch.colour.toArray(rgb, 3 * i);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(rgb, 3));
  return geo;
}
const amber = bands([-0.22, 0.31, 1], [[0.22, '#fb6626'], [0.45, '#ff9823'], [0.72, '#ffc636'], [1.01, '#ffe56b']]);
const silver = bands([-0.62, 0.42, 1], [[-0.16, '#68668e'], [0.14, '#a2a3c2'], [0.41, '#d2d5ef'], [1.01, '#fffdeb']]);
const corona = (() => {
  const s = new THREE.Shape();
  const radial = (a: number, r: number) => [r * Math.cos(a), r * Math.sin(a)] as [number, number];
  s.moveTo(1.04, 0);
  for (let i = 0; i < 16; i++) {
    const a = i * TAU / 16, step = TAU / 16, h = i % 2 ? 1.23 : 1.36;
    s.quadraticCurveTo(...radial(a + step * 0.35, 1.065), ...radial(a + step * 0.63, h));
    s.quadraticCurveTo(...radial(a + step * 0.75, 1.115), ...radial(a + step, 1.04));
  }
  s.closePath();
  return new THREE.ShapeGeometry(s, 6);
})();

function Rim({r, col}: {r: number; col: string}) {
  return <mesh geometry={sphere} scale={r}>
    <meshBasicMaterial side={THREE.BackSide} color={col} fog={false} />
  </mesh>;
}
type Body = {p: V3; r: number; d: Surfaces};
export function Sun({p, r, d, phase, amount = 1}: Body & {phase: number; amount?: number}) {
  if (amount <= 0) return null;
  return <group position={p} scale={r * amount} name="Sun">
    <group rotation={[0, 0, phase]} scale={0.984 + 0.014 * Math.sin(phase * 13)}>
      <Solid geo={corona} p={[0, 0, -0.14]} col={INK} lit={false} s={1.033} />
      <Solid geo={corona} p={[0, 0, -0.105]} col="#ff9224" lit={false} />
      <Solid geo={corona} p={[0, 0, -0.067]} col="#ffe04a" lit={false} s={0.922} />
    </group>
    <Rim r={1.028} col="#7d301c" />
    <mesh geometry={amber} rotation={[0, 0.19 * phase, 0]}>
      <meshBasicMaterial map={d.sun} vertexColors fog={false} />
    </mesh>
  </group>;
}

export function Earth({p, r, d, turn}: Body & {turn: number}) {
  const world = useMemo(() => lookToon({map: d.world, fog: false}), [d.world]);
  return <group position={p} scale={r} name="Earth">
    <Rim r={1.058} col="#101b36" />
    <Rim r={1.036} col="#81e8ef" />
    <mesh geometry={sphere} material={world} rotation={[0, turn, 0]} dispose={null} />
  </group>;
}

// Fade the rim as well as the lit face. There is no opaque core during the disappearance.
export function Moon({p, r, d, light = 1}: Body & {light?: number}) {
  if (light <= 0) return null;
  return <group position={p} scale={r} name="Moon">
    <mesh geometry={sphere} scale={1.032} renderOrder={1}>
      <meshBasicMaterial color="#10172b" side={THREE.BackSide} fog={false}
        transparent opacity={light ** 4} depthWrite={false} />
    </mesh>
    <mesh geometry={silver} renderOrder={2}>
      <meshBasicMaterial map={d.moon} vertexColors fog={false} transparent opacity={light} depthWrite={false} />
    </mesh>
  </group>;
}
