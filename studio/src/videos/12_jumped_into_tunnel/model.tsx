import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';
import {lookToon} from '../../engine/look/look';
import {BASE, BORE, CLOCK, CREAM, CYAN, GOLD, GREEN, INK, MX, MY, R, TOP, VIOLET} from './layout';
import {Ball, Decal, Drum, Solid, flat, profile, slab, TAU} from './parts';
import {Controls, Stopwatch} from './instruments';
import type {Fx} from './stage';
import type {Surfaces} from './surfaces';

type Props = {d: Surfaces; fx: Fx};
const PI = Math.PI;
// Two hemispheres cut short of the poles, sharing the longitude and latitude
// of the full atlas. The larger front slides around the back on the polar axis.
function shell(radius: number, phi: number) {
  const cut = Math.asin(BORE / radius);
  const geo = new THREE.SphereGeometry(radius, 80, 80, phi, PI, cut, PI - 2 * cut);
  const uv = geo.getAttribute('uv');
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, (phi + uv.getX(i) * PI) / TAU, (cut + uv.getY(i) * (PI - 2 * cut)) / PI);
  }
  return geo;
}
const front = shell(R + 0.036, 0), rear = shell(R, PI);
const lining = new THREE.CylinderGeometry(BORE, BORE, 2 * (TOP - 0.092), 40, 1, true, PI / 2, PI);

// A patch of the spherical surface keeps the paint on the shell during the arc.
function Question({d, k}: {d: Surfaces; k: number}) {
  const width = 0.665 * k, height = 0.909 * k;
  return <mesh>
    <sphereGeometry args={[R + 0.061, 28, 32, (PI - width) / 2, width, (PI - height) / 2, height]} />
    <meshBasicMaterial map={d.question} fog={false} alphaTest={0.45} />
  </mesh>;
}

// Map the section onto two circular segments. There is no surface in the path.
function section(sign: number) {
  const a = Math.acos(BORE / R), shape = new THREE.Shape();
  const angle = sign === 1 ? 0 : PI;
  shape.absarc(0, 0, R, angle - a, angle + a, false);
  shape.closePath();
  const g = new THREE.ShapeGeometry(shape, 88), p = g.getAttribute('position'), uv = g.getAttribute('uv');
  for (let i = 0; i < p.count; i++) uv.setXY(i, 0.5 + p.getX(i) / (2 * R), 0.5 + p.getY(i) / (2 * R));
  return g;
}
const halves = [section(-1), section(1)];
const marker = slab([[-0.083, 0], [0.063, 0.087], [0.063, -0.087]], 0.071);
const collar: [number, number][] = [[BORE, -0.092], [0.389, -0.092], [0.438, -0.045],
  [0.438, 0.05], [0.393, 0.088], [BORE, 0.088], [BORE, -0.092]];
const lip = profile(collar, PI / 2, PI);
const ends = slab(collar.slice(0, -1), 0.052);
const band = new THREE.TorusGeometry(0.331, 0.061, 12, 56, PI);
const cradle = new THREE.TorusGeometry(1.784, 0.082, 10, 84, PI);
const base = profile([[0, 0], [1.02, 0], [1.121, 0.099], [0.987, 0.45], [0.82, 0.522], [0, 0.522]]);
const axle: V3 = [0, 0, Math.PI / 2];
function Stand({d, fx}: Props) {
  return <group name="brass cradle">
    <Solid geo={base} p={[0, BASE, 0]} s={[1, 1, 0.54]} col="#764532" />
    <Drum p={[0, BASE + 0.09, 0]} s={[1.137, 0.089, 0.625]} col="#df9650" />
    <Drum p={[0, -1.878, -0.312]} s={[0.219, 0.284, 0.212]} col="#9f683b" />
    <Solid geo={cradle} p={[0, 0, -0.321]} rot={[0, 0, PI]} col="#e5a253" />
    {[-1, 1].map(s => <group key={s} position={[s * 1.736, 0, -0.318]}>
      <Drum p={[0, 0, 0]} s={[0.117, 0.385, 0.117]} rot={axle} col="#643b30" />
      <Drum p={[s * 0.097, 0, 0]} s={[0.152, 0.121, 0.152]} rot={axle} col={GOLD} />
    </group>)}
    <Controls d={d} fx={fx} />
  </group>;
}

