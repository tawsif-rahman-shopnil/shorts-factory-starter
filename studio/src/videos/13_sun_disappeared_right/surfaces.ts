import {atlas, daylight, stars, texture} from './atlas';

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

function watchFace(g: Pen) {
  g.translate(512, 512);
  oval(g, 0, 0, 512, 512, '#fff1d0');
  // Ten minutes per turn. The final red notch marks 500 seconds.
  for (let i = 0; i < 60; i++) {
    const big = !(i % 6), width = big ? 18 : 7;
    g.fillStyle = i === 50 ? '#e55428' : '#2c2346';
    g.fillRect(-width / 2, -490, width, big ? 75 : 36);
    g.rotate(TAU / 60);
  }
  g.strokeStyle = '#e55428'; g.lineWidth = 23;
  g.beginPath(); g.arc(0, 0, 380, TAU * 50 / 60 - Math.PI / 2 - 0.07, TAU * 50 / 60 - Math.PI / 2 + 0.07); g.stroke();
}

function windowGlass(g: Pen) {
  const glass = g.createLinearGradient(0, 0, 0, 1024);
  glass.addColorStop(0, '#203b50'); glass.addColorStop(0.58, '#468b8e'); glass.addColorStop(1, '#326873');
  g.fillStyle = glass; g.fillRect(0, 0, 1024, 1024);
  // Soft cut flowers in the shop, behind the real plant on the pavement.
  for (let i = 0; i < 14; i++) {
    const x = i * 85, y = 820 + 84 * Math.sin(59 * i);
    g.strokeStyle = '#22524f'; g.lineWidth = 10;
    g.beginPath(); g.moveTo(x - 25, 1024); g.lineTo(x, y); g.stroke();
    oval(g, x - 36, y + 79, 31, 13, '#487e56', 0.66);
    oval(g, x + 5, y + 111, 33, 16, '#78924a', -0.61);
    const col = ['#d27761', '#f1b971', '#d29178'][i % 3];
    for (let n = 0; n < 5; n++) {
      const a = n * TAU / 5 + i;
      oval(g, x + Math.cos(a) * 24, y + Math.sin(a) * 24, 23, 15, col, a);
    }
    oval(g, x, y, 13, 12, '#ffe1a1');
  }
  g.transform(1, 0, -0.39, 1, 500, 0);
  g.fillStyle = 'rgba(225,255,255,0.12)';
  g.fillRect(0, 0, 127, 1024); g.fillRect(165, 0, 29, 1024); g.fillRect(591, 0, 73, 1024);
}

export function surfaces() {
  return {
    stars: texture(2048, 2048, stars), sky: texture(2048, 1024, daylight),
    world: texture(3072, 1536, atlas), sun: texture(2048, 1024, photosphere), moon: texture(2048, 1024, lunar),
    dial: texture(1024, 1024, watchFace),
    digits: [...'0123456789:'].map(n => texture(144, 208, g => {
      g.font = '900 177px "Archivo Black", sans-serif';
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff6cd';
      g.fillText(n, 72, 111, 138);
    })),
    glass: texture(1024, 1024, windowGlass),
  };
}
export type Surfaces = ReturnType<typeof surfaces>;
