import React from 'react';
import {texture} from './atlas';
import {DESK, PAPER, SEAM} from './layout';
import {Ball, Drum, Rod, Solid} from './models';
import {Sketch} from './sketch';
import type {Fx} from './stage';

// Keep the workbench and the cool wall of the Moon study. The notebook replaces the orrery.
function Bench() {
  const backdrop = React.useMemo(() => texture(1024, 512, g => {
    const wall = g.createRadialGradient(512, 282, 5, 512, 282, 310);
    wall.addColorStop(0, '#427784'); wall.addColorStop(0.55, '#25405c'); wall.addColorStop(1, '#171f38');
    g.fillStyle = wall; g.fillRect(0, 0, 1024, 512);
  }), []);
  return <>
    <mesh position={[0, 1.82, -3.46]}>
      <planeGeometry args={[24, 12]} />
      <meshBasicMaterial map={backdrop} fog={false} />
    </mesh>
    <Solid p={[0, -0.143, 0]} s={[38, 0.286, 34]} col="#242039" lit={false} />
    <Solid p={[0, DESK - 0.063, 0.16]} s={[3.52, 0.126, 2.08]} col="#a35b38" />
    <Solid p={[0, 0.416, 0.16]} s={[3.35, 0.071, 1.986]} col="#5a3035" />
    {[-1, 1].map(i => [-1, 1].map(j => <Solid key={i + ':' + j}
      p={[1.52 * i, 0.211, 0.16 + j * 0.859]} s={[0.153, 0.409, 0.152]} col="#773a26" />))}
    <Solid p={[0, DESK + 0.019, 0.16]} s={[2.79, 0.022, 1.816]} col="#254050" />
    <Solid p={[0, 0.61, PAPER[2]]} s={[1.641, 0.026, 1.054]} col="#813921" />
    {[-1, 1].map(side => <Solid key={side} p={[0.402 * side, 0.641, PAPER[2]]}
      s={[0.791, 0.033, 0.996]} col="#dfbd85" />)}
    <group position={[0.952, 0.621, 0.061]} rotation={[Math.PI / 2, 0, -0.199]} name="pencil">
      <Drum p={[0, 0, 0]} s={[0.024, 0.534, 0.024]} col={SEAM} />
      <Drum p={[0, 0.258, 0]} s={[0.026, 0.064, 0.026]} col="#da6543" />
      <mesh position={[0, -0.302, 0]} rotation={[0, 0, Math.PI]}>
        <coneGeometry args={[0.024, 0.083, 12]} /><meshBasicMaterial color="#edb678" />
      </mesh>
      <Ball p={[0, -0.339, 0]} s={[0.008, 0.014, 0.008]} col="#2f2638" />
    </group>
    <Solid p={[-0.98, 1.404, -3.13]} s={[3.51, 0.09, 0.56]} col="#885442" />
    {Array.from({length: 15}, (_, i) => {
      const h = 0.346 + 0.047 * ((i * 7) % 5);
      return <Solid key={i} p={[-2.49 + i * 0.203, 1.457 + h / 2, -3.116]}
        s={[0.184, h, 0.338]} col={['#21455a', '#a54d32', '#ba8647', '#276d72'][i % 4]} />;
    })}
    <group position={[1.215, 0.598, -0.494]} name="reading lamp">
      <Drum p={[0, 0.027, 0]} s={[0.238, 0.051, 0.238]} col="#213e49" />
      <Rod a={[0, 0.041, 0]} b={[0, 0.854, 0]} r={0.024} col="#b67531" />
      <Rod a={[0, 0.807, 0]} b={[-0.266, 1.15, 0]} r={0.022} col="#b67531" />
      <mesh position={[-0.296, 1.05, 0]}>
        <cylinderGeometry args={[0.129, 0.297, 0.305, 28]} />
        <meshBasicMaterial color="#277a73" />
      </mesh>
      <Drum p={[-0.296, 0.897, 0]} s={[0.303, 0.025, 0.303]} col="#ffcb62" lit={false} />
      <Ball p={[-0.296, 0.896, 0]} s={0.089} col="#ffeca9" lit={false} />
    </group>
  </>;
}

export function Study({fx}: {fx: Fx}) {
  return <group name="study">
    <Bench />
    <Sketch fx={fx} />
  </group>;
}
