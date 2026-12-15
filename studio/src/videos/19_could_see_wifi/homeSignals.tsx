import React from 'react';
import * as THREE from 'three';
import {cl, ease, type V3} from '../../engine/core/clock';
import {AERIAL, AQUA, BULB, CORAL, DIVIDER, GOLD, GPS, LILAC, ORIGIN, PHONE,
  PHONE_TOP, RADIO, RESIDENT, ROUTER, TV} from './layout';
import {Ball, flat, Solid, Spark, TAU} from './models';
import {Arc, Glow, Rings, Trace} from './signal';
import type {Fx} from './stage';

const circle = new THREE.CircleGeometry(1, 80);
function Sun({fx}: {fx: Fx}) {
  const r = fx.sun * (0.347 + 0.006 * Math.sin(fx.lf * 0.13));
  if (r <= 0.001) return null;
  return <group name="miniature sun" position={[ORIGIN[0], ORIGIN[1] + 0.035, -0.263]} scale={[r, r, 1]}>
    <Glow p={[0, 0, -0.042]} size={5.43} col="#ff872b" alpha={1.39} />
    <Solid p={[0, 0, 0]} geo={circle} col="#ffac25" lit={false} />
    <Solid p={[0, 0, 0.022]} geo={circle} s={0.902} col="#ffe571" lit={false} />
    <Glow p={[0, 0, 0.029]} size={2.3} col="#fff5a1" alpha={0.87} />
    <group rotation={[0, 0, fx.lf * 0.006]}>
      {Array.from({length: 16}, (_, i) => {
        const a = i * TAU / 16;
        return <Ball key={i} p={[1.17 * Math.cos(a), 1.17 * Math.sin(a), 0]}
          s={[i % 2 ? 0.096 : 0.155, 0.035, 0.04 * r]} rot={[0, 0, a]} col="#ffd455" lit={false} />;
      })}
    </group>
  </group>;
}

function Diagram({fx}: {fx: Fx}) {
  const fromAntenna: V3 = [ROUTER[0] - 0.206, ROUTER[1] + AERIAL, 0.055];
  const wave = (u: number): [number, number] => [
    -1.13 * u, 0.112 * Math.sin(TAU * (u * 2.16 - fx.lf * 0.019)) * ease(u * 7),
  ];
  const [dx, dy] = wave(0.075 + 0.6 * fx.pass);
  return <group name="two wavelengths">
    {fx.trace > 0 && <Trace p={fromAntenna} col={AQUA} width={0.047} alpha={fx.trace}
      at={u => wave(u * fx.trace)} />}
    {fx.name === 'radio' && <>
      <Rings p={[ROUTER[0], 1.246, -0.12]} count={3} min={0.155} max={0.682} phase={fx.lf / 69}
        width={0.029} alpha={fx.field * (1 - 0.62 * fx.trace)} angle={Math.PI / 2} span={1.92} />
      <Ball p={[fromAntenna[0] + dx, fromAntenna[1] + dy, 0.084]}
        s={fx.trace * 0.024} col="#ebffff" lit={false} />
    </>}
    {fx.gold > 0 && <Trace p={[BULB[0], BULB[1], -0.079]} col={GOLD}
      alpha={fx.gold} width={0.037} steps={222} at={u => {
        const v = u * fx.gold;
        return [-1.65 * v, ease(v * 4.4) * (0.215 + 0.066 * Math.sin(TAU * (9 * v - fx.lf * 0.027)))];
      }} />}
  </group>;
}

function Pond({fx}: {fx: Fx}) {
  return <>
    <Sun fx={fx} />
    <Rings p={ORIGIN} rot={flat} count={5} min={0.164} max={2.062} phase={fx.lf / 109}
      width={0.068} alpha={0.56} />
    {fx.point > 0 && <group position={[ORIGIN[0], ORIGIN[1] + 0.146, ORIGIN[2]]}>
      <Ball p={[0, 0, 0]} s={0.055 * fx.point} col="#f2fffd" lit={false} />
      <Glow p={[0, 0.063, 0]} size={0.53} col={AQUA} alpha={fx.point} rot={flat} />
    </group>}
    <Arc p={[ORIGIN[0], ORIGIN[1] + 0.054, ORIGIN[2]]} r={fx.radius} rot={flat}
      width={0.097} col="#40f9ff" alpha={ease(fx.radius / 0.16)} />
  </>;
}

// Split an outward circle at the two x planes of the wall. The wave is
// continuous in space and time. Its trailing shoulders remain on the bright side.
function ThroughWall({r, weak, intensity}: {r: number; weak: number; intensity: number}) {
  const distance = DIVIDER - ORIGIN[0];
  const near = Math.acos(cl((distance - 0.1) / r)), far = Math.acos(cl((distance + 0.1) / r));
  const p: V3 = [ORIGIN[0], ORIGIN[1] + 0.054, ORIGIN[2]];
  return <>
    {near === 0 ? <Arc p={p} rot={flat} r={r} width={0.12} alpha={intensity} /> :
      <Arc p={p} rot={flat} angle={Math.PI} span={TAU - 2 * near} r={r} width={0.12}
        alpha={intensity} taper={0.002} steps={176} />}
    <Arc p={p} rot={flat} r={r} width={0.101} span={2 * far}
      alpha={weak * intensity} taper={0.011} />
  </>;
}

