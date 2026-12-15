import React, {useMemo} from 'react';
import * as THREE from 'three';
import {texture} from './atlas';
import {Ball, Drum, Rod, Solid} from './models';
import {BRASS, DESK, GLOBE, GOLD, INK, R, STAR, TILT, Y, cradle} from './layout';
import {Earth, Moon, Sun} from './planets';
import {MeasuringSlide, SeasonDial} from './instruments';
import type {Surfaces} from './surfaces';
import type {Fx} from './stage';

type Props = {fx: Fx; d: Surfaces};
const ivory = '#fff4bd', bronze = '#91401d';

function Bench() {
  const backdrop = useMemo(() => texture(1024, 512, g => {
    const wall = g.createRadialGradient(512, 282, 5, 512, 282, 310);
    wall.addColorStop(0, '#427784'); wall.addColorStop(0.55, '#25405c'); wall.addColorStop(1, '#171f38');
    g.fillStyle = wall; g.fillRect(0, 0, 1024, 512);
  }), []);
  return <group name="study">
    <mesh position={[0, 1.82, -3.46]}>
      <planeGeometry args={[24, 12]} />
      <meshBasicMaterial map={backdrop} fog={false} />
    </mesh>
    <Solid p={[0, -0.143, 0]} s={[38, 0.286, 34]} col="#242039" lit={false} />
    <Solid p={[0, DESK - 0.063, 0.16]} s={[3.52, 0.126, 2.08]} col="#a35b38" />
    <Solid p={[0, 0.354, 0.16]} s={[3.35, 0.071, 1.986]} col="#5a3035" />
    {[-1, 1].map(i => [-1, 1].map(j => <Solid key={i + ':' + j}
      p={[1.52 * i, 0.182, 0.16 + j * 0.859]} s={[0.153, 0.349, 0.152]} col="#773a26" />))}
    <Drum p={[0, 0.529, 0.14]} s={[1.296, 0.016, 0.96]} col="#513338" />
    <Drum p={[0, 0.546, 0.14]} s={[1.243, 0.014, 0.903]} col="#264356" />
    <Drum p={[0, 0.587, 0]} s={[0.562, 0.055, 0.486]} col={bronze} />
    <Drum p={[0, 0.625, 0]} s={[0.536, 0.034, 0.456]} col={BRASS} />
    <Drum p={[0, 0.656, 0]} s={[0.46, 0.027, 0.398]} col="#b45c24" />
    <Drum p={[0, 0.683, 0]} s={[0.411, 0.023, 0.35]} col={BRASS} />
  </group>;
}

function Holder({fx, d}: Props) {
  const [x, y, z] = cradle(fx.angle);
  const pitch = fx.name === 'pull' || fx.name === 'solar' ? -0.66 : 0;
  return <group name="lunar arm">
    <Rod a={[0, 0.729, 0]} b={[x, 0.729, z]} r={0.026} col={GOLD} />
    <Ball p={[x, 0.729, z]} s={0.055} col={BRASS} />
    <Rod a={[x, 0.734, z]} b={[x, y - 0.155 * Math.cos(pitch), z - 0.155 * Math.sin(pitch)]} r={0.022} col={BRASS} />
    <group position={[x, y, z]} rotation={[pitch, 0, 0]} name="brass sight ring">
      <mesh>
        <torusGeometry args={[0.161, 0.021, 12, 72]} />
        <meshBasicMaterial color={bronze} />
      </mesh>
      <mesh position={[0, 0, 0.012]}>
        <torusGeometry args={[0.161, 0.015, 12, 72]} />
        <meshBasicMaterial color={BRASS} />
      </mesh>
      {[-1, 1].map(i => <Ball key={i} p={[0, i * 0.143, 0]} s={[0.023, 0.025, 0.023]} col={GOLD} />)}
    </group>
    {fx.mounted && <Moon p={[x, y, z]} d={d} r={0.129} />}
  </group>;
}

