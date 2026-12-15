import React from 'react';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import type {Stage} from './stage';
import {Bank, Shallows} from './pond';
import {Station} from './station';
import {Guide, Notebook} from './guide';
import {Model} from './model';
import {Grip} from './grip';

// The factory muxes the original voice packets separately.
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = useMats;
type Props = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export function SetBefore({d, st: {fx}}: Props) {
  if (fx.room === 'bank') return <Bank fx={fx} />;
  if (fx.room === 'shallows') return <Shallows fx={fx} />;
  return <>
    <Station m={d} fx={fx} />
    {fx.room === 'window' ? fx.name !== 'dawn' && <Notebook fx={fx} /> :
      fx.name === 'debate' || fx.name === 'outcomes' ? <Model fx={fx} /> : <Guide fx={fx} />}
  </>;
}
export function SetAfter({st}: Props) {
  return st.people.length ? <Grip fx={st.fx} /> : null;
}
