// SET - "Yamaguchi": the Japan kit (engine/kits/japan) + the story props driven by stage fx.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Japan, JapanProps} from '../../engine/kits/japan/japan';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'yamaguchi/voice.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, tod}) => (<><Japan tod={tod} ruin={!!st.fx.ruin} /><JapanProps fx={st.fx} f={f} /></>);
export const SetAfter: React.FC<P> = () => null;
