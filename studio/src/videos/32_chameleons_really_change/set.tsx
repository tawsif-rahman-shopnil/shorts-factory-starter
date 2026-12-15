import React from 'react';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {rooms} from './layout';
import type {Stage} from './stage';
import {Perch} from './perch';
import {Workshop} from './workshop';
import {Geneva} from './lab';
import {Skin} from './skin';

// Voice stays in the job folder until the factory's packet-copy mux.
export const AUDIO: {voice:string|null;bed:string|null} = {voice:null,bed:null};
export const useSetData = () => null;
type Props = {d:null; f:number; st:Stage; cam:THREE.Vector3; vel:(THREE.Vector3|null)[]; tod:Tod};

export function SetBefore({st,cam,f}:Props) {
  switch(rooms[st.fx.beat]) {
    case 'perch': return <Perch st={st} cam={cam} f={f}/>;
    case 'studio': return <Workshop fx={st.fx}/>;
    case 'geneva': return <Geneva st={st} f={f} cam={cam}/>;
    case 'skin': return <Skin fx={st.fx}/>;
  }
}
export const SetAfter: React.FC<Props> = () => null;
