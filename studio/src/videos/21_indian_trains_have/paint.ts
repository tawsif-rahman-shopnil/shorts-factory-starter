import {circle, cream, ink, rand, ramp, rect, stroke, texture, type Pen} from './model';
import {xHeight, xRadius} from './layout';

export type Livery = 'blue' | 'maroon' | 'night';
export const shell = {blue: '#2168ac', maroon: '#9c2e3a', night: '#194677'};

function brush(g: Pen, white: boolean) {
  const random = rand(918), gold = white ? '#fffdf3' : '#ffcf19';
  const shade = white ? '#cdd6eb' : '#eb8910';
  const lit = white ? '#fff' : '#ffed85';
  const half = (xRadius * 400 - 49) * Math.SQRT2;
  // Two slightly ragged ends and a dry edge on each pass of the brush.
  for (const sign of [1, -1]) {
    g.save();
    g.rotate(sign * Math.PI / 4);
    const d = new Path2D();
    d.moveTo(-half + 4, -67);
    d.quadraticCurveTo(13, -61, half - 3, -70);
    for (let i = 0; i < 16; i++) d.lineTo(half - random() * 17, -68 + i * 9);
    d.quadraticCurveTo(-27, 60, -half + 2, 68);
    for (let i = 0; i < 16; i++) d.lineTo(-half + random() * 15, 67 - i * 9);
    d.closePath();
    g.save(); g.translate(0, 7); g.fillStyle = '#251e3999'; g.fill(d); g.restore();
    g.lineWidth = 9; g.strokeStyle = '#291e33'; g.stroke(d);
    g.fillStyle = gold; g.fill(d);
    g.clip(d);
    stroke(g, [[-half, -63], [-70, -58], [half, -65]], lit, 10);
    stroke(g, [[-half, 65], [15, 57], [half, 66]], shade, 14);
    for (let i = 0; i < 60; i++) {
      const x = (random() - 0.5) * 850, y = (random() - 0.5) * 121;
      g.globalAlpha = 0.12 + 0.28 * random();
      stroke(g, [[x, y], [x + 5 + random() * 100, y - 1.4]], i % 2 ? shade : lit, 1 + 3 * random());
    }
    g.restore();
  }
}

export function rearPaint(colour: Livery, marked: boolean) {
  return texture('end/' + colour + '/' + marked, 1120, 1100, (g, w, h) => {
    const red = colour === 'maroon', night = colour === 'night';
    const base = red ? ['#882737', '#bc3c44', '#7a2231']
      : night ? ['#112653', '#21588c', '#11254d'] : ['#154484', '#237ac7', '#124484'];
    g.fillStyle = ramp(g, h, ...base); g.fillRect(0, 0, w, h);
    rect(g, 35, 38, w - 70, h - 80, 75, '#00000016', 12, '#112038ac');
    rect(g, 45, 47, w - 90, h - 98, 66, '#00000000', 5, '#ffffff52');
    const rnd = rand(827);
    for (let i = 0; i < 540; i++) {
      const x = w * rnd(), y = h * rnd();
      stroke(g, [[x, y], [x + 1, y + 2 + 69 * rnd()]], i % 2 ? '#00000009' : '#ffffff0a', 1 + 6 * rnd());
    }
    for (const x of [75, w - 75]) {
      for (let y = 134; y < 1010; y += 125) {
        circle(g, x, y, 9, '#191b31b0'); circle(g, x, y - 3, 6, '#ffffee61');
      }
      for (const y of [220, 282, 344]) rect(g, x < 300 ? 115 : 906, y, 99, 24, 11, '#14162eac');
    }
    if (marked) {
      g.save(); g.translate(w / 2, (3.75 - xHeight) * 400);
      brush(g, red); g.restore();
    }
  });
}

export const board = () => texture('last-vehicle', 512, 512, g => {
  circle(g, 256, 256, 254, ink);
  circle(g, 256, 256, 242, '#fff9e4');
  circle(g, 256, 256, 221, '#c72328');
  circle(g, 256, 250, 206, '#dd302e');
  // Geometric block lettering stays sharp even if the shot is sought before font loading.
  const letters = new Path2D('M87 165 H148 V299 H212 V350 H87 Z M189 165 H255 L297 288 L340 165 H405 L333 350 H261 Z');
  g.fillStyle = '#892125'; g.save(); g.translate(2, 5); g.fill(letters); g.restore();
  g.fillStyle = '#fffef0'; g.fill(letters);
  for (const y of [84, 428]) {
    circle(g, 256, y, 12, '#6b2032'); circle(g, 256, y - 3, 8, '#d8c8b6');
  }
});

function glass(g: Pen, x: number, y: number, w: number, h: number, night: boolean, slot: number) {
  g.save(); g.translate(x, y);
  rect(g, -9, -9, w + 18, h + 18, 27, '#dae7de', 6);
  rect(g, 0, 0, w, h, 19, ink);
  rect(g, 7, 8, w - 14, h - 16, 12, night ? '#f9b05c' : '#285168');
  g.clip();
  g.fillStyle = night ? ramp(g, h, '#fff3b2', '#ffb34a') : ramp(g, h, '#19334b', '#6296aa');
  g.fillRect(0, 0, w, h);
  stroke(g, [[w * 0.6, -12], [w * 0.14, h + 14]], '#fffde72c', 33);
  stroke(g, [[w * 0.77, -12], [w * 0.31, h + 14]], '#fffde73b', 9);
  const shade = night ? '#ba5841' : '#193548';
  if (slot % 3 === 0) rect(g, 0, 0, 38, h, 3, shade);
  if (slot % 3 === 1) rect(g, w - 52, 0, 52, h, 3, shade);
  for (const k of [0.12, 0.78]) rect(g, 0, h * k, w, 7, 2, '#242635');
  g.restore();
}
export function coachSide(colour: Livery, open: boolean) {
  return texture('car/' + colour + '/' + open, 1800, 550, (g, w, h) => {
    const red = colour === 'maroon', night = colour === 'night';
    g.fillStyle = shell[colour]; g.fillRect(0, 0, w, h);
    rect(g, 0, 125, w, 308, 0, red ? '#f0ca89' : night ? '#497492' : '#92cfe0');
    rect(g, 0, 439, w, 11, 0, red ? cream : '#b4daeb');
    rect(g, 0, 516, w, 34, 0, '#12193555');
    for (const x of [24, 1606]) {
      rect(g, x, 55, 170, 492, 9, red ? '#732535' : '#123b71', 7);
      glass(g, x + 29, 152, 112, 164, night, 2);
      rect(g, x + 131, 360, 16, 79, 7, cream, 4);
    }
    for (let i = 0; i < 5; i++) {
      const x = 900 + (i - 2) * 279;
      glass(g, x - 114, 199, 228, 214, night, i);
      if (open && i === 2) {
        g.save(); g.beginPath(); g.roundRect(x - 110, 203, 220, 206, 15); g.clip();
        g.clearRect(x - 112, 201, 224, 210); g.restore();
      }
    }
  });
}

export const lampAura = () => texture('aura', 256, 256, (g, w, h) => {
  const c = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  c.addColorStop(0, '#ffc08d'); c.addColorStop(0.28, '#ff340fbb');
  c.addColorStop(0.56, '#ff25184d'); c.addColorStop(1, '#ff090000');
  g.fillStyle = c; g.fillRect(0, 0, w, h);
});
