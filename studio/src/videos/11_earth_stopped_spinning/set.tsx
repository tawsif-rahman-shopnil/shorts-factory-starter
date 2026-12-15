import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {applyCam, camAt, ASPECT} from '../../engine/camera/camera';
import {FPS} from '../../engine/core/clock';
import {ThingsView} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';
import {COAST, X} from './layout';
import {Cup} from './models';
import {Globe} from './globe';
import {Street} from './street';
import {Coast} from './coast';
import {surfaces, type Surfaces} from './surfaces';

// Audio stays with the factory. Paint the static surfaces once, also when seeking into a take.
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMemo(surfaces, []);
type Props = {
  d: Surfaces; f: number; st: Stage; cam: THREE.Vector3;
  vel: (THREE.Vector3 | null)[]; tod: Tod;
};

export function SetBefore({d, f, st, cam, tod}: Props) {
  const {room} = st.fx;
  return <>
    {room === 'globe' ? <Globe d={d} fx={st.fx} /> : <>
      <mesh position={[room === 'street' ? X : COAST, 30, -62]}>
        <planeGeometry args={[241, 127]} />
        <meshBasicMaterial map={d.sky} fog={false} />
      </mesh>
      {room === 'street' ? <Street st={st} d={d} tod={tod} /> : <Coast fx={st.fx} />}
    </>}
    {st.things.table && <>
      <ThingsView t={st.things} f={f} cam={cam} />
      <group position={st.things.table.p}><Cup f={f} /></group>
    </>}
  </>;
}
// A miniature of the violet dial stays in the free upper corner throughout the replay.
// Place it relative to the focus plane so even the fastest dolly keeps it in focus.
export function SetAfter({st, d, f}: Props) {
  const {imagined, name} = st.fx;
  if (!imagined || name === 'imagine' || name === 'tick') return null;
  const c = camAt(f / FPS), camera = new THREE.PerspectiveCamera(c.fov, ASPECT, 0.05, 450);
  applyCam(camera, c);
  const depth = c.focus * 0.78, height = depth * Math.tan(c.fov * Math.PI / 360);
  const width = height * ASPECT;
  const p = camera.localToWorld(new THREE.Vector3(-0.77 * width, 0.83 * height, -depth));
  return <mesh name="held second" position={p} quaternion={camera.quaternion} scale={[0.302 * width, 0.321 * width, 1]}>
    <planeGeometry />
    <meshBasicMaterial map={d.pause} alphaTest={0.48} fog={false} />
  </mesh>;
}
