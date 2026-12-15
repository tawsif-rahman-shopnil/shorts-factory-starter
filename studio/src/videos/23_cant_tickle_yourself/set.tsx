import React from 'react';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import type {Stage} from './stage';
import {Workshop} from './workshop';
import {Model} from './model';
import {Machine} from './machine';
import {Grip} from './grip';
import {Signals} from './signals';

// Picture only. The factory attaches the original voice packets at mux.
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type Props = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export function SetBefore({d, st: {fx}}: Props) {
  const model = fx.beat === 'locate' || fx.beat === 'move' || fx.beat === 'forecast';
  return <>
    <Workshop m={d} lab={fx.room === 'lab'}/>
    {model && <Model m={d} fx={fx}/>}
    {fx.room === 'lab' && <Machine m={d} fx={fx}/>}
  </>;
}

export function SetAfter({st: {fx}}: Props) {
  return <><Grip fx={fx}/><Signals fx={fx}/></>;
}
