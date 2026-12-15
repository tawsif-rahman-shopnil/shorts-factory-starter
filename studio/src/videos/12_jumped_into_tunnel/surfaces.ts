import * as THREE from 'three';
import {drawCalendar, drawChalk, drawWood} from '../../engine/look/draw';
import {skies, texture} from './atlas';
import {INK, GOLD, CREAM, GREEN, CYAN, VIOLET} from './layout';

type Pen = CanvasRenderingContext2D;
const TAU = 2 * Math.PI;
function disc(g: Pen, x: number, y: number, r: number, color: string) {
  g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = color; g.fill();
}
function outline(g: Pen, color: string, width: number) {
  g.strokeStyle = color; g.lineWidth = width; g.stroke();
}
function text(g: Pen, word: string, x: number, y: number, size: number, color: string, width: number) {
  g.font = '900 ' + size + 'px "Archivo Black", "Noto Sans Bengali", sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = color;
  g.fillText(word, x, y, width);
}

// The cut face has a thin strip of ocean and irregular land above the mantle.
// Broken crescents follow the curvature of each layer.
function layers(g: Pen) {
  g.translate(768, 768);
  disc(g, 0, 0, 768, INK);
  disc(g, 0, 0, 756, '#23a9c9');
  for (let i = 0; i < 15; i++) {
    const a = i * TAU / 15;
    g.beginPath(); g.arc(0, 0, 727, a, a + 0.16 + 0.14 * Math.abs(Math.cos(i * 33)));
    outline(g, i % 3 ? '#97d159' : '#5db466', 48);
  }
  for (const [r, fill, rim] of [[689, '#b34b39', '#e98242'], [611, '#e76634', '#fb9c40'],
    [415, '#ffad39', '#ffd669'], [216, '#ffdb65', '#fff0a0']] as const) {
    disc(g, 0, 0, r + 12, INK);
    disc(g, 0, 0, r, fill);
    g.beginPath(); g.arc(0, 0, r - 15, -2.7, 0.79); outline(g, rim, 22);
    g.beginPath(); g.arc(0, 0, r - 16, 1.38, 3.76); outline(g, 'rgba(118,37,38,.23)', 27);
  }
  for (let i = 0; i < 42; i++) {
    const a = i * 2.4, radius = 275 + ((i * 131) % 282);
    if (Math.abs(radius - 415) < 43) continue;
    g.beginPath(); g.arc(0, 0, radius, a, a + 0.065 + (i % 4) * 0.04);
    outline(g, i % 3 ? '#ffbb58' : '#ca5531', 6 + (i % 4) * 2);
  }
  for (const s of [-1, 1]) {
    g.fillStyle = INK; g.fillRect(s * 117 - 6, -763, 12, 1526);
    g.fillStyle = '#87344a'; g.fillRect(s * 131 - 6, -746, 12, 1492);
  }
}
function question(g: Pen) {
  g.beginPath();
  g.moveTo(138, 249); g.bezierCurveTo(155, 55, 475, 79, 467, 254);
  g.bezierCurveTo(461, 384, 284, 347, 290, 485);
  outline(g, INK, 163); outline(g, '#fff7db', 133); outline(g, GOLD, 100);
  for (const [r, c] of [[86, INK], [70, '#fff7db'], [52, GOLD]] as const) disc(g, 288, 678, r, c);
}
function switches(g: Pen) {
  g.fillStyle = '#29334c'; g.fillRect(0, 0, 1024, 400);
  for (const x of [260, 764]) {
    for (const [r, c] of [[189, INK], [176, '#e7a443'], [154, CREAM]] as const) disc(g, x, 200, r, c);
  }
  // Curled wind strokes and three rising waves.
  g.beginPath();
  g.moveTo(158, 166); g.lineTo(277, 166); g.bezierCurveTo(350, 166, 318, 73, 263, 113);
  g.moveTo(141, 211); g.lineTo(332, 211); g.bezierCurveTo(375, 211, 378, 146, 337, 154);
  g.moveTo(184, 254); g.lineTo(264, 254); g.bezierCurveTo(316, 254, 302, 324, 256, 301);
  outline(g, '#22608b', 21);
  for (const x of [698, 764, 830]) {
    g.beginPath(); g.moveTo(x, 292); g.bezierCurveTo(x + 48, 229, x - 48, 187, x, 109);
    outline(g, '#bc4924', 22);
  }
}
function watch(g: Pen) {
  g.translate(512, 512);
  disc(g, 0, 0, 512, INK); disc(g, 0, 0, 483, CREAM);
  for (let i = 0; i < 60; i++) {
    const large = i % 5 === 0, mark = i === 38;
    g.fillStyle = mark ? '#df4221' : INK;
    const width = mark ? 27 : large ? 18 : 9;
    g.fillRect(-width / 2, -460, width, large || mark ? 83 : 42);
    g.rotate(TAU / 60);
  }
}
function timeInset(g: Pen) {
  g.beginPath(); g.roundRect(9, 10, 1006, 276, 65); g.fillStyle = '#23324a'; g.fill(); outline(g, INK, 15);
  text(g, '≈ 38 মিনিট', 512, 157, 173, '#ffdc74', 914);
}
export const ZERO = -2.03, LIMIT = 1.88;
function speedometer(g: Pen) {
  g.translate(768, 768);
  disc(g, 0, 0, 768, INK); disc(g, 0, 0, 742, '#153752');
  disc(g, 0, 0, 692, '#fbeac5');
  g.translate(0, -60);
  const start = ZERO - Math.PI / 2, target = LIMIT - Math.PI / 2;
  const arc = (a: number, b: number, c: string) => {
    g.beginPath(); g.arc(0, 0, 541, a, b); outline(g, c, 58);
  };
  arc(start, target, '#338c96'); arc(target, target + 0.37, '#e8502d');
  for (let i = 0; i <= 30; i++) {
    g.save(); g.rotate(ZERO + (LIMIT - ZERO) * i / 28);
    const large = i % 4 === 0, w = i === 28 ? 41 : large ? 26 : 13;
    g.fillStyle = i >= 28 ? '#b53825' : INK;
    g.fillRect(-w / 2, -587, w, large ? 153 : 88);
    g.restore();
  }
  g.beginPath(); g.roundRect(-449, 294, 898, 258, 53);
  g.fillStyle = '#152c47'; g.fill(); outline(g, INK, 16);
  text(g, '28,000', 0, 432, 226, '#ffd55c', 816);
  text(g, 'km/h', 0, 639, 112, INK, 385);
}

