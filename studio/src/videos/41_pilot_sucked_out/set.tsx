import React from 'react';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Cabin} from './cabin';
import {Cockpit, Headset} from './cockpit';
import {Hangar} from './hangar';
import {Model} from './model';
import {Overlay} from './overlay';
import {Runway} from './runway';
import {Dome, SkyScene} from './sky';
import {Ward} from './ward';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type Props = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export function SetBefore({st: {fx}, f}: Props) {
  const room = fx.room;
  return <>
    <Dome/>
    {room === 'cockpit' ? <Cockpit fx={fx} f={f}/> :
      room === 'sky' ? <SkyScene fx={fx}/> :
      room === 'model' ? <Model fx={fx}/> :
      room === 'cabin' ? <Cabin fx={fx}/> :
      room === 'runway' ? <Runway fx={fx}/> :
      room === 'ward' ? <Ward fx={fx}/> : <Hangar fx={fx}/>}
  </>;
}

// Headsets on the seated pilots seen in profile, then the on-screen text.
export function SetAfter({st, cam, f}: Props) {
  const pilots = st.people.filter(p => p.sit && p.view === 'side' && (p.who === 'shopper2' || p.who === 'youngman') && st.fx.room === 'cockpit');
  return <>
    {pilots.map((c, i) => <Headset key={i} c={c} cam={cam} f={f}/>)}
    <Overlay f={f}/>
  </>;
}
