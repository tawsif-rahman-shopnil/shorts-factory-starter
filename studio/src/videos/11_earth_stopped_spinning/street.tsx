import React, {useMemo} from 'react';
import {lookToon, type Tod} from '../../engine/look/look';
import {Town} from '../../engine/kits/downtown/town';
import {CURB_N, NEAR_Z} from '../../engine/kits/downtown/townData';
import {Car} from '../../engine/kits/downtown/street';
import {particle, puffEnv} from '../../engine/look/particles';
import type {Surfaces} from './surfaces';
import {X, Z, HOME, STAR} from './layout';
import {branch, leafTravel, type Stage, type Fx} from './stage';
import {Ball, House, Tree, Solid, Leaf} from './models';

const breeze = particle('earth.breeze', u => puffEnv(u));
const leaves = particle('earth.leaves', u => (0.085 + 0.078 * u) * puffEnv(u));

function Pavement({d, curb}: {d: Surfaces; curb: number}) {
  const [walk, road] = useMemo(() => [lookToon({map: d.pavement}), lookToon({map: d.road})], [d]);
  // Rebuild the moving slice with downtown's curb section and paving. All paint stays in
  // the curb's coordinates, so it stops with the ground while the four subjects glide on.
  return <group position={[X + curb, 0, CURB_N]}>
    <mesh position={[0, 0, -3.8]} rotation={[-Math.PI / 2, 0, 0]} material={walk} receiveShadow>
      <planeGeometry args={[136, 7.6]} />
    </mesh>
    <mesh position={[0, 0, 20]} rotation={[-Math.PI / 2, 0, 0]} material={road} receiveShadow>
      <planeGeometry args={[136, 40]} />
    </mesh>
    <Solid p={[0, -0.13, 0]} s={[220, 0.1, 186]} col="#638f81" />
    <Solid p={[0, -0.07, 0]} s={[114, 0.18, 0.3]} col="#b8ad98" />
    <Solid p={[0, 0.031, -0.243]} s={[0.32, 0.01, 0.826]} col="#ffbc26" />
    <Solid p={[0, 0.008, 0.17]} s={[0.32, 0.044, 0.017]} col="#f88b29" />
    {Array.from({length: 32}, (_, i) => {
      const x = (i - 9) * 2.24;
      return <group key={i}>
        <Solid p={[x + 0.84, 0.011, 1.2]} s={[0.067, 0.012, 1.96]} col="#eee2c1" />
        <Solid p={[x + 0.42, 0.011, 4.75]} s={[1.34, 0.012, 0.13]} col="#f6d081" />
        {i !== 9 && <Solid p={[x, 0.032, 0]} s={[0.62, 0.012, 0.28]} col="#c66143" />}
      </group>;
    })}
    {/* A low boundary, distant blue roofline and open street make the parallax easy to read. */}
    <Solid p={[9, 0.364, -6.93]} s={[120, 0.74, 0.38]} col="#d8976b" />
    <Solid p={[9, 0.77, -6.93]} s={[120, 0.093, 0.5]} col="#f1cd95" />
    {Array.from({length: 26}, (_, i) => {
      const x = (i - 8) * 3.4, h = 1.15 + 0.46 * Math.cos(i * 3.71), city = 4.9 + Math.sin(i * 1.7) * 2.7;
      return <group key={i}>
        <Ball p={[x, 0.57, -8.62]} s={[2.02, h, 1.16]} col={i % 2 ? '#4e8d78' : '#6fa279'} />
        <Solid p={[x, city / 2, -21 - i % 3]} s={[3.39, city, 3.2]} col={i % 2 ? '#87abc1' : '#88b7bd'} lit={false} />
      </group>;
    })}
  </group>;
}

function Wind({fx}: {fx: Fx}) {
  const centre = branch + fx.lf * 0.052 + leafTravel * fx.leaf;
  const y = 2.31 + fx.leaf * (0.31 * Math.sin(0.132 * fx.lf) + 0.14);
  return <>
    <group position={[centre, y, Z - 0.125]} scale={0.267}
      rotation={[0.22 * Math.sin(fx.lf * 0.14), 0.36 * Math.cos(fx.lf * 0.12), 0.37 - 6.95 * fx.leaf - 0.34 * Math.sin(0.158 * fx.lf)]}>
      <Leaf />
    </group>
    {fx.air > 0 && Array.from({length: 19}, (_, i) => {
      const u = (fx.lf / (22 + i % 7) + 0.381 * i) % 1;
      const k = fx.air * breeze(u), dy = (i % 2 ? 1 : -1) * (0.36 + 0.137 * (i % 11));
      return <Ball key={i} p={[centre - 5.4 + 10.8 * u, y + dy - 0.21 * u, Z - 0.57 - i % 3]}
        s={[(0.63 + 0.19 * (i % 5)) * k, 0.018 * k, 0.014 * k]} rot={[0, 0, -0.019]}
        col={i % 4 ? '#ecffff' : '#ffe2a0'} lit={false} />;
    })}
    {fx.gale > 0 && Array.from({length: 22}, (_, i) => {
      const u = (fx.lf / (34 + i % 9) + i * 0.618) % 1;
      const dy = (i % 2 ? 1 : -1) * (0.54 + 0.226 * (i % 8));
      return <group key={i} position={[centre - 4.36 + u * 8.72, y + dy + 0.21 * Math.sin(i + 7 * u), Z - 0.75 - i % 3]}
        rotation={[0.7 * Math.sin(i + 8 * u), 0.32, i - 7 * u]} scale={leaves(u) * fx.gale}>
        <Leaf col={['#cd5d30', '#95bd36', STAR][i % 3]} />
      </group>;
    })}
  </>;
}

export function Street({st, d, tod}: {st: Stage; d: Surfaces; tod: Tod}) {
  const {fx} = st;
  if (fx.name === 'unfelt' || fx.name === 'stuck') {
    return <group position={[X, 0, 0]}>
      <Town tod={tod} />
      {/* Fill the central storefront bay of the kit behind the table. */}
      <Solid p={[0, -0.049, 0.61]} s={[8.25, 0.096, 7.18]} col="#c4b393" />
      <group position={[0, 0.006, NEAR_Z]}><House /></group>
      <group position={[-2.3, 0.006, NEAR_Z]}><Tree /></group>
      <group position={[2.43, 0.009, NEAR_Z - 0.55]} scale={0.81}><Tree /></group>
    </group>;
  }
  return <>
    <Pavement d={d} curb={fx.curb} />
    {fx.name === 'block' && <>
      <group position={[fx.street + HOME, 0.006, Z - 1.3]}><House /></group>
      {st.cars.map((c, i) => <Car c={c} key={i} />)}
      {fx.air > 0 && [0, HOME - 0.94, 3.98, 9.07].map((dx, i) =>
        <group key={i} position={[fx.street + dx, 0.51, Z - 1.55]}>
          {[0, 1, 2].map(j => <Ball key={j} p={[-0.69 - j * 0.096, j * 0.183, -0.062 * j]}
            s={[fx.air * (0.37 + j * 0.065), 0.021, 0.016]} col="#fff2ca" lit={false} />)}
        </group>)}
    </>}
    {(fx.name === 'block' || fx.name === 'gust') &&
      <group position={[fx.tree, 0.006, Z - 1.03]}>
        <Tree />
        {fx.name === 'block' && <group position={[0.74, 2.304, 0.905]} scale={0.267} rotation={[0, 0.36, 0.37]}><Leaf /></group>}
      </group>}
    {fx.name === 'gust' && <Wind fx={fx} />}
  </>;
}
