import React from 'react';
import {PORT} from './layout';
import {amber, Art, circle, cream, cylinder, deep, fill, grad, ink, line, painted, polygon,
  rounded, silver, Solid, teal, useDrawing, type Pen, across} from './model';
import {Window} from './window';
import {Fracture} from './fracture';
import type {Fx} from './stage';

function board(g: Pen, w: number, h: number) {
  g.fillStyle = grad(g, h, '#132e55', '#276483', '#102c49');
  g.fillRect(0, 0, w, h);
  for (let i = 0; i < w; i += 40) {
    const c = i % 160 ? '#bdebf20c' : '#bdebf21b';
    line(g, [[i, 0], [i, h]], c, 1.4);
    line(g, [[0, i], [w, i]], c, 1.4);
  }
}
function stressContour(g: Pen, oval: boolean, i: number, p: number, spread: number) {
  const r = PORT, d = 0.057 + 0.073 * i, m = r + d;
  const arc = Math.PI * spread;
  g.beginPath();
  if (oval) {
    g.ellipse(0, 0, m, m + 0.08, 0, Math.PI / 4 - arc, Math.PI / 4 + arc);
  } else {
    // Pinch only the two incident sides. The other three corners stay open.
    const near = d * (1 - 0.71 * p);
    g.moveTo(-r, m); g.lineTo(r - 0.41, m);
    g.bezierCurveTo(r - 0.2, m, r - 0.08, r + near, r, r + near);
    g.arc(r, r, near, Math.PI / 2, 0, true);
    g.bezierCurveTo(r + near, r - 0.08, m, r - 0.2, m, r - 0.41);
    g.lineTo(m, -r); g.arc(r, -r, d, 0, -Math.PI / 2, true);
    g.lineTo(-r, -m); g.arc(-r, -r, d, -Math.PI / 2, -Math.PI, true);
    g.lineTo(-m, r); g.arc(-r, r, d, Math.PI, Math.PI / 2, true);
    g.closePath();
  }
  g.lineWidth = 0.022 + p * 0.004;
  g.strokeStyle = '#914117'; g.stroke();
  g.lineWidth = 0.012 + p * 0.005;
  g.strokeStyle = amber; g.stroke();
}
function Contours({fx}: {fx: Fx}) {
  const oval = fx.beat === 'oval', close = fx.beat === 'crack';
  const map = useDrawing(1536, 1536, g => {
    g.translate(768, 768); g.scale(740, -740);
    for (let i = 0; i < 4; i++) stressContour(g, oval, i, fx.pressure, fx.spread);
    if (!oval) {
      const p = fx.pressure;
      const glow = g.createRadialGradient(PORT, PORT, 0, PORT, PORT, 0.15);
      glow.addColorStop(0, 'rgba(255,125,25,' + p * 0.97 + ')');
      glow.addColorStop(1, 'rgba(255,156,38,0)');
      g.fillStyle = glow;
      g.fillRect(PORT - 0.157, PORT - 0.157, 0.314, 0.314);
    }
  });
  return <>
    <Window type={close ? 'metal' : 'sample'} oval={oval} colour="#b2c5c4"/>
    {!close && <Solid name="sample backing" p={[0, 0, -0.18]} s={[1.973, 2.114, 0.118]} c={deep}/>}
    <Art name="inner glass" map={painted('window insert', 512, 640, (g, w, h) => {
      g.fillStyle = grad(g, h, '#164373', '#3988aa', '#a0e2ec'); g.fillRect(0, 0, w, h);
      fill(g, [[0, 387], [350, 0], [420, 0], [0, 471]], '#ffffff29');
      fill(g, [[0, 523], [475, 0], [495, 0], [0, 550]], '#ffffff30');
    })} p={[0, 0, -0.104]} w={1.18} h={1.34}/>
    <Art name="load contours" map={map} p={[0, 0, 0.058]} w={1536 / 740} h={1536 / 740} opacity={1}/>
    {close && <Fracture length={fx.fracture}/>}
  </>;
}

const coupon = polygon([[-0.195, PORT], [PORT, PORT], [PORT, -0.067], [1.456, -0.067],
  [1.456, 1.196], [-0.195, 1.196]], 0.091, 0.009);
const jaw = polygon([[-0.105, -0.24], [0.044, -0.24], [0.111, -0.176], [0.111, 0.176],
  [0.044, 0.24], [-0.105, 0.24]], 0.224, 0.014);
