import React from 'react';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import type {Stage} from './stage';
import {BOARD, BOOK, CABIN, LAB, SKIN, SKY} from './layout';
import {Cabin} from './sky';
import {Flight} from './comet';
import {Archive} from './archive';
import {Lab, Skin} from './tank';
import {Diagram} from './diagram';

// Silent picture. The factory keeps the original audio stream for mux.
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;
type Props = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export function SetBefore({st: {fx}}: Props) {
  switch (fx.room) {
    case 'cabin': return <group position={CABIN}><Cabin fx={fx}/></group>;
    case 'sky': return <group position={SKY}><Flight fx={fx}/></group>;
    case 'archive': return <group position={BOOK}><Archive fx={fx}/></group>;
    case 'tank':
      return fx.beat === 'rupture' || fx.beat === 'origin'
        ? <group position={SKIN}><Skin fx={fx}/></group>
        : <group position={LAB}><Lab fx={fx}/></group>;
    case 'diagram': return <group position={BOARD}><Diagram fx={fx}/></group>;
  }
}
export const SetAfter: React.FC<Props> = () => null;
