// SET - "03_soldier_kept_fighting": no kit has a jungle, a beach or these interiors, so the rooms are story props, each
// closed in its own dome (VOID), in the kits' language (flat toon solids with vertex colours, painted canvas textures, ink pass):
//   TOWN    a street of shop fronts with bunting, the "1945" banner, the shop sign that flips 1950s -> 1960s
//   HQ      a plain army office (desk, chair, islands map, cabinet, lamp) - no real insignia
//   HOME    a 1960s living room: sofa, the TV set (off / test card / a tiny generic astronaut on a grey moon), lamp, rug
//   JUNGLE  forest floor, tall trees, ferns, vines, the clearing, the lean-to hide; the plane and the falling leaflets
//   SHORE   sand, the sea, a landing boat, palms, the jungle wall behind, the "LUBANG ISLAND" board
// Text cards (dates, names, the order) pop on their words from stage fx; the rifle follows the soldier (fx rx / rz / rt).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {lookColor, lookToon, type Tod} from '../../engine/look/look';
import {T} from '../../engine/core/clock';
import type {Stage} from './stage';
import {X_O, X_H, X_T, X_J, X_S, DOME_R, ROOM_DOME_R, FACADE_Z, BANNER, ERA, ROOM_H, DESK_H, MAP_H, NAME_H, ORDER_H, ROOM_O, TV, SCREEN, SOFA,
  CLEAR, HIDE, LEAF_HERO, PLANE_Y, PLANE_Z, CARD_29, CARD_WAR, CARD_1974, CARD_NAME_J, THOUGHT, CARD_END, SEA_Z, BOAT, SIGN_S, CARD_1944, SOL_OUT0, type V3} from './layout';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const pop = (t: number) => { t = cl(t); return t < 1 ? 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2) : 1; };
