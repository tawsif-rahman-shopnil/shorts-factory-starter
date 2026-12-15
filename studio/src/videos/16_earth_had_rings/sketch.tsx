import React from 'react';
import {land, texture} from './atlas';
import {PAPER} from './layout';
import {TAU} from './models';
import type {Fx} from './stage';

type Pen = CanvasRenderingContext2D;
const sepia = '#713e25';
const cx = -0.082, radius = 0.282;

function oldMap(g: Pen) {
  g.save();
  g.translate(cx, 0);
  g.beginPath(); g.arc(0, 0, radius, 0, TAU);
  g.fillStyle = '#f0d197'; g.fill(); g.clip();
  // A small orthographic map, ruled in pencil. Only the near hemisphere prints.
  for (const coast of land) {
    const xyz = coast.map(([lon, lat]) => {
      const a = (lon - 29) * Math.PI / 180, b = lat * Math.PI / 180;
      return [radius * Math.sin(a) * Math.cos(b), -radius * Math.sin(b), Math.cos(a)];
    });
    if (xyz.every(p => p[2] < 0)) continue;
    g.beginPath();
    xyz.forEach(([x, y, z], i) => {
      const px = z < 0 ? Math.sign(x) * Math.sqrt(radius ** 2 - y ** 2) : x;
      if (i === 0) g.moveTo(px, y); else g.lineTo(px, y);
    });
    g.closePath();
    g.fillStyle = '#bf8a54'; g.fill();
    g.strokeStyle = sepia; g.lineWidth = 0.0043; g.stroke();
  }
  g.strokeStyle = 'rgba(99,51,26,0.52)'; g.lineWidth = 0.0019;
  for (const r of [0.44, 0.84]) {
    g.beginPath(); g.ellipse(0, 0, radius * r, radius, 0, 0, TAU); g.stroke();
  }
  for (const t of [-0.61, -0.3, 0, 0.3, 0.61]) {
    g.beginPath(); g.moveTo(-radius, radius * t);
    g.quadraticCurveTo(0, radius * (t + 0.088), radius, radius * t); g.stroke();
  }
  for (let i = 0; i < 68; i++) {
    const a = i * 0.043 + 0.25, x = Math.cos(a) * radius, y = Math.sin(a) * radius;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + 0.024, y - 0.037); g.stroke();
  }
  g.restore();
  g.strokeStyle = sepia; g.lineWidth = 0.009;
  g.beginPath(); g.arc(cx, 0, radius, 0, TAU); g.stroke();
  g.lineWidth = 0.0025;
  g.beginPath(); g.ellipse(cx - 0.004, 0.002, radius + 0.009, radius + 0.005, 0, 0.7, 5.75); g.stroke();
}

// Draw the far arc first, the globe next and the near arc last. Lift the
// graphite in progressively longer gaps as it approaches the missing section.
function trace(g: Pen, amount: number, back: boolean) {
  g.save(); g.translate(cx, 0); g.rotate(-0.23);
  for (const lane of [0, 1]) {
    const rx = 0.714 - 0.034 * lane, ry = 0.168 - 0.018 * lane;
    g.strokeStyle = lane ? '#a46434' : '#572e25'; g.lineWidth = lane ? 0.004 : 0.009;
    g.beginPath();
    for (let i = 0; i <= 640 * amount; i++) {
      const t = i / 640, a = -0.675 - t * (TAU - 1.35);
      const x = rx * Math.cos(a), y = ry * Math.sin(a) + 0.0009 * Math.cos(41 * a);
      if (back !== (Math.sin(a) < 0) || (t > 0.702 && i % 21 > 13 - (t - 0.7) * 14)) {
        g.moveTo(x, y);
      } else g.lineTo(x, y);
    }
    g.stroke();
  }
  g.restore();
}

function question(g: Pen, u: number) {
  g.save(); g.translate(0.567, -0.16); g.rotate(-0.14);
  g.strokeStyle = '#643520'; g.lineWidth = 0.017;
  g.setLineDash([0.411 * u, 1]);
  g.beginPath(); g.moveTo(-0.065, -0.05);
  g.bezierCurveTo(-0.059, -0.153, 0.085, -0.136, 0.062, -0.044);
  g.bezierCurveTo(0.054, -0.009, -0.01, -0.016, -0.009, 0.034); g.stroke();
  if (u > 0.85) {
    g.beginPath(); g.arc(-0.01, 0.078, 0.016 * (u - 0.85) / 0.15, 0, TAU);
    g.fillStyle = '#643520'; g.fill();
  }
  g.restore();
}

export function Sketch({fx}: {fx: Fx}) {
  const page = React.useMemo(() => texture(2048, 1280, g => {
    const paper = g.createLinearGradient(0, 0, 2048, 0);
    for (const [x, col] of [[0, '#e7bb81'], [0.045, '#ffedc8'], [0.44, '#fff0d0'],
      [0.497, '#e1b88c'], [0.5, '#b68154'], [0.505, '#efd1a2'], [0.57, '#fff1cf'],
      [0.971, '#ffedc4'], [1, '#d7a865']] as const) paper.addColorStop(x, col);
    g.fillStyle = paper; g.fillRect(0, 0, 2048, 1280);
    g.strokeStyle = 'rgba(136,76,31,0.16)'; g.lineWidth = 3;
    for (const x of [35, 1058]) g.strokeRect(x, 37, 948, 1206);
  }), []);
  const drawing = React.useMemo(() => texture(2048, 1280, () => {}), []);
  const g = (drawing.image as HTMLCanvasElement).getContext('2d')!;
  g.drawImage(page.image, 0, 0);
  g.save(); g.translate(1024, 640); g.scale(2048 / 1.56, 2048 / 1.56);
  trace(g, fx.pencil, true);
  oldMap(g);
  trace(g, fx.pencil, false);
  if (fx.query > 0) question(g, fx.query);
  g.restore();
  drawing.needsUpdate = true;
  return <mesh position={PAPER} rotation={[-Math.PI / 2, 0, 0]} name="ancient globe in graphite">
    <planeGeometry args={[1.56, 0.975]} />
    <meshBasicMaterial map={drawing} fog={false} />
  </mesh>;
}
