import React from 'react';
import type {Mats} from '../../engine/kits/grocery/store';
import {handTex, type PartTex} from '../../engine/chars/charparts';
import {Art, Block, path, type Print} from './art';
import {Vista} from './habitat';
import {Mosquito} from './specimens';
import {top, windowSun} from './layout';
import type {Fx} from './stage';

const forearm: Print = g => path(g, 'M385 1000 L423 108 Q500 -40 577 108 L615 1000Z',
  '#3a2a2c', 74, '#261c26');
function PalmPart({part, z}: {part: PartTex; z: number}) {
  return <mesh position={[part.w / 2 - part.ax, part.ay - part.h / 2, z]} layers={3}>
    <planeGeometry args={[part.w, part.h]} />
    <meshBasicMaterial map={part.tex} alphaTest={0.5} alphaToCoverage />
  </mesh>;
}
function Dawn({fx}: {fx: Fx}) {
  const palm = handTex('open'), u = 1 - fx.centre;
  return <group position={windowSun}>
    <Mosquito silhouette size={(0.326 + 0.128 * fx.centre) * (1 - fx.vanish)} beat={fx.lf * 1.28}
      p={[-0.094 * u, 0.058 * u + 0.012 * Math.sin(fx.lf * 0.26), 0]}
      roll={0.087 * Math.sin(fx.lf * 0.17)} />
    <group position={[-0.363, -0.169, 0.197]} rotation={[0, 0, 2.48]} scale={1.76}>
      <Art draw={forearm} w={0.1} h={0.31} rot={Math.PI} p={[0, 0.146, -0.01]} />
      <PalmPart part={palm.ink} z={0} /><PalmPart part={palm.fill} z={0.006} />
    </group>
  </group>;
}

export function Station({m, fx}: {m: Mats; fx: Fx}) {
  return <>
    {/* The grocery workshop with an open single light in place of the day card.
        Keep the 90 mm frame and sill, lower and deepen the 2.3 m workbench. */}
    <group name="field station">
      <Block mat={m.woodFloor} p={[0, -0.05, 2.2]} s={[7.2, 0.1, 7.6]} shadow={false} />
      <Block mat={m.workWall} p={[-2.0175, 2.1, -1.55]} s={[3.165, 4.2, 0.1]} />
      <Block mat={m.workWall} p={[2.4075, 2.1, -1.55]} s={[2.385, 4.2, 0.1]} />
      <Block mat={m.workWall} p={[0.39, 0.3175, -1.55]} s={[1.65, 0.635, 0.1]} />
      <Block mat={m.workWall} p={[0.39, 3.1625, -1.55]} s={[1.65, 2.075, 0.1]} />
      <group position={[0.39, 1.38, -1.5]} name="window frame">
        {[-1, 1].map(s => <group key={s}>
          <Block mat={m.woodD} p={[0, s * 0.79, 0.055]} s={[1.83, 0.09, 0.09]} />
          <Block mat={m.woodD} p={[s * 0.87, 0, 0.055]} s={[0.09, 1.49, 0.09]} />
          <Block mat={m.woodFrame} p={[s * 0.844, 0, 0.114]} s={[0.033, 1.49, 0.02]} />
        </group>)}
        <Block mat={m.wood} p={[0, -0.86, 0.11]} s={[1.99, 0.05, 0.2]} />
      </group>
      <group name="workbench">
        <Block mat={m.wood} p={[0, top - 0.035, 0]} s={[2.3, 0.07, 1.28]} />
        <Block mat={m.woodD} p={[0, top - 0.135, 0.595]} s={[2.1, 0.127, 0.03]} />
        {[-1, 1].flatMap(i => [-1, 1].map(j =>
          <Block key={i + '/' + j} mat={m.woodD} p={[1.05 * i, 0.299, 0.521 * j]} s={[0.09, 0.598, 0.09]} />))}
        <Block mat={m.woodD} p={[0, 0.199, 0]} s={[1.998, 0.04, 1.029]} />
      </group>
    </group>
    <group position={[windowSun[0], windowSun[1], -1.666]}>
      <Vista breeze={fx.breeze} />
    </group>
    {fx.name === 'dawn' && <Dawn fx={fx} />}
  </>;
}
