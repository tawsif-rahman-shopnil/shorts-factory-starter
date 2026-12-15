import {useLayoutEffect} from 'react';
import {useThree} from '@react-three/fiber';
import {Matrix4, Object3D, Vector3} from 'three';
import {pad, PENCIL_GRIP} from './layout';
import type {Actor, Pencil, Stage} from './stage';

const groups = (o: Object3D) => o.children.filter(c => c.type === 'Group');
const parts = (o: Object3D) => o.children.filter(c => c.type === 'Mesh');

// Rebuild from the authored position, rotation and scale on every seek.
// Never accumulate the acting offsets from the previously displayed frame.
function base(node: Object3D) {
  node.matrixAutoUpdate = false;
  node.updateMatrix();
  node.matrixWorldNeedsUpdate = true;
  return node.matrix;
}
function offset(node: Object3D, dy: number, turn = 0) {
  const m = base(node);
  m.elements[13] += dy;
  if (turn) m.multiply(new Matrix4().makeRotationZ(turn));
}
function scaleAt(node: Object3D, x: number, y: number, anchor: number) {
  const m = base(node);
  m.elements[13] = anchor + (m.elements[13]-anchor)*y;
  m.scale(new Vector3(x,y,1));
}

// The pencil is mounted on the sloping pad. Solve the two existing ink
// segments in torso coordinates, with the elbow above the top binding.
function segment(a: Vector3, b: Vector3, length: number) {
  const y = a.clone().sub(b).divideScalar(length);
  const x = new Vector3(y.y,-y.x,0).normalize();
  const z = x.clone().cross(y).normalize();
  return new Matrix4().makeBasis(x,y,z).setPosition(a);
}
function write(arm: Object3D, pencil: Pencil) {
  const [fore] = groups(arm), [hand] = groups(fore);
  const {x,y,depth,angle} = pencil;
  const gripX = x+PENCIL_GRIP*Math.cos(angle);
  const point = pad.point(gripX,y-PENCIL_GRIP*Math.sin(angle),depth+15);
  const wrist = arm.parent!.worldToLocal(new Vector3(...point));
  wrist.y += 0.008;
  const shoulder = new Vector3().setFromMatrixPosition(arm.matrix);
  const a = -fore.position.y, b = -hand.position.y;
  // A low elbow puts the forearm through the paper in overhead shots.
  const elbow = arm.parent!.worldToLocal(new Vector3(...pad.point(155+0.7*gripX,-250,92)));
  const upper = segment(shoulder,elbow,a), lower = segment(elbow,wrist,b);
  arm.matrix.copy(upper);
  base(fore).copy(upper).invert().multiply(lower);
  base(hand).copy(lower).invert().multiply(new Matrix4().setPosition(wrist));
}

function perform(root: Object3D, actor: Actor, pencil?: Pencil) {
  const [skeleton] = groups(root), [hips] = groups(skeleton), torso = groups(hips)[2];
  const [left,right,neck] = groups(torso), [head] = groups(neck), [face] = groups(head);
  const [eyes,brows,mouth] = parts(face), [,hat] = parts(head);
  const {jaw=0,lift=0,chin=0,roll=0,brim=0,brow=0,down=0,unison=0} = actor.acting;
  const sync = 0.168*(actor.dir ?? 1)-neck.rotation.z-torso.rotation.z;
  offset(neck,0.021*chin-0.01*brim,roll+sync*unison);
  offset(face,0.027*chin);
  // Ease the face back under the fringe when the reader lifts her chin.
  if (actor.who==='youngwoman') {
    face.matrix.elements[12] *= 1-0.66*jaw;
    face.matrix.elements[13] -= 0.018*jaw;
  }
  offset(brows,brow+0.006*lift);
  if (hat) offset(hat,-0.024*brim-0.005*lift,0.075*brim);
  scaleAt(eyes,1,1-0.3*brim,-0.004);
  // Enlarge the kit's rounded pant mouth around its own centre, keeping
  // the tongue inside the lower lip and the upper edge clear of a moustache.
  if (jaw>0) {
    scaleAt(mouth,0.68+1.07*jaw,0.19+2.05*jaw,-0.124);
    mouth.matrix.elements[13] -= (actor.who==='shopper2' ? 0.024 : 0.004)*jaw;
  } else base(mouth);
  for (const arm of [left,right]) {
    const [fore] = groups(arm), [hand] = groups(fore);
    base(fore);
    base(hand);
    offset(arm,0.037*lift,(arm===left ? -1 : 1)*0.105*lift);
  }
  if (actor.who==='expert' && pencil) write(right,pencil);
  if (actor.who==='youngwoman') {
    const [fore] = groups(right), [hand] = groups(fore);
    // In the question gesture only the near palm opens toward the audience.
    const palm = actor.act==='present' ? (actor.k??1) : actor.from?.act==='present' ? 1-(actor.k??1) : 0;
    if (palm>0) {
      offset(left,0,0.87*palm);
      offset(groups(left)[0],0,0.39*palm);
      offset(right,0,-0.19*palm);
      offset(fore,0,0.78*palm);
    }
    if (down>0) {
      // Fold the pointing elbow and rotate the existing pointing finger down.
      offset(right,0,down*(1.19-right.rotation.z));
      offset(fore,0,down*(-0.96-fore.rotation.z));
      offset(hand,0,down*(-0.32-hand.rotation.z));
    }
  }
  root.updateMatrixWorld(true);
}
export function Performance({st}: {st: Stage}) {
  const scene = useThree(s=>s.scene);
  useLayoutEffect(()=>{
    for(const actor of st.people) {
      const root = scene.getObjectByName('char:'+actor.who);
      if (root) perform(root,actor,st.fx.pencil);
    }
  },[st,scene]);
  return null;
}