// Continuous UVs down one physical half-cylinder. No random restart or
// recycled marks when the camera crosses the centre.
function bore(g: Pen) {
  const shade = g.createLinearGradient(0, 0, 1024, 0);
  for (const [i, c] of [[0, '#0e162b'], [0.09, '#3b6182'], [0.26, '#183751'],
    [0.5, '#101c3b'], [0.74, '#183751'], [0.91, '#3b6182'], [1, '#0e162b']] as const) shade.addColorStop(i, c);
  g.fillStyle = shade; g.fillRect(0, 0, 1024, 4096);
  for (const x of [48, 976]) {
    g.fillStyle = '#668ca4'; g.fillRect(x - 5, 0, 10, 4096);
  }
  for (let i = 0; i < 72; i++) {
    const major = i % 4 === 0, y = (i + 0.5) * 4096 / 72, w = major ? 153 : 112;
    for (const x of [80, 944 - w]) {
      g.fillStyle = major ? '#efcc82' : '#88b2c5';
      g.fillRect(x, y - 5, w, major ? 11 : 7);
    }
  }
  const glow = g.createLinearGradient(0, 1670, 0, 2426);
  glow.addColorStop(0, 'rgba(246,132,55,0)'); glow.addColorStop(0.5, 'rgba(254,144,60,.27)');
  glow.addColorStop(1, 'rgba(246,132,55,0)'); g.fillStyle = glow; g.fillRect(0, 1670, 1024, 756);
}
function rocks(g: Pen) {
  g.fillStyle = '#ffcb52'; g.fillRect(0, 0, 640, 4096);
  for (const s of [1, -1]) {
    g.save(); if (s < 0) {g.translate(0, 4096); g.scale(1, -1);}
    for (const [h, col] of [[1824, '#f69c35'], [1400, '#e36736'], [864, '#bd4f36'],
      [522, '#983f3d'], [270, '#a36043'], [75, '#744138']] as const) {
      g.beginPath(); g.moveTo(0, 0); g.lineTo(640, 0);
      for (let x = 640; x >= 0; x -= 20) g.lineTo(x, h + 0.076 * x + 12 * Math.sin(x / 58 + h));
      g.closePath(); g.fillStyle = col; g.fill(); outline(g, '#593035', 5);
    }
    for (let i = 0; i < 264; i++) {
      const x = (i * 181 + 9) % 640, y = (i * 271 + 39) % 2048;
      g.beginPath(); g.ellipse(x, y, 4 + i % 11, 2 + i % 5, i * 1.2, 0, TAU);
      g.fillStyle = i % 3 ? 'rgba(67,24,41,.25)' : 'rgba(255,229,158,.32)'; g.fill();
    }
    g.restore();
  }
}
function year(g: Pen) {
  // Keep the kit page, dark border and red header. Replace the shop's day label.
  const page = drawCalendar(1);
  g.drawImage(page.image as HTMLCanvasElement, 0, 0, 512, 640);
  g.fillStyle = '#d0532f'; g.fillRect(20, 20, 472, 140);
  g.fillStyle = '#fbf3e0'; g.fillRect(20, 160, 472, 460);
  for (const x of [96, 416]) disc(g, x, 74, 23, INK);
  text(g, '2015', 256, 321, 168, INK, 436);
  for (let i = 0; i < 21; i++) {
    g.fillStyle = i % 7 === 0 ? '#d0532f' : '#7d968d';
    g.fillRect(61 + i % 7 * 60, 437 + Math.floor(i / 7) * 52, 32, 22);
  }
}
function blackboard(g: Pen) {
  const board = drawChalk();
  g.drawImage(board.image as HTMLCanvasElement, 0, 0, 1280, 960);
  g.fillStyle = '#233e3a'; g.fillRect(44, 44, 1192, 872);
  for (let i = 0; i < 1300; i++) {
    g.fillStyle = 'rgba(215,243,211,0.13)';
    g.fillRect(46 + i * 197 % 1182, 47 + i * 779 % 866, 3, 2);
  }
  g.translate(640, 480);
  for (const [r, c] of [[376, '#9ee2d8'], [312, '#eca072'], [198, GOLD], [91, CREAM]] as const) {
    g.beginPath(); g.arc(0, 0, r, 0, TAU); outline(g, c, 10);
  }
  for (const [r, n] of [[346, 18], [261, 24]] as const) {
    for (let i = 0; i < n; i++) disc(g, r * Math.cos(i * TAU / n), r * Math.sin(i * TAU / n), 9, '#f5d090');
  }
  for (const s of [-1, 1]) disc(g, 0, 376 * s, 23, s < 0 ? GREEN : VIOLET);
}
function core(g: Pen) {
  for (const [r, n] of [[165, 23], [125, 17], [65, 12], [33, 6], [0, 1]] as const) {
    for (let i = 0; i < n; i++) disc(g, 200 + r * Math.cos(i * TAU / n), 200 + r * Math.sin(i * TAU / n), 10, CREAM);
  }
}
export function surfaces() {
  return {...skies(), layers: texture(1536, 1536, layers), question: texture(600, 810, question),
    panel: texture(1024, 400, switches), time: texture(1024, 296, timeInset),
    clock: texture(1024, 1024, watch), dial: texture(1536, 1536, speedometer),
    bore: texture(1024, 4096, bore), rocks: texture(640, 4096, rocks),
    year: texture(512, 640, year), board: texture(1280, 960, blackboard), core: texture(400, 400, core),
    oak: drawWood('#c58b52', {planks: 4, seed: 17}), floor: drawWood('#976443', {planks: 16, seed: 33})};
}
export type Surfaces = ReturnType<typeof surfaces>;
