import React, {useMemo} from 'react';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import type {Stage} from './stage';
import {surfaces, type Surfaces} from './surfaces';
import {Orbit, Roof} from './night';
import {Shore} from './shore';
import {Table} from './orrery';

// The factory muxes the original voice separately.
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMemo(surfaces, []);
type Props = {d: Surfaces; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export function SetBefore({d, f, st: {fx}}: Props) {
  switch (fx.room) {
    case 'roof': return <Roof d={d} fx={fx} f={f} />;
    case 'shore': return <Shore fx={fx} />;
    case 'orbit': return <Orbit d={d} fx={fx} f={f} />;
    case 'table': return <Table d={d} fx={fx} />;
  }
}

export const SetAfter: React.FC<Props> = () => null;
