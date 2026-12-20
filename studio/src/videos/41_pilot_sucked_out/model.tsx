import React from 'react';
import {amber, Art, circle, cream, deep, fill, ink, label, line, navy, painted, pill, red, rounded,
  sea, silver, Solid, tau, useDrawing, white, type Pen} from './art';
import {modelX} from './layout';
import type {Fx} from './stage';

// Card coordinates: 1640 x 2120 px, origin at the centre after the translate in print().
export const CARD = {w: 1.64, h: 2.12, y: 1.62};
export const BRUM: [number, number] = [-150, -520], MALAGA: [number, number] = [160, 560];
export const RING: [number, number, number] = [0, -170, 560];
export const WINDOW: [number, number] = [-70, -660], ENGINE: [number, number] = [-200, 430];

function land(g: Pen, pts: number[][], c: string) { fill(g, pts, c, 10); }
function route(g: Pen, fx: Fx) {
  rounded(g, -760, -980, 1520, 1960, 60, '#79b4d6');
  for (let i = 0; i < 9; i++) line(g, [[-700, -900 + i * 220], [700, -900 + i * 220]], '#8cc0de', 4);
  // two stylised land masses, north and south (no real borders drawn)
  land(g, [[-430, -930], [-120, -960], [90, -760], [40, -520], [120, -330], [-60, -250], [-330, -300], [-420, -520], [-520, -700]], '#cfe3b0');
  land(g, [[-560, 260], [-100, 180], [380, 230], [560, 380], [520, 720], [300, 900], [-120, 880], [-480, 700], [-620, 470]], '#e8d6a6');
  // dashed route, drawn up to the progress point; a small plane leads it
  const [ax, ay] = BRUM, [bx, by] = MALAGA, t = fx.route;
  const px = ax + (bx - ax) * t, py = ay + (by - ay) * t;
  g.setLineDash([46, 34]); line(g, [[ax, ay], [px, py]], deep, 20); g.setLineDash([]);
  if (t > 0.02 && t < 0.98) {
    g.save(); g.translate(px, py); g.rotate(Math.atan2(by - ay, bx - ax) + Math.PI / 2);
    fill(g, [[0, -60], [14, -20], [70, 10], [70, 24], [14, 10], [10, 46], [28, 60], [-28, 60], [-10, 46], [-14, 10], [-70, 24], [-70, 10], [-14, -20]], white, 8);
    g.restore();
  }
  for (const [[x, y], k, name, dy] of [[BRUM, fx.brum, 'Birmingham', -95], [MALAGA, fx.malaga, 'Malaga', 110]] as const) {
    circle(g, x, y, 46, ink); circle(g, x, y, 34, k > 0.5 ? amber : '#5b7486');
    if (k > 0) { g.globalAlpha = k; circle(g, x, y, 34 + 40 * k, 'rgba(255,190,70,0.35)'); g.globalAlpha = 1; }
    rounded(g, x - 300, y + dy - 62, 600, 124, 30, ink);
    rounded(g, x - 288, y + dy - 50, 576, 100, 22, k > 0.5 ? cream : '#c9d3da');
    label(g, name, x, y + dy + 4, 86, deep, 540);
  }
}

function topJet(g: Pen, fx: Fx) {
  rounded(g, -760, -980, 1520, 1960, 60, '#2f5f86');
  for (let i = 0; i < 8; i++) line(g, [[-760 + i * 217, -980], [-760 + i * 217, 980]], '#3a6c94', 4);
  // top-down twinjet, nose up: wings mid-body, two engines on the rear fuselage, T-tail at the bottom
  const body = (c: string, e: number) => { g.beginPath(); g.moveTo(0, -880); g.bezierCurveTo(95, -860, 110, -700, 110, -560);
    g.lineTo(110, 640); g.quadraticCurveTo(100, 800, 0, 860); g.quadraticCurveTo(-100, 800, -110, 640); g.lineTo(-110, -560);
    g.bezierCurveTo(-110, -700, -95, -860, 0, -880); g.closePath(); g.fillStyle = c; g.fill(); if (e) { g.lineWidth = e; g.strokeStyle = ink; g.stroke(); } };
  for (const s of [-1, 1]) {
    fill(g, [[s * 100, -120], [s * 680, 180], [s * 690, 260], [s * 100, 110]], '#c4d5de', 12);
    fill(g, [[s * 70, 700], [s * 330, 800], [s * 330, 850], [s * 60, 830]], '#c4d5de', 10);
  }
  body(cream, 14);
  line(g, [[0, 640], [0, 860]], navy, 30);
  for (const s of [-1, 1]) {
    const lit = s < 0 ? fx.engine : 0;
    rounded(g, s * 200 - 70, 330, 140, 250, 60, ink);
    rounded(g, s * 200 - 56, 344, 112, 222, 50, lit > 0.5 ? red : silver);
    if (lit > 0) { g.globalAlpha = 0.45 * lit; circle(g, s * 200, 455, 190, red); g.globalAlpha = 1; }
    line(g, [[s * 110, 420], [s * 140, 440]], ink, 18);
  }
  // flight-deck windows; the captain's (left) one is open
  fill(g, [[-80, -690], [-10, -720], [-10, -640], [-90, -620]], '#ffffff', 10);
  fill(g, [[80, -690], [10, -720], [10, -640], [90, -620]], '#355f7e', 10);
  circle(g, WINDOW[0], WINDOW[1], 70 + 10 * Math.sin(fx.arrow * 20), 'rgba(255,255,255,0.0)');
  // red dashed arrow, window -> left rear engine
  const t = fx.arrow;
  if (t > 0) {
    const P = (u: number): [number, number] => { const q = 1 - u, mx = -330, my = -150;
      return [q * q * WINDOW[0] + 2 * q * u * mx + u * u * ENGINE[0], q * q * WINDOW[1] + 2 * q * u * my + u * u * (ENGINE[1] - 120)]; };
    const pts: number[][] = []; for (let i = 0; i <= 40; i++) pts.push(P(t * i / 40));
    g.setLineDash([50, 30]); line(g, pts, ink, 34); line(g, pts, red, 22); g.setLineDash([]);
    const [x, y] = P(t), [x0, y0] = P(Math.max(0, t - 0.03)), a = Math.atan2(y - y0, x - x0);
    g.save(); g.translate(x, y); g.rotate(a); fill(g, [[40, 0], [-36, -34], [-36, 34]], red, 9); g.restore();
  }
}

