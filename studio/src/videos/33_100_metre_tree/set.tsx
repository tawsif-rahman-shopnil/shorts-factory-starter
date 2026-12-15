import React from 'react';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {rooms} from './layout';
import type {Stage} from './stage';
import {Grove} from './grove';
import {Cutaway} from './cutaway';
import {Leaf} from './leaf';
import {Tubes} from './tubes';
import {Straws} from './straws';

// The factory keeps the original voice in the job folder for the later mux.
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;
type Props = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const sets = {grove: Grove, trunk: Cutaway, leaf: Leaf, tube: Tubes, sky: Straws};
export function SetBefore({st}: Props) {
  const Room = sets[rooms[st.fx.beat]];
  return <Room fx={st.fx}/>;
}
export const SetAfter: React.FC<Props> = () => null;
