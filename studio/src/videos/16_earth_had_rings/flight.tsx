import React from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';
import {Band, Stars, type Surfaces} from './band';
import {BELT, FLIGHT_Y, INK, SEAM, SILVER} from './layout';
import {Ball, Drum, flat, slab, Solid} from './models';
import type {Fx} from './stage';

function lathe(points: [number, number][]) {
  return new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), 32);
}
const fuselage = lathe([[0.102, -0.328], [0.146, -0.224], [0.17, 0.032], [0.15, 0.226]]);
const nose = lathe([[0.151, 0.225], [0.127, 0.311], [0.077, 0.404], [0.019, 0.476], [0, 0.481]]);
const fin = slab([[0.082, -0.239], [0.307, -0.383], [0.304, -0.257], [0.135, -0.036]], 0.047, 0.015);
const plume = lathe([[0, -0.32], [0.066, -0.159], [0.081, -0.054], [0.052, 0]]);

function Rocket({fx}: {fx: Fx}): React.ReactElement {
  const pulse = 0.96 + 0.08 * Math.sin(fx.lf * 0.42);
  return <group position={[fx.flightX, fx.flightY, 0.35]} rotation={[0, 0, fx.pitch - Math.PI / 2]}
    name="uncrewed research rocket">
    <Solid p={[0, 0, 0]} col="#e03636" geo={fuselage} />
    <Solid p={[0, 0, 0]} col="#ff5a38" geo={nose} />
    <Drum p={[0, 0.22, 0]} s={[0.157, 0.061, 0.157]} col={SILVER} />
    {[-1, 1].map(side => <Solid key={side} geo={fin} p={[0, 0, 0]} s={[side, 1, 1]} col="#cc2c36" />)}
    <Drum p={[0, -0.281, 0]} s={[0.136, 0.065, 0.136]} col={SEAM} />
    <Drum p={[0, -0.357, 0]} s={[0.105, 0.094, 0.105]} col="#3c3453" />
    <Drum p={[0, 0.016, 0.16]} s={[0.109, 0.043, 0.109]} rot={flat} col={INK} lit={false} />
    <Drum p={[0, 0.016, 0.188]} s={[0.091, 0.019, 0.091]} rot={flat} col="#fff6d1" lit={false} />
    <Ball p={[0, 0.016, 0.203]} s={[0.072, 0.072, 0.03]} col="#17698a" lit={false} />
    <Ball p={[-0.024, 0.034, 0.232]} s={[0.014, 0.026, 0.009]} col="#b0f4ff" lit={false} />
    <Solid p={[0, -0.4, 0]} geo={plume} s={[1, pulse, 1]} col="#ff852c" lit={false} />
    <Solid p={[0, -0.399, 0.05]} geo={plume} s={[0.62, 0.66 * pulse, 0.52]} col="#ffed77" lit={false} />
  </group>;
}

const stone = new THREE.DodecahedronGeometry(1);
const ice = new THREE.OctahedronGeometry(1);
const sag = (x: number) => -0.014 * (x + 0.95) ** 2;
const edge = (u: number, lane: number, end: number): V3 => {
  const x = -9 + (end + 9) * u - 0.18 * (lane - 0.5) ** 2;
  return [x, sag(x) + 1.52 * (lane - 0.5), -1.07];
};
const near = (u: number, lane: number) => edge(u, lane, 5);
const far = (u: number, lane: number) => edge(u, lane, 1.12);
const rocks = ['#564967', '#746883', '#383648', '#494357'];
const blues = ['#78d7fb', '#b0f5ff', '#85bfe9', '#62bde6'];

// Fixed pieces move through the view once. The full band and every facet sit
// behind the flight path, with the outer edge exposed on the wide shot.
function Debris({fx}: {fx: Fx}) {
  const close = fx.name === 'fragments';
  return <>
    <Band path={close ? near : far} steps={44} light={0.55} />
    {[-1, 1].map(sign => <group key={sign} name={sign > 0 ? 'stone lane' : 'ice lane'}>
      {Array.from({length: 30}, (_, i) => {
        const n = i * 37 + sign * 13;
        const x = (close ? 4.52 : 0.94) - 0.377 * i + 0.053 * Math.cos(n) - fx.drift;
        const y = sag(x) + sign * (0.427 + 0.132 * Math.sin(n * 4));
        const r = 0.083 + 0.123 * Math.sin(n * 1.7) ** 2;
        const phase = n + fx.lf * (0.005 + 0.008 * Math.sin(n * 3));
        return <Solid key={i} p={[x, y, -0.48 + 0.15 * Math.cos(n)]} geo={sign > 0 ? stone : ice}
          col={(sign > 0 ? rocks : blues)[i % 4]} s={[r, 1.32 * r, 0.81 * r]} rot={[phase, n, -1.45 * phase]} />;
      })}
    </group>)}
    {close && <>
      <Solid p={[1.32 - fx.drift, 0.543, -0.135]} geo={stone} s={[0.316, 0.25, 0.221]}
        rot={[fx.t, 0.72, fx.t * 1.96]} col="#514b61" />
      <Solid p={[2.67 - fx.drift, -0.553, -0.132]} geo={ice} s={[0.244, 0.343, 0.211]}
        rot={[-fx.t * 1.4, 0.44, -0.61]} col="#99dcfb" />
    </>}
  </>;
}

export function Flight({d, fx}: {d: Surfaces; fx: Fx}) {
  return <>
    <Stars d={d} p={[BELT, FLIGHT_Y, 0]} />
    <group position={[BELT, FLIGHT_Y, 0]}>
      <Debris fx={fx} />
      <Rocket fx={fx} />
    </group>
  </>;
}
