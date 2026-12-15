import React from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';
import {STRIPES} from './layout';
import {atlas, stars, texture} from './atlas';

export function surfaces() {
  const sky = texture(2048, 2048, stars);
  sky.wrapT = THREE.RepeatWrapping;
  sky.repeat.set(5, 2);
  return {sky, world: texture(3072, 1536, atlas)};
}
export type Surfaces = ReturnType<typeof surfaces>;

const dome = new THREE.SphereGeometry(80, 64, 36);
export function Stars({d, p, light = 0, tilt = 0}: {d: Surfaces; p: V3; light?: number; tilt?: number}) {
  const tint = new THREE.Color().setRGB(1 + 0.38 * light, 1 + 2.32 * light, 1 + 1.98 * light);
  return <mesh position={p} geometry={dome} rotation={[tilt, 0.47, 0.18]} name="indigo sky">
    <meshBasicMaterial map={d.sky} side={THREE.BackSide} fog={false} color={tint} />
  </mesh>;
}

// A single indexed surface with adjoining colour lanes. Changing its draw range
// writes the arc around Earth without stacking several coplanar discs.
type Point = (u: number, lane: number) => V3;
function ribbon(point: Point, steps: number) {
  const xyz: number[] = [], rgb: number[] = [], faces: number[] = [];
  const colours = STRIPES.map(([, colour]) => new THREE.Color(colour));
  for (let i = 0; i < steps; i++) {
    const a = i / steps, b = (i + 1) / steps;
    STRIPES.forEach(([inner], j) => {
      const outer = STRIPES[j + 1]?.[0] ?? 1, k = xyz.length / 3;
      xyz.push(...point(a, inner), ...point(a, outer), ...point(b, outer), ...point(b, inner));
      for (let v = 0; v < 4; v++) rgb.push(...colours[j].toArray());
      faces.push(k, k + 1, k + 2, k + 2, k + 3, k);
    });
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(xyz, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(rgb, 3));
  g.setIndex(faces);
  return g;
}
type BandProps = {path: Point; steps?: number; progress?: number; opacity?: number; light?: number};
export function Band({path, steps = 144, progress = 1, opacity = 1, light = 1}: BandProps) {
  const band = React.useMemo(() => ribbon(path, steps), [path, steps]);
  band.setDrawRange(0, Math.round(progress * steps) * STRIPES.length * 6);
  return <mesh name="silver band with amber seam" visible={opacity > 0 && progress > 0} geometry={band}>
    <meshBasicMaterial vertexColors side={THREE.DoubleSide} color={new THREE.Color().setScalar(light)}
      fog={false} transparent={opacity < 1} opacity={opacity} depthWrite={opacity >= 1} />
  </mesh>;
}
