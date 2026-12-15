// Japan 1945-2009 kit (engine v3.1): Hiroshima street of wooden machiya + the shipyard office (intact / ruined), a station
// platform and a steam train on the line to Nagasaki, the Nagasaki office with its window on the harbour hills, a 2009 records
// office, a peace hall and a golden-hour hill. Same language as the downtown / india kits: flat toon solids with vertex colours,
// painted canvas textures, dark ink (the ink pass outlines everything). Layout = japanData.ts. Signs use Roman letters.
import {particle, puffEnv} from '../../look/particles';
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {LOOK_SKY, lookColor, lookToon, type Tod} from '../../look/look';
import {HOUSES, DEPTH, CAL, HSIGN, CLOCK, OFFICE_DOOR, BLUEPRINT, POLES, POLE_Z, PLAT, TRACK_Z, TRACK_Y, COACH_L, COACH_Z0, COACH_Z1, COACH_FLOOR, SSIGN, CANOPY_Y,
  OFFN, DESKN, CALN, PRINTN, OFF9, DESK9, CAL9, FLAG9, DESK_W, DESK_D, DESK_H, HALLP, HALL_Z1, PODIUMP, AGEB, BANNERP, ENDP, ARC_FROM, ARC_TO, type V3, type House} from './japanData';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (t: number) => { t = cl(t); return t * t * (3 - 2 * t); };
const pop = (t: number) => { t = cl(t); return t < 1 ? 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2) : 1; };

// ---------------- painted textures ----------------
function speck(g: CanvasRenderingContext2D, w: number, h: number, n: number, a: number, rnd: () => number, r = 2, rgb = '0,0,0') {
  for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${rgb},${a * rnd()})`; g.beginPath(); g.arc(rnd() * w, rnd() * h, r * (0.4 + rnd()), 0, 7); g.fill(); } }
function paintPlaster() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(3); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(120,100,80,${0.03 + rnd() * 0.05})`; g.beginPath(); g.ellipse(rnd() * 256, rnd() * 256, 20 + rnd() * 50, 10 + rnd() * 30, rnd() * 3, 0, 7); g.fill(); }
  speck(g, 256, 256, 400, 0.07, rnd, 1.5); return tex(c, true);
}
function paintDirt() {
  const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(9); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '150,120,90' : '255,248,235'},${0.06 + rnd() * 0.08})`; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 30 + rnd() * 70, 14 + rnd() * 30, rnd() * 3, 0, 7); g.fill(); }
  speck(g, 512, 512, 1200, 0.18, rnd, 2, '90,70,50'); speck(g, 512, 512, 400, 0.25, rnd, 2.5, '255,250,240'); return tex(c, true);
}
function paintGrass() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(13); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) { g.strokeStyle = `rgba(${rnd() < 0.5 ? '40,90,30' : '200,230,150'},${0.15 + rnd() * 0.25})`; g.lineWidth = 2; const x = rnd() * 256, y = rnd() * 256; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 4, y - 6 - rnd() * 6); g.stroke(); }
  return tex(c, true);
}
function paintPaddy() {   // 2 m: rice paddy rows with a glint of water between them
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(17); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) { g.fillStyle = 'rgba(150,190,220,.35)'; g.fillRect(0, y + 22, 256, 9);
    for (let x = 0; x < 256; x += 7) { g.strokeStyle = `rgba(40,100,40,${0.45 + rnd() * 0.4})`; g.lineWidth = 2.2; g.beginPath(); g.moveTo(x, y + 22); g.lineTo(x + (rnd() - 0.5) * 5, y + 5 + rnd() * 8); g.stroke(); } }
  return tex(c, true);
}
function paintTiles() {   // roof tiles: horizontal kawara rows with rounded ends (1 m tile)
  const c = cv(256, 256), g = c.getContext('2d')!; g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) { g.fillStyle = 'rgba(30,30,50,.28)'; g.fillRect(0, y + 26, 256, 6);
    for (let x = 0; x < 256; x += 32) { g.strokeStyle = 'rgba(30,30,50,.22)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 28); g.stroke(); } }
  return tex(c, true);
}
function paintBoards() {   // 1 m: wooden floor boards / planks
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(21); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) { g.fillStyle = 'rgba(60,40,30,.25)'; g.fillRect(0, y, 256, 3); for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(90,60,40,${0.05 + rnd() * 0.06})`; g.fillRect(rnd() * 256, y + 6 + rnd() * 20, 30 + rnd() * 60, 2); } }
  return tex(c, true);
}
function paintSky(tod: Tod) {
  const SK = tod === 'golden' ? LOOK_SKY.golden : LOOK_SKY.day, c = cv(2048, 512), g = c.getContext('2d')!, rnd = R(5), gr = g.createLinearGradient(0, 0, 0, 512);
  SK.stops.forEach(([k, col]) => gr.addColorStop(k, col)); g.fillStyle = gr; g.fillRect(0, 0, 2048, 512);
  if (SK.glow) { const rg = g.createRadialGradient(1024, 440, 10, 1024, 440, 420); rg.addColorStop(0, SK.glow[1]); rg.addColorStop(1, 'rgba(255,220,160,0)'); g.fillStyle = rg; g.fillRect(0, 0, 2048, 512); }
  for (let i = 0; i < 16; i++) { const x = rnd() * 2048, y = 50 + rnd() * 180, s = 0.6 + rnd() * 1.1; g.fillStyle = SK.cloud;
    for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse(x + k * 34 * s, y - Math.sin(k / 5 * Math.PI) * 16 * s, 44 * s, 24 * s, 0, 0, 7); g.fill(); } g.fillStyle = SK.cloudShade; g.fillRect(x - 40 * s, y + 8 * s, 240 * s, 9 * s); }
  // layered mountain ranges (the hills around Hiroshima bay / Nagasaki harbour) in blue haze
  const ranges: [number, number, string][] = tod === 'golden' ? [[360, 70, 'rgba(176,120,150,.55)'], [392, 50, 'rgba(140,96,130,.7)'], [420, 34, 'rgba(110,80,112,.82)']]
    : [[360, 70, 'rgba(150,176,206,.6)'], [392, 50, 'rgba(122,152,182,.72)'], [420, 34, 'rgba(96,130,140,.85)']];
  for (const [top, amp, col] of ranges) { g.fillStyle = col; g.beginPath(); g.moveTo(0, 512); let y = top;
    for (let x = 0; x <= 2048; x += 16) { y = top - amp * (0.5 + 0.5 * Math.sin(x * 0.004 + top) * Math.sin(x * 0.0011 + amp)) + (rnd() - 0.5) * 4; g.lineTo(x, y); } g.lineTo(2048, 512); g.closePath(); g.fill(); }
  return tex(c, true);
}
/** a text card (sign, poster, paper) - cached by key */
const CARDS = new Map<string, THREE.CanvasTexture>();
function card(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  let t = CARDS.get(key); if (t) return t;
  const c = cv(w, h), g = c.getContext('2d')!; g.lineJoin = 'round'; g.textAlign = 'center'; g.textBaseline = 'middle'; draw(g, w, h); t = tex(c); CARDS.set(key, t); return t;
}
/** life envelope of a recycled smoke puff (u = 0..1): grows in, thins out, so the wrap from old to new puff never pops */
const TRAIN_PUFF = particle('japan.trainPuff', (u) => (0.4 + u * 1.3) * puffEnv(u));
const SMOKE_PUFF = particle('japan.smoke', (u) => (0.8 + u * 3.2) * puffEnv(u));
const fit = (g: CanvasRenderingContext2D, t: string, maxW: number, size: number) => { let s = size; g.font = `900 ${s}px ${FONT}`; while (g.measureText(t).width > maxW && s > 8) { s -= 2; g.font = `900 ${s}px ${FONT}`; } return s; };
const signTex = (t: string, bg: string, fg: string) => card(`sign:${t}:${bg}`, 1024, 192, (g, w, h) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.lineWidth = 12; g.strokeStyle = fg; g.strokeRect(14, 14, w - 28, h - 28); g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(3, 3, w - 6, h - 6);
  g.fillStyle = fg; fit(g, t, w - 90, 104); g.fillText(t, w / 2, h / 2 + 6); });
const calTex = (t: string) => card('cal:' + t, 384, 512, (g, w, h) => { g.fillStyle = '#fbf3e0'; g.fillRect(0, 0, w, h); g.fillStyle = '#c8202a'; g.fillRect(0, 0, w, 120); g.fillStyle = '#fbf3e0'; fit(g, 'CALENDAR', w - 40, 60); g.fillText('CALENDAR', w / 2, 64);
  const parts = t.split('|'); g.fillStyle = INK; if (parts.length > 1) { fit(g, parts[0], w - 40, 110); g.fillText(parts[0], w / 2, 230); g.fillStyle = '#c8202a'; fit(g, parts[1], w - 40, 140); g.fillText(parts[1], w / 2, 395); } else { fit(g, t, w - 30, 150); g.fillText(t, w / 2, 320); }
  g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = '#3a3a40'; for (const x of [90, 290]) { g.beginPath(); g.arc(x, 18, 10, 0, 7); g.fill(); } });
