import React from 'react';
import * as THREE from 'three';
import {CYAN, GOLD, GREEN, HALF, INK, SHAFT, VIOLET} from './layout';
import {Ball, Decal, Solid, slab} from './parts';
import {Speedometer} from './instruments';
import type {Fx} from './stage';
import type {Surfaces} from './surfaces';

const PI = Math.PI;
const wall = new THREE.CylinderGeometry(SHAFT, SHAFT, HALF * 2, 56, 1, true, PI / 2, PI);
const mouth = new THREE.TorusGeometry(SHAFT + 0.086, 0.093, 12, 64, PI);
const notch = slab([[-0.232, 0], [0.064, -0.128], [0.153, -0.128], [0.153, 0.128], [0.064, 0.128]], 0.074, 0.012);
const arrow = slab([[-0.054, -0.41], [0.054, -0.41], [0.054, 0.11], [0.153, 0.11],
  [0, 0.394], [-0.153, 0.11], [-0.054, 0.11]], 0.039, 0.009);
const ledge = slab([[0, -0.185], [0.49, -0.185], [0.53, -0.112], [0.53, -0.026],
  [0.478, 0], [0.035, 0], [0, -0.046]], 0.845);

function Rim({side}: {side: number}) {
  const color = side > 0 ? GREEN : VIOLET;
  return <group position={[0, side * HALF, 0]} scale={[1, side, 1]}>
    <Solid geo={mouth} p={[0, -0.093, 0]} rot={[-PI / 2, 0, 0]} col={color} />
    {[-1, 1].map(sign => <group key={sign} position={[sign * SHAFT, 0, 0]} scale={[sign, 1, 1]}>
      {/* Overhang the shaft wall by 18 mm, leaving 7 mm past the ink trim. */}
      <Solid geo={ledge} p={[-0.018, 0, -0.17]} col={color} />
      <Solid p={[0.23, -0.138, 0.271]} s={[0.31, 0.036, 0.021]} col={side > 0 ? '#266450' : '#533a87'} />
      <Solid p={[2.757, -0.095, -0.41]} s={[4.506, 0.157, 0.983]} col={side > 0 ? '#90be4c' : '#628459'} />
      {[0, 1, 2, 3].map(i => <group key={i} position={[0.771 + 0.637 * i, -0.019, -0.46]}>
        <Ball p={[-0.084, 0.023, 0]} s={[0.114, 0.053, 0.074]} col="#597942" />
        <Ball p={[0.046, 0.033, -0.025]} s={[0.111, 0.091, 0.104]} col="#7aa34a" />
      </group>)}
    </group>)}
  </group>;
}

// The depth scale and both cut faces belong to the same rigid section.
// Longitudinal stripes in the tunnel converge onto the paired marks.
function Section({d}: {d: Surfaces}) {
  return <>
    <mesh geometry={wall} name="bore">
      <meshBasicMaterial map={d.bore} side={THREE.BackSide} fog={false} />
    </mesh>
    {[-1, 1].map(sign => <group key={sign} scale={[sign, 1, 1]}>
      <Solid p={[SHAFT + 2.48, 0, -0.456]} s={[4.96, 34.898, 1.066]} col="#683445" />
      <Decal p={[SHAFT + 2.481, 0, 0.09]} map={d.rocks} w={4.96} h={34.9} />
      <Solid p={[SHAFT + 0.022, 0, 0.106]} s={[0.066, 34.65, 0.058]} col={INK} lit={false} />
      <Solid p={[SHAFT + 0.053, 0, 0.148]} s={[0.018, 34.654, 0.029]} col="#f2a24b" lit={false} />
      <group position={[SHAFT - 0.105, 0, 0.195]}>
        <Solid geo={notch} p={[0, 0, 0]} s={[1.15, 1.23, 1]} col={INK} lit={false} />
        <Solid geo={notch} p={[0, 0, 0.072]} col={GOLD} lit={false} />
      </group>
    </group>)}
    <Rim side={1} /><Rim side={-1} />
  </>;
}

function Gravity({value}: {value: number}) {
  if (Math.abs(value) < 0.00001) return null;
  return <group name="towards centre" position={[0.569, 0.798, 0.16]} scale={[Math.abs(value), Math.abs(value), 1]}
    rotation={[0, 0, value < 0 ? PI : 0]}>
    <Solid geo={arrow} p={[0, 0, 0]} s={[1.19, 1.105, 1]} col={INK} lit={false} />
    <Solid geo={arrow} p={[0, 0, 0.054]} col={CYAN} lit={false} />
  </group>;
}
export function Shaft({fx, d}: {fx: Fx; d: Surfaces}) {
  const far = fx.room === 'far', dial = fx.name === 'speed';
  return <>
    <group rotation={[0, 0, far ? PI : 0]}>
      <Decal map={d.sky} p={[0, 2, -18]} w={76} h={39} />
    </group>
    <group position={[0, dial ? 0 : fx.depth - HALF, 0]}>
      <Section d={d} />
    </group>
    {dial ? <Speedometer d={d} fx={fx} /> : <Gravity value={fx.gravity} />}
  </>;
}