function screws(g: Pen, fx: Fx) {
  rounded(g, -760, -980, 1520, 1960, 60, '#e9e1cf');
  const [cx, cy, R] = RING, nRed = Math.round(84 * fx.red);
  circle(g, cx, cy, R + 70, '#cfc4ab'); circle(g, cx, cy, R - 70, '#e9e1cf');
  for (let i = 0; i < 90; i++) {
    const a = tau * i / 90 - Math.PI / 2, x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R, bad = i < nRed;
    circle(g, x, y, 22, ink); circle(g, x, y, 16, bad ? red : '#9fb0bb');
    g.save(); g.translate(x, y); g.rotate(a + 0.7); line(g, [[-10, 0], [10, 0]], ink, 5); g.restore();
  }
  // right size vs wrong size, side by side
  const screw = (x: number, y: number, r: number, len: number, c: string) => {
    rounded(g, x - r * 1.9, y - 40, r * 3.8, 40, 12, ink); rounded(g, x - r * 1.9 + 8, y - 32, r * 3.8 - 16, 24, 8, c);
    rounded(g, x - r, y, 2 * r, len, r * 0.6, ink); rounded(g, x - r + 7, y + 4, 2 * r - 14, len - 14, r * 0.4, c);
    for (let k = 1; k < len / 40; k++) line(g, [[x - r, y + k * 40], [x + r, y + k * 40 - 14]], ink, 6);
  };
  rounded(g, -680, 560, 1360, 360, 40, '#d6ccb4');
  screw(-260, 620, 46, 250, silver);
  circle(g, -260, 890, 0, ink);
  const slide = 1 - fx.wrong;
  g.save(); g.globalAlpha = Math.min(1, fx.wrong * 3);
  screw(260 + 700 * slide, 620, 30, 228, '#e09a7c');
  g.restore();
  // tick / cross marks under each
  line(g, [[-320, 905], [-280, 940], [-190, 860]], '#2f8f5f', 22);
  if (fx.wrong > 0.6) { line(g, [[210, 860], [300, 950]], red, 22); line(g, [[300, 860], [210, 950]], red, 22); }
}

function print(g: Pen, fx: Fx) {
  g.translate(820, 1060);
  rounded(g, -816, -1056, 1632, 2112, 69, '#fff3dc');
  if (fx.beat === 'route') route(g, fx);
  else if (fx.beat === 'engine') topJet(g, fx);
  else screws(g, fx);
}

const back = pill(1.837, 2.347, 0.154, 0.091);
export function Model({fx}: {fx: Fx}) {
  const map = useDrawing(1640, 2120, g => print(g, fx));
  return <group position={[modelX, CARD.y, 0]} name="card room">
    <Solid name="desk" c="#5d7f9e" p={[0, -1.36, 0.4]} s={[14, 0.24, 9]}/>
    <Solid name="blue field" c="#6f95b8" p={[0, 1.5, -1.4]} s={[30, 18, 0.24]} cast={false}/>
    <Solid c="#7ea3c3" p={[-7, 1.5, 3]} s={[0.24, 18, 9]} cast={false}/>
    <Solid c="#7ea3c3" p={[7, 1.5, 3]} s={[0.24, 18, 9]} cast={false}/>
    <Solid c="#6a8fb1" p={[0, 6, 3]} s={[14, 0.2, 9]} cast={false}/>
    <Solid c="#6a8fb1" p={[0, 1.5, 7.5]} s={[14, 18, 0.2]} cast={false}/>
    <Solid c={deep} p={[0, -1.19, -0.03]} s={[2.03, 0.1, 0.7]}/>
    <Solid c={sea} geo={back} p={[0, 0, -0.146]}/>
    <Art name="illustrated card" map={map} w={CARD.w} h={CARD.h} lit/>
    <Solid c={navy} p={[0, 1.05, 0.02]} s={[0.84, 0.08, 0.06]}/>
    <Solid c={amber} p={[0, 1.05, 0.06]} s={[0.6, 0.03, 0.02]}/>
  </group>;
}
export {painted};
