import React, {useLayoutEffect} from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {Character, seq} from '../../engine/chars/rig';
import {SK} from '../../engine/chars/charparts';
import {S, T, FPS} from '../../engine/core/clock';
import {cast} from './layout';
import type {Fx} from './stage';

// The kit solves the two feet and the contact shadow at the ground anchor.
// Pose the skeleton above it. Recompose from the kit's original transforms
// on each sample so seeking to a frame is identical to playing through it.
const extra = new THREE.Matrix4();
function offset(node: THREE.Object3D, dx: number, dy: number, rx = 0, ry = 0, rz = 0) {
  node.updateMatrix();
  node.matrixAutoUpdate = !(rx || ry || rz || dx || dy);
  if (node.matrixAutoUpdate) return;
  extra.makeRotationFromEuler(new THREE.Euler(rx, ry, rz));
  node.matrix.multiply(extra);
  node.matrix.elements[12] += dx;
  node.matrix.elements[13] += dy;
}
const joints = (part: THREE.Object3D) => part.children.filter(child => child.type === 'Group');
export function poseJump(root: THREE.Object3D, fx: Fx) {
  const [skeleton] = joints(root);
  const [hips] = joints(skeleton);
  const [left, right, torso] = joints(hips);
  const [armL, armR, neck] = joints(torso);
  const [head] = joints(neck);
  const a = 0.93 * fx.bend;
  // Equal and opposite thigh/shin rotations bring the hips down with the
  // soles level. The ankle compensates for the bend so the shoe stays flat.
  let drop = 0;
  for (const [i, thigh] of [left, right].entries()) {
    const [knee] = joints(thigh), [ankle] = joints(knee), s = i ? 1 : -1;
    const angle = thigh.rotation.z + s * a;
    drop = Math.max(drop, SK.FH - knee.position.y * Math.cos(angle)
      - ankle.position.y * Math.cos(angle + knee.rotation.z - 2 * s * a));
    offset(thigh, 0, 0, 0, 0, s * a);
    offset(knee, 0, 0, 0, 0, -2 * s * a);
    offset(ankle, 0, 0, 0, 0, s * (a + 0.17 * fx.air));
  }
  // Replace the kit cheer's little extra bounce during synchronized flight.
  const syncing = fx.air > 0 || fx.bend > 0 || fx.name === 'count' || fx.name === 'hook';
  offset(skeleton, 0, syncing ? fx.air + (drop - hips.position.y) * skeleton.scale.y : 0);
  // Swing from the shoulder in depth. Tip the chin up with the count.
  offset(armL, 0, 0, fx.backswing * 0.84, 0, -fx.backswing * 0.39);
  offset(armR, 0, 0, fx.backswing * 0.84, 0, fx.backswing * 0.39);
  offset(torso, -0.028 * fx.faceExit, 0, 0, -0.28 * fx.faceExit, 0.037 * fx.faceExit);
  offset(head, 0, 0.025 * fx.liftEyes, -0.13 * fx.liftEyes);
  const [features] = joints(head);
  if (features) offset(features, 0, 0.016 * fx.liftEyes);
}

export function JumpPose({fx}: {fx: Fx}) {
  const scene = useThree(s => s.scene);
  useLayoutEffect(() => {
    scene.traverse(o => { if (o.name.startsWith('char:')) poseJump(o, fx); });
  }, [scene, fx]);
  return null;
}

// The demonstrator's figures use the same faces, clothes and seating order.
const frontView = new THREE.Vector3(0, 1.2, 10);
const touchdown = Math.round(T('landing', 'আবার') * FPS);
export function Figurines({f, fx, weighing = false}: {f: number; fx: Fx; weighing?: boolean}) {
  const flying = fx.name === 'question' || fx.name === 'recoil' || fx.name === 'landing';
  const action = fx.name === 'landing'
    ? seq(f, [[S('landing'), 'cheer', 'happy'], [touchdown - 12, 'idle', 'surprised'],
      [touchdown + 3, 'idle', 'happy']], 9)
    : seq(f, [[S(fx.name) - 20, flying ? 'cheer' : 'idle', flying ? 'happy' : 'neutral']]);
  return <group scale={weighing ? 0.21 : 0.219}>
    {cast.filter(p => p.row < (weighing ? 3 : 2) && Math.abs(p.col) <= (weighing ? 2.5 : 2)).map(p =>
      <Character key={p.seed} f={f} cam={frontView} c={{
        who: p.who, seed: p.seed, p: [p.x, 0, 0.78 - p.row * 1.1],
        view: 'front', dir: 1, gaze: [0, 1, 6], ...action,
      }} />)}
  </group>;
}
