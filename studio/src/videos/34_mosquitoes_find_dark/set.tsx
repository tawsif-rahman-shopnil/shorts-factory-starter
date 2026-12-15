import React from 'react';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import type {Stage} from './stage';
import {Bedroom} from './bedroom';
import {Breath} from './breath';
import {Skin} from './skin';
import {Comparison, Eggs} from './diagrams';
import {Mosquito} from './mosquito';

// The original voice stays in the job folder for the factory's audio copy.
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;
type Props = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const views = {bed: Bedroom, window: Bedroom, skin: Skin, pair: Comparison, eggs: Eggs};

export function SetBefore({st: {fx}}: Props) {
  const View = views[fx.view];
  return <View fx={fx}/>;
}
export function SetAfter({st,f,cam}: Props) {
  return <>
    <Breath st={st} f={f} cam={cam}/>
    <Mosquito fx={st.fx}/>
  </>;
}
