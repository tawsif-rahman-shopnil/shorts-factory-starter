import React from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';
import {lookToon} from '../../engine/look/look';
import {particle, puffEnv} from '../../engine/look/particles';
import {INK, STAR, TEA} from './layout';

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

// Build the gable and both sloping eaves as continuous extrusions so the ridge never shimmers.
const gable = slab([[-1.06, 0], [1.06, 0], [1.06, 1.51], [0, 2.33], [-1.06, 1.51]], 1.44);
const roof = slab([[-1.31, 1.44], [0, 2.47], [1.31, 1.44], [1.21, 1.32], [0, 2.23], [-1.21, 1.32]], 1.77, 0.026);
const arch = new THREE.Shape();
arch.moveTo(-0.275, 0); arch.lineTo(-0.275, 0.8);
arch.absarc(0, 0.8, 0.275, Math.PI, 0, true); arch.lineTo(0.275, 0); arch.closePath();
const door = new THREE.ExtrudeGeometry(arch, {depth: 0.05, bevelEnabled: false});
export const House = () => <group name="orange gable">
  <Solid geo={gable} p={[0, 0, 0]} col="#ffe4a7" />
  <Solid p={[0, 0.09, 0]} s={[2.21, 0.16, 1.52]} col="#9e5850" />
  <Solid geo={roof} p={[0, 0, 0]} col="#ec5924" />
  <Solid p={[-0.68, 2.03, -0.23]} s={[0.29, 0.71, 0.38]} col="#994638" />
  <Solid p={[-0.68, 2.39, -0.23]} s={[0.36, 0.14, 0.46]} col="#753f34" />
  <Solid geo={door} p={[-0.46, 0.078, 0.765]} col="#225261" />
  <Solid geo={door} p={[-0.46, 0.09, 0.786]} s={[0.84, 0.93, 1]} col="#38a493" />
  <Ball p={[-0.31, 0.56, 0.862]} s={0.054} col={STAR} />
  <Solid p={[0.45, 0.79, 0.76]} s={[0.7, 0.69, 0.07]} col="#6b4235" />
  <Solid p={[0.45, 0.79, 0.809]} s={[0.57, 0.56, 0.026]} col="#60c8d1" />
  <Solid p={[0.45, 0.79, 0.845]} s={[0.04, 0.55, 0.024]} col="#fff2d6" />
  <Solid p={[0.45, 0.79, 0.87]} s={[0.56, 0.04, 0.018]} col="#fff2d6" />
  <Drum p={[0, 1.74, 0.753]} s={[0.193, 0.05, 0.193]} rot={flat} col="#803b2b" />
  <Drum p={[0, 1.74, 0.794]} s={[0.138, 0.018, 0.138]} rot={flat} col="#ffcf59" />
</group>;

const trunk = new THREE.CylinderGeometry(0.105, 0.184, 1.85, 12);
export const Tree = () => <group name="round tree">
  <Solid geo={trunk} p={[0, 0.93, 0]} col="#824629" />
  <Drum p={[0.23, 1.46, 0.19]} rot={[0.28, 0, -0.67]} s={[0.068, 0.82, 0.068]} col="#724027" />
  <Ball p={[0, 2.11, 0]} s={[1.02, 1.05, 0.79]} col="#44834f" />
  <Ball p={[-0.53, 1.99, 0.28]} s={[0.54, 0.59, 0.51]} col="#60a84a" />
  <Ball p={[0.13, 2.47, 0.29]} s={[0.76, 0.71, 0.57]} col="#83b746" />
  <Ball p={[0.56, 2.03, 0.2]} s={[0.53, 0.55, 0.51]} col="#699f37" />
</group>;

// A revolved ivory bowl, liquid inset below the lip, and a single curling wisp above it.
const bowl = new THREE.LatheGeometry([[0, 0.024], [0.066, 0.024], [0.067, 0.045], [0.101, 0.069],
  [0.126, 0.118], [0.137, 0.18], [0.123, 0.18], [0.119, 0.13], [0, 0.13]].map(([r, h]) => new THREE.Vector2(r, h)), 44);
const handle = new THREE.TorusGeometry(0.053, 0.014, 10, 28);
const lip = new THREE.TorusGeometry(0.136, 0.0062, 8, 48);
const steam = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(
  [[0, 0, 0], [0.016, 0.045, 0], [-0.017, 0.11, 0], [0.008, 0.18, 0.008]].map(v => new THREE.Vector3(...v))),
  16, 0.008, 6, false);
