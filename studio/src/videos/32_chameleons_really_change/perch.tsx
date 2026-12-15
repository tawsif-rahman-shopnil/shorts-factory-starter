import React from 'react';
import * as THREE from 'three';
import {LOOKS} from '../../engine/chars/charparts';
import {computePose, type PersonP} from '../../engine/chars/rig';
import {charPts} from '../../engine/camera/camera';
import {V} from '../../engine/core/clock';
import {Art, oval, shape, type Pen} from './art';
import {chameleon, profile} from './animal';
import {Grove} from './grove';
import {FLANK, MARK, PERCH_Y, RED} from './layout';
import {glint, portGlass} from './motifs';
import type {Stage} from './stage';

// Use the kit's own head pivot, turn, roll and eye spacing. The ray and
// reflected miniature share the same pupil centre at every camera azimuth.
function pupil(person:PersonP,f:number,cam:THREE.Vector3) {
  const rig=computePose(person,f,'front',1,cam), head=charPts(person,f,cam).head;
  const model=LOOKS[person.who], k=model.headK!, sc=model.scale!;
  const yaw=Math.atan2(cam.x-person.p[0],cam.z-person.p[2]);
  const roll=rig.tilt-rig.lean+rig.hd;
  const squash=1-0.22*Math.abs(rig.turn);
  const point=V(k*(0.16*rig.turn+squash*(0.024*rig.look-0.083)),k*rig.lookY,0.052)
    .applyAxisAngle(V(0,0,1),roll).multiply(V(sc/Math.sqrt(rig.sq),sc*rig.sq,sc))
    .applyAxisAngle(V(0,1,0),yaw).add(head);
  return {point,yaw,roll};
}
function reflection(g:Pen,amount:number) {
  oval(g,0,0,14,20,'#231725');
  g.save(); g.scale(0.019*amount,0.019*amount); profile(g); g.restore();
  oval(g,-5,-10,3.7,4.4,'#fff');
  oval(g,7,8,1.6,1.6,'#ffbe94');
}

function Beam({a,b,t,white=false,fade=1}:{
  a:THREE.Vector3;b:THREE.Vector3;t:number;white?:boolean;fade?:number;
}) {
  if(t<=0 || fade<=0) return null;
  const d=b.clone().sub(a), w=d.length()*1000;
  const turn=new THREE.Quaternion().setFromUnitVectors(V(1,0,0),d.normalize());
  return <group position={a.clone().lerp(b,0.5)} quaternion={turn}>
    <Art name={white?'daylight':'red reflection'} w={w+112} h={140} pixels={2304} fade={fade}
      draw={g=>{
        g.translate(-w/2,0);
        const tip=w*t;
        const c=white?'#fffce6':RED;
        g.beginPath(); g.moveTo(0,0); g.lineTo(tip,0);
        for(const [width,alpha] of [[46,0.09],[28,0.19],[13,1]]) {
          g.lineWidth=width; g.globalAlpha=alpha; g.strokeStyle=c; g.stroke();
        }
        if(white) shape(g,'M0 -21 L'+tip+' 0 L0 21Z','#fffeed72');
        g.lineWidth=3; g.strokeStyle=white?'#fff':'#ffb288'; g.stroke();
        glint(g,tip,0,white?19:15);
      }}/>
  </group>;
}

export function Perch({st,cam,f}:{st:Stage;cam:THREE.Vector3;f:number}) {
  const {fx,people}=st;
  const p=V(MARK,FLANK+(fx.lift+fx.breath)/1000,0.052);
  const eye=people.length?pupil(people[0],f,cam):null;
  const fade=eye?fx.glow:1;
  return <>
    <group position={[0,PERCH_Y,0]}><Grove/></group>
    <Art name="chameleon" p={[0,FLANK,0.018]} w={1340} h={840} pixels={3072}
      draw={g=>chameleon(g,fx)}/>
    {fx.window>0 && <group position={[p.x,p.y,0.033]} scale={fx.window}>
      <Art name="shoulder window" w={294} h={294} pixels={1024}
        draw={g=>portGlass(g,120,fx.gap,1,fx.flash,fx.beat==='calm'?2:3)}/>
    </group>}
    <Beam a={V(-0.784,PERCH_Y+1.536,0.051)} b={p} t={fx.white} white fade={fade}/>
    <Beam a={p} b={eye?.point??V(1.42,0.702,0.034)} t={fx.out} fade={fade}/>
    {fx.flash>0 && fx.window===0 && <Art p={[p.x,p.y,0.071]} name="contact" w={112} h={112} pixels={292}
      draw={g=>glint(g,0,0,53*fx.flash)}/>}
    {eye && fx.image>0 &&
      <group name="char:kid:reflection" position={eye.point} rotation={[0,eye.yaw,0]}>
        <Art name="pupil reflection" w={38} h={48} pixels={256} angle={eye.roll} fade={fx.image}
          draw={g=>reflection(g,fx.image)}/>
      </group>}
  </>;
}
