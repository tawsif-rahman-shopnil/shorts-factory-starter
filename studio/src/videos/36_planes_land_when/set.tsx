import React from 'react';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Sky} from './art';
import {Card} from './cards';
import {Cockpit, Headset} from './cockpit';
import {Runway} from './runway';
import {Model} from './model';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type Props = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export function SetBefore({st: {fx}}: Props) {
  const card = fx.beat === 'ils' || fx.beat === 'autoland' || fx.beat === 'three' || fx.beat === 'certification';
  return <>
    <Sky/>
    {fx.room === 'cockpit' ? <Cockpit fx={fx}/> : fx.room === 'runway' ? <Runway fx={fx}/> :
      card ? <Card fx={fx}/> : <Model fx={fx}/>}
  </>;
}

export function SetAfter({st,cam,f}: Props) {
  return st.people.length ? <Headset st={st} cam={cam} f={f}/> : null;
}
