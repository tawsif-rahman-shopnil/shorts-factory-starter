import React from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {cl, ease, pop, S, shotAt} from '../../engine/core/clock';
import {camAt} from '../../engine/camera/camera';
import {painted, type Pen} from './art';
import {cue} from './stage';
import type {Beat} from './layout';

// Big on-screen text for numbers, names, date and place, always in the top third of the frame.
// It is drawn in front of the camera at the subject's focus distance, so the lens blur leaves it sharp.
type Line = {s: string; at: number; row: number};
const LINES: Partial<Record<Beat, Line[]>> = {
  blowout: [{s: '17,000 ft', at: cue.height, row: 0}],
  date: [{s: '10 June 1990', at: cue.june, row: 0}, {s: 'England', at: cue.england, row: 1}],
  route: [{s: 'British Airways', at: cue.ba + 2, row: 0}],
  souls: [{s: '87', at: cue.n87, row: 0}],
  pulled: [{s: 'Captain Tim Lancaster', at: cue.tim, row: 0}],
  grab: [{s: 'Nigel Ogden', at: cue.nigel, row: 0}],
  copilot: [{s: 'Alastair Atchison', at: cue.alastair, row: 0}],
  back: [{s: '5 months', at: cue.five + 1, row: 0}],
  screws: [{s: '90', at: S('screws') + 1, row: 0}, {s: '84 / 90', at: cue.n84, row: 0}],
  hands: [{s: 'কয়েকটা হাত, যারা ছাড়েনি।', at: cue.hands, row: 0}],
};
const ROW_Y = [0.165, 0.255];   // centre of each text row, fraction of the frame height from the top

function paint(s: string) {
  return painted('txt:' + s, 2048, 360, (g: Pen, w: number, h: number) => {
    const bn = /[\u0980-\u09ff]/.test(s);
    let px = bn ? 190 : 210;
    const font = (n: number) => `900 ${n}px "Archivo Black", "Noto Sans Bengali", sans-serif`;
    g.font = font(px);
    const width = g.measureText(s).width;
    if (width > w * 0.9) { px *= (w * 0.9) / width; g.font = font(px); }
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineJoin = 'round';
    g.lineWidth = px * 0.2; g.strokeStyle = '#120f1a'; g.strokeText(s, w / 2, h * 0.54);
    g.fillStyle = '#ffffff'; g.fillText(s, w / 2, h * 0.54);
  });
}

/** which lines show at frame f (each pops in on its word and stays to the end of the beat; a later line on the same row replaces it) */
export function textAt(f: number): {s: string; k: number; row: number}[] {
  const beat = shotAt(f).name as Beat, list = LINES[beat] ?? [];
  const out: {s: string; k: number; row: number}[] = [];
  for (const row of [0, 1]) {
    const on = list.filter(l => l.row === row && f >= l.at);
    const l = on[on.length - 1];
    if (l) out.push({s: l.s, k: cl((f - l.at) / 6), row});
  }
  return out;
}

const mats = new Map<string, THREE.MeshBasicMaterial>();
const geo = new THREE.PlaneGeometry(1, 1);
function mat(s: string) {
  if (!mats.has(s)) mats.set(s, new THREE.MeshBasicMaterial({map: paint(s), alphaTest: 0.5, depthTest: false, depthWrite: true,
    toneMapped: false, fog: false}));
  return mats.get(s)!;
}

export function Overlay({f}: {f: number}) {
  const {camera} = useThree();
  const lines = textAt(f);
  if (!lines.length) return null;
  const cam = camera as THREE.PerspectiveCamera;
  const d = Math.min(12, Math.max(0.6, camAt(f / 30).focus));
  const th = Math.tan((cam.fov * Math.PI) / 360), H = 2 * d * th, W = H * cam.aspect;
  const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion);
  const up = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion);
  return <>{lines.map(({s, k, row}) => {
    const y = (0.5 - ROW_Y[row]) * H, sc = 0.55 + 0.45 * pop(ease(k));
    const p = cam.position.clone().addScaledVector(fwd, d).addScaledVector(up, y);
    return <mesh key={s} geometry={geo} material={mat(s)} position={p} quaternion={cam.quaternion}
      scale={[W * 0.94 * sc, W * 0.94 * (360 / 2048) * sc, 1]} renderOrder={999}/>;
  })}</>;
}
