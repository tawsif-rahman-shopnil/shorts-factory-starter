import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {particle, puffEnv} from '../../engine/look/particles';
import {Y, R, ARC_Y, WATCH, STAR, FOAM, INK, EYE} from './layout';
import {Ball, Drum, Solid, Stopwatch, House, Tree, TAU, flat, slab} from './models';
import type {Fx} from './stage';
import type {Surfaces} from './surfaces';
import {Breaker} from './coast';

const planet = new THREE.SphereGeometry(R, 96, 64);
const scaleRing = new THREE.TorusGeometry(R + 0.095, 0.056, 10, 128);
const gauge = new THREE.TorusGeometry(R + 0.09, 0.035, 8, 128);
const pointer = slab([[-0.17, -0.14], [0.17, -0.14], [0, 0.16]], 0.074, 0.012);
const base = new THREE.CylinderGeometry(1, 0.65, 1, 48);
const pinHead = new THREE.SphereGeometry(0.185, 24, 16);

function PolarPins({height}: {height: number}) {
  return <group name="axis">
    {[-1, 1].map(sign => <group key={sign} position={[0, sign * R, 0]} scale={[1, height, 1]}>
      <Drum p={[0, 0.088 * sign, 0]} s={[0.21, 0.178, 0.21]} col={INK} />
      <Drum p={[0, 0.44 * sign, 0]} s={[0.086, 0.61, 0.086]} col={STAR} />
      <Solid p={[0, 0.79 * sign, 0]} geo={pinHead} col={STAR} />
    </group>)}
  </group>;
}
function Equator({amount, ruler}: {amount: number; ruler: boolean}) {
  if (amount <= 0) return null;
  return <group name="fixed scale">
    <group scale={[1, Math.max(0.001, amount), 1]}>
      <Solid geo={scaleRing} p={[0, 0, 0]} rot={flat} col={STAR} lit={false} />
    </group>
    {ruler && <>
      <Solid geo={gauge} p={[0, -0.45, 0]} rot={flat} col="#ffe1a0" lit={false} />
      {Array.from({length: 56}, (_, i) => {
        const major = i % 4 === 0;
        return <group key={i} rotation={[0, i * TAU / 56, 0]}>
          <Solid p={[0, -0.32, R + 0.11]} s={[major ? 0.053 : 0.027, major ? 0.31 : 0.16, 0.045]} col={major ? STAR : '#fff0b4'} lit={false} />
        </group>;
      })}
    </>}
  </group>;
}
function IndexMark() {
  return <group position={[0, -0.69, R + 0.43]} name="fixed pointer">
    <Solid geo={pointer} p={[0, 0, 0]} s={1.27} col={INK} lit={false} />
    <Solid geo={pointer} p={[0, 0.002, 0.07]} col="#ff7139" lit={false} />
  </group>;
}
function EquatorialHouse({angle, street}: {angle: number; street: boolean}) {
  return <group rotation={[0, angle, 0]}>
    <group position={[0, 0.04, R + 0.29]} name="home on the equator">
      <Solid geo={base} p={[0, -0.052, 0]} s={[street ? 1.41 : 0.86, 0.16, 0.614]} col="#4c8265" />
      <Drum p={[0, 0.045, 0]} s={[street ? 1.43 : 0.88, 0.068, 0.632]} col="#a2c957" />
      <group position={[0, 0.086, 0]} scale={0.495}><House /></group>
      {street && <>
        <group position={[-0.963, 0.086, 0.032]} scale={0.306}><Tree /></group>
        <Solid p={[0, 0.092, 0.45]} s={[1.58, 0.011, 0.116]} col="#f6d2a0" />
      </>}
    </group>
  </group>;
}
function VioletRim({progress}: {progress: number}) {
  return progress > 0 ? <mesh rotation={[0, 0, Math.PI / 2 - TAU * progress]}>
    <torusGeometry args={[R + 0.29, 0.066, 10, 112, TAU * progress]} />
    <meshBasicMaterial color="#b88dff" fog={false} />
  </mesh> : null;
}

// The street is an enlarged section at the top of the planet. The cast and table are staged
// at their normal kit size so the opening can travel all the way out without a model swap.
function StreetArc({fx}: {fx: Fx}) {
  return <group position={[fx.street, 0, 0]} name="equatorial street">
    <Solid geo={base} p={[0, -0.363, -0.12]} s={[2.275, 0.524, 1.225]} col="#356b5a" />
    <Drum p={[0, -0.063, -0.12]} s={[2.293, 0.114, 1.231]} col="#9ac157" />
    <Solid p={[0, -0.036, 0.025]} s={[2.26, 0.072, 1.06]} col="#e9cca1" />
    <group position={[1.423, 0.002, -0.51]} scale={0.468}><House /></group>
    <group position={[-1.523, 0.003, -0.49]} scale={0.503}><Tree /></group>
  </group>;
}

