import React, {useEffect, useMemo} from 'react';
import * as THREE from 'three';
import {texture} from './atlas';
import {Ball, Drum, Solid, slab, TAU, flat} from './models';
import {BRASS, CM, DIAL, GOLD, INK, PAGE, RULER, ZERO} from './layout';
import {Moon, Earth} from './planets';
import type {Surfaces} from './surfaces';
import type {Fx} from './stage';

type Pen = CanvasRenderingContext2D;
const cream = '#fff5d8';
function stamp(g: Pen, colour: string, x: number, y: number, rx: number, ry = rx, tilt = 0) {
  g.fillStyle = colour; g.beginPath(); g.ellipse(x, y, rx, ry, tilt, 0, TAU); g.fill();
}
function icon(g: Pen, i: number) {
  g.lineWidth = 14;
  if (i === 0) {
    g.strokeStyle = '#174743';
    g.beginPath(); g.moveTo(0, 79); g.quadraticCurveTo(9, 29, -7, -27); g.stroke();
    stamp(g, '#24694b', -33, 32, 51, 20, 0.53);
    stamp(g, '#1f7959', 39, 13, 51, 19, -0.63);
    stamp(g, '#a32d4d', -6, -37, 46, 44);
    stamp(g, '#ff6572', -26, -51, 21, 36, -0.57);
    stamp(g, '#ffa092', 9, -50, 20, 39, 0.59);
  } else if (i === 1) {
    g.strokeStyle = '#a2401c';
    for (let j = 0; j < 8; j++) {
      g.beginPath(); g.moveTo(0, -62); g.lineTo(0, -86); g.stroke(); g.rotate(TAU / 8);
    }
    stamp(g, '#a2401c', 0, 0, 49); stamp(g, '#fff7a8', 0, 0, 37);
  } else if (i === 2) {
    g.fillStyle = '#ffd570'; g.strokeStyle = '#8d281e';
    g.beginPath(); g.moveTo(-34, 52); g.bezierCurveTo(-102, -36, 9, -69, 65, -79);
    g.quadraticCurveTo(85, 56, -34, 52); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(-58, 78); g.lineTo(34, -39);
    g.moveTo(11, -9); g.lineTo(-14, -16); g.moveTo(-13, 23); g.lineTo(14, 22); g.stroke();
  } else {
    g.strokeStyle = cream;
    for (let j = 0; j < 6; j++) {
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -87);
      g.moveTo(-19, -68); g.lineTo(0, -46); g.lineTo(19, -68); g.stroke();
      g.rotate(TAU / 6);
    }
  }
}

function seasons(stretch: number) {
  return texture(1024, 1024, g => {
    g.translate(512, 512);
    const colours = ['#a0d458', '#ffb92c', '#f16936', '#2895bb'];
    const shift = [0, -0.59, 0.39, -0.36, 0];
    const edges = shift.map((offset, i) => i * TAU / 4 - Math.PI / 2 + stretch * offset);
    for (let i = 0; i < 4; i++) {
      const a = edges[i], b = edges[i + 1], mid = (a + b) / 2;
      g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 511, a, b); g.closePath();
      g.fillStyle = colours[i]; g.fill(); g.lineWidth = 11; g.strokeStyle = INK; g.stroke();
      g.save(); g.translate(Math.cos(mid) * 335, Math.sin(mid) * 335); icon(g, i); g.restore();
    }
    stamp(g, INK, 0, 0, 197); stamp(g, '#1b394a', 0, 0, 183);
    for (let i = 0; i < 24; i++) {
      g.fillStyle = '#fff4bf'; g.fillRect(-4, -476, 8, i % 3 ? 18 : 28);
      g.rotate(TAU / 24);
    }
  });
}

const needle = slab([[-0.025, -0.045], [-0.016, 0.09], [0, 0.13], [0.016, 0.09], [0.025, -0.045]], 0.018);
export function SeasonDial({fx}: {fx: Fx}) {
  const dial = useMemo(() => seasons(fx.stretch), [fx.stretch]);
  useEffect(() => () => dial.dispose(), [dial]);
  return <group position={DIAL} name="season dial">
    <Solid p={[0, -0.234, -0.064]} s={[0.327, 0.169, 0.133]} col={GOLD} />
    <Drum p={[0, 0, -0.031]} s={[0.314, 0.102, 0.314]} rot={flat} col={GOLD} />
    <mesh position={[0, 0, 0.032]}>
      <circleGeometry args={[0.289, 96]} />
      <meshBasicMaterial map={dial} />
    </mesh>
    <mesh position={[0, 0, 0.035]}>
      <torusGeometry args={[0.295, 0.014, 10, 88]} />
      <meshBasicMaterial color={BRASS} />
    </mesh>
    <Solid geo={needle} p={[0, 0, 0.062]} rot={[0, 0, -fx.pointer]} col="#ffe889" lit={false} />
    <Ball p={[0, 0, 0.077]} s={0.033} col="#e3522c" />
  </group>;
}

