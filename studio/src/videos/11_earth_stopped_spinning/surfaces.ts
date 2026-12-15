import * as THREE from 'three';
import {LOOK_PREM} from '../../engine/look/look';
import {drawAsphalt, drawSidewalk} from '../../engine/look/draw';

type Pen = CanvasRenderingContext2D;
const TAU = 2 * Math.PI;
const random = (seed: number) => () => (seed = seed * 16807 % 2147483647) / 2147483647;
function texture(w: number, h: number, draw: (g: Pen) => void) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d')!;
  g.lineCap = g.lineJoin = 'round';
  draw(g);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}
function stars(g: Pen) {
  const rnd = random(117);
  const sky = g.createLinearGradient(0, 0, 0, 2048);
  sky.addColorStop(0, '#0e142e'); sky.addColorStop(0.39, '#182448');
  sky.addColorStop(0.73, '#293c70'); sky.addColorStop(1, '#16193d');
  g.fillStyle = sky; g.fillRect(0, 0, 2048, 2048);
  g.save(); g.translate(1024, 946); g.rotate(-0.47); g.scale(1, 0.29);
  const haze = g.createRadialGradient(0, 0, 5, 0, 0, 1536);
  haze.addColorStop(0, '#583e81'); haze.addColorStop(0.48, 'rgba(59,81,149,0.56)');
  haze.addColorStop(1, 'rgba(37,45,92,0)');
  g.fillStyle = haze; g.fillRect(-1600, -1600, 3200, 3200); g.restore();
  for (let i = 0; i < 2750; i++) {
    const x = rnd() * 2048, y = rnd() * 2048, r = 0.8 + 2.4 * rnd() ** 4;
    g.fillStyle = ['#ffecb0', '#bee0ff', '#d3deff', '#fffef3'][i % 4];
    g.globalAlpha = 0.36 + 0.62 * rnd();
    g.beginPath();
    if (i % 13 === 1) {
      const size = 4 + r * 2.5;
      g.moveTo(x, y - size);
      for (let j = 0; j < 4; j++) {
        const a = j * TAU / 4;
        g.quadraticCurveTo(x, y, x + Math.cos(a) * size, y + Math.sin(a) * size);
      }
    } else g.arc(x, y, r, 0, TAU);
    g.fill();
  }
}
function daylight(g: Pen) {
  const gradient = g.createLinearGradient(0, 0, 0, 1024);
  gradient.addColorStop(0, '#4185c1'); gradient.addColorStop(0.38, '#73c6db');
  gradient.addColorStop(0.64, '#b7e4da'); gradient.addColorStop(0.78, '#ffdfb2');
  gradient.addColorStop(1, '#7397bb');
  g.fillStyle = gradient; g.fillRect(0, 0, 2048, 1024);
  const rnd = random(741);
  for (let i = 0; i < 46; i++) {
    const x = rnd() * 2048, y = 154 + rnd() * 536, scale = rnd() * 0.8 + 0.25;
    g.save(); g.translate(x, y); g.scale(scale, scale);
    g.fillStyle = 'rgba(255,250,225,0.63)';
    g.beginPath(); g.moveTo(-89, 0);
    g.bezierCurveTo(-82, -14, -60, -15, -43, -12); g.bezierCurveTo(-37, -45, 1, -52, 16, -18);
    g.bezierCurveTo(44, -40, 60, -18, 62, -11); g.quadraticCurveTo(83, -14, 103, 0);
    g.closePath(); g.fill(); g.restore();
  }
}

