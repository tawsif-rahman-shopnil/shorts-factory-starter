import React from 'react';
import {cl, type V3} from '../../engine/core/clock';
import {AQUA, CAR, CORAL, CROSS, GOLD, LILAC, NEIGHBOUR, PANEL, SAT, STREET} from './layout';
import {Spark} from './models';
import {Arc, Glow, Rings} from './signal';
import type {Fx} from './stage';

function Transmission({p, col, fx, strength, delay}: {
  p: V3; col: string; fx: Fx; strength: number; delay: number;
}) {
  // Rotate each transmitter's wave plane to contain the common meeting point.
  const yaw = -Math.atan((CROSS[2] - p[2]) / (CROSS[0] - p[0]));
  const x = (CROSS[0] - p[0]) / Math.cos(yaw), y = CROSS[1] - p[1];
  const distance = Math.hypot(x, y), angle = Math.atan2(y, x);
  const night = fx.name === 'night';
  const u = cl((fx.pass - delay) / (1 - delay));
  const width = night ? 0.319 : 0.039 + 0.138 * fx.pass;
  return <group position={p} rotation={[0, yaw, 0]}>
    <Glow p={[0, 0, 0.049]} col={col} alpha={strength} size={night ? 2.16 : 0.452 + 0.46 * u} />
    <Rings p={[0, 0, 0]} min={0.136} max={night ? 8.64 : 1.09 + 3.9 * u}
      count={night ? 4 : 3} phase={fx.lf / (night ? 224 : 146)} angle={angle}
      span={night ? 2.59 : 2.32} col={col} width={width} alpha={strength * 0.76} />
    {!night && <Arc p={[0, 0, 0]} r={0.16 + 0.15 * strength + (distance - 0.31) * u}
      angle={angle} span={2.91} width={width * 1.4} alpha={strength} col={col} />}
  </group>;
}

export function SkySignals({fx}: {fx: Fx}) {
  const night = fx.name === 'night';
  return <>
    {fx.tower > 0 && [-1, 1].map(k => <group key={k}
      position={[PANEL[0] + k * 0.518, PANEL[1], PANEL[2] + 0.178]}>
      <Rings p={[0, 0, 0]} min={0.228} max={night ? 8.39 : 1.2 + fx.pass * 1.96}
        phase={fx.lf / 116} count={5} angle={k < 0 ? Math.PI : 0} span={2.21}
        width={night ? 0.29 : 0.091} alpha={fx.tower} col={LILAC} />
      <Glow p={[0, 0, 0.11]} col={LILAC} alpha={0.9 * fx.tower} size={1.34} />
    </group>)}
    {fx.name !== 'mast' && <>
      <Transmission p={[NEIGHBOUR[0], NEIGHBOUR[1] + 0.412, NEIGHBOUR[2]]}
        col={AQUA} strength={fx.home} fx={fx} delay={0} />
      <Transmission p={[CAR[0] - 0.132, 1.744, CAR[2]]}
        col={CORAL} strength={fx.car} fx={fx} delay={0.107} />
      <Transmission p={[SAT[0] - 0.179, SAT[1] - 0.524, SAT[2]]}
        col={GOLD} strength={fx.sat} fx={fx} delay={0.344} />
      <Spark p={CROSS} r={0.337 * fx.meeting} />
      <Glow p={CROSS} size={1.96} col="#ffddb4" alpha={fx.meeting} />
    </>}
    {night && [-1, 1].map(k => <Rings key={k} p={[STREET + k * 6.469, 5.49, 0.267]}
      phase={fx.lf / 138} count={3} min={0.512} max={5.97} angle={Math.PI / 2}
      span={3.37} width={0.27} col={k === 1 ? AQUA : CORAL} alpha={0.83} />)}
  </>;
}