function calendar(second: boolean) {
  return texture(768, 624, g => {
    g.fillStyle = cream; g.fillRect(0, 0, 768, 624);
    g.fillStyle = second ? '#147471' : '#d5412c'; g.fillRect(0, 0, 768, 136);
    for (let i = 0; i < 12; i++) {
      const x = 39 + (i % 4) * 179, y = 167 + 146 * Math.floor(i / 4);
      g.fillStyle = i === 0 && second ? '#f7bc64' : '#e0dccc';
      g.fillRect(x, y, 151, 116);
      g.fillStyle = second ? '#1f8280' : '#bf4637'; g.fillRect(x, y, 151, 21);
      for (let j = 0; j < 15; j++) {
        g.fillStyle = j % 5 === 0 ? '#d34432' : '#38465b';
        g.fillRect(x + 11 + j % 5 * 28, y + 34 + Math.floor(j / 5) * 27, 15, 15);
      }
    }
  });
}
function Year({progress}: {progress: number}) {
  const pages = useMemo(() => [calendar(false), calendar(true)], []);
  return <group position={PAGE} name="year calendar">
    <Solid p={[0, -0.511, -0.076]} s={[0.084, 1.002, 0.081]} col={GOLD} />
    <Solid p={[0, 0, -0.022]} s={[0.563, 0.461, 0.053]} col={INK} />
    <mesh position={[0, 0, 0.013]}>
      <planeGeometry args={[0.538, 0.437]} />
      <meshBasicMaterial map={pages[1]} />
    </mesh>
    {progress < 1 && <group position={[0, 0.22, 0.026 - 0.104 * progress]} rotation={[-TAU * progress, 0, 0]}>
      <mesh position={[0, -0.2185, 0]}>
        <planeGeometry args={[0.538, 0.437]} />
        <meshBasicMaterial map={pages[0]} side={THREE.DoubleSide} />
      </mesh>
    </group>}
    {[-1, 1].map(i => <mesh key={i} position={[i * 0.157, 0.215, 0]} rotation={[0, Math.PI / 2, 0]}>
      <torusGeometry args={[0.051, 0.012, 10, 32]} />
      <meshBasicMaterial color={BRASS} />
    </mesh>)}
  </group>;
}

// The scale is magnified. A single spacing constant drives the printed divisions
// and the centre of the sliding Moon, so they coincide exactly at both stops.
const rulerWidth = 1.38;
function rule() {
  return texture(1536, 308, g => {
    g.fillStyle = cream; g.fillRect(0, 0, 1536, 308);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#263354'; g.font = '900 102px "Archivo Black", sans-serif';
    g.fillText('cm', 202, 176);
    for (let i = 0; i <= 4; i++) {
      const x = 1536 * (0.5 + (ZERO + CM * i) / rulerWidth);
      g.fillStyle = i === 4 ? '#c83224' : INK;
      g.fillRect(x - 9, 10, 18, 120);
      g.fillText(String(i), x, 213);
      if (i < 4) for (let j = 1; j < 10; j++) {
        g.fillRect(x + (1536 * CM / rulerWidth) * j / 10 - 2.5, 10, 5, j === 5 ? 73 : 42);
      }
    }
  });
}
const marker = slab([[-0.043, 0.052], [0.043, 0.052], [0, -0.039]], 0.018);
export function MeasuringSlide({d, fx}: {d: Surfaces; fx: Fx}) {
  const face = useMemo(rule, []);
  const x = ZERO + 4 * CM * fx.slide;
  return <>
    <Year progress={fx.page} />
    <group position={RULER} name="magnified slide">
      <Solid p={[0, -0.152, 0]} s={[1.434, 0.349, 0.188]} col={GOLD} />
      <mesh position={[0, -0.157, 0.106]}>
        <planeGeometry args={[rulerWidth, 0.276]} />
        <meshBasicMaterial map={face} />
      </mesh>
      <Solid p={[0, 0.044, 0]} s={[1.376, 0.036, 0.071]} col="#4d3440" />
      <Solid p={[0.18, 0.042, 0.055]} s={[0.736, 0.02, 0.014]} col={BRASS} lit={false} />
      <mesh position={[0.18, 0.043, 0.07]}>
        <planeGeometry args={[0.739, 0.016]} />
        <meshBasicMaterial color="#ffe887" transparent opacity={fx.scaleLight} depthWrite={false} />
      </mesh>
      <group position={[-0.518, 0.181, 0]} rotation={[0, 0, -0.27]}>
        <Earth d={d} p={[0, 0, 0]} r={0.158} turn={-0.62} />
      </group>
      <group position={[x, 0, 0]}>
        {/* Keep the carriage face 10 mm in front of the lit rail throughout the slide. */}
        <Solid p={[0, 0.071, 0]} s={[0.066, 0.069, 0.16]} col={BRASS} />
        <Moon p={[0, 0.184, 0]} r={0.107} d={d} />
        <Solid p={[0, 0.014, 0.129]} geo={marker} col="#db3526" lit={false} />
      </group>
    </group>
  </>;
}
