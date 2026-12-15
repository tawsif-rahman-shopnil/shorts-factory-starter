import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {charPts} from '../../engine/camera/camera';
import {computePose} from '../../engine/chars/rig';
import {LOOKS} from '../../engine/chars/charparts';
import {ease} from '../../engine/core/clock';
import {Space} from './space';
import {Florist} from './florist';
import {LightPoint, Spark} from './models';
import {surfaces, type Surfaces} from './surfaces';
import type {Stage} from './stage';

// The factory owns the original voice stream.
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMemo(surfaces, []);
type Props = {d: Surfaces; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export function SetBefore({st, d, tod}: Props) {
  return st.fx.room === 'space' ? <Space fx={st.fx} d={d} /> : <Florist st={st} d={d} tod={tod} />;
}

export function SetAfter({st, f, cam}: Props) {
  const c = st.people[0];
  if (!c) return null;
  const {approach, gleam} = st.fx;
  if (approach <= 0 && gleam <= 0) return null;

  // Follow the left lens in the rig's local coordinates. Its centre sits
  // 75 mm off-axis, with a 43 mm radius and the same compression as the face.
  const pose = computePose(c, f, 'front', 1, cam);
  const {head} = charPts(c, f, cam);
  const yaw = Math.atan2(cam.x - c.p[0], cam.z - c.p[2]);
  const scale = LOOKS[c.who].scale ?? 1;
  const compress = 1 - 0.22 * Math.abs(pose.turn);
  const x = 0.16 * pose.turn - (0.075 + 0.035) * compress;
  const y = pose.lookY + 0.019;
  const remaining = 1 - approach;
  const tail = 1 - ease((approach - 0.8) / 0.2);
  return <group position={head} rotation={[0, yaw, 0]} name="lens reflection">
    <group scale={[scale / Math.sqrt(pose.sq), scale * pose.sq, scale]}>
      <group rotation={[0, 0, pose.tilt - pose.lean + pose.hd]}>
        <LightPoint p={[x - 0.525 * remaining, y + 0.158 * remaining, 0.061]}
          angle={-0.292} r={0.021 * tail + 0.013 * gleam} tail={tail} />
        {gleam > 0 && <Spark p={[x, y, 0.087]} r={0.055 * gleam} col="#ee9c16" />}
        {gleam > 0 && <Spark p={[x, y, 0.098]} r={0.033 * gleam} col="#fff9bc" />}
      </group>
    </group>
  </group>;
}
