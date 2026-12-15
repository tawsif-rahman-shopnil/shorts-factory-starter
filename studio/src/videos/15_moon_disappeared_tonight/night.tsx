import React, {useMemo} from 'react';
import * as THREE from 'three';
import {UNITS, TOWERS, unitH} from '../../engine/kits/downtown/townData';
import type {V3} from '../../engine/core/clock';
import {texture} from './atlas';
import {INK, LUNA, ORB, LUNAR_RADIUS, TRIANGLE, TANK, PHOTO, ROOF, TILT} from './layout';
import {Solid, Drum, Spark, TAU} from './models';
import {Earth, Moon} from './planets';
import type {Surfaces} from './surfaces';
import type {Fx} from './stage';

type Props = {d: Surfaces; fx: Fx; f: number};
const mix = (day: string, k: number) => new THREE.Color('#252d55').lerp(new THREE.Color(day), k);

// Both halves of the match cut use the same star coordinates relative to the disc.
function NightSky({d, fx, f}: Props) {
  const p = fx.room === 'roof' ? LUNA : ORB;
  return <group position={p} name="three guide stars">
    <mesh position={[0, 0, -35]}>
      <planeGeometry args={[92, 92]} />
      <meshBasicMaterial map={d.stars} fog={false} />
    </mesh>
    {TRIANGLE.map((star, i) => <Spark key={i} p={star}
      r={0.082 + 0.012 * Math.sin(f * 0.089 + i * 2)} col={i === 1 ? '#a8edff' : '#fff5ae'} />)}
    <Moon p={[0, 0, 0]} r={LUNAR_RADIUS} d={d} light={fx.moon} />
  </group>;
}

export function Orbit(props: Props) {
  return <>
    <NightSky {...props} />
    <group position={[ORB[0] + 0.52, ORB[1] - 4.03, 0]} rotation={[0, 0, -TILT]}>
      <Earth p={[0, 0, 0]} r={1.68} d={props.d} turn={props.fx.turn} />
    </group>
  </>;
}

// Keep the upper storeys of the kit block. Its signs and traffic are below this roof.
const row = UNITS.filter(u => u.side === -1).map(u => ({
  x: ROOF + ((u.x0 + u.x1) / 2 - 2) * 0.34, w: (u.x1 - u.x0) * 0.34,
  h: 0.945 + (unitH(u) - 12.1) * 0.067, lit: u.sign === 'BOOKS',
}));
function Skyline() {
  return <group name="downtown upper windows">
    {TOWERS.map(([x0, x1, , , h], i) =>
      <Solid key={i} p={[ROOF + (x0 + x1) * 0.108, h * 0.035 - 2, -10.46 - i * 0.31]}
        s={[(x1 - x0) * 0.19, 4, 2]} col="#343867" lit={false} />)}
    {row.map(({x, w, h, lit}, i) => <group key={i} position={[x, h, -4.2]}>
      <Solid p={[0, -2.5, -1]} s={[w - 0.015, 5, 2]} col={i % 2 ? '#243255' : '#292749'} lit={false} />
      <Solid p={[0, 0.043, -0.032]} s={[w - 0.008, 0.073, 0.242]} col="#485589" lit={false} />
      {[-1, 0, 1].map(j => <group key={j} position={[w * j * 0.294, -0.421, 0]}>
        <Solid p={[0, 0, 0.04]} s={[0.39, 0.556, 0.068]} col="#151b39" lit={false} />
        <Solid p={[0, 0, 0.09]} s={[0.315, 0.479, 0.016]}
          col={lit && j === 1 ? '#ffbb54' : '#384674'} lit={false} />
        <Solid p={[0, 0.065, 0.111]} s={[0.342, 0.029, 0.018]} col="#161d3b" lit={false} />
        <Solid p={[0, 0, 0.134]} s={[0.022, 0.492, 0.016]} col="#1f213e" lit={false} />
      </group>)}
    </group>)}
  </group>;
}

const cone = new THREE.ConeGeometry(0.495, 0.299, 40);
const glint = new THREE.CylinderGeometry(0.445, 0.445, 0.873, 40, 1, true, 0.55, 0.32);
const longShadow = new THREE.Shape();
longShadow.moveTo(-0.267, 0.32);
longShadow.lineTo(0.34, 0.3);
longShadow.lineTo(0.102, -2.33);
longShadow.lineTo(-0.406, -2.93);
longShadow.lineTo(-0.828, -2.4);
longShadow.closePath();

