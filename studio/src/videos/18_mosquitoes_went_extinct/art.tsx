import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import type {V3} from '../../engine/core/clock';

export const ink = '#30212b', cream = '#fff2cf', white = '#fffaf6', gold = '#ffc24c';
export const teal = '#277c7b', dark = '#193e49', red = '#db3942';
export type Pen = CanvasRenderingContext2D;
export type Print = (g: Pen) => void;
type Colour = string | CanvasGradient;

export function paint(g: Pen, fill: Colour | null, width = 0, edge: Colour = ink) {
  if (fill) {g.fillStyle = fill; g.fill();}
  if (width) {g.strokeStyle = edge; g.lineWidth = width; g.stroke();}
}
export function oval(g: Pen, x: number, y: number, rx: number, ry: number, fill: Colour | null,
  width = 0, edge: Colour = ink, angle = 0) {
  g.beginPath();
  g.ellipse(x, y, rx, ry, angle, 0, 2 * Math.PI);
  paint(g, fill, width, edge);
}
export function box(g: Pen, x: number, y: number, w: number, h: number, radius: number,
  fill: Colour | null, width = 0, edge: Colour = ink) {
  g.beginPath(); g.roundRect(x, y, w, h, radius); paint(g, fill, width, edge);
}
export function path(g: Pen, d: string, fill: Colour | null, width = 0, edge: Colour = ink) {
  const shape = new Path2D(d);
  if (fill) {g.fillStyle = fill; g.fill(shape);}
  if (width) {g.strokeStyle = edge; g.lineWidth = width; g.stroke(shape);}
}
export function gradient(g: Pen, y0: number, y1: number, stops: [number, string][]) {
  const c = g.createLinearGradient(0, y0, 0, y1);
  for (const [q, colour] of stops) c.addColorStop(q, colour);
  return c;
}
export function stamp(g: Pen, draw: Print, x: number, y: number, width: number, height = width, angle = 0) {
  g.save(); g.translate(x, y); g.rotate(angle); g.scale(width / 1000, height / 1000); g.translate(-500, -500);
  draw(g); g.restore();
}

// Every print is immutable. Hinges, flight, gaze and contact are mesh transforms,
// so the browser never has to rasterise a changing canvas in the frame loop.
const surfaces = new Map<Print, Map<number, THREE.CanvasTexture>>();
function texture(draw: Print, resolution: number) {
  let sizes = surfaces.get(draw);
  if (!sizes) { sizes = new Map(); surfaces.set(draw, sizes); }
  let tex = sizes.get(resolution);
  if (!tex) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = resolution;
    const g = canvas.getContext('2d')!;
    g.scale(resolution / 1000, resolution / 1000);
    g.lineCap = 'round'; g.lineJoin = 'round';
    draw(g);
    tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    sizes.set(resolution, tex);
  }
  return tex;
}

const quad = new THREE.PlaneGeometry(1, 1);
const cube = new THREE.BoxGeometry(1, 1, 1);
const colours = new Map<string, THREE.Material>();
function toon(colour: string) {
  if (!colours.has(colour)) colours.set(colour, lookToon({color: colour}));
  return colours.get(colour)!;
}
export function Block({p, s, col, mat, shadow = true, name}: {
  p: V3; s: V3; col?: string; mat?: THREE.Material; shadow?: boolean; name?: string;
}) {
  return <mesh position={p} scale={s} geometry={cube} material={mat ?? toon(col!)}
    name={name} castShadow={shadow} receiveShadow dispose={null} />;
}
type Card = {draw: Print; p: V3; w: number; h?: number; rot?: number; tint?: string;
  res?: number; cast?: boolean; mirror?: boolean; name?: string};
export function Art({draw, p, w, h = w, rot = 0, tint = '#ffffff', res = 512,
  cast = false, mirror = false, name}: Card) {
  if (w < 0.0001 || h < 0.0001) return null;
  return <mesh name={name ?? draw.name} geometry={quad} position={p} scale={[mirror ? -w : w, h, 1]}
    rotation={[0, 0, rot]} castShadow={cast} layers={3}>
    <meshBasicMaterial map={texture(draw, res)} color={tint} alphaTest={0.42}
      alphaToCoverage side={THREE.DoubleSide} fog={false} />
  </mesh>;
}

export const shadow: Print = g => {
  oval(g, 500, 500, 474, 338, '#bd9359');
  oval(g, 500, 454, 453, 284, '#956347');
};
export const sun: Print = g => {
  oval(g, 500, 500, 490, 490, '#f99931');
  oval(g, 500, 490, 472, 476, gradient(g, 0, 1000,
    [[0, '#fff8c8'], [0.38, '#ffe987'], [1, '#ffb53a']]));
  path(g, 'M82 420 Q126 181 364 81', null, 18, '#fffbd3');
};
export const mote: Print = g => oval(g, 500, 500, 412, 412, '#ffdd4d', 83, '#a95121');
export const bubble: Print = g => {
  oval(g, 500, 500, 410, 410, '#4ba8aa', 59, '#95eee1');
  path(g, 'M199 490 Q220 241 480 199', null, 82, '#e2fff3');
};
