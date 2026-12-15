import {useLayoutEffect} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {dryPalm, wetPalm} from './layout';
import type {Fx} from './stage';

// Adapt the studio's two-bone grip to a stationary, round left hand. Work in
// the torso's coordinate system because the kit cut-out faces the moving lens.
const groups = (o:THREE.Object3D) => o.children.filter(c=>c.type==='Group');
const V=THREE.Vector3;
function segment(a:THREE.Vector3,b:THREE.Vector3,length:number) {
  const y=a.clone().sub(b).divideScalar(length);
  const x=new V(y.y,-y.x,0).normalize();
  return new THREE.Matrix4().makeBasis(x,y,x.clone().cross(y).normalize()).setPosition(a);
}
export function PalmGrip({fx}:{fx:Fx}) {
  const scene=useThree(s=>s.scene);
  useLayoutEffect(()=>{
    const character=scene.getObjectByName('char:baker');
    if(!character) return;
    const [skeleton]=groups(character), [hips]=groups(skeleton), torso=groups(hips)[2];
    const [arm]=groups(torso), [elbow]=groups(arm), [hand]=groups(elbow);
    const k=fx.beat==='wet_hand' ? 1 : fx.reach;
    for(const bone of [arm,elbow,hand]) {
      bone.matrixAutoUpdate=k===0;
      bone.updateMatrix();
    }
    if(!k) return;
    torso.updateWorldMatrix(true,false);
    const palm=fx.beat==='wet_hand'?wetPalm:dryPalm;
    const goal=torso.worldToLocal(new V(...palm));
    goal.x+=0.008;
    const wrist=hand.position.clone().applyMatrix4(elbow.matrix).applyMatrix4(arm.matrix).lerp(goal,k);
    const shoulder=arm.position, a=-elbow.position.y, b=-hand.position.y;
    const dir=wrist.clone().sub(shoulder), d=dir.length();
    dir.normalize();
    const across=(d*d+a*a-b*b)/(2*d), offset=Math.sqrt(Math.max(0,a*a-across*across));
    const bend=new V(-dir.y,dir.x,0).normalize();
    const point=shoulder.clone().addScaledVector(dir,across).addScaledVector(bend,offset);
    const upper=segment(shoulder,point,a), lower=segment(point,wrist,b);
    const grip=new THREE.Matrix4().makeRotationZ(-Math.PI/2).setPosition(wrist);
    arm.matrix.copy(upper);
    elbow.matrix.copy(upper).invert().multiply(lower);
    hand.matrix.copy(lower).invert().multiply(grip);
    arm.updateMatrixWorld(true);
  },[scene,fx]);
  return null;
}