// Longitudes wrap across the texture seam. Rounded corners keep the large land shapes legible
// both as a whole sphere and at street scale.
const land: number[][][] = [
  [[-168,66],[-151,71],[-134,69],[-122,72],[-98,74],[-82,70],[-89,60],[-80,54],[-67,61],[-52,48],[-65,46],[-77,36],[-81,25],[-88,31],[-97,26],[-96,18],[-87,21],[-84,13],[-78,9],[-83,7],[-100,17],[-115,25],[-123,39],[-126,53],[-147,61],[-160,57]],
  [[-81,9],[-72,13],[-60,9],[-49,1],[-34,-6],[-42,-21],[-51,-25],[-57,-37],[-64,-42],[-68,-55],[-75,-49],[-72,-29],[-78,-12],[-83,-5]],
  [[-72,78],[-44,84],[-20,81],[-18,70],[-42,59],[-53,68]],
  [[-17,15],[-8,30],[10,37],[22,32],[33,31],[41,13],[52,11],[42,-3],[39,-15],[33,-25],[25,-35],[17,-34],[11,-19],[13,-5],[7,5],[-7,4],[-16,11]],
  [[-10,36],[-10,44],[2,46],[8,54],[23,57],[15,62],[5,59],[14,69],[31,71],[44,66],[63,69],[82,73],[102,77],[126,72],[141,71],[160,68],[179,69],[176,60],[158,58],[156,49],[143,55],[134,48],[129,35],[121,30],[116,22],[106,18],[109,10],[100,6],[95,17],[89,22],[82,16],[77,7],[71,18],[64,25],[55,26],[44,32],[39,39],[27,41],[19,46],[14,43],[16,38],[8,44],[0,42],[-2,36]],
  [[36,31],[49,28],[53,21],[58,22],[55,16],[44,12]],
  [[112,-22],[120,-19],[131,-11],[139,-17],[145,-12],[154,-24],[151,-35],[141,-39],[134,-33],[118,-35],[113,-30]],
  [[-8,51],[-5,58],[-1,57],[1,51]], [[47,-13],[51,-17],[46,-26],[43,-23]],
  [[132,32],[141,40],[144,45],[145,38],[138,33]], [[96,6],[106,-5],[103,-6]],
  [[109,4],[117,7],[119,-2],[114,-4],[109,-2]], [[105,-7],[115,-7],[114,-10],[106,-9]],
  [[131,-2],[144,-4],[151,-10],[141,-9]], [[166,-47],[172,-41],[178,-36],[174,-43]],
];
function atlas(g: Pen) {
  const w = 3072, h = w / 2, d = w / 360;
  const sea = g.createLinearGradient(0, 0, 0, h);
  sea.addColorStop(0, '#60cce0'); sea.addColorStop(0.23, '#2085b5');
  sea.addColorStop(0.58, '#177caa'); sea.addColorStop(0.82, '#1c6098'); sea.addColorStop(1, '#63cad5');
  g.fillStyle = sea; g.fillRect(0, 0, w, h);
  // u = 1/4 faces the lens on Three's unrotated sphere.
  for (const shift of [-w, 0, w]) {
    g.save(); g.translate(w / 4 - 25 * d + shift, h / 2); g.scale(d, -d);
    for (const pts of land) {
      g.beginPath();
      pts.forEach(([x, y], i) => {
        const [a, b] = pts[(i + pts.length - 1) % pts.length], [u, v] = pts[(i + 1) % pts.length];
        const left = [x + (a - x) * 0.19, y + (b - y) * 0.19];
        if (!i) g.moveTo(left[0], left[1]); else g.lineTo(left[0], left[1]);
        g.quadraticCurveTo(x, y, x + (u - x) * 0.19, y + (v - y) * 0.19);
      });
      g.closePath();
      g.strokeStyle = '#52bdc5'; g.lineWidth = 4; g.stroke();
      g.strokeStyle = '#163e53'; g.lineWidth = 1.65; g.stroke();
      g.fillStyle = '#76ad48'; g.fill();
      g.save(); g.clip();
      g.translate(-0.7, 1.4); g.strokeStyle = '#48965a'; g.lineWidth = 4.4; g.stroke();
      g.restore();
    }
    for (const [x, y, rx, ry, tilt] of [[9,22,18,6,-0.16],[22,23,9,5,0.2],[65,45,19,5,0.24],[-55,-9,15,7,-0.1],[-106,54,23,8,0.1],[131,-25,13,5,-0.1],[111,57,19,7,0.2]]) {
      g.beginPath(); g.ellipse(x, y, rx, ry, tilt, 0, TAU);
      g.fillStyle = y === 22 || y === 23 || x === 131 ? '#d5bd55' : '#5d9e48'; g.fill();
    }
    g.restore();
  }
  for (const sign of [1, -1]) {
    const y = sign === 1 ? 0 : h;
    g.beginPath(); g.moveTo(0, y);
    for (let i = 0; i <= 60; i++) g.lineTo(w * i / 60, y + sign * (99 + 24 * Math.sin(i * TAU / 12) + 18 * Math.cos(i * TAU / 5)));
    g.lineTo(w, y); g.fillStyle = '#def6ef'; g.fill();
  }
  // Small, broken cloud banks never cover a continent's full silhouette.
  const rand = random(157);
  for (let i = 0; i < 37; i++) {
    const x = 136 + rand() * (w - 272), y = 151 + rand() * (h - 302);
    if (Math.abs(y - h / 2) < 135) continue;
    g.save(); g.translate(x, y); g.scale(0.5 + rand(), 0.58 + rand() * 0.45);
    g.fillStyle = 'rgba(237,255,245,0.83)';
    for (const [dx, dy, r] of [[-34, 0, 24], [3, -8, 30], [36, 0, 19]]) {
      g.beginPath(); g.ellipse(dx, dy, r * 1.37, r * 0.64, 0, 0, TAU); g.fill();
    }
    g.restore();
  }
}
// The small watch stays on the first of the same two divisions until the cut to the large dial.
function pausedWatch(g: Pen) {
  g.translate(160, 181);
  g.fillStyle = '#251d3d'; g.fillRect(-13, -163, 26, 40);
  g.fillStyle = '#fac257'; g.fillRect(-27, -169, 54, 16);
  for (const [radius, colour] of [[144, '#31204f'], [137, '#ae85f9'], [119, '#432969'], [112, '#fff2cd']] as const) {
    g.fillStyle = colour; g.beginPath(); g.arc(0, 0, radius, 0, TAU); g.fill();
  }
  for (let i = 0; i < 60; i++) {
    g.fillStyle = i === 0 ? '#cc3d21' : i === 1 ? '#e59221' : '#2d2441';
    const width = i < 2 ? 6 : i % 5 ? 2 : 5;
    g.fillRect(-width / 2, -107, width, i < 2 ? 27 : i % 5 ? 8 : 17);
    g.rotate(TAU / 60);
  }
  g.fillStyle = '#cc3d21'; g.fillRect(-4, -97, 8, 120);
  g.beginPath(); g.arc(0, 0, 11, 0, TAU); g.fillStyle = '#231831'; g.fill();
}

export function surfaces() {
  const pavement = drawSidewalk(LOOK_PREM.sidewalk), road = drawAsphalt(LOOK_PREM.asphalt);
  pavement.repeat.set(48, 2.7); road.repeat.set(38, 14);
  return {
    sky: texture(2048, 1024, daylight), stars: texture(2048, 2048, stars),
    world: texture(3072, 1536, atlas), pause: texture(320, 340, pausedWatch), pavement, road,
  };
}
export type Surfaces = ReturnType<typeof surfaces>;
