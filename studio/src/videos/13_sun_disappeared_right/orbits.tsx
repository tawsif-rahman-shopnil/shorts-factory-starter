import React from 'react';
import * as THREE from 'three';
import {ease, type V3} from '../../engine/core/clock';
import type {Fx} from './stage';
import type {Surfaces} from './surfaces';
import {Y, ORIGIN, RADIUS, YEARS, WATCH, STAR, INK} from './layout';
import {Ball, Line, Solid, Spark, slab, TAU} from './models';
import {Earth, Sun} from './planets';
import {Stopwatch} from './watch';

const arrow = slab([[-0.074, 0], [0.074, 0], [0.074, -1.14], [0.292, -1.14],
  [0, -1.63], [-0.292, -1.14], [-0.074, -1.14]], 0.04, 0.012);
const orbit = new THREE.TorusGeometry(YEARS, 0.018, 6, 120);
type Diagram = {fx: Fx; d: Surfaces};

function FormerOrbit() {
  return <group position={ORIGIN} name="old orbit">
    {Array.from({length: 43}, (_, i) => {
      const a = (i - 21) * 0.068;
      return <Ball key={i} p={[Math.sin(a) * RADIUS, Math.cos(a) * RADIUS, -0.28]}
        col="#afc4f6" s={0.038} lit={false} />;
    })}
  </group>;
}

export function Release({fx, d}: Diagram) {
  const pull = fx.name === 'pull';
  const y = ORIGIN[1] + RADIUS;
  return <>
    <FormerOrbit />
    {pull ? <>
      <group name="empty focus" position={ORIGIN}>
        {Array.from({length: 12}, (_, i) =>
          <group key={i} rotation={[0, 0, TAU * i / 12]}>
            <Solid p={[0, 0.46, 0]} s={[0.133, 0.041, 0.021]} col="#d19a5e" lit={false} />
          </group>)}
        {fx.gravity > 0 && <group rotation={[0, 0, -fx.angle]}>
          <group position={[0, RADIUS - 0.85, 0.11]} scale={fx.gravity}>
            <Solid geo={arrow} p={[0, 0, 0]} s={[1.18, 1.06, 1]} col={INK} lit={false} />
            <Solid geo={arrow} p={[0, -0.028, 0.07]} col={STAR} lit={false} />
          </group>
        </group>}
      </group>
      <Stopwatch d={d} p={WATCH} scale={0.625} sweep={fx.sweep} />
    </> : <>
      <Line a={[0, y, -0.116]} b={[fx.earth[0], y, -0.116]} width={0.048} col="#73e6fb" />
      <Ball p={[0, y, -0.024]} s={0.088} col="#c9ffff" lit={false} />
    </>}
    <Earth p={fx.earth} r={0.68} turn={fx.turn} d={d} />
  </>;
}

const position = (lap: number, r: number, z: number): V3 =>
  [Math.sin(TAU * lap) * r, Y + Math.cos(TAU * lap) * r, z];
export function Years({fx, d}: Diagram) {
  return <>
    <Solid geo={orbit} p={[0, Y, -0.18]} col="#9bb5ec" lit={false} />
    <Sun p={[0, Y, 0]} r={1.09} d={d} phase={0.65 * fx.t} />
    {/* The same crossing leaves one new short-lived notch for each completed lap. */}
    {[1, 2].map(n => {
      const age = fx.laps - n;
      const k = ease(age / 0.08) * (1 - ease((age - 0.42) / 0.43));
      const a = (n - 2) * 0.018;
      return k > 0 && <group key={n}>
        <Line a={position(a, YEARS - k * 0.13, -0.07)}
          b={position(a, YEARS + k * 0.23, -0.07)} width={0.076 * k} col={STAR} />
        <Spark p={position(a, YEARS + 0.1, 0)} r={0.146 * k * (1 - ease(age / 0.27))} />
      </group>;
    })}
    <Earth p={position(fx.laps, YEARS, 0.21)} r={0.367} d={d} turn={fx.turn + fx.laps * 0.83} />
  </>;
}
