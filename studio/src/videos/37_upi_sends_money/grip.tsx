import {useLayoutEffect} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {phone} from './layout';
// Based on the cut-out arm solver from 18_mosquitoes_went_extinct.
import type {Fx} from './stage';

const groups = (o: THREE.Object3D) => o.children.filter(child => child.type === 'Group');
const V = THREE.Vector3;

// Aim the two existing cut-out bones along the solved segments. Keep the
// transverse axis in the plane of the drawing, including on mirrored rigs.
function segment(a: THREE.Vector3, b: THREE.Vector3, length: number) {
  const y = a.clone().sub(b).divideScalar(length);
  const x = new V(y.y, -y.x, 0);
  if (x.lengthSq() < 0.00001) x.set(1, 0, 0);
  const z = x.normalize().clone().cross(y).normalize();
  return new THREE.Matrix4().makeBasis(x, y, z).setPosition(a);
}
function pin(arm: THREE.Object3D, target: THREE.Vector3, side: number, blend: number) {
  const [elbow] = groups(arm), [hand] = groups(elbow);
  const bones = [arm, elbow, hand];
  // Always start from the original rig pose, even when seeking backwards.
  for (const b of bones) {
    b.matrixAutoUpdate = blend === 0;
    b.updateMatrix();
  }
  if (!blend) return;
  const shoulder = arm.position.clone();
  const len = -elbow.position.y, fore = -hand.position.y;
  const start = elbow.position.clone().applyMatrix4(arm.matrix);
  const wrist = hand.position.clone().applyMatrix4(elbow.matrix).applyMatrix4(arm.matrix);
  const delta = target.clone().sub(shoulder), d = Math.max(0.001, delta.length());
  const dir = delta.divideScalar(d);
  const across = (d * d + len * len - fore * fore) / (2 * d);
  const bend = Math.sqrt(Math.max(0.0004, len * len - across * across));
  const normal = new V(side * 0.56, -1, 0);
  normal.addScaledVector(dir, -normal.dot(dir)).normalize();
  start.lerp(shoulder.clone().addScaledVector(dir, across).addScaledVector(normal, bend), blend);
  // The cut-out rotates toward the lens. Keep the tapping forearm on the
  // viewer's side of the glass, with its elbow outside the left bezel.
  if (side > 0 && arm.parent) {
    const elbowWorld = arm.parent.localToWorld(start.clone());
    elbowWorld.x = Math.min(elbowWorld.x, phone[0] - 0.13);
    elbowWorld.z = Math.max(elbowWorld.z, phone[2] + 0.056);
    start.copy(arm.parent.worldToLocal(elbowWorld));
  }
  wrist.lerp(target, blend);
  const upper = segment(shoulder, start, len), lower = segment(start, wrist, fore);
  const palm = new THREE.Matrix4().makeRotationZ(side * 1.56).setPosition(wrist);
  arm.matrix.copy(upper);
  elbow.matrix.copy(upper).invert().multiply(lower);
  hand.matrix.copy(lower).invert().multiply(palm);
  arm.updateMatrixWorld(true);
}


// Re-solve from world coordinates after Fiber has installed this frame's pose.
// Reset both arms on unpinned frames as the same rig can survive a cut.
export function Grip({fx}:{fx:Fx}) {
  const scene=useThree(s=>s.scene);
  useLayoutEffect(()=>{
    scene.updateMatrixWorld(true);
    for(const root of scene.children) {
      if(!root.name.startsWith('char:')) continue;
      const [skeleton]=groups(root), [hips]=groups(skeleton);
      const torso=groups(hips)[2], arms=groups(torso);
      for (const side of [-1,1] as const) {
        const goal=fx.contacts.find(c=>root.name==='char:'+c.who && c.side===side);
        const point=goal ? torso.worldToLocal(new V(...goal.to)) : new V();
        pin(arms[side<0?0:1],point,side,goal?.k ?? 0);
      }
    }
  },[scene,fx]);
  return null;
}
