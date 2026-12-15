import React from 'react';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import type {Stage} from './stage';
import {Workshop} from './workshop';
import {Scope} from './scope';
import {Model, Worn} from './headphones';
import {Backdrop, Cutaway} from './cutaway';
import {scopeX} from './layout';

export const AUDIO: {voice: string | null; bed: string | null} = {voice:null, bed:null};
export const useSetData = () => useMats();
type Props = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export function SetBefore({d, st: {fx}}: Props) {
  if (fx.room === 'cup') return <>
    <Backdrop/>
    {fx.beat === 'headset' || fx.beat === 'port' ? <Model fx={fx}/> : <Cutaway fx={fx}/>}
  </>;
  const scope = fx.room === 'scope';
  return <group position={[scope ? scopeX : 0,0,0]}>
    <Workshop m={d} scope={scope} lf={fx.lf}/>
    {scope && <Scope fx={fx}/>}
  </group>;
}
export function SetAfter({st,cam,f}: Props) {
  return st.fx.room === 'bench' ? <Worn st={st} cam={cam} f={f}/> : null;
}