function ShelfBands({fx}: {fx: Fx}) {
  const stations: [V3, string, number][] = [
    [[RADIO[0] + 0.115, RADIO[1] + 0.218, RADIO[2] + 0.168], GOLD, fx.dial],
    [[TV[0], TV[1] + 0.578, TV[2]], LILAC, fx.tv],
    [[GPS[0], GPS[1] + 0.219, GPS[2] + 0.049], CORAL, fx.pin],
  ];
  return <>
    <Rings p={ORIGIN} phase={fx.lf / 65} count={3} min={0.17} max={1.356}
      angle={0.75} span={2.25} width={0.048} alpha={fx.field} />
    {stations.map(([p, col, on], i) => on > 0 && <group key={i}>
      <Rings p={[p[0], p[1], p[2] - 0.225]} phase={1 - (fx.lf / 83) % 1} count={3}
        min={0.144} max={0.638 + 0.316 * fx.overlap} angle={1.61 + (1 - i) * 0.39}
        span={2.31 + fx.overlap * 0.72} col={col} width={0.036} alpha={on * 0.87} />
      <Trace p={p} width={0.035} col={col} alpha={on * 0.79} at={u =>
        [(i === 2 ? 0.326 : -0.394) * u + 0.054 * Math.sin(12 * u - fx.lf * 0.09) * u, 0.667 * u]} />
    </group>)}
  </>;
}

function Swells({fx}: {fx: Fx}) {
  return <>
    <Rings p={[ORIGIN[0], 1.039, -0.283]} phase={fx.lf / 151} count={5} min={0.124} max={2.404}
      width={0.058} angle={2.22} span={3.18} alpha={0.68 * fx.field} />
    {[-2,-1,0,1,2].map(i => {
      const front = i >= 0;
      const y = front ? 0.688 - 0.058 * i : 0.81 - i * 0.109;
      return <Trace key={i} p={[RESIDENT[0], y, front ? 0.38 + 0.107 * i : -0.31 + i * 0.227]}
        alpha={fx.swell * (i === 0 ? 1 : 0.69)} width={i === 0 ? 0.091 : 0.057}
        col={[LILAC, AQUA, AQUA, '#2dbcff', GOLD][i + 2]} at={u => {
          const x = (front ? 1.89 : 3.49) * u - 1.08;
          return [x, (0.064 + 0.021 * Math.abs(i)) * Math.sin(5.22 * x + 0.083 * fx.lf + i * 0.67)];
        }} />;
    })}
  </>;
}

export function HomeSignals({fx}: {fx: Fx}) {
  const {pass, field, lf} = fx;
  switch (fx.name) {
    case 'gap':
      return <>
        <Arc p={[0.289, 0.979, 3.19]} angle={Math.PI} span={1.93} r={0.066 + 0.77 * pass}
          width={0.018 + 0.012 * pass} alpha={Math.sin(Math.PI * pass)} />
        <Rings p={[ORIGIN[0], ORIGIN[1], -0.225]} count={6} min={0.118} max={1.946}
          width={0.063} phase={lf / 136} alpha={field} />
        <Rings p={[ORIGIN[0], 1.177, 0.053]} rot={[-1.441, 0, 0]} phase={lf / 126}
          count={3} min={0.107} max={1.394} angle={1.25} span={3.67} width={0.068} alpha={0.72 * field} />
      </>;
    case 'radio': case 'light': return <Diagram fx={fx} />;
    case 'blink':
      return <Arc p={[RESIDENT[0] + 1.091, 1.068, -0.164]} angle={Math.PI} span={1.78}
        width={0.044} r={0.547 + 1.126 * pass} alpha={field} />;
    case 'sun':
      return <>
        <Sun fx={fx} />
        <Rings p={[ORIGIN[0], ORIGIN[1], -0.176]} phase={lf / 71} count={3}
          min={0.181} max={0.69} width={0.032} alpha={field * (1 - fx.sun * 0.86)} />
      </>;
    case 'ripples': return <Pond fx={fx} />;
    case 'wall':
      return <>
        <ThroughWall r={fx.radius} weak={fx.weak} intensity={1} />
        <ThroughWall r={fx.radius - 0.87} weak={fx.weak} intensity={0.65} />
      </>;
    case 'faint':
      return <>{[0, 1].map(i => <Arc key={i} p={[3.024 + pass * 2.04 - i * 0.267, 1.09, -0.182]}
        r={0.812} angle={0} span={1.75} width={0.049} alpha={fx.weak * (i ? 0.61 : 1)} />)}</>;
    case 'torch':
      return <group position={[PHONE[0], PHONE[1] + PHONE_TOP, PHONE[2]]}>
        <Spark p={[0, 0.016, 0.005]} r={fx.point * 0.048} />
        <Glow p={[0, 0.054, 0.014]} size={[0.377, 0.486, 1]} col={GOLD} alpha={fx.torch} />
        <Rings p={[0, 0, 0]} col={GOLD} count={4} min={0.042} max={0.049 + 0.451 * fx.torch}
          width={0.027} angle={Math.PI / 2} span={1.22} phase={lf / 71} alpha={fx.torch} />
      </group>;
    case 'signals': return <ShelfBands fx={fx} />;
    case 'sea': return <Swells fx={fx} />;
    default: return null;
  }
}
