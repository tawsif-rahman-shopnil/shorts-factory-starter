import React from 'react';
import {ease, type V3} from '../../engine/core/clock';
import {EARTH, MOON, STAR, SUN, Y} from './layout';
import {LightPoint, Line, Spark} from './models';
import {Sun, Earth, Moon} from './planets';
import {Release, Years} from './orbits';
import {Stopwatch} from './watch';
import {photon, type Fx} from './stage';
import type {Surfaces} from './surfaces';

type Props = {fx: Fx; d: Surfaces};

function Journey({fx, d}: Props) {
  const replay = fx.name === 'flight';
  const p = photon(fx.travel);
  const arrival = ease((fx.travel - 0.97) / 0.03);
  return <>
    <Sun p={SUN} r={1.135} amount={fx.sun} phase={fx.lf * 0.006} d={d} />
    <Earth p={EARTH} r={0.947} d={d} turn={fx.turn} />
    {replay && <>
      <Line a={photon(0)} b={p} width={0.027} col="#dd994d" />
      <Stopwatch p={[p[0], Y + 2.34, 0.58]} sweep={fx.sweep} scale={0.735} d={d} />
    </>}
    <LightPoint p={p} r={0.124 - arrival * 0.031} angle={-0.133} tail={1 - arrival} />
    {arrival > 0 && <Spark p={[p[0], p[1], p[2] + 0.14]} r={0.24 * arrival} />}
    {fx.next > 0 && <LightPoint p={photon(0.35 * fx.next)} r={0.124 * ease(fx.next * 5)} angle={-0.133} />}
  </>;
}

function Ray({from, to, t, strength, pale = false}: {
  from: V3; to: V3; t: number; strength: number; pale?: boolean;
}) {
  const dx = to[0] - from[0], dy = to[1] - from[1];
  const tip: V3 = [from[0] + t * dx, from[1] + t * dy, from[2]];
  const head = ease(9 * t) * (1 - ease((t - 0.9) * 10));
  return <>
    <Line a={from} b={tip} col={pale ? '#bbedff' : STAR} width={strength * 0.058} />
    <LightPoint p={[tip[0], tip[1], tip[2] + 0.105]} r={0.126 * head} angle={Math.atan2(dy, dx)} pale={pale} />
  </>;
}

function Reflection({fx, d}: Props) {
  const bounce: V3 = [0.67, Y, 0.78];
  const light = ease((fx.incident - 0.85) / 0.15) * fx.rays;
  return <>
    <Sun p={[-1.55, Y + 1.5, 0]} r={0.639} d={d} phase={0.34 * fx.t} amount={fx.sun} />
    <Earth p={[-1.47, Y - 1.48, 0]} r={0.773} turn={fx.turn} d={d} />
    <Moon p={[1.45, Y, 0]} r={0.898} d={d} light={fx.moon} />
    <Ray from={[-1.12, Y + 1.21, 0.78]} to={bounce} t={fx.incident} strength={fx.rays} />
    <Ray from={[bounce[0], Y, 0.82]} to={[-0.926, Y - 1.12, 0.82]} t={fx.reflected} strength={fx.rays} pale />
    {light > 0 && <Spark p={[bounce[0], Y, 0.994]} r={light * (0.29 - 0.13 * fx.reflected)} />}
    {/* A small group at a second depth for parallax as the camera tilts up. */}
    {[[0, 0, 0.31], [-1.21, 0.62, 0.16], [1.32, 1.95, 0.24], [-1.79, 2.4, 0.18],
      [0.54, -0.99, 0.13], [1.88, 0.16, 0.151], [-0.78, -1.57, 0.117]].map(([x, y, r], i) =>
      <Spark key={i} p={[x, Y + 9.45 + y, -3.82]} r={r * (1 + 0.147 * Math.sin(i + fx.lf * 0.126))}
        col={i % 2 ? '#b2dcff' : '#ffebab'} />)}
  </>;
}

export function Space({fx, d}: Props) {
  return <group name="space">
    <mesh position={[0, Y + 1, -44]}>
      <planeGeometry args={[100, 100]} />
      <meshBasicMaterial map={d.stars} fog={false} />
    </mesh>
    {['vanish', 'flight', 'relief'].includes(fx.name) && <Journey fx={fx} d={d} />}
    {fx.name === 'moon' && <Moon p={MOON} r={1.49} d={d} light={fx.moon} />}
    {fx.name === 'reflection' && <Reflection fx={fx} d={d} />}
    {(fx.name === 'pull' || fx.name === 'tangent') && <Release fx={fx} d={d} />}
    {fx.name === 'years' && <Years fx={fx} d={d} />}
  </group>;
}
