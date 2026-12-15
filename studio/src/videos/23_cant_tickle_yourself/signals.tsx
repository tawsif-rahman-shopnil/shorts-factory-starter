import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';
import type {Fx} from './stage';

const circle = new THREE.CircleGeometry(1, 40);
const steps = 128;
const outline = '#292239';
const mint = '#24f1d2';
const coral = '#ff573f';

// A single annulus with a dark keyline and a hot inner edge. The index runs
// around the circle so the open end can draw itself out of the model's trace.
function band(colour: string, width: number) {
  const pos: number[] = [], cols: number[] = [], idx: number[] = [];
  const bands = [-1, -0.6, -0.25, 0.56, 1.08];
  const tones = [outline, '#fff2c1', colour, outline].map(c => new THREE.Color(c));
  for (let i = 0; i < steps; i++) {
    for (let j = 0; j < 4; j++) {
      const n = pos.length / 3;
      for (const k of [i, i + 1]) {
        const angle = Math.PI + k * 2 * Math.PI / steps;
        for (const u of [j, j + 1]) {
          const r = 1 + bands[u] * width;
          pos.push(r * Math.cos(angle), r * Math.sin(angle), 0);
          cols.push(...tones[j].toArray());
        }
      }
      idx.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  g.setIndex(idx);
  return g;
}

export function Ring({r, a, z = 0, curl = 1, warm = false, thin = false}: {
  r: number; a: number; z?: number; curl?: number; warm?: boolean; thin?: boolean;
}) {
  const geometry = useMemo(() => band(warm ? coral : mint, thin ? 0.047 : warm ? 0.087 : 0.124), [warm, thin]);
  geometry.setDrawRange(0, Math.round(curl * steps) * 24);
  return <mesh layers={3} position={[0, 0, z]} geometry={geometry} scale={[r, r, 1]}>
    <meshBasicMaterial vertexColors transparent opacity={a} depthWrite={false} toneMapped={false}/>
  </mesh>;
}

export function Signals({fx}: {fx: Fx}) {
  const {site, ring, ink, curl, ripple, strength, dot} = fx;
  const r = ripple;
  const big = r > 0.095;
  return <group position={site} name="expected and felt touch">
    {ink > 0 && <Ring r={ring} a={ink} curl={curl}/>}
    {strength > 0 && <>
      <Ring r={r} a={strength} z={0.008} warm/>
      {big && <Ring r={r * 0.68} a={strength * Math.min(1, (r - 0.095) / 0.055)}
        z={0.015} thin warm/>}
    </>}
    {dot > 0 && <mesh layers={3} geometry={circle} scale={dot * 0.012} position={[0, 0, 0.018]}>
      <meshBasicMaterial color={coral} toneMapped={false}/>
    </mesh>}
  </group>;
}

export function Trace({points, progress}: {points: V3[]; progress: number}) {
  const path = useMemo(() => new THREE.CatmullRomCurve3(points.map(q => new THREE.Vector3(...q))), [points]);
  const rim = useMemo(() => new THREE.TubeGeometry(path, steps, 0.0115, 8), [path]);
  const core = useMemo(() => new THREE.TubeGeometry(path, steps, 0.0073, 8), [path]);
  const lead = path.getPointAt(progress);
  const count = Math.round(steps * progress) * 48;
  rim.setDrawRange(0, count); core.setDrawRange(0, count);
  if (progress <= 0) return null;
  return <group name="prediction trace">
    <mesh layers={3} geometry={rim}><meshBasicMaterial color={outline}/></mesh>
    <mesh layers={3} geometry={core} position={[0, 0, 0.01]}>
      <meshBasicMaterial color={mint} toneMapped={false}/>
    </mesh>
    <mesh layers={3} geometry={circle} position={[lead.x, lead.y, lead.z + 0.024]}
      scale={0.019 * Math.min(1, 15 * progress, 15 * (1 - progress))}>
      <meshBasicMaterial color="#eeffb6" toneMapped={false}/>
    </mesh>
  </group>;
}
