import React, {useMemo} from 'react';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import type {Stage} from './stage';
import {MX} from './layout';
import {Backdrop, surfaces, type Surfaces} from './surfaces';
import {Solid} from './models';
import {JumpPose} from './jump';
import {Square} from './square';
import {Demonstrator} from './globe';
import {Contact} from './contact';
import {Balance} from './balance';
import {Waterfront} from './quay';

// The factory owns the voice stream. There is no audio in the picture composition.
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMemo(surfaces, []);
type Props = {d: Surfaces; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export function SetBefore({f, st: {fx}, d, tod}: Props) {
  if (fx.room === 'square') return <Square fx={fx} d={d} tod={tod} />;
  return <>
    <Backdrop d={d} />
    <group position={[MX, 0, 0]}>
      {fx.name === 'calm' ? <Waterfront fx={fx} /> :
        fx.name === 'push' ? <Contact fx={fx} d={d} /> : <>
          <Solid p={[0, -0.32, 0]} s={[40, 0.64, 16]} col="#985439" />
          {fx.name === 'mass' ? <Balance d={d} fx={fx} f={f} /> :
            <Demonstrator d={d} f={f} fx={fx} />}
        </>}
    </group>
  </>;
}

export function SetAfter({st: {fx}}: Props) {
  return <JumpPose fx={fx} />;
}
