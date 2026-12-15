import React from 'react';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import type {Stage} from './stage';
import {cabX, station} from './layout';
import {Country, MovingWorld, Sky} from './country';
import {Platform} from './station';
import {Track} from './track';
import {Train} from './train';
import {Cab} from './cab';

// The factory attaches the original voice packets after the silent picture.
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;
type Props = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export function SetBefore({st: {fx}, cam}: Props) {
  const line = fx.room === 'line';
  return <>
    <Sky night={fx.night} cam={cam}/>
    {fx.room === 'cab' ? <group position={[cabX, 0, 0]}>
      <Cab/>
      <group position={[0, -1.25, 0]}>
        <MovingWorld fx={fx}><Country curved={false}/><Track curved={false}/></MovingWorld>
      </group>
    </group> : <group position={line ? [0, 0, 0] : station}>
      <MovingWorld fx={fx}>
        <Country curved={line}/>
        <Track curved={line}/>
        {!line && <Platform/>}
      </MovingWorld>
      <Train fx={fx}/>
    </group>}
  </>;
}
export const SetAfter: React.FC<Props> = () => null;
