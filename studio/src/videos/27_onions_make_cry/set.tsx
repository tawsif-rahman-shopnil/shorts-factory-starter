import React, {useMemo} from 'react';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {rooms} from './layout';
import type {Stage} from './stage';
import {Kitchen} from './kitchen';
import {CookDetails} from './cook';
import {Cells} from './cells';
import {Garden} from './garden';

// The factory muxes the untouched master after the silent picture render.
export const AUDIO: {voice: string | null; bed: string | null} = {voice:null,bed:null};
export function useSetData() {
  const kit = useMats();
  return useMemo(()=>{
    // The store floor is a much larger surface than this tiled backsplash.
    kit.floor.map!.repeat.set(8,1.41);
    return kit;
  },[kit]);
}
type Props = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3|null)[]; tod: Tod};
export function SetBefore({d,f,st:{fx}}: Props) {
  switch (rooms[fx.beat]) {
    case 'cells': return <Cells fx={fx} f={f}/>;
    case 'garden': return <Garden fx={fx} f={f}/>;
    case 'kitchen': return <Kitchen d={d} fx={fx} f={f}/>;
  }
}
export function SetAfter({f,st,cam}: Props) {
  return rooms[st.fx.beat]==='kitchen' ? <CookDetails st={st} f={f} cam={cam}/> : null;
}
