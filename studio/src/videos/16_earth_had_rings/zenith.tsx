import React from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';
import {Band, Stars, type Surfaces} from './band';
import {PALMS} from './layout';
import {Rod, Spark, TAU} from './models';
import type {Fx} from './stage';

const thread = (u: number, lane: number): V3 => [PALMS + (u - 0.5) * 40, 14, -0.35 + 0.09 * (lane - 0.5)];

// Each palm leaf folds along its rib, with a few tapered cuts along either side.
const leaf = (() => {
  const positions: number[] = [], colours: number[] = [];
  for (const side of [-1, 1]) {
    const paint = new THREE.Color(side > 0 ? '#338782' : '#19515c');
    const vertex = (i: number, outside: boolean): V3 => {
      const u = i / 16;
      const width = outside ? Math.sin(Math.PI * u) * (i % 4 === 3 ? 0.13 : 0.268) : 0;
      return [1.77 * u, 0.38 * Math.sin(Math.PI * u) - 0.46 * u * u - width * 0.43,
        width * side + 0.19 * u * u];
    };
    for (let i = 0; i < 16; i++) {
      const c = vertex(i, false), edge = vertex(i, true), e = vertex(i + 1, true), end = vertex(i + 1, false);
      positions.push(...c, ...edge, ...e, ...e, ...end, ...c);
      for (let n = 0; n < 6; n++) colours.push(...paint.toArray());
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colours, 3));
  return geo;
})();

function Palm({p, phase, lf}: {p: V3; phase: number; lf: number}) {
  const base: V3 = [p[0] * 1.26, 0, p[2] - 0.93];
  const joint: V3 = [p[0] * 1.12, p[1] * 0.83, p[2] - 0.12];
  return <>
    <Rod a={base} b={joint} r={0.172} col="#423049" lit={false} />
    <Rod a={joint} b={p} r={0.138} col="#5f3b40" lit={false} />
    <group position={p} name="palm crown">
      {Array.from({length: 10}, (_, i) => {
        const yaw = phase + i * TAU / 10;
        const sway = 0.049 * Math.sin(lf * 0.048 + yaw + phase);
        return <group key={i} rotation={[0, yaw, 0]}>
          <mesh geometry={leaf} rotation={[sway, 0, sway + (i % 2 ? 0.31 : -0.21)]}
            scale={0.74 + 0.21 * Math.cos(i * 4.3 + phase)}>
            <meshBasicMaterial vertexColors side={THREE.DoubleSide} fog={false} />
          </mesh>
        </group>;
      })}
    </group>
  </>;
}

export function Zenith({d, fx}: {d: Surfaces; fx: Fx}): React.ReactElement {
  return <>
    <Stars d={d} p={[PALMS, 1, 0]} tilt={Math.PI / 2} />
    <Band path={thread} steps={1} light={0.8 + 0.54 * fx.overhead} />
    <group position={[PALMS, 0, 0]}>
      <Palm p={[-2.16, 7.4, -5.88]} phase={0.1} lf={fx.lf} />
      <Palm p={[2.02, 7.7, -5.29]} phase={0.46} lf={fx.lf} />
      <Palm p={[-1.98, 8.2, -3.53]} phase={0.25} lf={fx.lf} />
      <Palm p={[1.97, 8.66, 0.82]} phase={0.82} lf={fx.lf} />
      <Palm p={[-2.17, 8.34, 1.05]} phase={0.52} lf={fx.lf} />
      <group rotation={[Math.PI / 2, 0, 0]} position={[3.02 * fx.overhead - 1.68, 13.94, -0.35]}>
        <Spark p={[0, 0, 0]} r={0.173 * Math.sin(fx.overhead * Math.PI)} />
      </group>
    </group>
  </>;
}
