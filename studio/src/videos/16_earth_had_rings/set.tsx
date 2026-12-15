import React, {useMemo} from 'react';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import type {Stage} from './stage';
import {surfaces, type Surfaces} from './band';
import {Roof} from './roof';
import {Orbit} from './orbit';
import {Zenith} from './zenith';
import {Flight} from './flight';
import {Study} from './study';

// Voice stays with the factory. This story contributes picture only.
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMemo(surfaces, []);
type Props = {d: Surfaces; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export function SetBefore({d, st: {fx}}: Props) {
  switch (fx.room) {
    case 'roof': return <Roof fx={fx} d={d} />;
    case 'orbit': return <Orbit fx={fx} d={d} />;
    case 'zenith': return <Zenith fx={fx} d={d} />;
    case 'belt': return <Flight fx={fx} d={d} />;
    case 'study': return <Study fx={fx} />;
  }
}
export const SetAfter: React.FC<Props> = () => null;
