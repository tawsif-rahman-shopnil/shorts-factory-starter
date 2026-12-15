import {useLayoutEffect} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {crank, modelY, modelZ, rise, top} from './layout';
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
  wrist.lerp(target, blend);
  const upper = segment(shoulder, start, len), lower = segment(start, wrist, fore);
  const palm = new THREE.Matrix4().makeRotationZ(side * 1.56).setPosition(wrist);
  arm.matrix.copy(upper);
  elbow.matrix.copy(upper).invert().multiply(lower);
  hand.matrix.copy(lower).invert().multiply(palm);
  arm.updateMatrixWorld(true);
}
export function Grip({fx}: {fx: Fx}) {
  const scene = useThree(state => state.scene);
  useLayoutEffect(() => {
    scene.updateMatrixWorld(true);
    scene.traverse(root => {
      if (!root.name.startsWith('char:')) return;
      const [skeleton] = groups(root), [hips] = groups(skeleton);
      const torso = groups(hips)[2], [left, right] = groups(torso);
      if (root.name === 'char:youngwoman') {
        const angle = 0.525 + fx.lower * 0.99;
        for (const s of [-1, 1]) {
          const target = new V(-0.165 + 0.255 * s, top + 0.019 + 0.126 * Math.cos(angle),
            -0.39 - 0.126 * Math.sin(angle) + 0.012);
          pin(s < 0 ? left : right, torso.worldToLocal(target), s, s < 0 ? 1 : fx.grip);
        }
      } else {
        const s = root.name === 'char:expert' ? -1 : 1;
        const target = new V(s * 0.469, modelY - rise * (1 - fx.lift) + 0.027, modelZ - crank);
        pin(left, torso.worldToLocal(target), -1, fx.grip);
      }
    });
  }, [scene, fx]);
  return null;
}