const clockTex = (min: number) => card('clock:' + Math.round(min), 256, 256, (g, w) => {
  const c = w / 2; g.fillStyle = '#fbf6ea'; g.beginPath(); g.arc(c, c, 118, 0, 7); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.lineWidth = i % 3 ? 5 : 10; g.beginPath(); g.moveTo(c + Math.sin(a) * 92, c - Math.cos(a) * 92); g.lineTo(c + Math.sin(a) * 108, c - Math.cos(a) * 108); g.stroke(); }
  const hA = ((8 + min / 60) / 12) * Math.PI * 2, mA = (min / 60) * Math.PI * 2;
  g.lineCap = 'round'; g.lineWidth = 14; g.beginPath(); g.moveTo(c, c); g.lineTo(c + Math.sin(hA) * 58, c - Math.cos(hA) * 58); g.stroke();
  g.strokeStyle = '#c8202a'; g.lineWidth = 9; g.beginPath(); g.moveTo(c, c); g.lineTo(c + Math.sin(mA) * 90, c - Math.cos(mA) * 90); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(c, c, 12, 0, 7); g.fill(); });

// ---------------- geometry builder (merged by material, vertex colours) ----------------
const BOX = new THREE.BoxGeometry(1, 1, 1), PLANE = new THREE.PlaneGeometry(1, 1), CYL = new THREE.CylinderGeometry(1, 1, 1, 16), SPH = new THREE.SphereGeometry(1, 16, 12), CONE = new THREE.ConeGeometry(1, 1, 12);
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _c = new THREE.Color();
class Build {
  B: Record<string, THREE.BufferGeometry[]> = {};
  add(k: string, geo: THREE.BufferGeometry, col: string, p: V3, s: V3, r: V3 = [0, 0, 0], uvs?: [number, number]) {
    _m.compose(new THREE.Vector3(...p), _q.setFromEuler(_e.set(...r)), new THREE.Vector3(...s));
    const c = (geo.index ? geo.toNonIndexed() : geo.clone()); c.applyMatrix4(_m); const n = c.attributes.position.count, A = new Float32Array(n * 3); _c.copy(lookColor(col));
    for (let i = 0; i < n; i++) A.set([_c.r, _c.g, _c.b], i * 3); c.setAttribute('color', new THREE.BufferAttribute(A, 3));
    if (uvs) { const P = c.attributes.position, N = c.attributes.normal, uv = c.attributes.uv as THREE.BufferAttribute;
      for (let i = 0; i < n; i++) { const nx = Math.abs(N.getX(i)), ny = Math.abs(N.getY(i)), x = P.getX(i), y = P.getY(i), z = P.getZ(i);
        if (ny > 0.7) uv.setXY(i, x / uvs[0], z / uvs[1]); else if (nx > 0.7) uv.setXY(i, z / uvs[0], y / uvs[1]); else uv.setXY(i, x / uvs[0], y / uvs[1]); } }
    (this.B[k] ??= []).push(c);
  }
  box(k: string, col: string, p: V3, s: V3, r?: V3, uvs?: [number, number]) { this.add(k, BOX, col, p, s, r, uvs); }
}
const dark = (c: string, k = 0.7) => '#' + new THREE.Color(c).multiplyScalar(k).getHexString();
const TILE = '#5a5f6e';

/** wooden two-storey townhouse: lattice ground floor, pent roof, plaster upper floor with a slatted window, tiled gable roof */
function machiya(b: Build, h: House, ruin: boolean) {
  const w = h.x1 - h.x0, cx = (h.x0 + h.x1) / 2, rnd = R(Math.round(cx * 13 + 700));
  if (ruin) {   // charred stumps of posts, a collapsed roof slab, plank debris
    const burnt = ['#3a2e2a', '#4a3a32', '#2e2626'];
    b.box('col', '#5a524c', [cx, 0.12, -DEPTH / 2], [w - 0.2, 0.24, DEPTH - 0.4]);
    for (let x = h.x0 + 0.3; x < h.x1 - 0.2; x += 0.9 + rnd() * 0.5) { const ph = 0.6 + rnd() * 2.4; b.box('col', burnt[Math.floor(rnd() * 3)], [x, ph / 2, -0.15], [0.18, ph, 0.18], [0, 0, (rnd() - 0.5) * 0.35]); }
    for (let i = 0; i < 2; i++) { const ph = 0.8 + rnd() * 1.6; b.box('plaster', '#cfc2ae', [h.x0 + 0.5 + rnd() * (w - 1), ph / 2, -DEPTH + 0.4], [1.2 + rnd(), ph, 0.2]); }
    b.box('tiles', TILE, [cx + (rnd() - 0.5), 0.55, -1.6], [w - 0.6, 0.14, 3.2], [0.32 + rnd() * 0.2, (rnd() - 0.5) * 0.3, (rnd() - 0.5) * 0.2], [1, 1]);
    for (let i = 0; i < 7; i++) b.box('col', burnt[i % 3], [h.x0 + rnd() * w, 0.12 + rnd() * 0.25, 0.3 + rnd() * 1.6], [1.2 + rnd() * 1.4, 0.09, 0.16], [rnd() * 0.4, rnd() * 3, rnd() * 0.5]);
    for (let i = 0; i < 3; i++) b.add('col', SPH, '#6e6660', [h.x0 + 0.6 + rnd() * (w - 1.2), 0.05, -0.8 - rnd() * 3], [0.9 + rnd() * 0.8, 0.45 + rnd() * 0.35, 0.8 + rnd() * 0.6]);   // rubble heaps
    return;
  }
  const H1 = 3.0, H2 = 5.2;
  b.box('plaster', h.wall, [cx, H2 / 2, -DEPTH / 2 - 0.15], [w, H2, DEPTH - 0.3], undefined, [2, 2]);   // body (front face at z -0.15)
  b.box('col', h.wood, [cx, H1 / 2, -0.12], [w, H1, 0.1]);                                              // dark wood ground floor front
  for (let x = h.x0 + 0.12; x < h.x1 - 0.05; x += 0.13) b.box('col', dark(h.wood, 1.35), [x, 1.55, -0.04], [0.05, 2.3, 0.05]);   // koshi lattice
  for (const e of [h.x0 + 0.08, h.x1 - 0.08]) { b.box('col', dark(h.wood, 0.8), [e, H2 / 2, -0.02], [0.18, H2, 0.18]); }        // corner posts
  b.box('col', dark(h.wood, 0.8), [cx, 0.08, -0.02], [w, 0.16, 0.16]);
  // doorway with noren (three hanging panels)
  const dx = h.x0 + w * 0.32;
  b.box('col', '#2a2026', [dx, 1.1, 0.0], [1.3, 2.2, 0.06]);
  if (h.noren) for (let k = -1; k <= 1; k++) b.box('col', h.noren, [dx + k * 0.42, 1.92, 0.07], [0.4, 0.62, 0.02]);
  // pent roof (hisashi) between the floors
  b.box('tiles', TILE, [cx, H1 + 0.15, 0.45], [w + 0.1, 0.1, 1.2], [0.36, 0, 0], [1, 1]);
  // upper floor: plaster with a slatted mushiko window
  const wx = cx + w * 0.12;
  b.box('col', '#2a2026', [wx, H1 + 1.15, -0.1], [w * 0.42, 0.7, 0.06]);
  for (let x = wx - w * 0.2; x <= wx + w * 0.2 + 1e-3; x += 0.17) b.box('col', h.wall, [x, H1 + 1.15, -0.05], [0.07, 0.7, 0.07]);
  b.box('col', dark(h.wood, 0.9), [cx, H2 - 0.1, -0.08], [w, 0.14, 0.14]);
  // main gable roof: front slope toward the street + ridge
  const L = Math.hypot(4.2, 1.4), a = Math.atan2(1.4, 4.2);
  b.box('tiles', TILE, [cx, 5.9, -1.4], [w + 0.3, 0.14, L], [a, 0, 0], [1, 1]);
  b.box('tiles', TILE, [cx, 5.9, -5.6], [w + 0.3, 0.14, L], [-a, 0, 0], [1, 1]);
  b.box('col', dark(TILE, 0.8), [cx, 6.62, -3.5], [w + 0.4, 0.22, 0.32]);
  for (const e of [h.x0 - 0.1, h.x1 + 0.1]) b.box('col', dark(TILE, 0.8), [e, 6.78, -3.5], [0.18, 0.36, 0.36]);   // ridge-end tiles
  if (rnd() < 0.5) b.box('col', '#8a7a5a', [h.x1 - 0.6, 0.55, 0.35], [0.6, 1.1, 0.5]);   // stacked crates / a barrel by the wall
}
/** the western-style concrete shipyard office (2 storeys, flat roof) */
function office(b: Build, h: House, ruin: boolean) {
  const w = h.x1 - h.x0, cx = (h.x0 + h.x1) / 2, H = 7.0, rnd = R(99);
  if (ruin) {
    b.box('plaster', '#9a8e80', [cx, 2.1, -DEPTH / 2], [w, 4.2, DEPTH], undefined, [2, 2]);
    for (let x = h.x0; x < h.x1; x += 1.25) { const ph = 4.2 + rnd() * 2.2; b.box('plaster', '#9a8e80', [x + 0.62, ph / 2, -0.4], [1.25, ph, 0.8], undefined, [2, 2]); }   // jagged broken top
    for (let i = 0; i < 4; i++) { const x = h.x0 + 1.2 + i * 2.3; b.box('col', '#1e1a1e', [x, 1.9, 0.03], [1.1, 1.3, 0.04]); b.box('col', '#1e1a1e', [x, 4.6, 0.03], [1.1, 1.1, 0.04]); }   // blown-out windows
    b.box('col', '#3a3030', [cx, 3.0, 0.05], [w * 0.8, 0.6, 0.04]);   // scorch band
    for (let i = 0; i < 6; i++) b.box('plaster', '#a89c8e', [h.x0 + rnd() * w, 0.25, 0.5 + rnd() * 1.6], [0.8 + rnd(), 0.4 + rnd() * 0.3, 0.6 + rnd() * 0.6], [rnd() * 0.5, rnd() * 3, rnd() * 0.3], [2, 2]);
    return;
  }
  b.box('plaster', h.wall, [cx, H / 2, -DEPTH / 2], [w, H, DEPTH], undefined, [2, 2]);
  b.box('col', dark(h.wall, 0.85), [cx, H + 0.15, -0.1], [w + 0.2, 0.3, 0.4]); b.box('col', dark(h.wall, 0.8), [cx, 0.3, 0.05], [w, 0.6, 0.12]);
  b.box('col', dark(h.wall, 0.9), [cx, 3.5, 0.08], [w, 0.16, 0.18]);
  for (let i = 0; i < 4; i++) { const x = h.x0 + 1.2 + i * 2.5; for (const y of [1.9, 5.0]) { if (y < 3 && Math.abs(x - OFFICE_DOOR) < 1.2) continue; if (y < 3 && Math.abs(x - BLUEPRINT[0]) < 1.1) continue;
    b.box('col', '#2c3a4a', [x, y, 0.02], [1.1, 1.4, 0.04]); b.box('col', '#f4ead6', [x, y, 0.06], [0.06, 1.4, 0.04]); b.box('col', '#f4ead6', [x, y, 0.06], [1.1, 0.06, 0.04]);
    b.box('col', dark(h.wall, 0.8), [x, y - 0.78, 0.1], [1.3, 0.1, 0.2]); } }
  const dx = OFFICE_DOOR; b.box('col', '#3a2a24', [dx, 1.2, 0.03], [1.4, 2.4, 0.06]); b.box('col', '#5a3a2a', [dx - 0.34, 1.15, 0.1], [0.62, 2.2, 0.05]); b.box('col', '#5a3a2a', [dx + 0.34, 1.15, 0.1], [0.62, 2.2, 0.05]);
  b.box('col', dark(h.wall, 0.75), [dx, 2.55, 0.2], [2.0, 0.14, 0.5]); b.box('col', '#c8c0b0', [dx, 0.07, 0.45], [2.2, 0.14, 0.9]);
}
function pine(b: Build, p: V3, k = 1) {
  b.add('col', CYL, '#6a4a32', [p[0], p[1] + 1.4 * k, p[2]], [0.18 * k, 2.8 * k, 0.18 * k]);
  for (let i = 0; i < 3; i++) b.add('col', SPH, ['#2f6a4a', '#3a7a52', '#2a5a40'][i], [p[0] + (i - 1) * 0.7 * k, p[1] + (2.6 + i * 0.5) * k, p[2]], [1.2 * k, 0.55 * k, 0.9 * k]);
}
function smallHouse(b: Build, x: number, y: number, z: number, w: number, rnd: () => number) {
  const wall = ['#efe6d2', '#e8dcc4', '#d8cbb0'][Math.floor(rnd() * 3)];
  b.box('col', wall, [x, y + 1.3, z], [w, 2.6, 3.2]); b.box('col', '#2a2026', [x - w * 0.15, y + 1.1, z + 1.61], [0.6, 1.1, 0.02]);
  b.box('col', TILE, [x, y + 2.95, z + 0.75], [w + 0.4, 0.14, 2.0], [0.42, 0, 0]); b.box('col', TILE, [x, y + 2.95, z - 0.75], [w + 0.4, 0.14, 2.0], [-0.42, 0, 0]);
}

