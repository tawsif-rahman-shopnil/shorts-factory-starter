import {atlas, stars, texture} from './atlas';

type Pen = CanvasRenderingContext2D;
const TAU = 2 * Math.PI;
function oval(g: Pen, x: number, y: number, rx: number, ry: number, colour: string, tilt = 0) {
  g.fillStyle = colour;
  g.beginPath(); g.ellipse(x, y, rx, ry, tilt, 0, TAU); g.fill();
}

function photosphere(g: Pen) {
  g.fillStyle = '#fff8ce'; g.fillRect(0, 0, 2048, 1024);
  for (let i = 0; i < 94; i++) {
    const x = (i * 1273) % 2048, y = 141 + i * 97 % 742;
    const r = 7 + 15 * Math.sin(i * 45) ** 2;
    oval(g, x, y, r * 1.33, r * 0.76, '#ffde94', Math.cos(i) * 0.52);
    if (i % 3 === 0) oval(g, x + 40, y - 18, 8, 6, '#ffd683');
  }
  for (const [x, y, r, a] of [[254, 504, 97, 1.95], [512, 298, 108, 3.55], [632, 681, 87, 0.42],
    [840, 382, 70, 5.8], [409, 571, 50, 1.18], [590, 475, 37, 4.02]]) {
    g.beginPath(); g.arc(x, y, r, a, a + 1.28);
    g.strokeStyle = '#fffef1'; g.lineWidth = 16; g.stroke();
  }
}

function lunar(g: Pen) {
  g.fillStyle = '#e8e9f7'; g.fillRect(0, 0, 2048, 1024);
  for (const [x, y, w, h] of [[316, 418, 129, 77], [409, 375, 111, 61], [633, 643, 72, 129],
    [594, 683, 61, 82], [742, 404, 102, 60], [250, 664, 137, 96]]) {
    oval(g, x, y, w, h, '#c5c9e1', -0.34);
  }
  for (const [x, y, r] of [[221, 540, 33], [302, 344, 35], [353, 431, 79], [492, 667, 23],
    [414, 580, 30], [483, 303, 21], [551, 389, 41], [730, 329, 53], [683, 505, 27],
    [590, 606, 61], [678, 689, 19], [619, 733, 26], [294, 659, 63], [435, 760, 34],
    [590, 240, 23], [763, 586, 60], [488, 498, 13], [517, 523, 8], [364, 283, 15]]) {
    const w = r / Math.cos((y - 512) * Math.PI / 1024);
    oval(g, x, y, w, r, '#fef8e7');
    oval(g, x - 0.03 * w, y - 0.057 * r, w * 0.96, r * 0.91, '#696789');
    oval(g, x + 0.08 * w, y + 0.052 * r, w * 0.84, r * 0.78, '#afb4d3');
  }
}

export const surfaces = () => ({
  stars: texture(2048, 2048, stars), world: texture(3072, 1536, atlas),
  sun: texture(2048, 1024, photosphere), moon: texture(2048, 1024, lunar),
});
export type Surfaces = ReturnType<typeof surfaces>;
