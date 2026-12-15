import React, {useMemo} from 'react';
import * as THREE from 'three';
import {type V3} from '../../engine/core/clock';
import {particle, puffEnv} from '../../engine/look/particles';
import {AQUA} from './layout';
import {TAU} from './models';

type Line = {
  p: V3; rot?: V3; col?: string; width: number; alpha?: number;
  taper?: number; steps?: number; at: (u: number) => [number, number];
};
const vertex = `
  varying vec2 coord;
  void main() {
    coord = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;
const light = `
  varying vec2 coord;
  uniform vec3 ink;
  uniform float strength;
  uniform float taper;
  void main() {
    float d = abs(coord.y);
    float body = 1.0 - smoothstep(0.12, 0.26, d);
    float rim = 1.0 - smoothstep(0.03, 0.105, d);
    float ends = smoothstep(0.0, taper, min(coord.x, 1.0 - coord.x));
    vec3 c = mix(ink * 1.35, vec3(1.48), rim * 0.63);
    gl_FragColor = vec4(c, strength * ends * (body * 0.64 + 0.36 * pow(1.0-d, 2.0)));
    #include <colorspace_fragment>
  }`;
const glow = `
  varying vec2 coord;
  uniform vec3 ink;
  uniform float strength;
  void main() {
    float a = max(0.0, 1.0 - length((coord - 0.5) * 2.0));
    gl_FragColor = vec4(ink, a * a * strength);
    #include <colorspace_fragment>
  }`;
function Neon({col, alpha, taper = 0.065, halo = false}: {
  col: string; alpha: number; taper?: number; halo?: boolean;
}) {
  const uniforms = useMemo(() => ({
    ink: {value: new THREE.Color(col)}, strength: {value: 0}, taper: {value: Math.max(0.0001, taper)},
  }), [col, taper]);
  uniforms.strength.value = alpha;
  return <shaderMaterial vertexShader={vertex} fragmentShader={halo ? glow : light}
    uniforms={uniforms} side={THREE.DoubleSide} transparent depthWrite={false}
    blending={halo ? THREE.AdditiveBlending : THREE.NormalBlending} />;
}

export function Glow({p, size, col, alpha, rot}: {p: V3; size: number | V3; col: string; alpha: number; rot?: V3}) {
  return <mesh position={p} scale={size} rotation={rot} renderOrder={1}>
    <planeGeometry /><Neon col={col} alpha={alpha} halo />
  </mesh>;
}

// Trace the path in its own plane. The ribbon normal keeps the luminous line
// the same width through crests and troughs, even in the overhead view.
function strip(n: number) {
  const geo = new THREE.BufferGeometry();
  const pos = new THREE.BufferAttribute(new Float32Array(6 * (n + 1)), 3);
  const uv = new THREE.BufferAttribute(new Float32Array(4 * (n + 1)), 2);
  const indices: number[] = [];
  for (let j = 0; j <= n; j++) {
    const i = 2 * j;
    uv.setXY(i, j / n, -1);
    uv.setXY(i + 1, j / n, 1);
    if (j < n) indices.push(i, i + 2, i + 1, i + 1, i + 2, i + 3);
  }
  geo.setAttribute('position', pos);
  geo.setAttribute('uv', uv);
  geo.setIndex(indices);
  return {geo, pos};
}

export function Trace({p, rot, width, col = AQUA, alpha = 1, taper, steps = 112, at}: Line) {
  const {geo, pos} = useMemo(() => strip(steps), [steps]);
  let a = at(0), b = a;
  for (let i = 0; i <= steps; i++) {
    const c = at(Math.min(1, (i + 1) / steps));
    const dx = c[0] - a[0], dy = c[1] - a[1];
    const k = width / Math.max(1e-6, Math.hypot(dx, dy));
    pos.setXYZ(i * 2, b[0] - k * dy, b[1] + k * dx, 0);
    pos.setXYZ(i * 2 + 1, b[0] + k * dy, b[1] - k * dx, 0);
    a = b;
    b = c;
  }
  pos.needsUpdate = true;
  geo.computeBoundingSphere();
  return <mesh geometry={geo} position={p} rotation={rot} renderOrder={2}>
    <Neon col={col} alpha={alpha} taper={taper} />
  </mesh>;
}

type ArcProps = Omit<Line, 'at'> & {r: number; angle?: number; span?: number};
export function Arc({r, angle = 0, span = TAU, ...line}: ArcProps) {
  if (r < 0.001 || (line.alpha ?? 1) <= 0.001 || span < 0.001) return null;
  return <Trace taper={span >= TAU ? 0 : 0.079} {...line} at={u => {
    const a = angle + span * (u - 0.5);
    return [r * Math.cos(a), r * Math.sin(a)];
  }} />;
}

const pulse = particle('wifi.wavefront', u => puffEnv(u));
type TrainProps = Omit<ArcProps, 'r'> & {phase: number; count: number; min: number; max: number};
export function Rings({phase, count, min, max, alpha = 1, width, ...line}: TrainProps) {
  return <>{Array.from({length: count}, (_, i) => {
    const u = (phase + i / count) % 1;
    return <Arc key={i} {...line} r={min + u * (max - min)}
      width={width * (0.64 + 0.54 * u)} alpha={alpha * pulse(u)} />;
  })}</>;
}
