import React, {useMemo} from 'react';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {GlobeScene} from './model';
import {Shaft} from './shaft';
import {Study} from './study';
import {surfaces, type Surfaces} from './surfaces';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMemo(surfaces, []);
type Props = {d: Surfaces; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export function SetBefore({d, f, st, cam}: Props) {
  const {fx} = st;
  switch (fx.room) {
    case 'model': return <GlobeScene d={d} fx={fx} />;
    case 'study': return <Study d={d} st={st} f={f} cam={cam} />;
    case 'shaft': case 'far': return <Shaft d={d} fx={fx} />;
  }
}
export const SetAfter: React.FC<Props> = () => null;
