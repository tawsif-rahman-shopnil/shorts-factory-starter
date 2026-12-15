import React, {useLayoutEffect, useRef} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {ease} from '../../engine/core/clock';
import {Art, INK, ink, oval, rect, shape, stroke, type Pen} from './art';
import {CHESTNUT, CUFF} from './layout';
import {jacket} from './motifs';
import type {Fx, Stage} from './stage';

function wrist(g: Pen,prickle: number) {
  // Local zero is the elbow. The three short tips line up with the model.
  g.translate(0,-100);
  shape(g,'M-19 1 Q-28 70 -18 171 Q-19 204 -3 207 Q21 212 19 170 Q29 56 21 0Z','#ffe2b3',8);
  shape(g,'M-15 23 Q-18 156 -6 197 Q-7 103 -3 23Z','#e9af87');
  shape(g,'M-29 -7 Q0 -21 32 -7 L35 46 Q0 62 -35 46Z',CUFF,8);
  stroke(g,'M-29 29 Q0 42 30 29','#ffd46a',7);
  stroke(g,'M-12 -5 L-11 17','#79ddd1',6);
  for(let i=0;i<3;i++) {
    const k=ease((prickle-0.16*i)/0.66);
    if(k<=0) continue;
    const y=78+40*i;
    oval(g,20,y,1+7*k,8,'#ffc085',4);
    stroke(g,'M24 '+y+' q'+(26*k)+' -3 '+(38*k)+' -11',INK,5);
  }
}

function movie(g: Pen,u: number) {
  rect(g,-84,-143,168,286,24,'#46647c',10);
  rect(g,-74,-130,148,253,17,'#122433',6);
  const k=ease(u*2.25);
  g.save();
  g.beginPath(); g.roundRect(-67,-123,134,239,13); g.clip();
  g.fillStyle='#237e88'; g.fillRect(-70,-125,140,245);
  g.globalAlpha=k;
  g.fillStyle='#372746'; g.fillRect(-70,-125,140,245);
  g.globalAlpha=1-k;
  stroke(g,'M-68 53 Q-39 83 0 69 T68 26','#47b5ab',10);
  stroke(g,'M-63 -51 Q-18 -62 0 -83 L60 -105','#47b5ab',8);
  const note='M-21 25 L-21 -45 L37 -62 L37 11';
  ink(g,note,'#ffdb65',14,4);
  oval(g,-33,31,21,16,'#ffdb65',4,INK,-0.51);
  oval(g,24,17,20,15,'#ffdb65',4,INK,-0.51);
  g.globalAlpha=k;
  const swing=ease((u-0.33)/0.67);
  shape(g,'M-22 48 L46 58 L105 129 H-61Z','#ff9c42');
  rect(g,-46,-88,96,159,7,'#080d20',7);
  rect(g,-36,-77,77,138,3,'#ffd072');
  const x=34-52*swing;
  shape(g,'M-41 -79 L'+x+' '+(-80+19*swing)+' L'+x+' '+(60+19*swing)+' L-41 64Z','#311b31',7);
  oval(g,x-10,5,6,7,'#ffde81');
  if(swing>0) {
    g.globalAlpha=swing;
    shape(g,'M4 59 Q-3 35 9 15 L3 -23 L23 -31 L40 -14 V61Z','#0e1026');
    oval(g,13,-6,3,5,'#fff3bc');
    oval(g,27,-8,3,5,'#fff3bc');
  }
  g.restore();
  stroke(g,'M-17 -120 H17 M-16 132 H16',INK,7);
}

function mane(g: Pen,amount: number) {
  // Hand and head scale never change. The roots stay still. Only the locks fan out.
  const upper=ease(amount/0.78), lower=ease((amount-0.19)/0.81);
  for(const s of [-1,1]) {
    g.save(); g.scale(s,1);
    const a=57*upper, b=206*upper, c=185*lower;
    const outline='M-8 -268 L133 -259 Q195 -263 '+(240+a)+' '+(-186-a)+
      ' L'+(222+a)+' '+(-174-a)+' L'+(307+b)+' '+(-97-120*upper)+
      ' L'+(264+0.37*b)+' -116 L'+(332+c)+' '+(-4-67*lower)+
      ' L'+(287+0.3*c)+' -36 L'+(308+0.89*c)+' '+(102-51*lower)+
      ' L266 40 L247 120 L212 92 L183 264 L147 216 L93 306 L52 271 L-8 317Z';
    shape(g,outline,'#623027',14);
    shape(g,'M-13 -251 L126 -240 L'+(212+a)+' '+(-206-a)+' L202 -141 L'+
      (284+b*0.82)+' '+(-110-106*upper)+' L237 -65 L'+(290+c*0.92)+' '+(-15-50*lower)+
      ' L244 0 L'+(276+0.73*c)+' '+(62-34*lower)+' L221 27 L184 118 L147 49 '+
      'L145 207 L103 171 L88 265 L49 210 L-14 270Z',CHESTNUT);
    shape(g,'M98 -191 L195 -176 L174 -113 L'+(265+0.65*b)+' '+(-110-70*upper)+
      ' L185 -44 L'+(251+0.58*c)+' '+(6-39*lower)+' L163 14 L115 -54Z','#dc8043');
    g.restore();
  }
  // Chest ruff bridges both shoulders.
  shape(g,'M-125 -223 Q-4 -253 122 -226 L152 -58 L109 -108 L102 64 L51 15 L16 130 L-46 62 '+
    'L-80 106 L-114 -30 L-158 8Z','#d27a40');
  shape(g,'M-129 -194 L128 -191 L65 -36 L36 -92 L-10 -11 L-67 -109 L-83 -57Z','#89402a');
  stroke(g,'M-108 111 L-75 143 L-49 129 M36 163 L62 134 L83 149','#70301f',11);
}
function forelock(g: Pen) {
  shape(g,'M-178 52 Q-170 -2 -103 -32 L-133 -63 L-45 -41 Q-22 -92 62 -89 L44 -50 '+
    'L157 -68 L117 -26 Q186 -11 197 58 Q112 17 78 38 L103 72 Q14 27 -11 94 L-48 49 L-112 80 L-99 28Z',
    '#592d23',12);
  shape(g,'M-84 5 L-10 -13 L21 -58 L14 -17 L113 -45 Q52 16 -10 9Z','#994626');
}