const steamSize = particle('earth.tea', u => puffEnv(u) * (0.72 + 0.38 * u));
export function Cup({f}: {f: number}) {
  const ivory = '#fff1cf';
  return <group name="tea" position={TEA}>
    <Drum p={[0, 0.009, 0]} s={[0.19, 0.018, 0.19]} col={ivory} />
    <Solid p={[0, 0, 0]} geo={bowl} col={ivory} />
    <Solid p={[0.145, 0.11, 0]} geo={handle} col={ivory} />
    <Solid p={[0, 0.167, 0]} geo={lip} rot={flat} col="#cc7225" />
    <Drum p={[0, 0.158, 0]} s={[0.122, 0.025, 0.122]} col="#99401c" />
    <Ball p={[0.053, 0.173, -0.041]} s={[0.039, 0.004, 0.012]} col="#ffe194" lit={false} />
    {[0, 0.5].map(offset => {
      const u = (f / 57 + offset) % 1;
      return <mesh key={offset} geometry={steam} position={[0, 0.182 + 0.24 * u, 0]} scale={steamSize(u)}>
        <meshBasicMaterial transparent opacity={0.67 * puffEnv(u)} color="#fff8e4" depthWrite={false} />
      </mesh>;
    })}
  </group>;
}

const leafShape = new THREE.Shape();
leafShape.moveTo(-0.62, -0.05); leafShape.bezierCurveTo(-0.42, 0.52, 0.12, 0.56, 0.82, 0.28);
leafShape.bezierCurveTo(0.33, 0.09, 0.17, -0.6, -0.62, -0.05);
const blade = new THREE.ExtrudeGeometry(leafShape, {depth: 0.046, bevelSize: 0.026, bevelThickness: 0.026, bevelSegments: 2});
export const Leaf = ({col = STAR}: {col?: string}) => <group>
  <Solid geo={blade} p={[0, 0, 0]} col={col} />
  <Solid p={[-0.18, 0.026, 0.12]} s={[1.32, 0.043, 0.04]} rot={[0, 0, 0.22]} col="#7d3821" />
</group>;

const caseRing = new THREE.TorusGeometry(1.19, 0.105, 12, 80);
const second = slab([[-0.045, -0.23], [-0.028, 0.765], [0, 0.99], [0.028, 0.765], [0.045, -0.23]], 0.026);
export function Stopwatch({tick}: {tick: number}) {
  return <group name="stopwatch">
    <Drum p={[0, 0, -0.068]} rot={flat} s={[1.27, 0.2, 1.27]} col="#56359d" />
    <Solid geo={caseRing} p={[0, 0, 0.042]} col="#ae85f9" />
    <Drum p={[0, 0, 0.072]} rot={flat} s={[1.105, 0.062, 1.105]} col="#fff1ce" lit={false} />
    <Drum p={[0, 1.354, -0.06]} s={[0.117, 0.24, 0.117]} col={INK} />
    <Drum p={[0, 1.5, -0.06]} s={[0.253, 0.14, 0.253]} col={STAR} />
    <Drum p={[0.93, 0.96, -0.04]} s={[0.145, 0.2, 0.145]} rot={[0, 0, -0.76]} col="#e66a39" />
    {Array.from({length: 60}, (_, i) => {
      const active = i === 0 || i === 1, five = i % 5 === 0;
      const h = active ? 0.257 : five ? 0.172 : 0.079;
      return <group key={i} rotation={[0, 0, -i * TAU / 60]}>
        <Solid p={[0, 1.052 - h / 2, 0.13]} s={[active ? 0.054 : five ? 0.045 : 0.022, h, 0.026]}
          col={active ? (i === 0 ? '#e84b23' : '#e49815') : INK} lit={false} />
      </group>;
    })}
    <group rotation={[0, 0, -tick * TAU / 60]}>
      <Solid p={[0, 0, 0.179]} geo={second} col="#dd3f26" lit={false} />
    </group>
    <Drum p={[0, 0, 0.21]} rot={flat} s={[0.115, 0.057, 0.115]} col={INK} />
    <Drum p={[0, 0, 0.257]} rot={flat} s={[0.061, 0.025, 0.061]} col={STAR} />
  </group>;
}