function WaterTank({silver}: {silver: number}) {
  return <group position={TANK} name="rooftop tank">
    <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <shapeGeometry args={[longShadow]} />
      <meshBasicMaterial color="#191f47" transparent opacity={0.84 * silver} depthWrite={false} />
    </mesh>
    {[-1, 1].map(i => <group key={i}>
      {[-1, 1].map(j => <Solid key={j} p={[i * 0.265, 0.298, j * 0.26]}
        s={[0.069, 0.577, 0.07]} rot={[0, 0, i * 0.101]} col="#191e3c" lit={false} />)}
      <Solid p={[0, 0.304, 0.205 + 0.029 * i]} s={[0.674, 0.04, 0.046]} rot={[0, 0, i * 0.73]} col="#151932" lit={false} />
    </group>)}
    <mesh position={[0, 1.002, 0]}>
      <cylinderGeometry args={[0.431, 0.431, 0.894, 40]} />
      <meshBasicMaterial color={mix('#728fbe', silver)} />
    </mesh>
    <mesh geometry={glint} position={[0, 1.002, 0]}>
      <meshBasicMaterial color={mix('#c3e6ff', silver)} />
    </mesh>
    {[0.572, 0.826, 1.239, 1.438].map((y, i) =>
      <Drum key={i} p={[0, y, 0]} s={[0.461, i === 0 ? 0.099 : 0.045, 0.461]} col="#161b3f" lit={false} />)}
    <mesh geometry={cone} position={[0, 1.61, 0]}>
      <meshBasicMaterial color={mix('#54668e', silver)} />
    </mesh>
    <mesh position={[0, 1.464, 0]}>
      <cylinderGeometry args={[0.493, 0.506, 0.038, 40]} />
      <meshBasicMaterial color={mix('#ceeeff', silver)} />
    </mesh>
  </group>;
}

// A physical print on the parapet. Paint the same legs, bands and cone inside its border.
function print(d: Surfaces) {
  return texture(768, 960, g => {
    g.fillStyle = '#fff6de'; g.fillRect(0, 0, 768, 960);
    g.save();
    g.beginPath(); g.rect(49, 46, 670, 814); g.clip();
    g.drawImage(d.stars.image, 606, 623, 731, 892, 49, 46, 670, 814);
    g.save(); g.beginPath(); g.arc(510, 252, 135, 0, TAU); g.clip();
    g.drawImage(d.moon.image, 94, 114, 822, 802, 375, 117, 270, 270);
    g.restore();
    g.fillStyle = '#2e375e'; g.fillRect(0, 693, 768, 230);
    for (let i = 0; i < 7; i++) {
      const y = 696 - (i * 43) % 119;
      g.fillRect(i * 117, y, 114, 160);
      g.fillStyle = i === 5 ? '#ffa537' : '#4c5b8d';
      g.fillRect(i * 117 + 17, y + 27, 29, 43);
      g.fillStyle = '#2e375e';
    }
    g.fillStyle = '#839bce'; g.fillRect(0, 794, 768, 110);
    g.strokeStyle = '#161a35'; g.lineWidth = 19;
    for (const sign of [-1, 1]) {
      g.beginPath(); g.moveTo(305 + sign * 71, 639); g.lineTo(305 + sign * 88, 813); g.stroke();
      g.lineWidth = 10; g.lineTo(305 - sign * 71, 658); g.stroke(); g.lineWidth = 19;
    }
    g.fillStyle = '#697eb0'; g.fillRect(170, 402, 270, 267); g.strokeRect(170, 402, 270, 267);
    g.fillStyle = '#bddafa'; g.fillRect(380, 399, 36, 260);
    g.fillStyle = '#1b203d';
    for (const y of [414, 462, 589, 657]) g.fillRect(159, y, 295, 15);
    g.beginPath(); g.moveTo(145, 403); g.lineTo(305, 311); g.lineTo(463, 403); g.closePath();
    g.fillStyle = '#475a85'; g.fill(); g.lineWidth = 11; g.stroke();
    g.fillStyle = '#dbf4ff'; g.fillRect(151, 399, 309, 11);
    g.restore();
  });
}

function Photo({d}: {d: Surfaces}) {
  const picture = useMemo(() => print(d), [d]);
  return <group position={PHOTO} name="full moon photograph">
    <Solid p={[0, 0, 0]} s={[0.662, 0.832, 0.096]} col="#693e31" lit={false} />
    <mesh position={[0, 0, 0.057]}>
      <planeGeometry args={[0.631, 0.795]} />
      <meshBasicMaterial map={picture} />
    </mesh>
  </group>;
}
function Parapet({p, w}: {p: V3; w: number}) {
  return <group position={p}>
    <Solid p={[0, 0.201, 0]} s={[w, 0.39, 0.275]} col="#3e4872" lit={false} />
    <Solid p={[0, 0.427, 0]} s={[w + 0.054, 0.072, 0.32]} col="#828db0" lit={false} />
  </group>;
}

export function Roof(props: Props) {
  const {d, fx} = props;
  return <>
    <NightSky {...props} />
    <Skyline />
    <mesh position={[ROOF, -0.65, 3.3]}>
      <boxGeometry args={[24, 1.3, 12]} />
      <meshBasicMaterial color={mix('#91a7d1', fx.silver)} />
    </mesh>
    <WaterTank silver={fx.silver} />
    <Parapet p={[ROOF + 3.255, 0, -0.34]} w={7.49} />
    <Parapet p={[ROOF - 4.765, 0, 0.65]} w={4.47} />
    <Photo d={d} />
  </>;
}
