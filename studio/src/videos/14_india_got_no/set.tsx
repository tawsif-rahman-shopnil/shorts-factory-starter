import React from 'react';
import type * as THREE from 'three';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import type {Tod} from '../../engine/look/look';
import {Sky} from './art';
import {BED, DAM, STALL, TAP, WELL} from './layout';
import {Field} from './field';
import {CloseRain, Hut} from './porch';
import {Aquifer, Reservoir} from './waterworks';
import {Town} from './town';
import type {Stage} from './stage';

// The factory muxes the original voice locally after the silent picture is rendered.
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export function SetBefore({d, st}: P) {
  const {fx} = st;
  switch (fx.room) {
    case 'road': case 'stall':
      return <><Sky x={fx.room==='road'?TAP[0]:STALL[0]}/><Town m={d} fx={fx}/></>;
    case 'river': case 'powerhouse':
      return <><Sky x={DAM}/><Reservoir fx={fx}/></>;
    case 'section':
      return <><Sky x={WELL}/><Aquifer fx={fx}/></>;
    default:
      return <>
        <Sky x={BED} wet={fx.wet || fx.name==='weak'}/>
        <Field fx={fx}/>
        <Hut fx={fx}/>
      </>;
  }
}
export function SetAfter({st, f, cam}: P) {
  return st.fx.room === 'porch' ? <CloseRain st={st} f={f} cam={cam}/> : null;
}
