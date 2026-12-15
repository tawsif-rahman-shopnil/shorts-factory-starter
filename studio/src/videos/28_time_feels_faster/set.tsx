import React, {useMemo} from 'react';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {charPts, viewOf} from '../../engine/camera/camera';
import {LOOKS} from '../../engine/chars/charparts';
import {computePose} from '../../engine/chars/rig';
import {rooms} from './layout';
import type {Stage} from './stage';
import {Workshop} from './workshop';
import {Letters, Route} from './route';
import {Pier} from './pier';
import {Brush} from './painting';
import {Sheet} from './paper';
import {cream, diamond, place, shape, type Pen} from './draw';

// Picture only. The factory copies the original voice into the master.
export const AUDIO: {voice:string|null;bed:string|null}={voice:null,bed:null};
export function useSetData() {
  const kit=useMats();
  return useMemo(()=>{
    // Use only the empty lower five rows of the kit texture, below the hanging tools.
    kit.peg.map!.repeat.set(1,0.3125);
    kit.peg.map!.offset.set(0,0);
    kit.walk.map!.repeat.set(14,7);
    return kit;
  },[kit]);
}
type Props={d:Mats; f:number; st:Stage; cam:THREE.Vector3; vel:(THREE.Vector3|null)[]; tod:Tod};
export function SetBefore({d,st}:Props) {
  switch(rooms[st.fx.beat]) {
    case 'workshop': return <Workshop d={d} fx={st.fx}/>;
    case 'route': return <Route d={d}/>;
    case 'pier': return <Pier d={d} st={st}/>;
  }
}

function patch(g:Pen) {
  shape(g,'M42 4 L80 38 L42 90 L4 38Z',cream,4);
  place(g,diamond,42,46,0.565);
}
export function SetAfter({st,f,cam,vel}:Props) {
  const person=st.people[0];
  if (!person) return null;
  const q=charPts(person,f,cam,vel[0]);
  const {yaw,view,dir}=viewOf(person,cam,vel[0]);
  const pose=computePose(person,f,view,dir,cam);
  const look=LOOKS[person.who], scale=look.scale??1, hk=look.headK??1;
  const side=view==='side';
  // Follow the hat's bob, head roll and billboard orientation on every frame.
  return <>
    <group position={q.head} rotation={[0,yaw,0]} scale={[dir*scale/Math.sqrt(pose.sq),scale*pose.sq,scale]}>
      <group rotation={[0,0,pose.tilt-pose.lean+pose.hd]}>
        <group position={[side?-0.043:0.024,0.201*hk+pose.hat,0.055]} scale={hk}>
          <Sheet name="kite patch" p={[0,0,0]} angle={side?-0.07:person.who==='kid'?0.22:0.13}
            w={0.084} h={0.094} pixels={220} draw={patch}/>
        </group>
      </group>
    </group>
    {st.fx.beat==='route' && <Letters st={st} f={f} cam={cam}/>}
    {st.fx.beat==='paint' && <Brush st={st} f={f} cam={cam}/>}
  </>;
}