const fit = (g: CanvasRenderingContext2D, t: string, maxW: number, size: number) => { let s = size; g.font = `900 ${s}px ${FONT}`; while (g.measureText(t).width > maxW && s > 8) { s -= 2; g.font = `900 ${s}px ${FONT}`; } return s; };
/** a painted card (sign, map, board) - cached by key */
const CARDS = new Map<string, THREE.CanvasTexture>();
function card(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  let t = CARDS.get(key); if (t) return t;
  const c = cv(w, h), g = c.getContext('2d')!; g.lineJoin = 'round'; g.textAlign = 'center'; g.textBaseline = 'middle'; draw(g, w, h); t = tex(c); CARDS.set(key, t); return t;
}
function speck(g: CanvasRenderingContext2D, w: number, h: number, n: number, a: number, rnd: () => number, r = 2, rgb = '0,0,0') {
  for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${rgb},${a * rnd()})`; g.beginPath(); g.arc(rnd() * w, rnd() * h, r * (0.4 + rnd()), 0, 7); g.fill(); } }
function paintDirt() {
  const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(9); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '90,110,60' : '255,248,235'},${0.06 + rnd() * 0.1})`; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 30 + rnd() * 70, 14 + rnd() * 30, rnd() * 3, 0, 7); g.fill(); }
  speck(g, 512, 512, 1400, 0.2, rnd, 2, '60,50,30'); return tex(c, true);
}
function paintSand() {
  const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(19); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(150,120,70,${0.08 + rnd() * 0.08})`; g.lineWidth = 3; const y = rnd() * 512; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= 512; x += 32) g.lineTo(x, y + Math.sin(x * 0.03 + i) * 6); g.stroke(); }
  speck(g, 512, 512, 1600, 0.18, rnd, 1.6, '110,90,50'); return tex(c, true);
}
function paintBoards() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(21); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) { g.fillStyle = 'rgba(60,40,30,.25)'; g.fillRect(0, y, 256, 3); for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(90,60,40,${0.05 + rnd() * 0.06})`; g.fillRect(rnd() * 256, y + 6 + rnd() * 20, 30 + rnd() * 60, 2); } }
  return tex(c, true);
}
function paintWater() {   // ripples + glints
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(31); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(${rnd() < 0.6 ? '40,80,120' : '255,255,255'},${0.15 + rnd() * 0.3})`; g.lineWidth = 2 + rnd() * 2; const x = rnd() * 256, y = rnd() * 256, l = 14 + rnd() * 30;
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 4, x + l, y); g.stroke(); }
  return tex(c, true);
}
/** sky dome texture: vertical gradient stops (0 = top, 1 = bottom) + optional soft clouds */
function paintDome(stops: [number, string][], clouds?: string) {
  const c = cv(1024, 512), g = c.getContext('2d')!, rnd = R(5), gr = g.createLinearGradient(0, 0, 0, 512);
  stops.forEach(([k, col]) => gr.addColorStop(k, col)); g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  if (clouds) for (let i = 0; i < 26; i++) { const x = rnd() * 1024, y = 70 + rnd() * 160, s = 0.5 + rnd() * 1.0; g.fillStyle = clouds;
    for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse(x + k * 30 * s, y - Math.sin(k / 5 * Math.PI) * 14 * s, 40 * s, 20 * s, 0, 0, 7); g.fill(); } }
  return tex(c);
}

// ---------------- geometry builder (merged by material, vertex colours) ----------------
const BOX = new THREE.BoxGeometry(1, 1, 1), PLANE_G = new THREE.PlaneGeometry(1, 1), CYL = new THREE.CylinderGeometry(1, 1, 1, 14), SPH = new THREE.SphereGeometry(1, 16, 12),
  ICO = new THREE.IcosahedronGeometry(1, 1), CONE = new THREE.ConeGeometry(1, 1, 10), PYR = new THREE.ConeGeometry(1, 1, 4);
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
let _MATS: Record<string, THREE.Material> | null = null;
const MATS = () => _MATS ??= {
  col: lookToon({vertexColors: true}), dirt: lookToon({map: paintDirt(), vertexColors: true}), sand: lookToon({map: paintSand(), vertexColors: true}),
  boards: lookToon({map: paintBoards(), vertexColors: true}), leaf: lookToon({vertexColors: true, side: THREE.DoubleSide}),
};
function useMeshes(build: (b: Build) => void, key: string) {
  return useMemo(() => {
    const b = new Build(); build(b); const M = MATS(), meshes: THREE.Object3D[] = [];
    for (const [k, list] of Object.entries(b.B)) { const geo = mergeGeometries(list.map((g) => { if (g.attributes.uv1) g.deleteAttribute('uv1'); return g; }))!; const m = new THREE.Mesh(geo, M[k]);
      m.castShadow = !['dirt', 'sand'].includes(k); m.receiveShadow = true; m.frustumCulled = false; meshes.push(m); }
    return meshes;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}
const Group: React.FC<{objs: THREE.Object3D[]}> = ({objs}) => <group>{objs.map((o, i) => <primitive key={i} object={o} />)}</group>;
const MAT = new Map<string, THREE.Material>();
const tm = (t: THREE.Texture, key: string, o: {alpha?: boolean; fog?: boolean} = {}) => { let m = MAT.get(key); if (!m) { m = lookToon({map: t, transparent: !!o.alpha, alphaTest: o.alpha ? 0.4 : 0, side: THREE.DoubleSide, fog: o.fog ?? true}); MAT.set(key, m); } return m; };
const cm = (c: string, fog = true) => { let m = MAT.get('c' + c + fog); if (!m) { m = lookToon({color: c, fog}); MAT.set('c' + c + fog, m); } return m; };
const Q: React.FC<{m: THREE.Material; p: V3; s: [number, number]; r?: V3; sc?: number}> = ({m, p, s, r = [0, 0, 0], sc = 1}) => sc <= 0.001 ? null : <mesh geometry={PLANE_G} material={m} position={p} rotation={r} scale={[s[0] * sc, s[1] * sc, 1]} />;

/** a dome around a room: back-faced sphere with a gradient (never fogged) */
const Dome: React.FC<{c: V3; r: number; stops: [number, string][]; clouds?: string}> = ({c, r, stops, clouds}) => {
  const o = useMemo(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), new THREE.MeshBasicMaterial({map: paintDome(stops, clouds), side: THREE.BackSide, fog: false})); m.position.set(...c); return m; },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [c.join(','), r]);
  return <primitive object={o} />;
};

// ---------------- text cards (pop on their words) ----------------
type Style = {bg: string; fg: string; edge?: string; paper?: boolean};
const RED: Style = {bg: '#b2271f', fg: '#fbf3e0'}, CREAM: Style = {bg: '#fbf3e0', fg: INK}, NAVY: Style = {bg: '#1f2f52', fg: '#fbf3e0'}, PAPER: Style = {bg: '#f4ecd6', fg: '#2a2026', paper: true};
const cardTex = (lines: string[], st: Style, w: number, h: number) => card(`t:${lines.join('|')}:${st.bg}:${w}x${h}`, w, h, (g) => {
  g.fillStyle = st.bg; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, st.paper ? 6 : 34); g.fill(); g.lineWidth = 12; g.strokeStyle = st.edge ?? INK; g.stroke();
  if (st.paper) { g.strokeStyle = 'rgba(60,40,30,.25)'; g.lineWidth = 4; for (let y = h * 0.72; y < h - 24; y += 22) { g.beginPath(); g.moveTo(40, y); g.lineTo(w - 40, y); g.stroke(); } }
  g.fillStyle = st.fg; const n = lines.length, lh = (st.paper ? h * 0.6 : h - 40) / n;
  lines.forEach((l, i) => { fit(g, l, w - 90, Math.min(lh * 0.8, 190)); g.fillText(l, w / 2, 20 + lh * (i + 0.5) + (st.paper ? h * 0.04 : 0)); });
});
/** a card standing in the room facing +z (backing board + painted face), scaled by pop */
const Card: React.FC<{p: V3; s: [number, number]; k: number; lines: string[]; st: Style; ry?: number}> = ({p, s, k, lines, st, ry = 0}) => {
  if (k <= 0) return null; const sc = pop(k), px = Math.round(512 * s[0] / s[1]);
  return <group position={p} rotation={[0, ry, 0]} scale={[sc, sc, 1]}>
    <mesh geometry={BOX} material={cm('#2a2026')} position={[0, 0, -0.04]} scale={[s[0] + 0.08, s[1] + 0.08, 0.04]} />
    <Q m={tm(cardTex(lines, st, Math.min(1400, px), 512), `t:${lines.join('|')}:${st.bg}`)} p={[0, 0, 0.01]} s={s} />
  </group>;
};

// ================= TOWN =================
const TownStatic: React.FC = () => {
  const objs = useMeshes((b) => {
    const rnd = R(401), walls = ['#e9d8b8', '#d8c8a8', '#efe6d2', '#c8b090', '#e4d0b0', '#d9c2a0'], trims = ['#5a3a2a', '#2f4f6a', '#7a2f1c', '#3f6a4a'];
    b.box('dirt', '#b8a888', [X_T, -0.05, 0], [240, 0.1, 240], undefined, [4, 4]);                 // ground
    b.box('col', '#9a9080', [X_T, 0.005, 3.5], [240, 0.02, 7]);                                      // road (1 cm proud of the ground)
    b.box('col', '#c8bca8', [X_T, 0.06, FACADE_Z + 1.0], [240, 0.12, 2.0]);                          // pavement in front of the shops
    // shop fronts (facade at z = FACADE_Z, depth 8)
    for (let x = X_T - 40; x < X_T + 40;) { const wd = 4 + Math.floor(rnd() * 3), H = 5.5 + rnd() * 2.5, cx = x + wd / 2, wall = walls[Math.floor(rnd() * walls.length)], tr = trims[Math.floor(rnd() * trims.length)];
      b.box('col', wall, [cx, H / 2 - 0.1, FACADE_Z - 4], [wd - 0.04, H + 0.2, 8]);                  // 4 cm gap between blocks (no shared side faces)
      b.box('col', tr, [cx, H + 0.05, FACADE_Z + 0.06], [wd - 0.04, 0.3, 0.12]);                     // cornice
      b.box('col', '#2a2026', [cx - wd * 0.2, 1.15, FACADE_Z + 0.03], [1.0, 2.1, 0.06]);              // door
      b.box('col', '#6a8aa8', [cx + wd * 0.18, 1.3, FACADE_Z + 0.03], [1.5, 1.2, 0.06]);              // shop window
      b.box('col', tr, [cx, 2.35, FACADE_Z + 0.45], [wd - 0.4, 0.08, 0.9], [0.35, 0, 0]);             // awning
      for (const dx of [-wd * 0.25, wd * 0.25]) b.box('col', '#4a5a6a', [cx + dx, 3.9, FACADE_Z + 0.03], [0.8, 1.0, 0.06]);   // upstairs windows
      x += wd; }
    // the far side of the road: a low wall and trees (the cameras look -z; this closes the reverse views)
    b.box('col', '#c8b8a0', [X_T, 0.5, 38], [240, 1.0, 0.3]);
    for (let x = X_T - 60; x < X_T + 60; x += 6) { b.add('col', CYL, '#6a4a32', [x, 1.6, 39.5], [0.18, 3.2, 0.18]); b.add('col', ICO, ['#4a8a44', '#3c7a3a'][Math.round(x) & 1], [x, 3.8, 39.5], [1.8, 1.5, 1.8]); }
    // poles with bunting across the street
    for (const x of [X_T - 7, X_T - 2.4, X_T + 2.4, X_T + 7]) b.add('col', CYL, '#5a4030', [x, 2.6, 7.2], [0.09, 5.2, 0.09]);
    for (const x of [X_T - 7, X_T - 2.4, X_T + 2.4, X_T + 7]) b.add('col', CYL, '#5a4030', [x, 2.6, FACADE_Z + 0.5], [0.07, 5.2, 0.07]);
    for (const [x0, x1] of [[X_T - 7, X_T - 2.4], [X_T + 2.4, X_T + 7]]) for (const z of [FACADE_Z + 0.5, 7.2]) {
      const cols = ['#d0532f', '#f2b234', '#2f6f73', '#f4ead6']; b.box('col', '#3a3030', [(x0 + x1) / 2, 4.9, z], [x1 - x0, 0.02, 0.02]);
      for (let k = 0; k < 9; k++) b.add('col', PYR, cols[k % 4], [x0 + (k + 0.5) * (x1 - x0) / 9, 4.72, z], [0.16, 0.32, 0.03], [Math.PI, Math.PI / 4, 0]); }
    for (let i = 0; i < 14; i++) { const z = FACADE_Z + 0.6 + i * 0.85, cols = ['#d0532f', '#f2b234', '#2f6f73', '#f4ead6'];   // a bunting line down the middle of the street
      b.add('col', PYR, cols[i % 4], [X_T + 0.02 * i, 5.15, z], [0.16, 0.32, 0.03], [Math.PI, Math.PI / 4, 0]); }
    b.box('col', '#3a3030', [X_T, 5.33, (FACADE_Z + 7.2) / 2 + 0.3], [0.02, 0.02, 7.2 - FACADE_Z + 0.6]);
    // banner posts
    for (const e of [-2.4, 2.4]) b.add('col', CYL, '#5a4030', [BANNER[0] + e, 2.1, BANNER[2] - 0.1], [0.08, 4.2, 0.08]);
  }, 'town');
  return <Group objs={objs} />;
};

// ================= HQ: the army office =================
const roomShell = (b: Build, r: {x0: number; x1: number; z1: number; h: number}, wall: string, low: string, floor: string) => {
  const {x0, x1, z1, h} = r, cx = (x0 + x1) / 2;
  b.box('col', wall, [cx, h / 2, -0.15], [x1 - x0 + 0.4, h + 0.2, 0.3]);
  b.box('col', low, [cx, 0.45, 0.02], [x1 - x0, 0.9, 0.06]); b.box('col', '#5a3e28', [cx, 0.92, 0.055], [x1 - x0, 0.05, 0.05]);
  for (const e of [x0 - 0.1, x1 + 0.1]) b.box('col', wall, [e, h / 2, z1 / 2], [0.2, h + 0.2, z1]);
  b.box('boards', floor, [cx, -0.01, z1 / 2], [x1 - x0 + 0.4, 0.02, z1], undefined, [1, 1]);
  b.box('col', '#f2e6cc', [cx, h + 0.1, z1 / 2], [x1 - x0 + 0.4, 0.2, z1]);
  b.box('col', '#3a3a40', [cx, -0.04, z1 / 2], [x1 - x0 + 30, 0.03, z1 + 30]);   // floor surround (wide shots never see a hole)
};
const HqStatic: React.FC = () => {
  const objs = useMeshes((b) => {
    roomShell(b, ROOM_H, '#d8d0b4', '#6a6248', '#9a7a52');
    const [dx, , dz] = DESK_H;
    b.box('col', '#4a3a2a', [dx, 0.73, dz], [1.8, 0.06, 0.85]); b.box('col', '#3a2e22', [dx, 0.35, dz + 0.39], [1.7, 0.62, 0.04]);
    for (const e of [-1, 1]) b.box('col', '#3a2e22', [dx + e * 0.84, 0.35, dz], [0.08, 0.7, 0.78]);
    b.box('col', '#6a5030', [dx, 0.47, dz - 0.74], [0.55, 0.06, 0.5]); b.box('col', '#6a5030', [dx, 0.85, dz - 1.0], [0.55, 0.7, 0.06]);
    for (const [a, c] of [[-0.24, -0.97], [0.24, -0.97], [-0.24, -0.53], [0.24, -0.53]]) b.box('col', '#4a3420', [dx + a, 0.22, dz + c], [0.05, 0.44, 0.05]);
    // on the desk: papers, an ink pot, a field telephone
    for (let k = 0; k < 3; k++) b.box('col', ['#f0e4c8', '#e8d8b0', '#f6eed8'][k], [dx + 0.35, 0.77 + k * 0.012, dz + 0.05], [0.42, 0.01, 0.3], [0, (k - 1) * 0.15, 0]);
    b.add('col', CYL, '#2a2a30', [dx - 0.2, 0.8, dz + 0.1], [0.05, 0.08, 0.05]);
    b.box('col', '#4a5a3a', [dx - 0.6, 0.84, dz - 0.1], [0.3, 0.16, 0.22]); b.box('col', '#2a2a30', [dx - 0.6, 0.95, dz - 0.1], [0.32, 0.05, 0.06]);
    // filing cabinet, a bench, the map frame, the hanging lamp
    b.box('col', '#5a6a5a', [ROOM_H.x0 + 0.8, 0.9, 0.45], [1.2, 1.8, 0.8]); for (let k = 0; k < 3; k++) b.box('col', '#3a4a3a', [ROOM_H.x0 + 0.8, 0.4 + k * 0.55, 0.86], [1.0, 0.04, 0.02]);
    b.box('col', '#6a5030', [ROOM_H.x1 - 1.2, 0.42, 0.6], [1.8, 0.06, 0.45]); for (const e of [-0.8, 0.8]) b.box('col', '#4a3420', [ROOM_H.x1 - 1.2 + e, 0.2, 0.6], [0.06, 0.4, 0.4]);
    b.box('col', '#4a3420', [MAP_H[0], MAP_H[1], 0.015], [2.0, 1.4, 0.03]);
    b.add('col', CYL, '#3a3a40', [dx, ROOM_H.h - 0.35, dz], [0.02, 0.7, 0.02]); b.add('col', CONE, '#3a5a3a', [dx, ROOM_H.h - 0.75, dz], [0.28, 0.2, 0.28]);
  }, 'hq');
  return <Group objs={objs} />;
};
const mapTex = () => card('islands', 768, 512, (g, w, h) => {
  g.fillStyle = '#9cc4d8'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(40,80,120,.25)'; g.lineWidth = 2; for (let x = 0; x < w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  const isl = (x: number, y: number, rx: number, ry: number, a: number) => { g.fillStyle = '#c8b878'; g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 7); g.fill(); g.lineWidth = 4; g.strokeStyle = '#5a4a2a'; g.stroke(); };
  isl(520, 140, 120, 60, 0.6); isl(430, 300, 70, 40, -0.3); isl(600, 330, 60, 90, 0.2); isl(250, 380, 34, 20, 0.4); isl(180, 160, 80, 30, -0.5);
  g.strokeStyle = '#c8202a'; g.lineWidth = 8; g.beginPath(); g.arc(250, 380, 52, 0, 7); g.stroke();   // the small island ringed in red
  g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(4, 4, w - 8, h - 8);
});

// ================= HOME: the 1960s living room =================
const HomeStatic: React.FC = () => {
  const objs = useMeshes((b) => {
    roomShell(b, ROOM_O, '#e8d8c0', '#8a6a5a', '#b08a62');
    b.box('col', '#c8784a', [SOFA[0], 0.012, SOFA[2] + 0.6], [3.6, 0.02, 2.4]);                    // rug (1 cm over the boards)
    const [sx, , sz] = SOFA;   // sofa: seat top 0.45, back toward -z
    b.box('col', '#3f7a8a', [sx, 0.22, sz - 0.05], [2.2, 0.44, 0.8]); b.box('col', '#4a8a9a', [sx, 0.465, sz - 0.02], [2.0, 0.05, 0.72]);
    b.box('col', '#3f7a8a', [sx, 0.75, sz - 0.4], [2.2, 0.62, 0.2]); for (const e of [-1, 1]) b.box('col', '#36707e', [sx + e * 1.05, 0.62, sz - 0.05], [0.2, 0.36, 0.8]);
    // the TV: wooden cabinet on four legs, grey screen surround, an aerial
    const [tx, , tz] = TV; b.box('col', '#7a5030', [tx, 1.0, tz], [1.1, 0.86, 0.56]); b.box('col', '#3a3a40', [tx, 1.02, tz + 0.27], [0.86, 0.66, 0.04]);
    for (const [a, c] of [[-0.45, -0.2], [0.45, -0.2], [-0.45, 0.2], [0.45, 0.2]]) b.box('col', '#4a3020', [tx + a, 0.29, tz + c], [0.05, 0.58, 0.05]);
    for (const e of [-1, 1]) b.add('col', CYL, '#2a2a30', [tx + e * 0.18, 1.62, tz - 0.05], [0.012, 0.5, 0.012], [0, 0, e * 0.45]);
    for (const e of [-0.1, 0.1]) b.add('col', CYL, '#c8a040', [tx + 0.42 + e, 0.68, tz + 0.29], [0.035, 0.02, 0.035], [Math.PI / 2, 0, 0]);
    // floor lamp, side table, a picture on the wall, a window with curtains
    b.add('col', CYL, '#3a3a40', [ROOM_O.x1 - 0.9, 0.8, 1.2], [0.02, 1.6, 0.02]); b.add('col', CONE, '#f2d48a', [ROOM_O.x1 - 0.9, 1.7, 1.2], [0.3, 0.35, 0.3]);
    b.box('col', '#6a4a32', [sx + 1.6, 0.25, sz], [0.5, 0.5, 0.5]);
    b.box('col', '#5a3a2a', [X_O + 1.0, 1.9, 0.03], [1.2, 0.8, 0.04]); b.box('col', '#8ab0c8', [X_O + 1.0, 1.9, 0.06], [1.0, 0.6, 0.01]);
    b.box('col', '#bcd8e8', [X_O - 2.6, 1.85, 0.02], [1.4, 1.1, 0.02]); for (const e of [-0.85, 0.85]) b.box('col', '#c8584a', [X_O - 2.6 + e, 1.8, 0.07], [0.35, 1.5, 0.05]);
  }, 'home');
  return <Group objs={objs} />;
};
const tvTex = (s: number) => card('tv' + s, 512, 384, (g, w, h) => {
  if (s === 0) { g.fillStyle = '#4a5050'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.08)'; g.beginPath(); g.ellipse(w * 0.35, h * 0.3, 120, 60, -0.4, 0, 7); g.fill(); return; }
  if (s === 1) { const c = ['#f4f4f4', '#f2e23a', '#3ad8e2', '#3ad84a', '#e2943a', '#e23a3a', '#3a4ae2']; c.forEach((col, i) => { g.fillStyle = col; g.fillRect(i * w / 7, 0, w / 7 + 1, h * 0.75); }); g.fillStyle = '#1a1a20'; g.fillRect(0, h * 0.75, w, h * 0.25); return; }
  g.fillStyle = '#0e1020'; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.fillStyle = '#e8e8f0'; g.fillRect((i * 97) % w, (i * 53) % (h * 0.5), 3, 3); }
  g.fillStyle = '#b8b8b0'; g.beginPath(); g.moveTo(0, h * 0.62); g.quadraticCurveTo(w / 2, h * 0.5, w, h * 0.66); g.lineTo(w, h); g.lineTo(0, h); g.fill();
  g.fillStyle = '#9a9a92'; for (const [x, y, r] of [[90, 300, 26], [380, 320, 34], [250, 350, 18]]) { g.beginPath(); g.ellipse(x, y, r, r * 0.4, 0, 0, 7); g.fill(); }
  const x = 250, y = 225; g.fillStyle = '#f4f4f4'; g.strokeStyle = INK; g.lineWidth = 4;   // a tiny generic astronaut (no flag, no marks)
  g.beginPath(); g.arc(x, y - 52, 20, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#2a3a5a'; g.beginPath(); g.ellipse(x + 4, y - 52, 11, 8, 0, 0, 7); g.fill();
  g.fillStyle = '#f4f4f4'; g.beginPath(); g.roundRect(x - 20, y - 32, 40, 46, 8); g.fill(); g.stroke(); g.fillRect(x - 40, y - 26, 20, 10); g.fillRect(x + 20, y - 34, 18, 10);
  g.beginPath(); g.roundRect(x - 18, y + 14, 14, 30, 4); g.fill(); g.stroke(); g.beginPath(); g.roundRect(x + 4, y + 14, 14, 30, 4); g.fill(); g.stroke();
});

// ================= JUNGLE =================
/** open ground the cameras look through: the clearing and the wedge toward +z where the cameras stand */
const openAt = (x: number, z: number) => Math.hypot(x - CLEAR[0], z - CLEAR[2]) < 7 || (z > CLEAR[2] && z < CLEAR[2] + 22 && Math.abs(x - CLEAR[0]) < 0.8 * (z - CLEAR[2]) + 4);
const JungleStatic: React.FC = () => {
  const objs = useMeshes((b) => {
    const rnd = R(211), greens = ['#2f6a34', '#3c7a3a', '#2a5a30', '#4a8a44', '#356e2e'], barks = ['#5a4232', '#6a4e38', '#4a3828'];
    b.box('dirt', '#6a6a3e', [X_J, -0.05, -10], [240, 0.1, 240], undefined, [4, 4]);
    for (let gx = -95; gx <= 95; gx += 5.2) for (let gz = -100; gz <= 70; gz += 5.2) {
      const x = X_J + gx + (rnd() - 0.5) * 3.6, z = gz + (rnd() - 0.5) * 3.6;
      if (Math.hypot(x - X_J, z + 10) > 100 || openAt(x, z)) { rnd(); rnd(); continue; }
      const H = 10 + rnd() * 5, tr = 0.22 + rnd() * 0.25;
      b.add('col', CYL, barks[Math.floor(rnd() * 3)], [x, H / 2 - 0.15, z], [tr, H + 0.3, tr]);
      for (let k = 0; k < 3; k++) { const r = 2.6 + rnd() * 1.4;
        b.add('col', ICO, greens[Math.floor(rnd() * greens.length)], [x + (rnd() - 0.5) * 2.4, H + (rnd() - 0.2) * 1.4, z + (rnd() - 0.5) * 2.4], [r, r * 0.7, r]); }
      if (rnd() < 0.35) b.add('col', CYL, '#3e6a2e', [x + 0.6, H - 3.5, z + 0.3], [0.035, 7, 0.035]);   // hanging vine
    }
    // a few trees right at the clearing's back edge (frame the soldier, behind the hide)
    for (const [dx, dz, H] of [[-5.2, -4.6, 11], [-1.0, -6.2, 12], [3.6, -5.0, 10.5], [6.2, -2.4, 11.5], [-6.6, -0.8, 12.5]]) {
      b.add('col', CYL, barks[1], [X_J + dx, H / 2 - 0.15, dz], [0.32, H + 0.3, 0.32]);
      for (let k = 0; k < 3; k++) b.add('col', ICO, greens[k + 1], [X_J + dx + (k - 1) * 1.2, H + k * 0.5, dz + (k - 1) * 0.6], [2.8, 2.0, 2.8]); }
    // undergrowth: ferns and bushes (round the clearing's rim; never in the camera wedge)
    for (let i = 0; i < 1100; i++) { const x = X_J + (rnd() - 0.5) * 150, z = -10 + (rnd() - 0.5) * 150, s = 0.4 + rnd() * 0.8;
      const d = Math.hypot(x - CLEAR[0], z - CLEAR[2]);
      if (openAt(x, z) && !(d > 4.2 && d < 7 && z < CLEAR[2] + 1)) continue;
      if (rnd() < 0.55) b.add('leaf', CONE, greens[i % 5], [x, s * 0.45 - 0.03, z], [s * 0.9, s * 0.9, s * 0.9], [0, rnd() * 3, 0]);
      else b.add('col', ICO, greens[(i + 2) % 5], [x, s * 0.35, z], [s, s * 0.6, s]); }
    // the bush the soldier steps out from in [traveller] (left of his path)
    for (const [dx, dz, s] of [[-2.2, 0.0, 0.9], [-2.6, -0.6, 1.0], [-1.9, -1.2, 0.8]]) b.add('col', ICO, greens[3], [X_J + dx, s * 0.5, dz], [s, s * 0.8, s]);
    // the lean-to hide: four poles, a sloping roof of palm leaves, a bed of leaves, a cooking stone ring
    const [hx, , hz] = HIDE;
    for (const [a, c, h] of [[-1.1, -0.8, 1.0], [1.1, -0.8, 1.0], [-1.1, 0.8, 1.9], [1.1, 0.8, 1.9]]) b.add('col', CYL, '#6a4e38', [hx + a, h / 2 - 0.05, hz + c], [0.05, h + 0.1, 0.05]);
    for (let k = 0; k < 9; k++) b.add('leaf', PLANE_G, greens[k % 5], [hx - 1.15 + k * 0.29, 1.5, hz], [0.36, 1.95, 1], [-Math.PI / 2 + 0.52, 0, (k % 2 ? 0.06 : -0.06)]);
    b.box('col', '#5a6a30', [hx, 0.06, hz - 0.1], [1.8, 0.12, 1.2]);
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; b.add('col', SPH, '#7a7a70', [hx + 1.9 + Math.cos(a) * 0.32, 0.06, hz + 1.3 + Math.sin(a) * 0.32], [0.1, 0.08, 0.09]); }
    b.add('col', CYL, '#4a3828', [hx + 1.9, 0.05, hz + 1.3], [0.04, 0.5, 0.04], [Math.PI / 2, 0.6, 0]);
  }, 'jungle');
  return <Group objs={objs} />;
};
/** a small generic propeller plane (no markings), nose +x */
const PlaneMesh: React.FC = () => {
  const objs = useMeshes((b) => {
    const W = '#8a9078', D = '#5a604a';
    b.add('col', CYL, W, [0, 0, 0], [0.55, 6, 0.55], [0, 0, Math.PI / 2]); b.add('col', CONE, W, [-3.6, 0.05, 0], [0.55, 1.4, 0.55], [0, 0, Math.PI / 2]);
    b.add('col', SPH, D, [3.0, 0, 0], [0.5, 0.5, 0.5]); b.box('col', '#3a3a40', [3.35, 0, 0], [0.06, 1.6, 0.14]);
    b.box('col', W, [0.4, -0.15, 0], [1.6, 0.12, 9]); b.box('col', W, [-3.7, 0.2, 0], [0.9, 0.1, 3]); b.box('col', D, [-3.8, 0.75, 0], [0.9, 1.1, 0.1]);
    b.box('col', '#2a3040', [1.4, 0.42, 0], [0.9, 0.3, 0.5]);
  }, 'plane');
  return <Group objs={objs} />;
};
/** leaflets: released from the plane over the clearing, flutter down, land round the soldier (one shot each, not recycled) */
const LEAFS = (() => { const r = R(909); return Array.from({length: 46}, (_, i) => {
  const hero = i === 0, a = r() * Math.PI * 2, d = 1.2 + r() * 6.5;
  return {rel: hero ? 0.25 : r() * 1.2, dur: hero ? 3.2 : 3.6 + r() * 2.4, x0: (r() - 0.5) * 30, land: hero ? [LEAF_HERO[0], LEAF_HERO[2]] : [CLEAR[0] + Math.cos(a) * d, CLEAR[2] + Math.sin(a) * d * 0.8],
    sp: 1 + r() * 3, ph: r() * 6, y: 0.03 + i * 0.006}; }); })();
const LEAF_T0 = T('leaflets', 'leaflet');
const PLANE_T = T('leaflets', 'প্লেন') + 0.3;   // the plane is over the clearing here
const Leaflets: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  return <group>{LEAFS.map((q, i) => { const u = (t - LEAF_T0 - q.rel) / q.dur; if (u < 0) return null; const k = Math.min(1, u);
    const sx = X_J + q.x0 * (1 - k), x = sx + (q.land[0] - sx) * k + (k < 1 ? 0.35 * Math.sin(t * 3 + q.ph) * (1 - k) : 0), z = PLANE_Z + (q.land[1] - PLANE_Z) * k, y = (PLANE_Y - 0.8) * (1 - k) + q.y * k;
    const rot: V3 = k < 1 ? [Math.sin(t * q.sp + q.ph) * 1.2, t * q.sp, Math.cos(t * q.sp * 0.7 + q.ph) * 0.8] : [-Math.PI / 2, 0, q.ph];
    return <mesh key={i} geometry={PLANE_G} material={tm(leafTex(), 'leafA')} position={[x, y, z]} rotation={rot} scale={[0.3, 0.21, 1]} />; })}</group>;
};
const leafTex = () => card('leaf', 128, 90, (g, w, h) => { g.fillStyle = '#f6f0de'; g.fillRect(0, 0, w, h); g.fillStyle = INK; g.fillRect(14, 14, w - 28, 12); g.fillStyle = 'rgba(36,23,38,.35)'; for (let y = 36; y < h - 10; y += 10) g.fillRect(14, y, w - 28, 4); g.lineWidth = 4; g.strokeStyle = INK; g.strokeRect(2, 2, w - 4, h - 4); });
/** the rifle: base on the ground at (x, z); tilt 0 = upright, 1 = lying on the ground (falls toward -x) */
const Rifle: React.FC<{x: number; z: number; t: number}> = ({x, z, t}) => {
  const objs = useMeshes((b) => {
    b.box('col', '#6a4a30', [0, 0.16, 0], [0.09, 0.32, 0.05]); b.box('col', '#6a4a30', [0, 0.5, 0], [0.06, 0.4, 0.045]);
    b.add('col', CYL, '#2a2a30', [0, 0.88, 0], [0.018, 0.5, 0.018]); b.box('col', '#3a3a40', [0.035, 0.58, 0], [0.03, 0.1, 0.03]);
  }, 'rifle');
  return <group position={[x, 0.045 * t, z]} rotation={[0, 0, t * Math.PI / 2]}><Group objs={objs} /></group>;
};
/** the thought panel: a speech-bubble card with a generic cartoon officer's head (cap, grey moustache) */
const thoughtTex = () => card('thought', 512, 512, (g, w, h) => {
  g.fillStyle = '#fbf3e0'; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.ellipse(w / 2, h * 0.44, w * 0.44, h * 0.38, 0, 0, 7); g.fill(); g.stroke();
  for (const [x, y, r] of [[120, 450, 26], [70, 492, 14]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); }
  const cx = w / 2, cy = h * 0.47; g.fillStyle = '#f0d0b0'; g.beginPath(); g.arc(cx, cy, 92, 0, 7); g.fill(); g.lineWidth = 8; g.stroke();
  g.fillStyle = '#5a604a'; g.beginPath(); g.ellipse(cx, cy - 72, 104, 38, 0, Math.PI, 0); g.fill(); g.stroke(); g.fillRect(cx - 100, cy - 78, 200, 20);
  g.fillStyle = INK; for (const e of [-34, 34]) { g.beginPath(); g.arc(cx + e, cy - 6, 9, 0, 7); g.fill(); }
  g.fillStyle = '#c8c4bc'; g.beginPath(); g.ellipse(cx, cy + 38, 46, 15, 0, 0, 7); g.fill(); g.lineWidth = 5; g.stroke();
});

// ================= SHORE =================
const ShoreStatic: React.FC = () => {
  const objs = useMeshes((b) => {
    const rnd = R(611), greens = ['#2f6a34', '#3c7a3a', '#4a8a44', '#356e2e'];
    b.box('sand', '#e8d4a0', [X_S, -0.05, (SEA_Z - 110) / 2], [240, 0.1, 110 + SEA_Z], undefined, [3, 3]);   // sand, runs back under the jungle
    b.box('sand', '#d8c08a', [X_S, -0.3, SEA_Z + 1.2], [240, 0.1, 2.6], [0.2, 0, 0], [3, 3]);                 // wet slope into the water
    b.box('col', '#3a6a7a', [X_S, -0.9, 60], [240, 0.2, 116]);                                                   // sea bed
    // the jungle wall behind the beach + palms on the sand
    for (let i = 0; i < 320; i++) { const x = X_S + (rnd() - 0.5) * 200, z = -7 - rnd() * 60, H = 8 + rnd() * 6;
      b.add('col', CYL, '#5a4232', [x, H / 2 - 0.15, z], [0.3, H + 0.3, 0.3]); for (let k = 0; k < 2; k++) { const r = 2.4 + rnd() * 1.6; b.add('col', ICO, greens[(i + k) % 4], [x + (rnd() - 0.5) * 2, H + rnd(), z + (rnd() - 0.5) * 2], [r, r * 0.7, r]); } }
    for (let i = 0; i < 160; i++) { const x = X_S + (rnd() - 0.5) * 120, z = -6.5 - rnd() * 6, s = 0.5 + rnd() * 0.9; b.add('leaf', CONE, greens[i % 4], [x, s * 0.45 - 0.03, z], [s, s, s]); }
    for (const [dx, dz, H, lean] of [[-6, -2.5, 6, 0.15], [-3.6, -4.4, 7, -0.1], [5.5, -3.2, 6.5, -0.2], [8.5, -1.0, 5.5, 0.12], [-9.5, -0.6, 6.2, 0.2], [12, -4.6, 7, 0]]) {
      const x = X_S + dx; b.add('col', CYL, '#8a6a48', [x + Math.sin(lean) * H / 2, H / 2 - 0.1, dz], [0.16, H + 0.2, 0.16], [0, 0, -lean]);
      const tx = x + Math.sin(lean) * H, ty = H * Math.cos(lean);
      for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; b.add('leaf', PLANE_G, greens[k % 4], [tx + Math.cos(a) * 1.1, ty - 0.3, dz + Math.sin(a) * 1.1], [0.5, 2.4, 1], [Math.PI / 2 - 0.5, 0, a + Math.PI / 2]); }
      b.add('col', SPH, '#6a4a2a', [tx, ty - 0.2, dz], [0.3, 0.25, 0.3]); }
    // rocks
    for (let i = 0; i < 20; i++) { const x = X_S + (rnd() - 0.5) * 30, z = -5 + rnd() * 3, s = 0.2 + rnd() * 0.4; if (Math.abs(x - X_S) < 5) continue; b.add('col', SPH, '#8a8478', [x, s * 0.3, z], [s * 1.4, s, s * 1.2]); }
    // the landing boat (sits in the shallows, bow onto the sand)
    const [bx, , bz] = BOAT; b.box('col', '#6a5a48', [bx, 0.05, bz], [1.4, 0.5, 4.0]); b.box('col', '#3a2e24', [bx, 0.31, bz], [1.1, 0.04, 3.6]);
    b.add('col', CONE, '#6a5a48', [bx, 0.05, bz - 2.4], [0.7, 0.8, 0.25], [-Math.PI / 2, 0, 0]);
    for (const e of [-0.4, 0.4]) b.box('col', '#5a4a38', [bx, 0.36, bz + e], [1.2, 0.06, 0.2]);
    // the "LUBANG ISLAND" board: two posts
    for (const e of [-0.8, 0.8]) b.box('col', '#5a3a2a', [SIGN_S[0] + e, 1.0, SIGN_S[2]], [0.12, 2.1, 0.12]);
  }, 'shore');
  return <Group objs={objs} />;
};
const Water: React.FC<{f: number; p: V3; s: [number, number]; flow: number; key2: string; col: string}> = ({f, p, s, flow, key2, col}) => {
  const m = useMemo(() => { const t = paintWater(); t.repeat.set(s[0] / 3, s[1] / 3); return lookToon({map: t, color: col}); }, [key2]);   // eslint-disable-line react-hooks/exhaustive-deps
  (m.map as THREE.Texture).offset.x = (f / 30) * flow;
  return <mesh geometry={PLANE_G} material={m} position={p} rotation={[-Math.PI / 2, 0, 0]} scale={[s[0], s[1], 1]} receiveShadow />;
};

// ================= the set =================
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const TOWN_DOME: [number, string][] = [[0, '#3c7fd6'], [0.36, '#7fb2e8'], [0.48, '#d8e8f2'], [0.52, '#b8a888'], [1, '#8a7a5a']];
const JUNGLE_DOME: [number, string][] = [[0, '#8fb0c4'], [0.42, '#c8dcd4'], [0.5, '#a8c4a0'], [0.56, '#3e5e36'], [1, '#22361e']];
const SHORE_DOME: [number, string][] = [[0, '#3c7fd6'], [0.36, '#7fb2e8'], [0.48, '#d8e8f2'], [0.52, '#4a8aa8'], [1, '#2e5a6a']];
const ROOM_DOME: [number, string][] = [[0, '#3a2a20'], [1, '#2a1e18']];
export const SetBefore: React.FC<P> = ({f, st}) => {
  const fx = st.fx, t = f / 30;
  return (<>
    {/* TOWN */}
    <Dome c={[X_T, 0, 0]} r={DOME_R} stops={TOWN_DOME} clouds="rgba(255,255,255,.9)" />
    <TownStatic />
    <Card p={BANNER} s={[4.6, 1.3]} k={fx.banner > 0 ? fx.banner : 0} lines={['1945']} st={RED} />
    <mesh geometry={BOX} material={cm('#2a2026')} position={[ERA[0], ERA[1], ERA[2] - 0.05]} scale={[2.2, 0.8, 0.04]} />
    <Q m={tm(cardTex([fx.era ? '1960s' : '1950s'], fx.era ? NAVY : CREAM, 1400, 512), 'era' + fx.era)} p={ERA} s={[2.1, 0.7]} />
    {/* HQ */}
    <Dome c={[X_H, 0, 0]} r={ROOM_DOME_R} stops={ROOM_DOME} />
    <HqStatic />
    <Q m={tm(mapTex(), 'islands')} p={MAP_H} s={[1.86, 1.26]} />
    <Card p={NAME_H} s={[2.2, 0.62]} k={fx.cName} lines={['HIROO ONODA']} st={NAVY} />
    <Card p={ORDER_H} s={[2.4, 0.9]} k={fx.cOrder} lines={['NEVER', 'SURRENDER']} st={PAPER} />
    {/* HOME */}
    <Dome c={[X_O, 0, 0]} r={ROOM_DOME_R} stops={ROOM_DOME} />
    <HomeStatic />
    <Q m={tm(tvTex(fx.tv), 'tv' + fx.tv, {fog: false})} p={SCREEN} s={[0.76, 0.57]} />
    {/* JUNGLE */}
    <Dome c={[X_J, 0, 0]} r={DOME_R} stops={JUNGLE_DOME} />
    <JungleStatic />
    {fx.leaf > 0 && <group position={[X_J + 24 * (t - PLANE_T), PLANE_Y + 0.15 * Math.sin(t * 2), PLANE_Z]}><PlaneMesh /></group>}
    {fx.leaf > 0 && <Leaflets f={f} />}
    {fx.rifle > 0 && <Rifle x={fx.rx} z={fx.rz} t={fx.rt} />}
    <Card p={CARD_29} s={[1.9, 0.7]} k={fx.c29} lines={['29 YEARS']} st={RED} />
    <Card p={CARD_WAR} s={[1.5, 1.05]} k={fx.cWar} lines={['WAR IS', 'OVER']} st={PAPER} />
    <Card p={CARD_1974} s={[1.6, 0.7]} k={fx.c1974} lines={['1974']} st={RED} />
    <Card p={CARD_NAME_J} s={[2.2, 0.62]} k={fx.cSuzuki} lines={['NORIO SUZUKI']} st={NAVY} />
    <Card p={CARD_29} s={[1.9, 0.7]} k={fx.c29b} lines={['29 YEARS']} st={RED} />
    <Card p={CARD_END} s={[3.2, 1.2]} k={fx.cEnd} lines={['29 YEARS']} st={RED} />
    {fx.thought > 0 && <Q m={tm(thoughtTex(), 'thought', {alpha: true})} p={THOUGHT} s={[0.8, 0.8]} sc={pop(fx.thought)} />}
    {/* SHORE */}
    <Dome c={[X_S, 0, 0]} r={DOME_R} stops={SHORE_DOME} clouds="rgba(255,255,255,.9)" />
    <ShoreStatic />
    <Water f={f} p={[X_S, -0.08, SEA_Z + 55]} s={[240, 112]} flow={0.04} key2="sea" col="#5aa0b8" />
    <mesh geometry={BOX} material={cm('#4a3226')} position={[SIGN_S[0], 1.75, SIGN_S[2] + 0.08]} scale={[2.1, 0.7, 0.06]} />
    <Q m={tm(cardTex(['LUBANG ISLAND'], CREAM, 1400, 512), 'lubang')} p={[SIGN_S[0], 1.75, SIGN_S[2] + 0.125]} s={[1.96, 0.58]} />
    <Card p={CARD_1944} s={[1.6, 0.7]} k={fx.c1944} lines={['1944']} st={RED} />
  </>);
};
export const SetAfter: React.FC<P> = () => null;
// (kept for the layout import list: SOL_OUT0 marks where the soldier hides before he steps out; the bush stands left of it)
void SOL_OUT0; void CARD_END;
