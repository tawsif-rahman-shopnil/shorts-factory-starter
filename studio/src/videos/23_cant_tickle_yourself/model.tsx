import React, {useMemo} from 'react';
import * as THREE from 'three';
import {bodyTex, hatTex, headTex, INK, type PartTex} from '../../engine/chars/charparts';
import type {V3} from '../../engine/core/clock';
import type {Mats} from '../../engine/kits/grocery/store';
import {LOBE, MARK, STAND} from './layout';
import {Block, Pin} from './workshop';
import {Ring, Trace} from './signals';
import type {Fx} from './stage';

type G = CanvasRenderingContext2D;
const sheet = new THREE.PlaneGeometry();
const hinge: V3 = [-0.069, 0.766, 0.065];
const route: V3[] = [
  [LOBE[0], LOBE[1] - 0.041, 0.068], [-0.157, 0.938, 0.068],
  [-0.174, 0.789, 0.068], [-0.15, 0.681, 0.068], [-0.105, 0.63, 0.068],
  [MARK[0] - 0.078, MARK[1], 0.068],
];

// Draw once at millimetre scale, just like the kit's cut-out textures.
function plate(key: string, w: number, h: number, draw: (g: G) => void): PartTex {
  const c = document.createElement('canvas');
  const density = w > 600 ? 1.5 : 3;
  c.width = Math.ceil(w * density); c.height = Math.ceil(h * density);
  const g = c.getContext('2d')!;
  g.scale(density, density); g.translate(w / 2, h / 2);
  g.lineCap = g.lineJoin = 'round';
  draw(g);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  return {key, tex, w: w / 1000, h: h / 1000, ax: w / 2000, ay: h / 2000};
}
function Paper({part, p}: {part: PartTex; p: V3}) {
  return <mesh geometry={sheet} layers={3} position={[p[0] + part.w / 2 - part.ax,
    p[1] + part.ay - part.h / 2, p[2]]} scale={[part.w, part.h, 1]}>
    <meshBasicMaterial map={part.tex} alphaTest={0.5} alphaToCoverage toneMapped={false}/>
  </mesh>;
}

function panel(g: G) {
  g.fillStyle = '#244353'; g.fillRect(-450, -655, 900, 1310);
  g.lineWidth = 10; g.strokeStyle = '#e6af60'; g.strokeRect(-423, -628, 846, 1256);
  g.strokeStyle = '#3b5d67'; g.lineWidth = 2.6;
  for (let x = -360; x <= 360; x += 60) {
    g.beginPath(); g.moveTo(x, -610); g.lineTo(x, 610); g.stroke();
  }
  for (let y = -600; y <= 600; y += 60) {
    g.beginPath(); g.moveTo(-407, y); g.lineTo(407, y); g.stroke();
  }
  g.translate(0, -184);
  g.strokeStyle = '#729595'; g.lineWidth = 4;
  g.beginPath(); g.arc(0, 0, 357, 0, Math.PI * 2); g.stroke();
  for (let i = 0; i < 60; i++) {
    g.rotate(Math.PI / 30);
    g.beginPath(); g.moveTo(0, 365); g.lineTo(0, i % 5 ? 373 : 388); g.stroke();
  }
}

function section(g: G) {
  const ink = (d: string, colour: string, w: number) => {
    g.strokeStyle = colour; g.lineWidth = w; g.stroke(new Path2D(d));
  };
  const fill = (d: string, colour: string) => {g.fillStyle = colour; g.fill(new Path2D(d));};
  // A right-facing profile leaves the occipital end of the section on the left.
  fill('M-44 35 Q-13 92 -7 171 L35 171 Q21 101 39 44Z', '#efb497');
  ink('M-44 35 Q-13 92 -7 171 M35 171 Q21 101 39 44', INK, 7);
  const brain = 'M-196 17 C-228 1 -224 -48 -200 -63 C-204 -97 -181 -125 -146 -128 ' +
    'Q-126 -172 -84 -155 C-53 -190 -12 -181 6 -162 C48 -173 74 -147 78 -125 ' +
    'C111 -116 120 -80 102 -57 Q127 -20 93 0 Q82 26 52 23 Q40 61 5 56 ' +
    'Q-33 69 -56 37 Q-92 14 -139 31 Q-182 51 -196 17Z';
  fill(brain, '#f68b99');
  g.save(); g.clip(new Path2D(brain));
  fill('M-240 -1 Q-207 20 -193 -7 Q-172 27 -121 1 Q-76 -18 -42 16 Q9 48 38 2 Q86 1 123 -42 L121 104 L-260 91Z', '#ce5e79');
  g.restore();
  ink(brain, INK, 9);
  for (const d of [
    'M-201 -65 Q-165 -79 -156 -47 Q-147 -14 -175 -9',
    'M-146 -128 Q-153 -97 -113 -96 Q-77 -95 -91 -63',
    'M-85 -156 Q-59 -143 -68 -123',
    'M5 -163 C-27 -146 -35 -128 -18 -108 Q5 -84 -13 -63',
    'M79 -124 Q42 -137 41 -103 Q43 -79 19 -79',
    'M101 -56 Q76 -73 59 -43 Q45 -21 21 -29',
    'M-121 23 C-124 -26 -81 -43 -44 -21 Q-28 -10 -37 7',
    'M-50 -105 Q-36 -84 -49 -62 Q-61 -49 -50 -31',
    'M5 54 Q-18 17 9 3 Q24 -8 47 7',
  ]) ink(d, '#8b3c59', 7);
  ink('M-184 -89 Q-173 -111 -153 -110 M-123 -132 Q-115 -145 -96 -139 M-41 -157 Q-29 -166 -16 -159', '#ffd2bf', 8);
  // The exposed face and the button row echo the live volunteer.
  fill('M124 -55 Q168 -82 210 -63 L209 -52 Q154 -63 130 -39Z', INK);
  g.fillStyle = INK; g.beginPath(); g.ellipse(172, -3, 17, 25, 0, 0, Math.PI * 2); g.fill();
  ink('M151 100 Q178 104 202 97', INK, 8);
}