// The water layer stays in the orbital plane, independent of the spinning globe.
// Enlarging only x produces two opposed bulges with the same centre.
function Tides({fx, d}: Props) {
  const a = 0.374 + fx.bulge;
  return <group name="tidal band">
    <Drum p={GLOBE} s={[a, 0.039, 0.368]} col="#122f57" lit={false} />
    <Drum p={[0, Y + 0.024, 0]} s={[a - 0.009, 0.015, 0.36]} col="#9bfafa" lit={false} />
    <Drum p={[0, Y + 0.036, 0]} s={[a - 0.024, 0.014, 0.349]} col="#129ce8" lit={false} />
    {[-1, 1].map(i => <Ball key={i} p={[i * (0.34 + fx.bulge * 0.52), Y + 0.05, 0]}
      s={[0.009 + 0.32 * fx.bulge, 0.009, 0.017]} col="#bcf8ff" lit={false} />)}
    {fx.name === 'solar' && <>
      <Rod a={[0, 0.729, 0]} b={[0.792, 0.729, 0]} r={0.026} col={GOLD} />
      <Ball p={[0.792, 0.729, 0]} s={0.055} col={BRASS} />
      <Drum p={[0.792, 0.884, 0]} s={[0.025, 0.309, 0.025]} col={BRASS} />
      <group position={[0.792, Y, 0]} rotation={[-0.77, 0, 0]}>
        <Sun p={[0, 0, 0]} r={0.198} d={d} phase={fx.lf * 0.004} />
      </group>
    </>}
  </group>;
}

// The sight mark belongs to the stand. It must never turn with the spindle.
function Protractor({fx}: {fx: Fx}) {
  const scale = new THREE.Color('#a95120').lerp(new THREE.Color('#ffed76'), fx.mark);
  return <group position={GLOBE} name="fixed gauge">
    <Rod a={[0.557, -0.667, -0.092]} b={[0.557, 0.148, -0.092]} r={0.017} col={GOLD} />
    <mesh position={[0, 0, -0.064]}>
      <ringGeometry args={[0.524, 0.639, 80, 1, 0.19, 1.699]} />
      <meshBasicMaterial color={INK} />
    </mesh>
    <mesh position={[0, 0, -0.05]}>
      <ringGeometry args={[0.535, 0.627, 80, 1, 0.205, 1.667]} />
      <meshBasicMaterial color="#ffe49b" />
    </mesh>
    {Array.from({length: 19}, (_, i) => {
      const a = (i - 3) * Math.PI / 36;
      if (Math.abs(a - TILT) < 0.06) return null;
      return <group key={i} rotation={[0, 0, -a]}>
        <Solid p={[0, 0.589, -0.035]} s={[0.009, i % 3 ? 0.034 : 0.058, 0.01]} col="#6e3726" lit={false} />
      </group>;
    })}
    <group rotation={[0, 0, -TILT]}>
      <Solid p={[0, 0.575, -0.023]} s={[0.04, 0.116, 0.016]} col="#b83720" lit={false} />
      <mesh position={[0, 0.578, -0.004]} scale={[0.017, 0.082, 0.013]}>
        <boxGeometry /><meshBasicMaterial color={scale} />
      </mesh>
    </group>
    {[0.355, 0.411, 0.467, 0.523, 0.579, 0.635, 0.691].map(y =>
      <Solid key={y} p={[0, y, 0.012]} s={[0.011, 0.035, 0.012]} col={ivory} lit={false} />)}
    {fx.sweep > 0 && <mesh position={[0, 0, -0.008]}>
      <ringGeometry args={[0.466, 0.492, 48, 1, Math.PI / 2 - fx.tilt, fx.tilt - TILT]} />
      <meshBasicMaterial color="#ffc866" transparent opacity={0.62} depthWrite={false} />
    </mesh>}
  </group>;
}

function Globe({d, fx}: Props) {
  const tidal = fx.name === 'pull' || fx.name === 'solar';
  const axial = ['lean', 'steady', 'ages'].includes(fx.name);
  return <>
    <Drum p={[0, 0.741, 0]} s={[0.105, 0.087, 0.105]} col={GOLD} />
    <Drum p={[0, 0.929, 0]} s={[0.043, 0.294, 0.043]} col={BRASS} />
    {fx.name !== 'lean' && <Holder d={d} fx={fx} />}
    {tidal && <Tides d={d} fx={fx} />}
    {axial && <Protractor fx={fx} />}
    <group position={GLOBE} rotation={[0, 0, -fx.tilt]} name="inclined spindle">
      <Earth p={[0, 0, 0]} r={R} d={d} turn={fx.turn} />
      {axial && <>
        <Drum p={[0, 0, 0]} s={[0.019, 0.963, 0.019]} col={GOLD} />
        {[-1, 1].map(i => <group key={i} position={[0, i * 0.476, 0]}>
          <Ball p={[0, 0, 0]} s={0.049} col={STAR} lit={false} />
          <Ball p={[-0.014, 0.018, 0.039]} s={0.015} col={ivory} lit={false} />
        </group>)}
      </>}
    </group>
  </>;
}

export function Table(props: Props) {
  const {fx} = props;
  return <group name="Earth–Moon model">
    <Bench />
    {fx.name === 'distance' ? <MeasuringSlide {...props} /> : <Globe {...props} />}
    {fx.name === 'seasons' && <SeasonDial fx={fx} />}
  </group>;
}
