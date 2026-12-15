import React from 'react';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import type {Stage} from './stage';
import {Desk} from './desk';
import {Plate} from './plate';
import {Lab} from './lab';

// Picture only. The runner attaches the original voice at mux.
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type Props = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export function SetBefore({d,st: {fx}}: Props) {
  switch (fx.room) {
    case 'desk': return <Desk m={d} fx={fx}/>;
    case 'plate': return <Plate m={d} fx={fx}/>;
    case 'lab': return <Lab m={d} fx={fx}/>;
  }
}
export const SetAfter: React.FC<Props> = () => null;
