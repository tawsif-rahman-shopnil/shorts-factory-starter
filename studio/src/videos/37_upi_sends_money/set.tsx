import React from 'react';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Azamgarh} from '../../engine/kits/india/azamgarh';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import type {Stage} from './stage';
import {Switchboard} from './board';
import {Calendar, Clock, Counter, PhoneReply} from './stall';
import {Chai} from './chai';
import {Handset, Soundbox, Stand} from './devices';
import {Grip} from './grip';

export const AUDIO: {voice: string | null; bed: string | null} = {voice:null,bed:null};
export const useSetData = () => useMats();
type Props = {d:Mats; f:number; st:Stage; cam:THREE.Vector3; vel:(THREE.Vector3|null)[]; tod:Tod};

export function SetBefore({st:{fx},tod}: Props): React.ReactElement {
  if(fx.room==='board') return <Switchboard fx={fx}/>;
  return <>
    <Azamgarh tod={tod}/>
    <Calendar fx={fx}/>
    <Counter/>
    <Clock fx={fx}/>
    <Stand/>
    <Soundbox fx={fx}/>
    <Chai fx={fx}/>
    <Handset fx={fx}/>
    <PhoneReply fx={fx}/>
  </>;
}
export function SetAfter({st:{fx}}:Props) {
  return fx.contacts.length ? <Grip fx={fx}/> : null;
}
