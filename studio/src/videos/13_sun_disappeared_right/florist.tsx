import React from 'react';
import * as THREE from 'three';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {CLOCK} from '../../engine/kits/downtown/townData';
import type {Tod} from '../../engine/look/look';
import {DIAL, FLORIST, TOWN, X, INK} from './layout';
import {Ball, Drum, flat, Solid, TAU} from './models';
import {Plant, silhouette} from './plant';
import {Thermometer} from './thermometer';
import type {Stage} from './stage';
import type {Surfaces} from './surfaces';

function WindowClock({hours, minutes}: {hours: number; minutes: number}) {
  return <group position={DIAL} name="florist clock">
    <Drum p={[0, 0, -0.094]} s={[0.409, 0.13, 0.409]} rot={flat} col="#17463f" />
    <Drum p={[0, 0, -0.037]} s={[0.377, 0.044, 0.377]} rot={flat} col="#d7a44d" />
    {/* Rebase the kit's pole-mounted dial at the window. Increase the axial
        spacing of the hands without changing the shape of the face. */}
    <group scale={[1, 1, 1.5]}>
      <group position={[-CLOCK[0], -3.42, -CLOCK[2] - 0.145]}>
        <StreetClock hours={hours} />
      </group>
    </group>
    {Array.from({length: 60}, (_, i) => <group key={i} rotation={[0, 0, -TAU * i / 60]}>
      <Solid p={[0, 0.321, 0.026]} s={[i % 5 ? 0.0048 : 0.009, i % 5 ? 0.016 : 0.024, 0.006]}
        col={i <= 8 ? '#d0401f' : INK} lit={false} />
    </group>)}
    <Ball p={[0, 0, 0.034]} s={[0.026, 0.026, 0.016]} col="#c8752a" />
    <mesh geometry={silhouette} position={[-0.21 + minutes * 0.0019, -0.207, 0.059]}
      rotation={[0, 0, 0.74 - 0.002 * minutes]} scale={[0.606, 0.57, 1]}>
      <meshBasicMaterial transparent opacity={0.34} depthWrite={false} color="#362746" />
    </mesh>
  </group>;
}

const hem = new THREE.Shape();
hem.moveTo(-0.5, 0); hem.lineTo(0.5, 0); hem.lineTo(0.5, -0.207);
hem.bezierCurveTo(0.5, -0.403, -0.5, -0.403, -0.5, -0.207);
hem.closePath();
const scallop = new THREE.ShapeGeometry(hem, 16);
const awningWidth = FLORIST.x1 - FLORIST.x0 - 0.5;

// An upward view from just outside the valance. A real lining below the
// kit awning picks up the blue ambient light as the painted day sky goes out.
function Canopy({d, night}: {d: Surfaces; night: number}) {
  const cloth = FLORIST.awn!.map((col, i) => new THREE.Color(col).lerp(
    new THREE.Color(i ? '#466092' : '#1d2d56'), night));
  const width = awningWidth / 16;
  return <group position={[X, 0, 0]} name="awning and sky">
    <mesh position={[0, 44, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <planeGeometry args={[156, 156]} />
      <meshBasicMaterial map={d.stars} fog={false} />
    </mesh>
    {night < 1 && <mesh position={[0, 43, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <planeGeometry args={[156, 114]} />
      <meshBasicMaterial map={d.sky} fog={false} transparent opacity={1 - night} depthWrite={false} />
    </mesh>}
    {Array.from({length: 16}, (_, i) => <group key={i} position={[(i - 7.5) * width, 0, 0]}>
      <mesh position={[0, 2.743, 0.625]} rotation={[-Math.PI / 2 + Math.atan2(0.55, 1.25), 0, 0]}>
        <planeGeometry args={[width, Math.hypot(1.25, 0.55)]} />
        <meshBasicMaterial color={cloth[i % 2].clone().multiplyScalar(0.69)} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={scallop} position={[0, 2.506, 1.284]} scale={[width, 1, 1]}>
        <meshBasicMaterial color={cloth[i % 2]} />
      </mesh>
    </group>)}
    <Solid p={[0, 2.486, 1.303]} s={[awningWidth, 0.026, 0.013]} col="#252038" lit={false} />
  </group>;
}

export function Florist({d, st, tod}: {d: Surfaces; st: Stage; tod: Tod}) {
  const {fx} = st;
  return <group name="street">
    <group position={TOWN} rotation={[0, Math.PI, 0]}><Town tod={tod} /></group>
    {/* Fit flower displays between the existing mullions and the kit glass. */}
    {[-1, 1].map(s => <mesh key={s} position={[X + s * 1.675, 1.697, 0.067]}>
      <planeGeometry args={[1.841, 2.099]} />
      <meshBasicMaterial map={d.glass} color={fx.night ? '#455481' : '#fffbdd'} />
    </mesh>)}
    <WindowClock hours={st.clock} minutes={fx.minutes} />
    <Thermometer fx={fx} />
    <Plant fx={fx} />
    {fx.name === 'dark' && <Canopy d={d} night={fx.night} />}
  </group>;
}