// Keep the knob of the boater, its red ribbon and the navy base legible
// when the miniature is only a few percent of the frame wide.
const vest = profile([[0, -0.194], [0.106, -0.194], [0.129, -0.165], [0.088, 0.041], [0, 0.041]]);
function Peg({fx}: {fx: Fx}) {
  return <group name="jumper peg" position={[fx.pegX, fx.pegY, 0]} rotation={[0, 0, fx.lean]}>
    <Drum p={[0, -0.221, 0]} s={[0.13, 0.071, 0.13]} col="#295076" />
    <Solid geo={vest} p={[0, 0, 0]} col="#ffb828" />
    <Ball p={[0, -0.079, 0.111]} s={0.025} col={INK} lit={false} />
    <Ball p={[0, 0.063, 0]} s={[0.133, 0.13, 0.133]} col="#fff9f5" lit={false} />
    {[-1, 1].map(s => <Ball key={s} p={[s * 0.044 + 0.018, 0.064, 0.124]}
      s={[0.014, 0.024, 0.013]} col={INK} lit={false} />)}
    <group position={[0, 0.165, 0]} rotation={[0, 0, -0.115]}>
      <Drum p={[0, 0, 0]} s={[0.184, 0.036, 0.18]} col="#ffdc87" />
      <Drum p={[0, 0.043, 0]} s={[0.128, 0.061, 0.128]} col="#d83e26" lit={false} />
      <Drum p={[0, 0.094, 0]} s={[0.119, 0.049, 0.119]} col="#f4ca74" />
    </group>
  </group>;
}

function PolarLip({sign, moving}: {sign: number; moving: boolean}) {
  // The narrower front rim retracts into the fixed rear collar.
  const col = sign > 0 ? GREEN : VIOLET;
  return <group position={[0, sign * TOP, 0]} scale={[1, sign, 1]}>
    {moving ? <Solid geo={band} p={[0, 0, 0]} rot={flat} col={col} /> : <>
      <Solid geo={lip} p={[0, 0, 0]} col={col} />
      {[-1, 1].map(s => <Solid key={s} geo={ends} p={[0, 0, 0.026]} s={[s, 1, 1]} col={col} />)}
    </>}
  </group>;
}
function Trace({k}: {k: number}) {
  if (k <= 0) return null;
  const y = TOP * (1 - 2 * k);
  return <group name="diameter">
    <Drum p={[0, TOP * (1 - k), 0]} s={[0.029, TOP * 2 * k, 0.029]} col={CYAN} lit={false} />
    <Ball p={[0, TOP, 0]} s={0.073} col={GREEN} lit={false} />
    <Ball p={[0, y, 0]} s={0.096} col={CREAM} lit={false} />
    <Ball p={[0, y, 0.083]} s={0.059} col={GOLD} lit={false} />
  </group>;
}

export function Model({fx, d}: Props) {
  const map = useMemo(() => lookToon({map: d.world, fog: false}), [d]);
  const peg = fx.name === 'hook' || fx.name === 'returning' || fx.name === 'swing';
  return <group name="sectional globe">
    <Stand d={d} fx={fx} />
    <mesh geometry={rear} material={map} dispose={null} />
    <mesh geometry={lining}>
      <meshBasicMaterial map={d.bore} side={THREE.BackSide} fog={false} />
    </mesh>
    {[-1, 1].map((sign, i) => <group key={sign}>
      <Decal map={d.layers} geo={halves[i]} p={[0, 0, 0.008]} w={1} h={1} />
      <PolarLip sign={sign} moving={false} />
      <Solid geo={marker} p={[sign * 0.31, 0, 0.094]} rot={[0, 0, i ? 0 : PI]} col={GOLD} lit={false} />
    </group>)}
    <group rotation={[0, -PI * fx.open, 0]}>
      <mesh geometry={front} material={map} dispose={null} />
      <PolarLip sign={1} moving /><PolarLip sign={-1} moving />
      {fx.question > 0 && <Question d={d} k={fx.question} />}
    </group>
    <Trace k={fx.trace} />
    {peg && <Peg fx={fx} />}
  </group>;
}
export function GlobeScene({fx, d}: Props) {
  return <>
    <Decal map={d.stars} p={[MX, MY, -49]} w={174} h={192} />
    <group position={[MX, MY, 0]}><Model d={d} fx={fx} /></group>
    {fx.name === 'hook' && <group position={CLOCK} scale={0.337}><Stopwatch d={d} fx={fx} /></group>}
  </>;
}
