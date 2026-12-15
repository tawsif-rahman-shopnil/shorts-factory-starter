import React from 'react';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import type {Stage} from './stage';
import {Bedroom, Home} from './rooms';
import {Stall, Fork, Bank} from './street';
import {Office, Airport} from './work';
import {Phone} from './phone';
import {Grip} from './grip';

// Audio is attached by the factory after the silent picture is rendered.
export const AUDIO:{voice:string|null;bed:string|null}={voice:null,bed:null};
export const useSetData=()=>null;
type Props={d:null;f:number;st:Stage;cam:THREE.Vector3;vel:(THREE.Vector3|null)[];tod:Tod};

export function SetBefore({st:{fx}}:Props) {
  switch(fx.room) {
    case 'bedroom': return <Bedroom fx={fx}/>;
    case 'stall': return <Stall fx={fx}/>;
    case 'fork': return <Fork/>;
    case 'office': return <Office fx={fx}/>;
    case 'airport': return <Airport fx={fx}/>;
    case 'bank': return <Bank fx={fx}/>;
    case 'home': return <Home fx={fx}/>;
  }
}
export function SetAfter({st:{fx}}:Props) {
  return <><Phone fx={fx}/><Grip fx={fx}/></>;
}
