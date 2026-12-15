import React from 'react';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Apartment} from './apartment';
import {Block} from './block';
import {HomeSignals} from './homeSignals';
import {SkySignals} from './skySignals';
import type {Stage} from './stage';

// The factory adds the untouched voice at mux.
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;
type Props = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export function SetBefore({st: {fx, cars}}: Props) {
  return fx.room === 'block' ? <Block fx={fx} cars={cars} /> : <Apartment fx={fx} />;
}

export function SetAfter({st: {fx}}: Props) {
  return fx.room === 'block' ? <SkySignals fx={fx} /> : <HomeSignals fx={fx} />;
}