function Tangent({progress}: {progress: number}) {
  return <group position={[0, R + 0.055, 0]}>
    <Drum p={[0, 0, 0]} s={[0.89, 0.13, 0.6]} col="#6dad54" />
    <group position={[0, 0.072, 0]} scale={0.567}><House /></group>
    {Array.from({length: 11}, (_, i) => {
      const k = THREE.MathUtils.smoothstep(11 * progress - i, 0, 1);
      return k > 0 && <Ball key={i} p={[0.84 + 0.258 * i, 0.072, 0.16]} s={0.068 * k} col={STAR} lit={false} />;
    })}
    {progress > 0.87 && <Solid geo={pointer} p={[3.778, 0.072, 0.16]} rot={[0, 0, -Math.PI / 2]}
      col={STAR} s={THREE.MathUtils.smoothstep(progress, 0.87, 1)} lit={false} />}
  </group>;
}

const stream = particle('earth.jet', u => puffEnv(u));
const streak = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(
  Array.from({length: 14}, (_, i) => {
    const a = i * 0.075 - 0.5;
    return new THREE.Vector3(3.77 * Math.sin(a), Math.sin(i * 0.25) * 0.046, 3.77 * Math.cos(a));
  })), 24, 0.029, 6);
function Spiral({fx}: {fx: Fx}) {
  return <group name="ocean comparison">
    <group position={[EYE[0], EYE[1] - Y, EYE[2]]} rotation={[-0.14, -0.19, fx.cyclone]}>
      {Array.from({length: 3}, (_, arm) => <group key={arm} rotation={[0, 0, arm * TAU / 3]}>
        {Array.from({length: 18}, (_, i) => {
          const t = i / 17, a = -3.42 * t, r = 0.153 + t ** 1.74 * 0.69;
          const width = 0.046 + 0.097 * (1 - t) ** 0.8;
          return <Ball key={i} p={[r * Math.cos(a), r * Math.sin(a), 0.127 - r * r * 0.139]}
            rot={[0, 0, a]} s={[width * 0.69, width * (0.85 + 1.6 * t), width * 0.76]}
            col={arm === 2 ? '#d4e8f1' : FOAM} />;
        })}
      </group>)}
    </group>
    {fx.air > 0 && Array.from({length: 13}, (_, i) => {
      const u = (fx.lf / (34 + 3 * (i % 4)) + i * 0.423) % 1;
      const y = 0.9 + i * 0.128, lat = Math.asin(y / 3.77);
      const k = stream(u) * fx.air;
      const radius = Math.cos(lat);
      return <group key={i} rotation={[0, -1.95 + 3.9 * u, 0]}>
        <Solid geo={streak} p={[0, y, 3.77 * radius * (1 - k)]} s={[radius * k, (0.74 + 0.7 * (i % 3)) * k, radius * k]}
          col={i % 4 ? '#c4faff' : '#ffe488'} lit={false} />
      </group>;
    })}
  </group>;
}

export function Globe({fx, d}: {fx: Fx; d: Surfaces}) {
  const atlas = useMemo(() => lookToon({map: d.world, fog: false}), [d]);
  const {name, turn} = fx;
  const arc = name === 'hook' || name === 'reply';
  const stopped = name === 'tangent' || name === 'tick';
  const meridian = name === 'storm' ? 2.89 : turn;
  return <>
    {/* World-fixed backdrop, with extra margin for the arc past the ruler. */}
    <mesh position={[0, 6, -59]}>
      <planeGeometry args={[228, 165]} />
      <meshBasicMaterial map={d.stars} fog={false} />
    </mesh>
    <group position={[0, arc ? ARC_Y : Y, 0]} name="Earth">
      <group rotation={[0, 0, arc ? -turn : 0]}>
        <mesh geometry={planet} material={atlas} rotation={arc || stopped ? [Math.PI / 2, 0.35, 0] : [0, meridian, 0]} receiveShadow dispose={null} />
      </group>
      <mesh geometry={planet} scale={1.019}>
        <meshBasicMaterial side={THREE.BackSide} color="#63d9eb" fog={false} />
      </mesh>
      {fx.pins > 0 && <PolarPins height={fx.pins} />}
      <Equator amount={fx.belt} ruler={name === 'speed'} />
      {['axis', 'speed', 'imagine', 'relief'].includes(name) && <EquatorialHouse angle={turn} street={name === 'relief'} />}
      {['speed', 'imagine', 'relief'].includes(name) && <IndexMark />}
      {name === 'tangent' && <Tangent progress={fx.line} />}
      {name === 'storm' && <Spiral fx={fx} />}
      {name === 'tick' && <>
        <group position={[-1.36 + fx.debris * 0.53, R + 0.24 + fx.debris * 0.17, 0.23]}
          rotation={[0, 0, -0.19 - fx.debris * 0.39]} scale={0.5}><House /></group>
        <group position={[1.1, R - 0.49, 0.24]} scale={0.37}>
          <Breaker rise={0.87} f={fx.lf} />
        </group>
      </>}
      <VioletRim progress={fx.rim} />
    </group>
    {arc && <StreetArc fx={fx} />}
    {(name === 'imagine' || name === 'tick') && <group position={WATCH}><Stopwatch tick={fx.tick} /></group>}
  </>;
}
