import React from 'react';
import * as THREE from 'three';
import {particle, puffEnv} from '../../engine/look/particles';
import {ease} from '../../engine/core/clock';
import type {Fx} from './stage';
import {X, LEAF, BLADE_ANGLE} from './layout';
import {Ball, Drum, LightPoint, Line, Solid, Spark} from './models';

const pot = new THREE.CylinderGeometry(0.21, 0.145, 0.293, 40);
const shape = new THREE.Shape();
shape.moveTo(-0.349, 0);
shape.bezierCurveTo(-0.328, 0.169, -0.061, 0.26, 0.199, 0.102);
shape.quadraticCurveTo(0.29, 0.038, 0.373, 0.029);
shape.bezierCurveTo(0.138, -0.087, -0.118, -0.334, -0.349, 0);
export const silhouette = new THREE.ShapeGeometry(shape, 18);
const blade = new THREE.ExtrudeGeometry(shape, {
  depth: 0.021, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 3, curveSegments: 18,
});
const dot = particle('sun.vein', u => puffEnv(u));
const vein = (x: number) => 0.039 * x + 0.012;

function Photosynthesis({fx}: {fx: Fx}) {
  // The clock for each bead actually stops. Dim the stationary chain after the light goes out.
  const {feed, energy, flow} = fx;
  const arrive = 1 - feed;
  const green = new THREE.Color('#739287').lerp(new THREE.Color('#b8fc40'), energy);
  const centre = 0.204;
  return <group name="photosynthesis">
    {energy > 0 && <>
      <LightPoint p={[centre - 0.32 * arrive, 0.072 + 0.42 * arrive, 0.087]} angle={-0.92} r={energy * 0.026} />
      <Line a={[-0.054, 0.412, 0.065]} b={[centre, vein(centre), 0.065]}
        width={0.007 * energy} col="#ffdc58" />
      <Spark p={[centre, vein(centre), 0.096]} r={0.055 * energy} />
    </>}
    {Array.from({length: 6}, (_, i) => {
      const u = (flow + i / 6) % 1;
      const x = centre - 0.51 * u, r = dot(u) * feed * (0.014 + 0.008 * energy);
      return r > 0 && <group key={i} position={[x, vein(x), 0.082]}>
        <Solid p={[0, 0, 0]} s={r * 1.28} geo={bead} col="#194740" lit={false} />
        <mesh geometry={bead} position={[0, 0, 0.015]} scale={r}>
          <meshBasicMaterial color={green} fog={false} />
        </mesh>
      </group>;
    })}
  </group>;
}
const bead = new THREE.SphereGeometry(1, 20, 12);

export function Plant({fx}: {fx: Fx}) {
  const cold = fx.night > 0.5;
  const activity = fx.name === 'leaf' ? fx.energy : 0;
  const colour = new THREE.Color(cold ? '#397878' : '#77b839').lerp(new THREE.Color('#79bb3a'), activity);
  const stem = cold ? '#244e57' : '#375e2f';
  return <group name="window plant">
    <group position={[X + 1.12, 0, 0.8]}>
      <Solid p={[0, 0.154, 0]} geo={pot} col="#cf5937" />
      <Drum p={[0, 0.297, 0]} s={[0.231, 0.076, 0.231]} col="#f19749" />
      <Drum p={[0, 0.332, 0]} s={[0.196, 0.021, 0.196]} col="#553a33" />
      <Drum p={[-0.037, 0.65, 0]} s={[0.021, 0.617, 0.021]} rot={[0, 0, 0.114]} col={stem} />
      <Drum p={[-0.038, 0.861, 0.019]} s={[0.021, 0.172, 0.021]} rot={[0.24, 0, -0.589]} col={stem} />
      {[[ -0.291, 0.892, -0.137, 2.46, 0.81], [-0.203, 0.641, -0.089, 2.89, 0.61],
        [0.136, 0.762, -0.243, 0.584, 0.7], [-0.066, 1.1, -0.321, 1.53, 0.61]].map(([x, y, z, angle, size], i) =>
        <group key={i} position={[x, y, z]} rotation={[0.06, -0.15, angle]} scale={size}>
          <Solid geo={blade} p={[0, 0, 0]} col={i % 2 ? '#499858' : '#4a8d42'} />
          <Line a={[-0.368, 0, 0.039]} b={[0.275, 0.021, 0.039]} width={0.016} col={cold ? '#2d5c63' : '#a1c648'} />
        </group>)}
    </group>
    <group position={LEAF} rotation={[0, 0, BLADE_ANGLE]} name="broad leaf">
      <Solid geo={blade} p={[0, 0, 0]} col="#193d32" lit={false} />
      <mesh geometry={silhouette} scale={[0.978, 0.955, 1]} position={[0, 0, 0.036]}>
        <meshBasicMaterial color={colour} fog={false} />
      </mesh>
      {[-1, 1].flatMap(side => [-0.237, -0.125, -0.01, 0.105].map((x, i) => {
        const y = [0.096, 0.129, 0.117, 0.071][i] * side;
        return <Line key={side + '/' + i} a={[x, vein(x), 0.049]}
          b={[x + 0.088, vein(x) + y, 0.049]} width={0.008} col={cold ? '#69a99a' : '#a9d554'} />;
      }))}
      <Line a={[-0.353, vein(-0.353), 0.063]} b={[0.324, vein(0.324), 0.063]}
        width={0.018} col={cold ? '#95c9ae' : '#dfec73'} />
      {fx.name === 'leaf' && fx.feed > 0 && <Photosynthesis fx={fx} />}
      {cold && [-0.25, -0.221, -0.206, 0.263, 0.288].map((x, i) => {
        const r = (0.017 + (i % 2) * 0.007) * ease(fx.frost);
        return r > 0 && <Ball key={i} p={[x, x < 0 ? -0.084 - i * 0.013 : 0.123 - i * 0.015, 0.054]}
          s={[r, r * 0.69, r]} col="#a6daed" lit={false} />;
      })}
    </group>
  </group>;
}