export type JapanFx = {
  ruin?: number;                        // Hiroshima street after the blast
  cal?: string; calN?: string; cal9?: string;
  clockMin?: number;
  clouds?: {p: V3; k: number; s?: number; pale?: number}[];   // mushroom clouds: growth 0..1, scale, pale (memory) 0..1
  arc?: number; arcLabel?: number;      // "3 KM" measuring arc draw-on 0..1 / label pop 0..1
  ring?: [number, number, number, number];   // ear-ringing arcs at x, y, z, intensity
  smoke?: number; fires?: number;       // ruined street: smoke columns / small fires
  station?: string;                     // platform name board
  trainX?: number;                      // x of the locomotive front (train heads +x)
  wreck?: number;                       // Nagasaki office after the blast: dust + papers
  winGlow?: number;                     // window blown white by the flash
  cert?: number; tick1?: number; tick2?: number;   // 2009 certificate: stamp pop / ticks
  age?: number; banner?: number;        // peace hall: AGE counter (number) / banner pop
};

const SKY_T = (tod: Tod) => (typeof document === 'undefined' ? null : paintSky(tod));
function useMeshes(build: (b: Build) => void, keys: string[]) {
  return useMemo(() => {
    const b = new Build(); build(b);
    const MATS: Record<string, THREE.Material> = {
      col: lookToon({vertexColors: true}), plaster: lookToon({map: paintPlaster(), vertexColors: true}), dirt: lookToon({map: paintDirt(), vertexColors: true}),
      grass: lookToon({map: paintGrass(), vertexColors: true}), paddy: lookToon({map: paintPaddy(), vertexColors: true}), tiles: lookToon({map: paintTiles(), vertexColors: true}),
      boards: lookToon({map: paintBoards(), vertexColors: true}),
    };
    const meshes: THREE.Object3D[] = [];
    for (const [k, list] of Object.entries(b.B)) { const geo = mergeGeometries(list.map((g) => { if (g.attributes.uv1) g.deleteAttribute('uv1'); return g; }))!; const m = new THREE.Mesh(geo, MATS[k]);
      m.castShadow = !['dirt', 'grass', 'paddy', 'boards'].includes(k); m.receiveShadow = true; m.frustumCulled = false; meshes.push(m); }
    return meshes;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, keys);
}
const Q0 = (t: THREE.Texture, p: V3, s: [number, number], r: V3 = [0, 0, 0]) => { const m = new THREE.Mesh(PLANE, lookToon({map: t})); m.position.set(...p); m.scale.set(s[0], s[1], 1); m.rotation.set(...r); m.receiveShadow = true; return m; };

/** the Hiroshima street (intact or ruined) */
const Street: React.FC<{ruin: boolean}> = ({ruin}) => {
  const meshes = useMeshes((b) => {
    for (const h of HOUSES) (h.kind === 'office' ? office : machiya)(b, h, ruin);
    // road and ground
    b.box('dirt', ruin ? '#a8988a' : '#d4c09c', [-5, -0.04, 14.5], [70, 0.08, 31], undefined, [4, 4]);   // shorts-factory VOID: runs to z = 30 (wide shots saw past its old edge at z = 13)
    b.box('col', ruin ? '#8a8078' : '#bfae8c', [-5, 0.005, 0.6], [70, 0.03, 1.2]);   // stone gutter strip along the houses
    // utility poles with wires
    POLES.forEach((x, i) => { const tilt = ruin ? (i % 2 ? 0.28 : -0.2) : 0; b.add('col', CYL, ruin ? '#3a2e2a' : '#6a5040', [x, 3.4, POLE_Z], [0.12, 6.8, 0.12], [0, 0, tilt]);
      if (!ruin) { b.box('col', '#5a4030', [x, 6.3, POLE_Z], [1.4, 0.1, 0.1]); b.box('col', '#5a4030', [x, 5.8, POLE_Z], [1.0, 0.08, 0.08]); } });
    if (!ruin) for (let i = 0; i + 1 < POLES.length; i++) { const a = POLES[i], c = POLES[i + 1]; for (const [dy, dz] of [[6.36, -0.55], [6.36, 0.55], [5.86, 0.4]]) b.box('col', '#2a2026', [(a + c) / 2, dy - 0.12, POLE_Z + dz * 0.3], [c - a, 0.025, 0.025]); }
    // HIROSHIMA board posts + street clock pole
    if (!ruin) { for (const e of [-1.4, 1.4]) b.box('col', '#5a3a2a', [HSIGN[0] + e, 1.5, HSIGN[2]], [0.14, 3.0, 0.14]); b.box('col', '#4a3226', [HSIGN[0], 3.08, HSIGN[2]], [3.3, 0.14, 0.3]); }
    b.add('col', CYL, '#3a3a40', [CLOCK[0], 1.6, CLOCK[2]], [0.07, 3.2, 0.07], [0, 0, ruin ? 0.25 : 0]);
    if (!ruin) b.add('col', CYL, '#2a2a30', [CLOCK[0], CLOCK[1], CLOCK[2] - 0.02], [0.42, 0.12, 0.42], [Math.PI / 2, 0, 0]);
    // the back blocks (roofs seen over the street) + far ground
    const rnd = R(77); for (let x = -46; x < 40; x += 4 + rnd() * 3) { const z = -12 - rnd() * 10; if (!ruin) smallHouse(b, x, 0, z, 3.5 + rnd() * 2, rnd); else b.add('col', SPH, '#6e6660', [x, 0, z], [2 + rnd(), 0.6 + rnd() * 0.5, 1.6]); }
  }, [String(ruin)]);
  const signs = useMemo(() => ruin ? [] : [
    ...HOUSES.filter((h) => h.sign).map((h) => { const w = h.x1 - h.x0; return h.kind === 'office' ? Q0(signTex(h.sign!, h.signBg!, h.signFg!), [(h.x0 + h.x1) / 2, 3.95, 0.12], [w - 1.2, 0.8]) : Q0(signTex(h.sign!, h.signBg!, h.signFg!), [(h.x0 + h.x1) / 2, 3.6, 0.9], [Math.min(w - 0.8, 3.2), 0.56], [-0.2, 0, 0]); }),
    Q0(card('hiroshima-board', 1024, 256, (g, w, h) => { g.fillStyle = '#4a3226'; g.fillRect(0, 0, w, h); g.lineWidth = 14; g.strokeStyle = '#e9c98a'; g.strokeRect(16, 16, w - 32, h - 32); g.fillStyle = '#fbf3e0'; fit(g, 'HIROSHIMA', w - 120, 150); g.fillText('HIROSHIMA', w / 2, h / 2 + 8); }),
      [HSIGN[0], 2.45, HSIGN[2] + 0.06], [3.1, 0.78]),
    Q0(card('blueprint', 512, 384, (g, w, h) => { g.fillStyle = '#2a5f9a'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(230,240,255,.35)'; g.lineWidth = 2; for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      g.strokeStyle = '#eef4ff'; g.lineWidth = 6; g.beginPath(); g.moveTo(60, 210); g.lineTo(450, 210); g.lineTo(410, 280); g.lineTo(100, 280); g.closePath(); g.stroke(); g.strokeRect(200, 160, 120, 50); g.strokeRect(240, 120, 30, 40); g.beginPath(); g.moveTo(130, 210); g.lineTo(130, 120); g.stroke();
      g.fillStyle = '#eef4ff'; fit(g, 'OIL TANKER', w - 80, 44); g.fillText('OIL TANKER', w / 2, 60); g.font = `900 26px ${FONT}`; g.fillText('DESIGN No. 7', w / 2, 340); g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(5, 5, w - 10, h - 10); }),
      BLUEPRINT, [1.5, 1.12]),
  ], [ruin]);
  return <group>{meshes.map((o, i) => <primitive key={i} object={o} />)}{signs.map((o, i) => <primitive key={'s' + i} object={o} />)}</group>;
};

/** everything that never changes: station, countryside, Nagasaki hills, interiors, end hill, skies */
const Static: React.FC = () => {
  const meshes = useMeshes((b) => {
    // ground west of the station (street, interiors, end hill)
    b.box('grass', '#8fb070', [-50, -0.06, -45], [200, 0.1, 170], undefined, [2, 2]);   // shorts-factory VOID: to z = 40 (was 10)
    b.box('dirt', '#c8a878', [ENDP[0], -0.02, ENDP[2] + 10], [2.2, 0.06, 26], undefined, [4, 4]);   // the path down the end hill
    // ---- end hill: a grassy mound with pines and stones ----
    b.add('grass', SPH, '#8fb070', [ENDP[0], -3.2, ENDP[2] - 16], [26, 5.2, 14], undefined, [2, 2]);
    for (const [dx, dz, k] of [[-7, -6, 1.3], [6.5, -9, 1.1], [-12, -16, 1.5], [11, -20, 1.4], [-4.5, 6, 0.9]] as [number, number, number][]) pine(b, [ENDP[0] + dx, 0, ENDP[2] + dz], k);
    for (const [dx, dz] of [[2.4, 3.5], [-2.6, 1.5], [3.1, -2.2]]) b.add('col', SPH, '#9a9488', [ENDP[0] + dx, 0.12, ENDP[2] + dz], [0.45, 0.28, 0.35]);
    // ---- station: platform, canopy, track bed, rails ----
    b.box('paddy', '#7fae4a', [260, TRACK_Y - 0.06, 0], [440, 0.1, 160], undefined, [2, 2]);                     // the lower plain (fields)
    b.box('dirt', '#8a7a6a', [260, TRACK_Y + 0.02, TRACK_Z], [440, 0.12, 3.6], undefined, [4, 4]);               // ballast
    for (let x = 46; x < 470; x += 0.8) b.box('col', '#5a4436', [x, TRACK_Y + 0.12, TRACK_Z], [0.22, 0.08, 2.0]);   // sleepers
    for (const dz of [-0.55, 0.55]) b.box('col', '#7a7a86', [260, TRACK_Y + 0.2, TRACK_Z + dz], [440, 0.09, 0.08]);
    { const {x0, x1, z0, z1} = PLAT, cx = (x0 + x1) / 2; b.box('col', '#bdb4a6', [cx, -0.45, (z0 + z1) / 2], [x1 - x0, 0.9, z1 - z0]); b.box('col', '#f2d23a', [cx, 0.004, z0 + 0.25], [x1 - x0, 0.02, 0.14]);   // platform + yellow edge line
      b.box('boards', '#cfc6b6', [cx, 0.002, (z0 + z1) / 2 + 0.3], [x1 - x0, 0.01, z1 - z0 - 0.7], undefined, [1, 1]);
      for (let x = x0 + 3; x < x1; x += 7) { b.box('col', '#5a3a2a', [x, CANOPY_Y / 2, 9.9], [0.2, CANOPY_Y, 0.2]); b.box('col', '#5a3a2a', [x, CANOPY_Y - 0.3, 8.6], [0.14, 0.14, 2.6], [0, 0, 0]); }
      b.box('tiles', TILE, [cx, CANOPY_Y + 0.1, 8.4], [x1 - x0, 0.14, 4.4], [-0.12, 0, 0], [1, 1]);
      b.box('col', '#6a4a32', [cx, CANOPY_Y - 0.08, 6.25], [x1 - x0, 0.18, 0.14]);
      for (const x of [SSIGN[0] - 1.1, SSIGN[0] + 1.1]) b.box('col', '#3a3a40', [x, (CANOPY_Y + SSIGN[1] + 0.4) / 2 - 0.05, SSIGN[2]], [0.04, CANOPY_Y - SSIGN[1] - 0.3, 0.04]);
      for (const x of [60, 72, 94]) { b.box('col', '#7a5a3a', [x, 0.45, 9.3], [1.8, 0.08, 0.5]); for (const e of [-0.8, 0.8]) b.box('col', '#5a3a2a', [x + e, 0.22, 9.3], [0.08, 0.44, 0.44]); }   // benches
 }
    // far side of the line: fence, houses, trees (the station town)
    for (let x = 48; x < 108; x += 2.5) b.box('col', '#7a6a5a', [x, TRACK_Y + 0.6, -0.6], [0.08, 1.2, 0.08]);
    b.box('col', '#7a6a5a', [78, TRACK_Y + 1.0, -0.6], [60, 0.08, 0.06]);
    { const rnd = R(41); for (let x = 50; x < 104; x += 5 + rnd() * 2) smallHouse(b, x, TRACK_Y, -6 - rnd() * 6, 3.4 + rnd() * 1.6, rnd); }
    // countryside: telegraph poles, farm houses, pines
    for (let x = 110; x < 470; x += 18) { b.add('col', CYL, '#6a5040', [x, TRACK_Y + 3.2, -0.8], [0.1, 6.4, 0.1]); b.box('col', '#5a4030', [x, TRACK_Y + 6.0, -0.8], [1.0, 0.08, 0.08]); }
    for (let x = 110; x < 470; x += 18) b.box('col', '#2a2026', [x + 9, TRACK_Y + 5.94, -0.8], [18, 0.025, 0.025]);
    { const rnd = R(57); for (let x = 115; x < 470; x += 14 + rnd() * 12) { if (rnd() < 0.5) smallHouse(b, x, TRACK_Y, -14 - rnd() * 20, 4, rnd); else pine(b, [x, TRACK_Y, -9 - rnd() * 25], 1 + rnd() * 0.6); } }
    // ---- Nagasaki seen through the office window: houses climbing the harbour hills ----
    { const rnd = R(63); for (let row = 0; row < 7; row++) { const z = -14 - row * 7, y = row * 2.2; b.box('grass', '#7fa068', [-80, y - 0.3, z - 2], [70, 0.6, 7.2], undefined, [2, 2]);
        for (let x = -112 + rnd() * 3; x < -48; x += 4.2 + rnd() * 2.5) smallHouse(b, x, y, z, 3 + rnd() * 1.4, rnd); } }
    b.add('grass', SPH, '#6f9a70', [-84, -6, -95], [60, 30, 22]); b.add('grass', SPH, '#7fa078', [-40, -8, -110], [50, 30, 20]); b.add('grass', SPH, '#6a9068', [-120, -10, -105], [50, 34, 20]);
    // ---- interiors ----
    const room = (r: {x0: number; x1: number; z1: number; h: number}, wall: string, low: string, win?: [number, number, number, number]) => {
      const {x0, x1, z1, h} = r, cx = (x0 + x1) / 2;
      if (!win) b.box('plaster', wall, [cx, h / 2, -0.15], [x1 - x0, h, 0.3], undefined, [2, 2]);
      else { const [wx0, wx1, wy0, wy1] = win;   // back wall built around the window opening
        b.box('plaster', wall, [(x0 + wx0) / 2, h / 2, -0.15], [wx0 - x0, h, 0.3], undefined, [2, 2]); b.box('plaster', wall, [(wx1 + x1) / 2, h / 2, -0.15], [x1 - wx1, h, 0.3], undefined, [2, 2]);
        b.box('plaster', wall, [(wx0 + wx1) / 2, (wy0 - 0.02) / 2, -0.15], [wx1 - wx0, wy0 - 0.02, 0.3], undefined, [2, 2]); b.box('plaster', wall, [(wx0 + wx1) / 2, (wy1 + 0.02 + h) / 2, -0.15], [wx1 - wx0, h - wy1 - 0.02, 0.3], undefined, [2, 2]);   /* shorts-factory COPLANAR: the walls under / over the window sat flush with the sill top / lintel bottom; now 2 cm inside them */
        b.box('col', '#5a3a2a', [(wx0 + wx1) / 2, wy0 - 0.05, 0.08], [wx1 - wx0 + 0.3, 0.1, 0.3]); b.box('col', '#5a3a2a', [(wx0 + wx1) / 2, wy1 + 0.05, 0.03], [wx1 - wx0 + 0.3, 0.1, 0.12]);
        for (const x of [wx0 - 0.05, wx1 + 0.05, (wx0 + wx1) / 2]) b.box('col', '#5a3a2a', [x, (wy0 + wy1) / 2, 0.03], [x === (wx0 + wx1) / 2 ? 0.1 : 0.12, wy1 - wy0, 0.1]);   /* shorts-factory COPLANAR: jambs 2 cm wider so the wall's opening faces sit inside them */
        b.box('col', '#5a3a2a', [(wx0 + wx1) / 2, (wy0 + wy1) / 2, 0.03], [wx1 - wx0, 0.06, 0.06]); }
      b.box('plaster', low, [cx, 0.495, 0.02], [x1 - x0, 0.99, 0.06], undefined, [2, 2]);   /* shorts-factory COPLANAR: dado top 1 cm under the sill top */ b.box('col', dark(low, 0.8), [cx, 1.02, 0.06], [x1 - x0, 0.05, 0.06]);
      b.box('plaster', wall, [x0 - 0.1, h / 2, z1 / 2], [0.2, h, z1], undefined, [2, 2]); b.box('plaster', wall, [x1 + 0.1, h / 2, z1 / 2 - 1.5], [0.2, h, z1 - 3], undefined, [2, 2]);
      b.box('boards', '#b88a5a', [cx, 0.01, z1 / 2], [x1 - x0, 0.02, z1], undefined, [1, 1]);
      b.box('col', '#f4ead6', [cx, h + 0.1, z1 / 2], [x1 - x0 + 0.4, 0.2, z1]);
    };
    const desk = (p: V3, top: string) => { const [dx, , dz] = p; b.box('col', top, [dx, DESK_H - 0.03, dz], [DESK_W, 0.06, DESK_D]); b.box('col', dark(top, 0.85), [dx, DESK_H / 2 - 0.05, dz + DESK_D / 2 - 0.03], [DESK_W - 0.05, DESK_H - 0.1, 0.04]);
      for (const e of [-1, 1]) b.box('col', dark(top, 0.85), [dx + e * (DESK_W / 2 - 0.05), DESK_H / 2 - 0.05, dz], [0.08, DESK_H - 0.1, DESK_D - 0.04]);
      b.box('col', '#8a5a32', [dx, 0.48, dz - 0.75], [0.55, 0.06, 0.5]); b.box('col', '#8a5a32', [dx, 0.85, dz - 1.0], [0.55, 0.7, 0.06]); for (const [a, c] of [[-0.24, -0.97], [0.24, -0.97], [-0.24, -0.53], [0.24, -0.53]]) b.box('col', '#5a3420', [dx + a, 0.24, dz + c], [0.05, 0.48, 0.05]); };
    // Nagasaki office 1945: cream walls over a wood dado, window on the hills, desk, cabinet, ship drawings, lamp
    room(OFFN, '#e9dcc0', '#8a6a4a', OFFN.win);
    desk(DESKN, '#4a3226'); b.box('col', '#2f5a3a', [DESKN[0], DESK_H + 0.005, DESKN[2]], [DESK_W - 0.2, 0.012, DESK_D - 0.2]);
    for (let k = 0; k < 4; k++) b.box('col', ['#e8d8b0', '#d8c090', '#f0e4c8'][k % 3], [DESKN[0] - 0.6, DESK_H + 0.04 + k * 0.06, DESKN[2] - 0.1], [0.4, 0.05, 0.3], [0, (k % 3 - 1) * 0.12, 0]);
    b.add('col', CYL, '#2a2a30', [DESKN[0] + 0.55, DESK_H + 0.1, DESKN[2] - 0.15], [0.09, 0.14, 0.09]);   // ink pot / telephone base
    b.box('col', '#6a7a8a', [OFFN.x0 + 0.7, 0.9, 0.45], [1.2, 1.8, 0.8]); for (let k = 0; k < 3; k++) b.box('col', '#4a5a6a', [OFFN.x0 + 0.7, 0.4 + k * 0.55, 0.86], [1.0, 0.04, 0.02]);   // filing cabinet
    b.add('col', CYL, '#3a3a40', [DESKN[0], OFFN.h - 0.35, DESKN[2]], [0.02, 0.7, 0.02]); b.add('col', CONE, '#2f5a3a', [DESKN[0], OFFN.h - 0.75, DESKN[2]], [0.28, 0.2, 0.28]);   // hanging lamp
    b.box('col', '#7a5a3a', [OFFN.x1 - 0.9, 0.5, 0.5], [1.4, 1.0, 0.7]); for (let k = 0; k < 5; k++) b.box('col', ['#e8d8b0', '#d8c090'][k % 2], [OFFN.x1 - 1.4 + k * 0.25, 1.12, 0.5], [0.2, 0.24, 0.5]);   // side table with rolled plans
    // records office 2009: pale blue-grey walls, desk, flag on the wall, cabinets
    room(OFF9, '#dfe4ea', '#6a7a8a');
    desk(DESK9, '#5a4a3e'); b.box('col', '#c8ccd2', [OFF9.x1 - 0.8, 0.95, 0.4], [1.2, 1.9, 0.7]); b.box('col', '#c8ccd2', [OFF9.x1 - 2.1, 0.95, 0.4], [1.2, 1.9, 0.7]);
    for (const x of [OFF9.x1 - 0.8, OFF9.x1 - 2.1]) for (let k = 0; k < 4; k++) b.box('col', '#9aa0aa', [x, 0.3 + k * 0.45, 0.76], [1.0, 0.03, 0.02]);
    b.add('col', CYL, '#3a3a40', [FLAG9[0] - 0.95, 1.4, 0.25], [0.025, 2.8, 0.025]); b.add('col', SPH, '#e9b64a', [FLAG9[0] - 0.95, 2.85, 0.25], [0.06, 0.06, 0.06]);
    // peace hall: deep blue curtain wall, stage, podium
    { const {x0, x1} = HALLP, cx = (x0 + x1) / 2; b.box('col', '#24346a', [cx, 4.5, -0.2], [x1 - x0, 9, 0.4]); for (let x = x0 + 0.3; x < x1; x += 0.6) b.box('col', '#1c2a58', [x, 4.5, 0.02], [0.18, 9, 0.08]);
      const zc = (HALL_Z1 - 0.2) / 2, zd = HALL_Z1 + 0.2;
      for (const e of [x0, x1]) b.box('col', '#18224a', [e, 4.5, zc], [0.4, 9, zd]); b.box('col', '#f2b234', [cx, 8.2, 0.1], [x1 - x0, 0.4, 0.3]); b.box('col', '#141a38', [cx, 9.1, zc], [x1 - x0 + 0.4, 0.2, zd]);   // side walls + ceiling
      b.box('col', '#18224a', [cx, 4.5, HALL_Z1 + 0.2], [x1 - x0 + 0.4, 9, 0.4]);                                       // rear wall
      b.box('boards', '#6a4a32', [cx, 0.6, HALL_Z1 - 0.06], [x1 - x0 - 0.1, 1.2, 0.08], undefined, [1, 1]);              // wainscot
      for (const dx of [-6.5, 6.5]) { b.box('col', '#3e2a20', [cx + dx, 1.15, HALL_Z1 - 0.12], [1.4, 2.3, 0.06]); b.box('col', '#f2b234', [cx + dx + 0.5, 1.1, HALL_Z1 - 0.17], [0.08, 0.08, 0.05]); }   // doors
      for (const dx of [-9, -3.5, 3.5, 9]) { b.box('col', '#f6d58a', [cx + dx, 2.7, HALL_Z1 - 0.1], [0.34, 0.5, 0.12]); b.box('col', '#8a6a3a', [cx + dx, 2.42, HALL_Z1 - 0.1], [0.4, 0.06, 0.16]); }   // wall lamps
      b.box('boards', '#b88a5a', [cx, 0.01, zc], [x1 - x0, 0.02, zd], undefined, [1, 1]); b.box('col', '#c8432a', [cx, 0.025, 2.6], [8, 0.02, 3.6]);
      const [px, , pz] = PODIUMP; b.box('col', '#3a2a24', [px, 0.4, pz], [0.7, 0.8, 0.5]); b.box('col', '#3e2418', [px, 0.82, pz], [0.8, 0.06, 0.6]); b.box('col', '#f2b234', [px, 0.5, pz + 0.26], [0.4, 0.22, 0.02]); b.add('col', CYL, '#2a2a30', [px + 0.3, 0.95, pz + 0.05], [0.012, 0.26, 0.012], [0.5, 0, 0]);
      b.add('col', SPH, '#2a2a30', [px + 0.3, 1.07, pz + 0.11], [0.035, 0.045, 0.035]);
      const [ax, , az] = AGEB; for (const e of [-0.35, 0.35]) b.box('col', '#5a3a2a', [ax + e, 0.75, az], [0.06, 1.5, 0.06]); b.box('col', '#5a3a2a', [ax, 0.3, az - 0.3], [0.06, 0.6, 0.6], [0.5, 0, 0]);
 }
    for (const [x0, x1] of [[-85, -66], [-104, -87]]) b.box('col', '#3a3a40', [(x0 + x1) / 2, -0.02, 3.5], [x1 - x0, 0.03, 9]);   // interior floors' surround
    b.box('col', '#3a3a40', [-122, -0.02, (HALL_Z1 - 1) / 2], [28, 0.03, HALL_Z1 + 3]);
  }, ['static']);
  const extra = useMemo(() => [
    Q0(card('flag', 384, 256, (g, w, h) => { g.fillStyle = '#fbfaf6'; g.fillRect(0, 0, w, h); g.fillStyle = '#c8202a'; g.beginPath(); g.arc(w / 2, h / 2, 72, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(4, 4, w - 8, h - 8); }), [FLAG9[0], FLAG9[1], 0.06], [1.5, 1.0]),
    Q0(card('printN', 512, 384, (g, w, h) => { g.fillStyle = '#2a5f9a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#eef4ff'; g.lineWidth = 6; g.beginPath(); g.moveTo(50, 230); g.lineTo(460, 230); g.lineTo(420, 300); g.lineTo(90, 300); g.closePath(); g.stroke(); g.strokeRect(300, 170, 100, 60); g.beginPath(); g.moveTo(150, 230); g.lineTo(150, 110); g.stroke();
      g.fillStyle = '#eef4ff'; fit(g, 'TANKER  DESIGN', w - 80, 44); g.fillText('TANKER  DESIGN', w / 2, 70); g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(5, 5, w - 10, h - 10); }), PRINTN, [1.3, 0.98]),
    Q0(card('hall-name', 1024, 160, (g, w, h) => { g.fillStyle = '#f2b234'; g.fillRect(0, 0, w, h); g.fillStyle = INK; fit(g, 'PEACE  FORUM', w - 80, 96); g.fillText('PEACE  FORUM', w / 2, h / 2 + 4); }), [(HALLP.x0 + HALLP.x1) / 2, 8.2, 0.26], [6, 0.4]),
    Q0(signTex('RECORDS OFFICE', '#2e3c62', '#f4f6fa'), [(OFF9.x0 + OFF9.x1) / 2 + 1.5, 3.2, 0.04], [2.8, 0.5]),
  ], []);
  return <group>{meshes.map((o, i) => <primitive key={i} object={o} />)}{extra.map((o, i) => <primitive key={'e' + i} object={o} />)}</group>;
};
const Sky: React.FC<{tod: Tod}> = ({tod}) => {
  const objs = useMemo(() => {
    const g = tod === 'golden' ? 'golden' : 'day', SK = LOOK_SKY[g];
    const sky = new THREE.Mesh(new THREE.CylinderGeometry(330, 330, 240, 64, 1, true), new THREE.MeshBasicMaterial({map: SKY_T(g), side: THREE.BackSide, fog: false})); sky.position.set(60, 70, 0);
    (sky.material as THREE.MeshBasicMaterial).map!.repeat.set(3, 1);
    const cap = new THREE.Mesh(new THREE.CircleGeometry(334, 64),   /* shorts-factory VOID: 64 sides, a little wider than the sky wall (48 left slivers at the rim) */ new THREE.MeshBasicMaterial({color: SK.cap, side: THREE.DoubleSide, fog: false})); cap.rotation.x = Math.PI / 2; cap.position.set(60, 190, 0);
    return [sky, cap];
  }, [tod === 'golden']);
  return <group>{objs.map((o, i) => <primitive key={i} object={o} />)}</group>;
};
export const Japan: React.FC<{tod?: Tod; ruin?: boolean}> = ({tod = 'day', ruin = false}) => (<>
  <Sky tod={tod} /><Static /><group visible={!ruin}><Street ruin={false} /></group><group visible={ruin}><Street ruin={true} /></group>
</>);

// ---------------- dynamic props (driven by the story's stage fx) ----------------
const MAT = new Map<string, THREE.Material>();
const tm = (t: THREE.Texture, key: string, alpha = false) => { let m = MAT.get(key); if (!m) { m = lookToon({map: t, transparent: alpha, alphaTest: alpha ? 0.4 : 0, side: THREE.DoubleSide}); MAT.set(key, m); } return m; };
const cm = (c: string, fog = true) => { let m = MAT.get('c' + c + fog); if (!m) { m = lookToon({color: c, fog}); MAT.set('c' + c + fog, m); } return m; };
const Q: React.FC<{m: THREE.Material; p: V3; s: [number, number]; r?: V3; sc?: number}> = ({m, p, s, r = [0, 0, 0], sc = 1}) => sc <= 0.001 ? null : <mesh geometry={PLANE} material={m} position={p} rotation={r} scale={[s[0] * sc, s[1] * sc, 1]} />;
const Bx: React.FC<{c: string; p: V3; s: V3; r?: V3}> = ({c, p, s, r = [0, 0, 0]}) => <mesh geometry={BOX} material={cm(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;

/** a mushroom cloud: fireball -> rising stem -> rolling cap (k 0..1 growth, t seconds for the slow boil). Unfogged so it reads 170 m away. */
const Cloud: React.FC<{p: V3; k: number; t: number; s?: number; pale?: number}> = ({p, k, t, s = 1, pale = 0}) => {
  const mats = useMemo(() => [0, 1, 2, 3].map(() => new THREE.MeshToonMaterial({color: '#ffffff', fog: false})), []);
  const fire = cl(1 - k * 2.2), body = new THREE.Color(pale > 0 ? '#efe0d6' : '#e6cdb0'), hot = new THREE.Color('#ffb24a'), core = new THREE.Color('#fff2c8');
  mats[0].color.copy(body).lerp(hot, fire * 0.9); mats[1].color.copy(body).multiplyScalar(0.86).lerp(hot, fire * 0.8); mats[2].color.copy(core).lerp(body, cl(k * 1.6)); mats[3].color.copy(body).multiplyScalar(0.74).lerp(new THREE.Color('#c86a3a'), fire * 0.6);
  for (const m of mats) { (m as any).emissive = (m as any).emissive ?? new THREE.Color(); (m as THREE.MeshToonMaterial).emissive.copy(hot).multiplyScalar(fire * 0.5); }
  if (k <= 0) return null;
  const g = sm(k), H = 22 + 60 * g, capR = 10 + 18 * g, rnd = R(Math.round(p[0] * 7 + 3));
  const stem = Array.from({length: 7}, (_, i) => { const u = i / 6; return {y: 6 + u * (H - 8), r: (5 + 3 * Math.sin(u * 3 + t * 0.8)) * (0.5 + 0.5 * g)}; });
  const capPuffs = Array.from({length: 12}, (_, i) => { const a = i / 12 * Math.PI * 2 + t * 0.15; return {x: Math.cos(a) * capR * 0.9, z: Math.sin(a) * capR * 0.6, y: H + Math.sin(i * 1.7) * 2, r: capR * (0.42 + 0.12 * rnd())}; });
  const skirt = Array.from({length: 9}, (_, i) => { const a = i / 9 * Math.PI * 2; return {x: Math.cos(a) * (14 + 16 * g), z: Math.sin(a) * (8 + 8 * g), r: 7 + 5 * g}; });
  return <group position={p} scale={s}>
    {stem.map((q, i) => <mesh key={'s' + i} geometry={SPH} material={mats[1]} position={[Math.sin(i + t * 0.3) * 0.8, q.y, 0]} scale={[q.r, 4.2, q.r]} />)}
    {capPuffs.map((q, i) => <mesh key={'c' + i} geometry={SPH} material={i % 3 ? mats[0] : mats[3]} position={[q.x, q.y, q.z]} scale={[q.r, q.r * 0.75, q.r]} />)}
    <mesh geometry={SPH} material={mats[2]} position={[0, H + capR * 0.3, 0]} scale={[capR * 1.05, capR * 0.72, capR * 0.85]} />
    <mesh geometry={SPH} material={mats[0]} position={[0, H + capR * 0.75, 0]} scale={[capR * 0.7, capR * 0.45, capR * 0.6]} />
    {skirt.map((q, i) => <mesh key={'k' + i} geometry={SPH} material={mats[3]} position={[q.x, q.r * 0.3, q.z]} scale={[q.r, q.r * 0.5, q.r]} />)}
    <mesh geometry={SPH} material={mats[1]} position={[0, H * 0.45, 0]} scale={[capR * 0.55, capR * 0.18, capR * 0.5]} />
  </group>;
};
/** the steam train: locomotive + two coaches, heading +x; front of the locomotive at x */
const Train: React.FC<{x: number; f: number}> = ({x, f}) => {
  const meshes = useMeshes((b) => {
    const y0 = TRACK_Y + 0.2, zc = TRACK_Z;
    // locomotive (local x: 0 = front, going back to -12)
    b.add('col', CYL, '#26262c', [-3.2, y0 + 1.75, zc], [0.95, 5.4, 0.95], [0, 0, Math.PI / 2]);
    b.add('col', CYL, '#3a3a44', [-0.5, y0 + 1.75, zc], [0.98, 0.2, 0.98], [0, 0, Math.PI / 2]);
    b.add('col', CYL, '#26262c', [-1.6, y0 + 3.0, zc], [0.28, 1.0, 0.28]); b.add('col', CYL, '#26262c', [-1.6, y0 + 3.55, zc], [0.4, 0.2, 0.4]);   // chimney
    b.add('col', SPH, '#c8a040', [-3.6, y0 + 2.7, zc], [0.4, 0.35, 0.4]);   // brass dome
    b.box('col', '#2e2e36', [-7.0, y0 + 2.0, zc], [2.4, 3.0, 2.7]); b.box('col', '#1e1e24', [-7.0, y0 + 3.6, zc], [2.8, 0.2, 3.0]);   // cab + roof
    for (const e of [-1, 1]) b.box('col', '#f2e3a0', [-6.6, y0 + 2.4, zc + e * 1.36], [0.9, 0.7, 0.02]);   // cab windows
    b.box('col', '#b2391f', [-0.15, y0 + 0.75, zc], [0.3, 0.5, 2.8]); b.box('col', '#26262c', [-5.6, y0 + 0.75, zc], [11, 0.4, 2.4]);   // buffer beam, frame
    b.add('col', CYL, '#f2e3a0', [0.05, y0 + 2.1, zc], [0.22, 0.1, 0.22], [0, 0, Math.PI / 2]);   // headlamp
    b.box('col', '#26262c', [-10.3, y0 + 1.4, zc], [3.0, 1.8, 2.6]); b.box('col', '#3a3a30', [-10.3, y0 + 2.35, zc], [2.8, 0.2, 2.4]);   // tender + coal
    for (const xx of [-2.0, -3.7, -5.4]) for (const e of [-1, 1]) b.add('col', CYL, '#b2391f', [xx, y0 + 0.75, zc + e * 1.22], [0.75, 0.12, 0.75], [Math.PI / 2, 0, 0]);
    for (const xx of [-9.2, -11.4]) for (const e of [-1, 1]) b.add('col', CYL, '#26262c', [xx, y0 + 0.45, zc + e * 1.22], [0.45, 0.12, 0.45], [Math.PI / 2, 0, 0]);
    b.box('col', '#c8c0a0', [-4.0, y0 + 1.75, zc + 0.98], [3.0, 0.08, 0.04]);   // running board stripe
    // two coaches (local x from -12.6 back): near side built around the window openings so people inside show through
    for (let c = 0; c < 2; c++) { const xa = -12.6 - c * (COACH_L + 0.5), xb = xa - COACH_L, cx = (xa + xb) / 2, fy = TRACK_Y + 1.0, col = '#5e4a3e';
      b.box('col', '#3a3030', [cx, TRACK_Y + 0.55, zc], [COACH_L - 1, 0.5, 2.2]);   // underframe
      for (const xx of [xa - 1.4, xb + 1.4]) for (const e of [-1, 1]) b.add('col', CYL, '#26262c', [xx, TRACK_Y + 0.45, zc + e * 1.0], [0.4, 0.12, 0.4], [Math.PI / 2, 0, 0]);
      b.box('col', '#8a7a6a', [cx, fy - 0.03, zc], [COACH_L, 0.06, COACH_Z1 - COACH_Z0]);   // floor (walkable at y 0.1)
      for (const side of [COACH_Z1, COACH_Z0]) { const zs = side === COACH_Z1 ? side - 0.04 : side + 0.04;
        b.box('col', col, [cx, fy + 0.45, zs], [COACH_L, 0.9, 0.08]); b.box('col', col, [cx, fy + 2.35, zs], [COACH_L, 0.9, 0.08]);   // below / above the windows
        for (let k = 0; k <= 6; k++) { const xx = xb + 0.35 + k * ((COACH_L - 0.7) / 6); b.box('col', col, [xx, fy + 1.35, zs], [0.42, 0.9, 0.08]); }
        b.box('col', '#e9c98a', [cx, fy + 0.95, zs + (side === COACH_Z1 ? 0.05 : -0.05)], [COACH_L, 0.06, 0.02]); }
      for (const xx of [xa, xb]) b.box('col', col, [xx, fy + 1.4, zc], [0.08, 2.8, COACH_Z1 - COACH_Z0]);
      b.box('col', '#4a4a52', [cx, fy + 2.9, zc], [COACH_L + 0.2, 0.22, COACH_Z1 - COACH_Z0 + 0.2]); b.add('col', CYL, '#4a4a52', [cx, fy + 2.95, zc], [1.4, COACH_L + 0.2, 0.3], [0, 0, Math.PI / 2]);
      for (let k = 0; k < 6; k++) { const xx = xb + 0.75 + k * ((COACH_L - 1.5) / 5); b.box('col', '#6a4a3a', [xx, fy + 0.25, zc - 0.5], [0.5, 0.5, 0.9]); b.box('col', '#6a4a3a', [xx - 0.22, fy + 0.65, zc - 0.5], [0.08, 0.8, 0.9]); }   // bench seats
      b.box('col', '#f4ead6', [cx, fy + 2.62, zc], [COACH_L - 0.2, 0.03, COACH_Z1 - COACH_Z0 - 0.2]); }
  }, ['train']);
  const puffs = Array.from({length: 6}, (_, i) => { const u = ((f * 0.04 + i / 6) % 1); return {x: -1.6 - u * 9, y: TRACK_Y + 0.2 + 3.7 + u * 3.2, r: TRAIN_PUFF(u)}; });   // grows in / thins out: no pop when a puff recycles
  return <group position={[x, 0, 0]}>{meshes.map((o, i) => <primitive key={i} object={o} />)}
    {puffs.map((q, i) => <mesh key={i} geometry={SPH} material={cm('#ecebe8')} position={[q.x, q.y, TRACK_Z]} scale={q.r} />)}</group>;
};
const certTex = (stamp: boolean, t1: boolean, t2: boolean) => card(`cert:${stamp}:${t1}:${t2}`, 512, 680, (g, w, h) => {
  g.fillStyle = '#f6f0de'; g.fillRect(0, 0, w, h); g.lineWidth = 10; g.strokeStyle = '#b8902a'; g.strokeRect(14, 14, w - 28, h - 28); g.lineWidth = 5; g.strokeStyle = INK; g.strokeRect(3, 3, w - 6, h - 6);
  g.fillStyle = INK; fit(g, 'OFFICIAL RECORD', w - 70, 50); g.fillText('OFFICIAL RECORD', w / 2, 70); g.fillRect(50, 104, w - 100, 5);
  g.textAlign = 'left'; fit(g, 'NAME: TSUTOMU YAMAGUCHI', w - 92, 30); g.fillText('NAME: TSUTOMU YAMAGUCHI', 46, 160);
  g.font = `900 36px ${FONT}`; g.fillText('HIROSHIMA  6.8.1945', 46, 250); g.fillText('NAGASAKI   9.8.1945', 46, 330);
  const tick = (y: number) => { g.strokeStyle = '#0a7a32'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(w - 96, y - 4); g.lineTo(w - 74, y + 18); g.lineTo(w - 36, y - 30); g.stroke(); };
  if (t1) tick(246); if (t2) tick(326);
  g.fillStyle = '#7a2f1c'; g.font = `900 30px ${FONT}`; g.fillText('SURVIVED: 2 / 2', 46, 420);
  g.fillStyle = 'rgba(36,23,38,.18)'; for (let y = 470; y < h - 60; y += 34) g.fillRect(46, y, w - 92, 3);
  if (stamp) { g.save(); g.translate(w / 2 + 40, h * 0.78); g.rotate(-0.2); g.textAlign = 'center'; g.strokeStyle = '#c8202a'; g.fillStyle = '#c8202a'; g.lineWidth = 12; g.globalAlpha = 0.95; const s = fit(g, '2009  OFFICIAL', w * 0.62, 64); g.strokeRect(-w * 0.36, -s * 0.85, w * 0.72, s * 1.7); g.fillText('2009  OFFICIAL', 0, 4); g.restore(); }
});
const ringTex = () => card('ring', 256, 256, (g, w, h) => { g.strokeStyle = '#fbf3e0'; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { g.lineWidth = 16; g.strokeStyle = INK; g.beginPath(); g.arc(40, h / 2, 50 + i * 45, -0.6, 0.6); g.stroke(); g.lineWidth = 8; g.strokeStyle = '#fbf3e0'; g.beginPath(); g.arc(40, h / 2, 50 + i * 45, -0.6, 0.6); g.stroke(); } });

let _glow: THREE.MeshBasicMaterial | null = null;
const glowMat = (o: number) => { if (!_glow) _glow = new THREE.MeshBasicMaterial({color: '#fff8e8', transparent: true, fog: false}); _glow.opacity = o; return _glow; };
export const JapanProps: React.FC<{fx: JapanFx; f: number}> = ({fx, f}) => {
  const T = (k: keyof JapanFx) => (fx[k] as number | undefined) ?? 0;
  const t = f / 30;
  return (<>
    {/* calendars */}
    <Q m={tm(calTex(fx.cal ?? '6 AUGUST|1945'), 'cal:' + (fx.cal ?? '6 AUGUST|1945'))} p={CAL} s={[1.35, 1.8]} />
    <Q m={tm(calTex(fx.calN ?? '8 AUGUST|1945'), 'calN:' + (fx.calN ?? '8 AUGUST|1945'))} p={CALN} s={[0.9, 1.2]} />
    <Q m={tm(calTex(fx.cal9 ?? '2009'), 'cal9:' + (fx.cal9 ?? '2009'))} p={CAL9} s={[0.9, 1.2]} />
    {/* street clock */}
    {!T('ruin') && <Q m={tm(clockTex(fx.clockMin ?? 14), 'clock:' + Math.round(fx.clockMin ?? 14), true)} p={[CLOCK[0], CLOCK[1], CLOCK[2] + 0.045]} s={[0.78, 0.78]} />}
    {/* mushroom clouds */}
    {(fx.clouds ?? []).map((c, i) => <Cloud key={i} p={c.p} k={c.k} t={t} s={c.s} pale={c.pale} />)}
    {/* the "3 KM" measuring line: red dashes running down the street from him to the foot of the cloud + a floating label */}
    {T('arc') > 0 && (() => { const n = 60, out: React.ReactNode[] = [], [ax, , az] = ARC_FROM, [bx, , bz] = ARC_TO;
      for (let i = 0; i < n; i += 2) { const u0 = (i / n) ** 1.6, u1 = ((i + 1) / n) ** 1.6; if (u1 > T('arc')) break;   // dashes get longer with distance (perspective)
        const x0 = ax + (bx - ax) * u0, x1 = ax + (bx - ax) * u1, z0 = az + (bz - az) * u0, z1 = az + (bz - az) * u1, L = Math.hypot(x1 - x0, z1 - z0), ry = Math.atan2(-(z1 - z0), x1 - x0);
        out.push(<mesh key={i} geometry={BOX} material={cm('#e8302a', false)} position={[(x0 + x1) / 2, 0.04 + u0 * 0.6, (z0 + z1) / 2]} rotation={[0, ry, 0]} scale={[L, 0.06 + u0 * 0.5, 0.35 + u0 * 4]} />); }
      return out; })()}
    {T('arcLabel') > 0 && <Q m={tm(card('3km', 512, 256, (g, w, h) => { g.fillStyle = '#e8302a'; g.beginPath(); g.roundRect(10, 10, w - 20, h - 20, 40); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#fbf3e0'; fit(g, '3 KM', w - 80, 150); g.fillText('3 KM', w / 2, h / 2 + 10); }), '3km', true)}
      p={[ARC_FROM[0] + (ARC_TO[0] - ARC_FROM[0]) * 0.22, 9, ARC_FROM[2] + (ARC_TO[2] - ARC_FROM[2]) * 0.22]} s={[10, 5]} r={[0, Math.PI / 2, 0]} sc={pop(T('arcLabel'))} />}
    {/* ear ringing */}
    {fx.ring && fx.ring[3] > 0 && [-1, 1].map((e) => <Q key={e} m={tm(ringTex(), 'ring', true)} p={[fx.ring![0] + e * 0.36, fx.ring![1], fx.ring![2] + 0.05]} s={[0.4, 0.4]} r={[0, e < 0 ? Math.PI : 0, 0]} sc={fx.ring![3] * (0.85 + 0.15 * Math.sin(t * 40))} />)}
    {/* ruined street: smoke columns and small fires */}
    {T('smoke') > 0 && [[-24, -6], [-12, -9], [3, -8], [14, -5], [-30, -14], [20, -16]].map(([x, z], j) => Array.from({length: 7}, (_, i) => { const u = ((t * 0.12 + i / 7 + j * 0.13) % 1);
      return <mesh key={j + ':' + i} geometry={SPH} material={cm(j % 2 ? '#7a7470' : '#8e8884')} position={[x + Math.sin(u * 4 + j) * 1.2 + u * 3, 1 + u * 16, z]} scale={SMOKE_PUFF(u)} />; }))}
    {T('fires') > 0 && [[-19.5, 0.9], [-7.6, 1.3], [8.4, 1.4], [15.2, 0.8]].map(([x, z], i) => <group key={i} position={[x, 0, z]}>
      <mesh geometry={CONE} material={cm('#ff8a2a')} position={[0, 0.35, 0]} scale={[0.35, 0.7 + 0.12 * Math.sin(t * 13 + i), 0.35]} />
      <mesh geometry={CONE} material={cm('#ffd24a')} position={[0.05, 0.28, 0.08]} scale={[0.18, 0.45 + 0.1 * Math.sin(t * 17 + i * 2), 0.18]} /></group>)}
    {/* station name board */}
    <group position={SSIGN}>
      <Q m={tm(card('station:' + (fx.station ?? 'HIROSHIMA'), 1024, 300, (g, w, h) => { g.fillStyle = '#fbfaf6'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f3b8a'; g.fillRect(0, h - 70, w, 70); g.fillStyle = INK; fit(g, fx.station ?? 'HIROSHIMA', w - 120, 150); g.fillText(fx.station ?? 'HIROSHIMA', w / 2, 110);
        g.fillStyle = '#fbfaf6'; g.font = `900 40px ${FONT}`; g.fillText('STATION', w / 2, h - 34); g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(5, 5, w - 10, h - 10); }), 'stationM:' + (fx.station ?? 'HIROSHIMA'))} p={[0, 0, 0]} s={[2.6, 0.76]} />
    </group>
    {fx.trainX !== undefined && <Train x={fx.trainX} f={f} />}
    {/* Nagasaki office: window glow after the flash, dust and papers after the blast */}
    {T('winGlow') > 0 && <mesh geometry={PLANE} material={glowMat(T('winGlow'))} position={[(OFFN.win[0] + OFFN.win[1]) / 2, (OFFN.win[2] + OFFN.win[3]) / 2, -0.02]} scale={[OFFN.win[1] - OFFN.win[0], OFFN.win[3] - OFFN.win[2], 1]} />}
    {T('wreck') > 0 && <group>
      {Array.from({length: 9}, (_, i) => { const r = R(i * 31 + 5); const x = OFFN.x0 + 1 + r() * 7, z = 0.8 + r() * 5; return <Q key={'p' + i} m={tm(card('paperA', 128, 160, (g, w, h) => { g.fillStyle = '#f2ead6'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(36,23,38,.3)'; for (let y = 24; y < h - 10; y += 16) g.fillRect(12, y, w - 24, 3); g.lineWidth = 4; g.strokeStyle = INK; g.strokeRect(2, 2, w - 4, h - 4); }), 'paperA')}
        p={[x, 0.03 + i * 0.002, z]} s={[0.32, 0.4]} r={[-Math.PI / 2, 0, r() * 3]} />; })}
      {Array.from({length: 26}, (_, i) => { const r = R(i * 17 + 3), u = ((t * 0.05 + r()) % 1); return <mesh key={'d' + i} geometry={SPH} material={cm('#d8ccb8')} position={[OFFN.x0 + 0.5 + r() * 8, 0.3 + r() * 3 + Math.sin(t + i) * 0.1, 0.5 + r() * 6]} scale={0.03 + 0.04 * r() + 0.01 * u} />; })}
    </group>}
    {/* 2009 certificate on the records desk */}
    <group position={[DESK9[0] + 0.15, DESK_H + 0.03, DESK9[2] + 0.12]} rotation={[0, -0.1, 0]}>
      <Bx c={'#d8c090'} p={[0, 0, 0]} s={[0.56, 0.02, 0.72]} />
      <Q m={tm(certTex(T('cert') > 0, T('tick1') > 0, T('tick2') > 0), `cert:${T('cert') > 0}:${T('tick1') > 0}:${T('tick2') > 0}`)} p={[0, 0.016, 0]} s={[0.5, 0.664]} r={[-Math.PI / 2, 0, 0]} />{/* shorts-factory COPLANAR: card 6 mm above its board (was 2 mm) */}
    </group>
    {/* peace hall: AGE counter board and the banner */}
    {T('age') > 0 && <Q m={tm(card('age' + Math.round(T('age')), 384, 300, (g, w, h) => { g.fillStyle = '#2f4f3a'; g.fillRect(0, 0, w, h); g.lineWidth = 10; g.strokeStyle = '#f2e3c0'; g.strokeRect(8, 8, w - 16, h - 16); g.fillStyle = '#f2e3c0'; g.font = `900 150px ${FONT}`; g.fillText(String(Math.round(T('age'))), w / 2, 130); g.font = `900 46px ${FONT}`; g.fillText('YEARS', w / 2, 248); }), 'age' + Math.round(T('age')))}
      p={[AGEB[0], 1.45, AGEB[2] + 0.05]} s={[0.9, 0.7]} r={[-0.12, 0, 0]} />}
    {T('banner') > 0 && <Q m={tm(card('peace-banner2', 720, 600, (g, w, h) => { g.fillStyle = '#fbf6ea'; g.fillRect(0, 0, w, h); g.lineWidth = 16; g.strokeStyle = '#1f3b8a'; g.strokeRect(14, 14, w - 28, h - 28);
        g.fillStyle = '#1f3b8a'; fit(g, 'NO MORE', w - 330, 96); g.fillText('NO MORE', w / 2 + 70, 118); fit(g, 'NUCLEAR', w - 110, 150); g.fillText('NUCLEAR', w / 2, 300); fit(g, 'WEAPONS', w - 110, 150); g.fillText('WEAPONS', w / 2, 470);
        g.save(); g.translate(150, 110); g.scale(0.62, 0.62); g.fillStyle = '#ffffff'; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.ellipse(0, 10, 85, 48, -0.2, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-20, 0); g.quadraticCurveTo(10, -120, 70, -110); g.quadraticCurveTo(40, -40, 30, 10); g.closePath(); g.fill(); g.stroke();
        g.beginPath(); g.arc(-80, -10, 26, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#f2b234'; g.beginPath(); g.moveTo(-104, -12); g.lineTo(-130, -2); g.lineTo(-104, 2); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(-86, -16, 5, 0, 7); g.fill(); g.strokeStyle = '#3f8a4a'; g.lineWidth = 8; g.beginPath(); g.moveTo(-118, 6); g.quadraticCurveTo(-140, 40, -120, 60); g.stroke(); g.restore(); }), 'peace-banner2')}
      p={BANNERP} s={[1.5, 1.25]} sc={pop(T('banner'))} />}
  </>);
};
