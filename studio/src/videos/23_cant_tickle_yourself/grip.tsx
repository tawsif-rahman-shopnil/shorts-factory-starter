import {useLayoutEffect} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import type {Fx} from './stage';

// Adapt the kit's two-bone grip from 20_internet_shut_down for one free
// hand. Moving the existing joints keeps the original tapered ink and cuffs.
const V = THREE.Vector3;
const groups = (o: THREE.Object3D) => o.children.filter(c => c.type === 'Group');
const frame = (a: THREE.Vector3, b: THREE.Vector3, length: number) => {
  const y = a.clone().sub(b).divideScalar(length);
  const x = new V(y.y, -y.x, 0).normalize();
  const z = x.clone().cross(y).normalize();
  return new THREE.Matrix4().makeBasis(x, y, z).setPosition(a);
};
function reset(node: THREE.Object3D) {
  node.matrixAutoUpdate = true;
  node.updateMatrix();
}
function offset(node: THREE.Object3D, x: number, y: number, roll = 0) {
  reset(node);
  if (!(x || y || roll)) return;
  node.matrixAutoUpdate = false;
  node.matrix.multiply(new THREE.Matrix4().makeRotationZ(roll));
  node.matrix.elements[12] += x;
  node.matrix.elements[13] += y;
}
function reach(arm: THREE.Object3D, target: THREE.Vector3, side: number, weight: number,
    lift: number, towardLeft: boolean) {
  const [elbow] = groups(arm), [hand] = groups(elbow);
  for (const part of [arm, elbow, hand]) reset(part);
  offset(arm, 0, lift);
  if (!weight) return;
  const shoulder = new V().setFromMatrixPosition(arm.matrix);
  const a = -elbow.position.y, b = -hand.position.y;
  const joint = elbow.position.clone().applyMatrix4(arm.matrix);
  const wrist = hand.position.clone().applyMatrix4(elbow.matrix).applyMatrix4(arm.matrix);
  // Fist centre lies 8 mm beyond the wrist pivot.
  const direction = towardLeft ? -1 : 1;
  target.x -= direction * 0.008;
  const delta = target.clone().sub(shoulder);
  const d = Math.max(0.001, delta.length()), axis = delta.divideScalar(d);
  const along = (a * a - b * b + d * d) / (2 * d);
  const bend = Math.sqrt(Math.max(0.00016, a * a - along * along));
  // Bend out from the vest, keeping the forearm below the contact point.
  const pole = new V(towardLeft ? 0.3 : side * 0.7, -1, 0.13);
  pole.addScaledVector(axis, -pole.dot(axis)).normalize();
  joint.lerp(shoulder.clone().addScaledVector(axis, along).addScaledVector(pole, bend), weight);
  wrist.lerp(target, weight);
  const upper = frame(shoulder, joint, a), lower = frame(joint, wrist, b);
  const fist = new THREE.Matrix4().makeRotationZ(direction * Math.PI / 2).setPosition(wrist);
  arm.matrixAutoUpdate = elbow.matrixAutoUpdate = hand.matrixAutoUpdate = false;
  arm.matrix.copy(upper);
  elbow.matrix.copy(upper).invert().multiply(lower);
  hand.matrix.copy(lower).invert().multiply(fist);
}

export function poseContacts(root: THREE.Object3D, fx: Fx) {
  const [skeleton] = groups(root), [hips] = groups(skeleton);
  const torso = groups(hips)[2], [left, right, neck] = groups(torso);
  const [head] = groups(neck), [face] = groups(head);
  const hero = root.name === 'char:youngman';
  const lift = hero ? fx.lift : 0, nod = hero ? fx.nod : 0;
  offset(torso, -0.018 * lift, 0, 0.068 * lift);
  offset(neck, 0, -0.027 * nod + 0.017 * lift, -0.088 * nod);
  offset(face, 0, -0.026 * nod);
  torso.updateWorldMatrix(true, false);
  for (const side of [-1, 1] as const) {
    const goal = fx.contacts.find(c => 'char:' + c.who === root.name && c.side === side);
    const point = goal ? torso.worldToLocal(new V(...goal.palm)) : new V();
    reach(side < 0 ? left : right, point, side, goal?.weight ?? 0, lift * 0.045, !hero);
  }
  torso.updateMatrixWorld(true);
}

export function Grip({fx}: {fx: Fx}) {
  const scene = useThree(s => s.scene);
  // Start from Fiber's authored transforms on every frame, including seeks.
  useLayoutEffect(() => {
    for (const root of scene.children) {
      if (root.name.startsWith('char:')) poseContacts(root, fx);
    }
  }, [scene, fx]);
  return null;
}