const joints = (o: THREE.Object3D) => o.children.filter(n=>n.type==='Group');
const up = new THREE.Vector3(0,0,1);
type Held = React.RefObject<THREE.Group|null>;

// Use the front-view kit hierarchy for both hands. Write local matrices from
// absolute angles on each seek so replaying a frame never accumulates rotation.
function fitArm(arm: THREE.Object3D,upper: number,lower: number) {
  const fore=joints(arm)[0];
  for(const [part,angle] of [[arm,upper],[fore,lower-upper]] as const) {
    part.matrixAutoUpdate=false;
    part.matrix.compose(part.position,new THREE.Quaternion().setFromAxisAngle(up,angle),part.scale);
  }
  return fore;
}
function follow(ref: Held, joint: THREE.Object3D) {
  if(!ref.current) return;
  joint.updateWorldMatrix(true,false);
  ref.current.matrixAutoUpdate=false;
  ref.current.matrix.copy(joint.matrixWorld);
  ref.current.updateMatrixWorld(true);
}

export function Costume({st}: {st: Stage}) {
  const scene=useThree(s=>s.scene), {fx}=st, person=st.people[0];
  const body=useRef<THREE.Group>(null), tuft=useRef<THREE.Group>(null);
  const arm=useRef<THREE.Group>(null), phone=useRef<THREE.Group>(null);
  const viewer=person.who==='youngwoman', screen=fx.beat==='screen';
  const lift=0.36+0.96*fx.arm, bend=0.42+2.24*fx.arm;
  // Keep the screen outside the hair silhouette as the elbow lowers.
  const carry=screen ? -0.32-0.92*fx.phone : -0.31;
  const palm=screen ? -2.37-0.08*fx.phone : -0.43;
  useLayoutEffect(()=>{
    const root=scene.getObjectByName('char:'+person.who);
    if(!root) return;
    const hips=joints(joints(root)[0])[0], torso=joints(hips)[2];
    const [right,left,neck]=joints(torso), head=joints(neck)[0], face=joints(head)[0];
    const armL=fitArm(left,viewer?lift:0.56,viewer?bend:0.29);
    const armR=fitArm(right,viewer?carry:-0.56,viewer?palm:-0.29);
    const shirt=torso.children.find(o=>o.type==='Mesh')!;
    shirt.visible=viewer;
    face.matrixAutoUpdate=false;
    face.updateMatrix();
    face.matrix.elements[13]-=0.021*fx.glance;
    root.updateWorldMatrix(true,true);
    follow(body,torso);
    follow(tuft,head);
    follow(arm,armL);
    follow(phone,joints(armR)[0]);
    return ()=>{
      for(const joint of [left,right,armL,armR,face]) joint.matrixAutoUpdate=true;
      shirt.visible=true;
    };
  },[scene,person,viewer,lift,bend,carry,palm,fx.glance]);

  if(!viewer) return <>
    <group ref={body}>
      <Art name="chestnut mantle" p={[0,0.213,0.029]} w={1110} h={684} pixels={1552} draw={g=>mane(g,fx.fur)}/>
    </group>
    <group ref={tuft}>
      <Art name="tousled hair" p={[0,0.215,0.016]} w={444} h={236} pixels={768} draw={forelock}/>
    </group>
  </>;
  return <>
    <group ref={arm}>
      <Art name="teal cuff" p={[0,-0.1,0.014]} w={172} h={258} pixels={620} draw={g=>wrist(g,fx.chill)}/>
    </group>
    {screen && <group ref={phone}>
      <group rotation={[0,0,-palm-0.11]} position={[0,0,-0.016]}>
        <Art name="silent phone" p={[-0.039,0.125,0]} w={208} h={318} pixels={560} draw={g=>movie(g,fx.door)}/>
      </group>
    </group>}
    {fx.quilt>0 && <group ref={body}>
      <Art name="open jacket" p={[0,0.242,0.029]} w={620} h={520} pixels={1136}
        draw={g=>jacket(g,fx.quilt,fx.reach)}/>
    </group>}
  </>;
}