function Fatigue({fx}: {fx: Fx}) {
  const p = fx.pressure;
  return <group name="notched test coupon" position={[PORT, PORT, 0]} scale={[1 + 0.067 * p, 1 - 0.022 * p, 1]}>
    <group position={[-PORT, -PORT, 0]}>
      <Solid geo={coupon} p={[0, 0, -0.055]} c={silver}/>
      <Solid p={[0.623, 1.155, 0.016]} s={[1.44, 0.015, 0.012]} c={cream}/>
      {[-1, 1].map(s => <group key={s} position={[s === 1 ? 1.455 : -0.195, 0.864, 0]} scale={[-s, 1, 1]}>
        <Solid geo={jaw} c={deep}/>
        <Solid p={[-0.21, 0, -0.043]} s={[0.24, 0.178, 0.09]} c={teal}/>
        {[-0.105, 0, 0.105].map(y => <Solid key={y} p={[0, y, 0.139]} c={silver} s={[0.113, 0.024, 0.018]}/>)}
      </group>)}
      <Fracture length={fx.fracture} fine/>
    </group>
  </group>;
}

// Seen end-on, the floor and rows of seats identify the section even when
// the camera moves close enough to crop the outer wings.
function crossSection(g: Pen) {
  circle(g, 512, 512, 508, ink);
  circle(g, 512, 512, 495, cream);
  circle(g, 512, 512, 458, '#7ca9ab');
  circle(g, 512, 512, 430, ink);
  circle(g, 512, 512, 418, '#27536e');
  g.save(); g.beginPath(); g.arc(512, 512, 414, 0, Math.PI * 2); g.clip();
  g.fillStyle = grad(g, 942, '#244b66', '#50939b', '#16374e');
  g.fillRect(0, 0, 1024, 1024);
  for (const x of [234, 350, 674, 790]) {
    rounded(g, x - 35, 658, 70, 101, 7, ink);
    rounded(g, x - 52, 512, 104, 187, 26, '#152e4d');
    rounded(g, x - 43, 523, 86, 164, 22, '#227b81');
    rounded(g, x - 39, 528, 78, 52, 11, cream);
  }
  g.fillStyle = ink; g.fillRect(128, 733, 785, 44);
  g.fillStyle = '#a3c6c5'; g.fillRect(128, 741, 785, 17);
  for (const x of [120, 810]) rounded(g, x, 380, 94, 105, 44, '#aad9e8');
  g.restore();
}
const root = polygon([[0.86, -0.28], [1.85, -0.171], [1.89, -0.212], [0.85, -0.445]], 0.18, 0.02);
function Section({p}: {p: number}) {
  const overlay = useDrawing(1280, 1280, g => {
    g.translate(640, 640); g.scale(540, -540);
    // The dashed unloaded diameter has a fixed radius throughout the shot.
    g.setLineDash([0.047, 0.035]);
    g.beginPath(); g.arc(0, 0, 0.968, 0, Math.PI * 2);
    g.lineWidth = 0.018; g.strokeStyle = '#24324a'; g.stroke();
    g.lineWidth = 0.008; g.strokeStyle = '#e3fcff'; g.stroke();
    g.setLineDash([]);
    for (let i = 0; i < 8; i++) {
      g.save(); g.rotate(i * Math.PI / 4);
      const start = 0.56 - 0.19 * p, end = 0.736 + p * 0.17;
      fill(g, [[start, -0.028], [end - 0.112, -0.028], [end - 0.112, -0.079],
        [end, 0], [end - 0.112, 0.079], [end - 0.112, 0.028], [start, 0.028]], amber, 0.012);
      g.restore();
    }
  });
  return <>
    <group scale={1 + 0.092 * p}>
      {[-1, 1].map(s => <Solid key={s} geo={root} p={[0, 0, -0.16]} s={[s, 1, 1]} c={silver}/>)}
      <Solid name="section" geo={cylinder} rot={across} p={[0, 0, -0.14]} s={[0.99, 0.28, 0.99]} c={deep}/>
      <Art name="cabin cross section" w={2.014} h={2.014} p={[0, 0, 0.013]}
        map={painted('section', 1024, 1024, crossSection)}/>
    </group>
    <Art name="pressure and reference ring" w={1280 / 540} h={1280 / 540} p={[0, 0, 0.047]} map={overlay}/>
  </>;
}
export function Diagram({fx}: {fx: Fx}) {
  return <>
    <Art name="drafting field" p={[0, 0, -0.86]} w={12} h={12} map={painted('board', 1600, 1600, board)}/>
    {fx.beat === 'flex' ? <Section p={fx.pressure}/> : fx.beat === 'fatigue' ? <Fatigue fx={fx}/> : <Contours fx={fx}/>}
  </>;
}
