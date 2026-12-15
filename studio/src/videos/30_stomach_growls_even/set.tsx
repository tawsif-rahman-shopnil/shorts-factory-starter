import React from 'react';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Gut} from './gut';
import {rooms} from './layout';
import {Details, Meeting} from './meeting';
import type {Stage} from './stage';

// The factory adds the original voice stream during mux.
export const AUDIO: {voice:string|null; bed:string|null} = {voice:null,bed:null};
export const useSetData = () => null;
type Props = {d:null; f:number; st:Stage; cam:THREE.Vector3; vel:(THREE.Vector3|null)[]; tod:Tod};

export function SetBefore({st:{fx}}: Props) {
  return rooms[fx.beat]==='meeting' ? <Meeting/> : <Gut fx={fx}/>;
}

export function SetAfter({st,f,cam}: Props) {
  return rooms[st.fx.beat]==='meeting' ? <Details st={st} f={f} cam={cam}/> : null;
}