function cerebellum(g: G) {
  // Smaller, densely spaced folds below the posterior arc of the cerebrum.
  const outline = new Path2D('M-75 4 Q-87 -21 -58 -34 Q-42 -55 -17 -44 Q3 -56 29 -39 ' +
    'Q62 -41 72 -13 Q90 13 62 31 C44 57 3 53 -19 39 Q-70 43 -75 4Z');
  g.fillStyle = '#1ab4a8'; g.fill(outline);
  g.save(); g.clip(outline);
  g.lineWidth = 24; g.strokeStyle = '#14767f'; g.translate(-6, 10); g.stroke(outline); g.restore();
  for (let i = 0; i < 6; i++) {
    g.save(); g.translate(-55 + 20 * i, 0); g.rotate(0.125);
    const h = 28 - 1.5 * (i - 2.5) ** 2;
    g.beginPath(); g.moveTo(1, -h); g.bezierCurveTo(-14, -7, 4, 3, -5, h);
    g.strokeStyle = '#134756'; g.lineWidth = 6; g.stroke();
    g.translate(6, -4); g.strokeStyle = '#80efd1'; g.lineWidth = 3.8; g.stroke();
    g.restore();
  }
  g.strokeStyle = INK; g.lineWidth = 9; g.stroke(outline);
}

function Link({a, b, width}: {a: V3; b: V3; width: number}) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  return <Block p={[a[0] + dx / 2, a[1] + dy / 2, a[2]]}
    s={[width, Math.hypot(dx, dy), 0.021]} r={[0, 0, -Math.atan2(dx, dy)]} m={INK}/>;
}
function TeachingArm({swing, m}: {swing: number; m: Mats}) {
  const hand: V3 = [0.354 - 0.147 * swing, 0.689 - 0.064 * swing - 0.085 * Math.sin(Math.PI * swing), 0.085];
  const dx = hand[0] - hinge[0], dy = hand[1] - hinge[1], d = Math.hypot(dx, dy);
  const b = Math.sqrt(0.255 ** 2 - d ** 2 / 4) / d;
  const elbow: V3 = [hinge[0] + dx / 2 + b * dy, hinge[1] + dy / 2 - b * dx, hand[2]];
  return <>
    <Link a={hinge} b={elbow} width={0.037}/><Link a={elbow} b={hand} width={0.032}/>
    {[hinge, elbow].map(([x, y], i) => <group key={i} position={[x, y, 0.076]}>
      <Pin p={[0, 0, 0]} radius={0.038} depth={0.064} m={INK}/>
      <Pin p={[0, 0, 0.033]} radius={0.025} depth={0.019} m={m.brass}/>
      <Pin p={[0, 0, 0.045]} radius={0.009} depth={0.01} m={INK}/>
    </group>)}
    <Pin p={hand} radius={0.04} depth={0.044} m={INK}/>
  </>;
}

export function Model({fx, m}: {fx: Fx; m: Mats}) {
  const drawings = useMemo(() => ({
    grid: plate('board', 900, 1310, panel), cut: plate('brain', 480, 430, section),
    lobe: plate('lobe', 190, 140, cerebellum),
  }), []);
  return <group position={[STAND, 0, 0]} name="jointed teaching model">
    <Block p={[0, 0.115, -0.035]} s={[0.87, 0.23, 0.365]} m={m.woodD}/>
    <Block p={[0, 0.244, -0.035]} s={[0.95, 0.032, 0.43]} m={m.shelf}/>
    <Block p={[0, 0.92, -0.136]} s={[0.916, 1.32, 0.088]} m={m.woodFrame}/>
    <Paper p={[0, 0.92, -0.08]} part={drawings.grid}/>
    <Paper p={[0, 0.395, 0]} part={bodyTex('youngman', 'side')}/>
    {[0.555, 0.625, 0.695].map(y => <group position={[0.004, y, 0.011]} key={y}>
      <Pin p={[0, 0, 0]} radius={0.014} depth={0.014} m={INK}/>
      <Pin p={[0, 0, 0.012]} radius={0.009} depth={0.008} m={m.cream}/>
    </group>)}
    <Paper p={[0, 1.09, 0.015]} part={headTex('youngman', 'side')}/>
    <Paper p={[0, 1.09, 0.032]} part={drawings.cut}/>
    <Paper p={LOBE} part={drawings.lobe}/>
    <group position={[-0.282, 1.246, 0.05]} rotation={[0, 0, 0.166 * fx.brim]}>
      <Paper p={[0.29, -0.156 + 0.026 * fx.brim, 0]} part={hatTex('youngman', 'side')!}/>
    </group>
    <Pin p={[-0.282, 1.256, 0.064]} radius={0.019} depth={0.035} m={m.brass}/>
    {fx.highlight > 0 && <group position={LOBE} scale={[1, 0.78, 1]}>
      <Ring a={fx.highlight} r={0.126 - 0.024 * fx.highlight} z={0.009} thin/>
    </group>}
    <TeachingArm swing={fx.swing} m={m}/>
    <Trace points={route} progress={fx.trace}/>
  </group>;
}
