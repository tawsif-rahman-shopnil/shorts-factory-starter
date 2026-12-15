import React, {useMemo} from 'react';
import * as THREE from 'three';
import {charPts} from '../../engine/camera/camera';
import {lookToon} from '../../engine/look/look';
import {BOARD, CAL, CREAM, DESK, GOLD, INK, MODEL, TOY, WATCH} from './layout';
import {Ball, Decal, Drum, Solid} from './parts';
import {Model} from './model';
import {Stopwatch} from './instruments';
import type {Stage} from './stage';
import type {Surfaces} from './surfaces';

type Props = {d: Surfaces; st: Stage; f: number; cam: THREE.Vector3};
const walnut = '#794429';

// The grocery workshop's 2.3 m bench with an open lower shelf.
function Bench({d}: {d: Surfaces}) {
  const wood = useMemo(() => lookToon({map: d.oak}), [d]);
  return <group position={[DESK, 0, 0]}>
    <mesh material={wood} position={[0, 0.88, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.3, 0.07, 0.72]} />
    </mesh>
    {[-1.05, 1.05].map(x => [-0.3, 0.3].map(z =>
      <Solid key={x + ',' + z} p={[x, 0.42, z]} s={[0.09, 0.84, 0.09]} col={walnut} />))}
    <Solid p={[0, 0.25, 0]} s={[2.1, 0.04, 0.62]} col={walnut} />
    <Solid p={[0, 0.78, 0.347]} s={[2.1, 0.1, 0.03]} col={walnut} />
    <Solid p={[0.394, 1.033, 0.003]} s={[0.096, 0.21, 0.085]} rot={[-0.25, 0, 0]} col={INK} />
    <Solid p={[0.394, 0.941, -0.035]} s={[0.31, 0.038, 0.134]} col={walnut} />
  </group>;
}

const yAxis = new THREE.Vector3(0, 1, 0);
function Pointer({st, f, cam}: Props) {
  const k = st.fx.chalk;
  if (!st.people.length || st.fx.pointer <= 0) return null;
  const q = charPts(st.people[0], f, cam);
  const a = q.handR.clone();
  const angle = -2.53 + 1.67 * k, radius = 0.293 - 0.247 * k;
  const tip = new THREE.Vector3(BOARD[0] + Math.cos(angle) * radius, BOARD[1] + Math.sin(angle) * radius,
    BOARD[2] + 0.084);
  const b = a.clone().lerp(tip, st.fx.pointer), axis = b.clone().sub(a);
  const length = axis.length(), mid = a.lerp(b, 0.5);
  return <group position={mid} quaternion={new THREE.Quaternion().setFromUnitVectors(yAxis, axis.normalize())}>
    <Drum p={[0, 0, 0]} s={[0.012, length, 0.012]} col={GOLD} lit={false} />
    <Ball p={[0, length * 0.5, 0]} s={0.025} col={CREAM} lit={false} />
  </group>;
}
export function Study(props: Props) {
  const {d, st} = props, {fx} = st;
  const floor = useMemo(() => lookToon({map: d.floor}), [d]);
  return <>
    <Solid p={[DESK, 3.45, -1.504]} s={[16, 7.2, 0.14]} col="#87b0a4" />
    <mesh position={[DESK, 0, 0]} material={floor} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[16, 16]} />
    </mesh>
    <Solid p={[DESK, 0.248, -1.392]} s={[15.6, 0.466, 0.068]} col="#486365" />
    <Solid p={[DESK, 0.48, -1.355]} s={[15.6, 0.057, 0.082]} col={walnut} />
    <Solid p={[DESK, 2.38, -1.368]} s={[15.6, 0.084, 0.09]} col={walnut} />
    <group position={CAL} name="calendar">
      <Solid p={[0, 0, -0.06]} s={[0.397, 0.49, 0.087]} col={walnut} />
      <Decal map={d.year} p={[0, 0, 0]} w={0.38} h={0.475} />
      {[-1, 1].map(s => <Solid key={s} p={[s * 0.119, 0.226, 0.019]}
        s={[0.024, 0.089, 0.02]} col={INK} />)}
    </group>
    <group position={BOARD} name="chalk section">
      <Solid p={[0, 0, -0.084]} s={[1.04, 0.806, 0.134]} col={walnut} />
      <Decal map={d.board} p={[0, 0, 0]} w={1.02} h={0.765} />
      <Solid p={[0, -0.41, 0.046]} s={[1.074, 0.044, 0.124]} col="#a56535" />
      <Drum p={[0.318, -0.369, 0.062]} s={[0.012, 0.127, 0.012]} rot={[0, 0, Math.PI / 2]} col={CREAM} />
      {fx.dots > 0 && <Decal map={d.core} p={[0, 0, 0.018]} w={0.319 * fx.dots} h={0.319 * fx.dots} />}
    </group>
    <Pointer {...props} />
    <Bench d={d} />
    <group position={MODEL} scale={TOY}><Model d={d} fx={fx} /></group>
    <group position={WATCH} scale={0.2}><Stopwatch d={d} fx={fx} /></group>
  </>;
}
