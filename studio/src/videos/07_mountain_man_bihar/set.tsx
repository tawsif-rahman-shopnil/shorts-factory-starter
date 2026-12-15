// SET - "07_mountain_man_bihar": the india kit has no hill, so this story builds a GEHLAUR set in the kits' language
// (flat toon solids with vertex colours, painted canvas textures, the ink pass, dark ink #241726, the kit's ochre / teal palette):
//   RIDGE    one long rocky hill of stacked grey-brown rock layers (painted rock texture: strata + cracks) with toon boulders along
//            its edges, built far past every camera view. THE CUT: a 4 m slot through it; the uncut rock in the slot (the plug) is
//            driven by fx.cut 0..1 (a crack line first, then deeper, then the straight open passage with light at the far end).
//            Rubble and stone chips at its foot; chips + dust at each hammer strike through particle() + puffEnv (PUFF).
//   VILLAGE  mud-walled huts with thatch, a hand pump, a charpai, a neem tree, a goat post, the GEHLAUR board, a field, the
//            footpath along the foot of the ridge and round its end; the far-off town lights beyond the ridge.
//   MAP      a painted map board in a dark study: the ridge band, GEHLAUR and the town, the long red route round the ridge end and
//            the short green line through it; text cards BIHAR / GAYA / GEHLAUR / 55 KM / 15 KM / 1960 / 1982.
//   PROPS    hero hammer + chisel (wooden handles, dark iron heads), the brass water pot, 2 toon goats, a cloth bundle of coins,
//            name tags (text only), the TOWN -> sign, the year counter board, the 110 m card, the MOUNTAIN MAN board (text only).
// Non-graphic: no blood or wound; no likeness of a real person anywhere (names are text only).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {lookColor, lookToon, type Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {particle, puffEnv} from '../../engine/look/particles';
import {shotAt, T} from '../../engine/core/clock';
import {charPts} from '../../engine/camera/camera';
import type {Stage} from './stage';
import {X_MAP, DOME_R, MAP_DOME_R, SLOT, RX0, RX1, RZ0, LAYERS, plugFront, STRIKE_PT, HOOK_HAND, POT_LOVE, MAN_BOARD, HAMMER_ROCK, PATH_END, TOWN_LIGHT, FIELD, FIELD_P,
  TAG_F, COUNT_P, COUNT_SIZE, REST_CENTRE, REST_ANGLE, HUTS, HUT_W, HUT_D, HUT_H, PUMP, CHARPAI, NEEM, GOAT_POST, GOATS, TOWN_SIGN, VSIGN, COINS, MAP, MAP_W, MAP_H, onMap, M_VIL, M_TOWN, M_GAYA,
  C_BIHAR, SZ_BIHAR, C_GAYA, SZ_GAYA, C_55, SZ_55, C_15, SZ_15, C_1960, C_1982, SZ_YEAR, type V3} from './layout';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const pop = (t: number) => { t = cl(t); return t < 1 ? 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2) : 1; };
const fit = (g: CanvasRenderingContext2D, t: string, maxW: number, size: number) => { let s = size; g.font = `900 ${s}px ${FONT}`; while (g.measureText(t).width > maxW && s > 8) { s -= 2; g.font = `900 ${s}px ${FONT}`; } return s; };
const CARDS = new Map<string, THREE.CanvasTexture>();
function card(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, rep = false) {
  let t = CARDS.get(key); if (t) return t;
  const c = cv(w, h), g = c.getContext('2d')!; g.lineJoin = 'round'; g.lineCap = 'round'; g.textAlign = 'center'; g.textBaseline = 'middle'; draw(g, w, h); t = tex(c, rep); CARDS.set(key, t); return t;
}

// ---------------- particles (recycled per strike: registered so the PUFF gate can check they fade in and out) ----------------
const DUST = particle('gehlaur.dust', (u) => (0.06 + 0.22 * u) * puffEnv(u));
const CHIP = particle('gehlaur.chip', (u) => 0.03 * puffEnv(u));

// ---------------- geometry builder (merged by material, vertex colours, world-projected uvs for painted textures) ----------------
const BOX = new THREE.BoxGeometry(1, 1, 1), PLANE_G = new THREE.PlaneGeometry(1, 1), CYL = new THREE.CylinderGeometry(1, 1, 1, 16), SPH = new THREE.SphereGeometry(1, 16, 12),
  CONE = new THREE.ConeGeometry(1, 1, 16), CIRC = new THREE.CircleGeometry(1, 48);
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _c = new THREE.Color();
class Build {
  B: Record<string, THREE.BufferGeometry[]> = {};
  add(k: string, geo: THREE.BufferGeometry, col: string, p: V3, s: V3, r: V3 = [0, 0, 0], uvs?: [number, number]) {
    _m.compose(new THREE.Vector3(...p), _q.setFromEuler(_e.set(...r)), new THREE.Vector3(...s));
    const c = (geo.index ? geo.toNonIndexed() : geo.clone()); c.applyMatrix4(_m); const n = c.attributes.position.count, A = new Float32Array(n * 3); _c.copy(lookColor(col));
    for (let i = 0; i < n; i++) A.set([_c.r, _c.g, _c.b], i * 3); c.setAttribute('color', new THREE.BufferAttribute(A, 3));
    if (!c.attributes.uv) c.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    if (uvs) { const P = c.attributes.position, N = c.attributes.normal, uv = c.attributes.uv as THREE.BufferAttribute;
      for (let i = 0; i < n; i++) { const nx = Math.abs(N.getX(i)), ny = Math.abs(N.getY(i)), x = P.getX(i), y = P.getY(i), z = P.getZ(i);
        if (ny > 0.7) uv.setXY(i, x / uvs[0], z / uvs[1]); else if (nx > 0.7) uv.setXY(i, z / uvs[0], y / uvs[1]); else uv.setXY(i, x / uvs[0], y / uvs[1]); } }
    for (const a of Object.keys(c.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(a)) c.deleteAttribute(a);
    (this.B[k] ??= []).push(c);
  }
  box(k: string, col: string, p: V3, s: V3, r?: V3, uvs?: [number, number]) { this.add(k, BOX, col, p, s, r, uvs); }
  cyl(k: string, col: string, p: V3, rad: number, h: number, r?: V3) { this.add(k, CYL, col, p, [rad, h, rad], r); }
  raw(k: string, g: THREE.BufferGeometry) { const n = g.attributes.position.count; if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2)); (this.B[k] ??= []).push(g); }
}

// ---------------- painted textures (white base, multiplied by the vertex colour) ----------------
function speck(g: CanvasRenderingContext2D, w: number, h: number, n: number, a: number, rnd: () => number, r = 2, rgb = '0,0,0') {
  for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${rgb},${a * rnd()})`; g.beginPath(); g.arc(rnd() * w, rnd() * h, r * (0.4 + rnd()), 0, 7); g.fill(); } }
function paintRock() {   // 6 m tile: strata bands, blotches, dark cracks with pale edges
  const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(19); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 40 + rnd() * 30) { g.fillStyle = `rgba(110,80,60,${0.06 + rnd() * 0.08})`; g.fillRect(0, y, 512, 8 + rnd() * 16); }
  for (let i = 0; i < 50; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '90,70,60' : '255,245,230'},${0.06 + rnd() * 0.1})`; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 20 + rnd() * 60, 10 + rnd() * 30, rnd() * 3, 0, 7); g.fill(); }
  speck(g, 512, 512, 900, 0.18, rnd, 1.6, '70,50,40');
  for (let i = 0; i < 9; i++) { let x = rnd() * 512, y = rnd() * 512; const pts: [number, number][] = [[x, y]]; for (let k = 0; k < 6; k++) { x += (rnd() - 0.5) * 50; y += 10 + rnd() * 30; pts.push([x, y]); }
    g.strokeStyle = 'rgba(255,250,235,.35)'; g.lineWidth = 5; g.beginPath(); pts.forEach(([a, b], j) => (j ? g.lineTo(a + 2, b + 2) : g.moveTo(a + 2, b + 2))); g.stroke();
    g.strokeStyle = 'rgba(36,23,38,.55)'; g.lineWidth = 2.5; g.beginPath(); pts.forEach(([a, b], j) => (j ? g.lineTo(a, b) : g.moveTo(a, b))); g.stroke(); }
  return tex(c, true);
}
function paintDirt() {   // 4 m tile: packed earth, pebbles, dry patches
  const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(9); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '150,110,70' : '255,245,225'},${0.06 + rnd() * 0.08})`; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 30 + rnd() * 70, 14 + rnd() * 30, rnd() * 3, 0, 7); g.fill(); }
  speck(g, 512, 512, 1400, 0.2, rnd, 2, '90,60,40'); speck(g, 512, 512, 500, 0.3, rnd, 2.5, '255,250,235');
  return tex(c, true);
}
function paintPlaster() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(3); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(120,90,60,${0.03 + rnd() * 0.05})`; g.beginPath(); g.ellipse(rnd() * 256, rnd() * 256, 20 + rnd() * 50, 10 + rnd() * 30, rnd() * 3, 0, 7); g.fill(); }
  speck(g, 256, 256, 500, 0.08, rnd, 1.5); return tex(c, true);
}
function paintThatch() { const c = cv(128, 128), g = c.getContext('2d')!, rnd = R(31); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 400; i++) { g.strokeStyle = `rgba(120,80,30,${0.2 + rnd() * 0.3})`; g.lineWidth = 1.5; const x = rnd() * 128, y = rnd() * 128; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 6, y + 10 + rnd() * 10); g.stroke(); }
  return tex(c, true); }
function paintCrops() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(17); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) { g.fillStyle = 'rgba(90,60,30,.35)'; g.fillRect(0, y + 22, 256, 10);
    for (let x = 0; x < 256; x += 6) { g.strokeStyle = `rgba(${rnd() < 0.15 ? '240,200,40' : '40,90,30'},${0.5 + rnd() * 0.4})`; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y + 22); g.lineTo(x + (rnd() - 0.5) * 6, y + 4 + rnd() * 8); g.stroke(); } }
  return tex(c, true);
}
let _MATS: Record<string, THREE.Material> | null = null;
const MATS = () => _MATS ??= {
  col: lookToon({vertexColors: true}),
  rock: lookToon({map: paintRock(), vertexColors: true}),
  dirt: lookToon({map: paintDirt(), vertexColors: true}),
  plaster: lookToon({map: paintPlaster(), vertexColors: true}),
  thatch: lookToon({map: paintThatch(), vertexColors: true}),
  crops: lookToon({map: paintCrops(), vertexColors: true}),
  glow: new THREE.MeshBasicMaterial({vertexColors: true}),
};
const MESHES = new Map<string, THREE.Object3D[]>();
function useMeshes(build: (b: Build) => void, key: string) {
  let meshes = MESHES.get(key);
  if (!meshes) {
    const b = new Build(); build(b); const M = MATS(); meshes = [];
    for (const [k, list] of Object.entries(b.B)) { const geo = mergeGeometries(list)!; const m = new THREE.Mesh(geo, M[k]);
      m.castShadow = !['glow', 'dirt', 'crops'].includes(k); m.receiveShadow = true; m.frustumCulled = false; m.name = key; meshes.push(m); }
    MESHES.set(key, meshes);
  }
  return meshes;
}
const Group: React.FC<{objs: THREE.Object3D[]}> = ({objs}) => { const c = useMemo(() => objs.map((o) => o.clone()), [objs]); return <group>{c.map((o, i) => <primitive key={i} object={o} />)}</group>; };
const MAT = new Map<string, THREE.Material>();
const tm = (t: THREE.Texture, key: string, o: {alpha?: boolean; basic?: boolean} = {}) => { let m = MAT.get(key); if (!m) {
  m = o.basic ? new THREE.MeshBasicMaterial({map: t, transparent: !!o.alpha, alphaTest: o.alpha ? 0.4 : 0, side: THREE.DoubleSide})
    : lookToon({map: t, transparent: !!o.alpha, alphaTest: o.alpha ? 0.4 : 0, side: THREE.DoubleSide}); MAT.set(key, m); } return m; };
const cm = (c: string, gloss = 0) => { let m = MAT.get('c' + c + gloss); if (!m) { m = lookToon({color: c}, gloss); MAT.set('c' + c + gloss, m); } return m; };
/** soft see-through puff (writes no depth: never fights, never counts as a solid for the probes) */
const puffMat = (c: string, op: number) => { let m = MAT.get('p' + c + op); if (!m) { m = lookToon({color: c, transparent: true, opacity: op, depthWrite: false}); MAT.set('p' + c + op, m); } return m; };
let _GLOW: THREE.Texture | null = null;
const glowTex = () => _GLOW ??= card('glow', 128, 128, (g, w, h) => { const r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,0.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); });
const addM = (c: string) => { let m = MAT.get('a' + c); if (!m) { m = new THREE.MeshBasicMaterial({color: c, map: glowTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false}); MAT.set('a' + c, m); } return m; };
const Glow: React.FC<{p: V3; s: number; c: string; op: number; r?: V3}> = ({p, s, c, op, r = [0, 0, 0]}) => { if (op <= 0.01 || s <= 0.001) return null; const m = addM(c) as THREE.MeshBasicMaterial;
  return <mesh geometry={PLANE_G} position={p} rotation={r} scale={[s, s, 1]} renderOrder={3} onBeforeRender={() => { m.opacity = op; }} material={m} />; };
const Q: React.FC<{m: THREE.Material; p: V3; s: [number, number]; r?: V3; sc?: number}> = ({m, p, s, r = [0, 0, 0], sc = 1}) => sc <= 0.001 ? null : <mesh geometry={PLANE_G} material={m} position={p} rotation={r} scale={[s[0] * sc, s[1] * sc, 1]} />;
const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3 | number; r?: V3}> = ({g = BOX, m, p, s, r = [0, 0, 0]}) => <mesh geometry={g} material={m} position={p} rotation={r} scale={s} castShadow receiveShadow />;
function paintDome(stops: [number, string][]) {
  const c = cv(1024, 512), g = c.getContext('2d')!, gr = g.createLinearGradient(0, 0, 0, 512);
  stops.forEach(([k, col]) => gr.addColorStop(k, col)); g.fillStyle = gr; g.fillRect(0, 0, 1024, 512); return tex(c);
}
/** a dome around a place: back-faced sphere with a gradient (never fogged) */
const Dome: React.FC<{c: V3; r: number; stops: [number, string][]}> = ({c, r, stops}) => {
  const o = useMemo(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), new THREE.MeshBasicMaterial({map: paintDome(stops), side: THREE.BackSide, fog: false}));
    m.position.set(...c); m.renderOrder = -2; return m; },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [c.join(','), r, stops.map((s) => s.join(':')).join('|')]);
  return <primitive object={o} />;
};

// ---------------- text cards (pop on their words) ----------------
type Style = {bg: string; fg: string; edge?: string};
const RED: Style = {bg: '#c8382a', fg: '#fbf3e0'}, CREAM: Style = {bg: '#fbf3e0', fg: INK}, NAVY: Style = {bg: '#1f3a5a', fg: '#fbf3e0'}, OCHRE: Style = {bg: '#e0a93c', fg: INK}, GREEN: Style = {bg: '#2f7a4a', fg: '#fbf3e0'};
const cardTex = (lines: string[], st: Style, w: number, h: number) => card(`t:${lines.join('|')}:${st.bg}:${w}x${h}`, w, h, (g) => {
  g.fillStyle = st.bg; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 34); g.fill(); g.lineWidth = 12; g.strokeStyle = st.edge ?? INK; g.stroke();
  g.fillStyle = st.fg; const n = lines.length, lh = (h - 40) / n;
  lines.forEach((l, i) => { fit(g, l, w - 90, Math.min(lh * 0.8, 230)); g.fillText(l, w / 2, 20 + lh * (i + 0.5)); });
});
/** a card standing in the world (backing board + painted face), scaled by pop; faces +z, rotated by ry */
const Card: React.FC<{p: V3; s: [number, number]; k: number; lines?: string[]; st?: Style; ry?: number; rx?: number; t?: THREE.Texture; tk?: string}> = ({p, s, k, lines = [], st = CREAM, ry = 0, rx = 0, t, tk}) => {
  if (k <= 0) return null; const sc = pop(k), px = Math.round(512 * s[0] / s[1]);
  return <group position={p} rotation={[rx, ry, 0]} scale={[sc, sc, 1]}>
    <mesh geometry={BOX} material={cm('#2a2026')} position={[0, 0, -0.04]} scale={[s[0] + 0.08, s[1] + 0.08, 0.04]} />
    <Q m={t ? tm(t, tk!) : tm(cardTex(lines, st, Math.min(1600, px), 512), `t:${lines.join('|')}:${st.bg}`)} p={[0, 0, 0.01]} s={s} />
  </group>;
};
/** a sign on two wooden posts (posts stand on the ground); its face centre at height y */
const PostSign: React.FC<{p: V3; y: number; s: [number, number]; k: number; t: THREE.Texture; tk: string; ry?: number}> = ({p, y, s, k, t, tk, ry = 0}) => {
  if (k <= 0) return null; const sc = pop(k);
  return <group position={p} rotation={[0, ry, 0]}>
    {[-1, 1].map((e) => <M key={e} m={cm('#6a4a2a')} p={[e * (s[0] / 2 - 0.12), (y * sc) / 2, -0.06]} s={[0.09, y * sc, 0.09]} />)}
    <group position={[0, y * sc, 0]} scale={[sc, sc, 1]}>
      <M m={cm('#5a3a26')} p={[0, 0, -0.03]} s={[s[0] + 0.1, s[1] + 0.1, 0.05]} />
      <Q m={tm(t, tk)} p={[0, 0, 0.02]} s={s} />
    </group>
  </group>;
};

// ================= GEHLAUR: sky, ground, ridge, village =================
const SKY_DAY: [number, string][] = [[0, '#3f7fc4'], [0.26, '#7fb0dc'], [0.44, '#e6dcc0'], [0.5, '#f0dfbc'], [1, '#e0c49a']];
const SKY_GOLD: [number, string][] = [[0, '#4a5a9a'], [0.24, '#c87a6a'], [0.42, '#f4a95a'], [0.5, '#ffd08a'], [1, '#e0a070']];
const SKY_DUSK: [number, string][] = [[0, '#1e2450'], [0.26, '#4a4a7a'], [0.42, '#b0687a'], [0.5, '#e09a7a'], [1, '#6a4a5a']];
const CX = 0, CZ = -10;   // centre of the Gehlaur dome

/** faceted toon boulders: jittered icosahedra, coloured by their normal (lit tops, teal-brown undersides) */
function boulders(seed: number, parts: [number, number, number, number, number][], lo = '#6f5c52', hi = '#c8b296') {
  const out: THREE.BufferGeometry[] = [], rnd = R(seed);
  for (const [x, y, z, r, sy] of parts) { const g = new THREE.IcosahedronGeometry(r, 1).toNonIndexed(); const P = g.attributes.position;
    for (let i = 0; i < P.count; i++) { const k = 0.82 + rnd() * 0.32; P.setXYZ(i, P.getX(i) * k + x, Math.max(-0.3, P.getY(i) * k * sy + y), P.getZ(i) * k + z); }
    for (const a of Object.keys(g.attributes)) if (a !== 'position') g.deleteAttribute(a); out.push(g); }
  const g = mergeGeometries(out)!; g.computeVertexNormals();
  const P = g.attributes.position, N = g.attributes.normal, A = new Float32Array(P.count * 3), H = lookColor(hi), L = lookColor(lo), c = new THREE.Color();
  for (let i = 0; i < P.count; i++) { c.copy(L).lerp(H, cl(0.35 + 0.65 * N.getY(i))); A.set([c.r, c.g, c.b], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(A, 3)); return g;
}
function ridgeStatic(b: Build) {
  const rnd = R(11);
  // the ridge: three stacked rock layers, left and right of the slot
  LAYERS.forEach(([y0, y1, zf, zb], i) => {
    const col = ['#b09a84', '#a8927c', '#9e8a76'][i];
    for (const [x0, x1] of [[RX0, -SLOT], [SLOT, RX1]]) b.box('rock', col, [(x0 + x1) / 2, (y0 + y1) / 2, (zf + zb) / 2], [x1 - x0, y1 - y0, zf - zb], undefined, [6, 6]);
  });
  // boulders along the layer edges, the ridge ends and the foot (never inside the slot)
  const parts: [number, number, number, number, number][] = [];
  LAYERS.forEach(([, y1, zf, zb], i) => {
    for (let x = RX0 + 2; x < RX1 - 2; x += 2.6 + rnd() * 2.4) { const r = 1.0 + rnd() * (2.2 - i * 0.4); if (Math.abs(x) < SLOT + r + 0.4) continue;
      parts.push([x, y1 - r * 0.25, zf - r * 0.6 - rnd() * 1.2, r, 0.7 + rnd() * 0.3]);
      if (i === LAYERS.length - 1 && rnd() < 0.6) parts.push([x + rnd() * 2, y1 + 0.2, (zf + zb) / 2 + (rnd() - 0.5) * 12, r * 1.3, 0.6]); }
  });
  for (const e of [-1, 1]) for (let k = 0; k < 9; k++) parts.push([e * (90 + rnd() * 3), 2 + rnd() * 14, -10 - rnd() * 32, 4 + rnd() * 3, 0.9]);   // rounded ends
  for (let x = RX0; x < RX1; x += 1.6 + rnd() * 2) { const r = 0.3 + rnd() * 0.8; if (Math.abs(x) < SLOT + 1.6) continue; parts.push([x, 0.1, RZ0 + 0.2 + rnd() * 1.6, r, 0.6]); }   // scree at the foot
  b.raw('col', boulders(13, parts));
  // rubble + chips at the mouth of the cut (both sides, clear of the path down the middle)
  const rub: [number, number, number, number, number][] = [];
  for (let k = 0; k < 16; k++) { const e = k % 2 ? 1 : -1; rub.push([e * (SLOT + 0.2 + rnd() * 1.6), 0.05, RZ0 + 0.3 + rnd() * 2.2, 0.18 + rnd() * 0.35, 0.6]); }
  b.raw('col', boulders(29, rub, '#7a6658', '#d8c4a8'));
  // the rock the worn hammer rests on, inside the cut ([hammer]); the rock the old pot is set on ([love])
  b.box('rock', '#a8927c', [HAMMER_ROCK[0], 0.3, HAMMER_ROCK[2]], [0.9, 0.6, 0.7], [0, 0.2, 0], [6, 6]);
  b.box('rock', '#a8927c', [POT_LOVE[0], 0.27, POT_LOVE[2]], [0.8, 0.54, 0.7], [0, -0.3, 0], [6, 6]);
  // dry shrubs on the plain and the lower slopes
  for (let k = 0; k < 60; k++) { const x = -70 + rnd() * 140, z = -6 + rnd() * 34; if (Math.abs(x) < 4 && z < 6) continue; if (x > -34 && x < -2 && z > 2 && z < 24) continue;
    b.add('col', SPH, rnd() < 0.5 ? '#8a8a4a' : '#9a8a52', [x, 0.15, z], [0.35 + rnd() * 0.4, 0.25 + rnd() * 0.25, 0.35 + rnd() * 0.4]); }
  // the footpath: from the village along the foot of the ridge, round its right end toward the town
  const path: [number, number][] = [[-30, 3.5], [-12, 2.4], [0, 1.0], [14, -1.5], [40, -3], [70, -3.5], [88, -1], [100, -12], [104, -34], [110, -60]];
  for (let i = 0; i + 1 < path.length; i++) { const [x0, z0] = path[i], [x1, z1] = path[i + 1], L = Math.hypot(x1 - x0, z1 - z0);
    b.box('dirt', '#c09a6a', [(x0 + x1) / 2, 0.005, (z0 + z1) / 2], [L + 1.2, 0.02, 1.6], [0, -Math.atan2(z1 - z0, x1 - x0), 0], [4, 4]); }
  // the path at the foot runs straight into the rock face and stops: a short spur up to the slot mouth
  b.box('dirt', '#c09a6a', [0, 0.006, -3.5], [1.6, 0.02, 9.0], undefined, [4, 4]);
  // field (crops + bund stakes) below the path
  b.box('crops', '#7fae4a', [(FIELD.x0 + FIELD.x1) / 2, 0.01, (FIELD.z0 + FIELD.z1) / 2], [FIELD.x1 - FIELD.x0, 0.02, FIELD.z1 - FIELD.z0], undefined, [2, 2]);
  for (let x = FIELD.x0; x <= FIELD.x1; x += 0.6) b.box('col', '#a07a4a', [x, 0.08, FIELD.z1], [0.07, 0.16, 0.07]);
  // far-off town beyond the ridge end: low houses (their lights glow at dusk)
  for (let k = 0; k < 9; k++) { const x = TOWN_LIGHT[0] - 6 + (k % 3) * 5 + rnd() * 2, z = TOWN_LIGHT[2] - 4 + Math.floor(k / 3) * 4; b.box('plaster', ['#e8d8b8', '#d8b890', '#e0c8a0'][k % 3], [x, 1.4, z], [3, 2.8, 3], undefined, [2, 2]); }
  // trees on the plain
  for (const [x, z, k] of [[NEEM[0], NEEM[2], 1.3], [-40, 4, 1.1], [32, 16, 1.2], [46, 2, 1.0], [-55, 18, 1.2], [60, 20, 1.3], [12, 22, 1.1]] as [number, number, number][]) tree(b, [x, 0, z], k);
}
function tree(b: Build, p: V3, k = 1) {
  b.add('col', CYL, '#6a4a32', [p[0], 1.6 * k, p[2]], [0.22 * k, 3.2 * k, 0.22 * k]);
  const rnd = R(Math.round(p[0] * 31 + p[2] * 7 + 999)); for (let i = 0; i < 7; i++) { const a = rnd() * 6.28, r = rnd() * 1.1 * k;
    b.add('col', SPH, ['#4f8a3e', '#5f9a44', '#3f7a38'][i % 3], [p[0] + Math.cos(a) * r, (3.4 + rnd() * 1.6) * k, p[2] + Math.sin(a) * r * 0.7], [1.3 * k, 1.0 * k, 1.2 * k]); }
}
function villageStatic(b: Build) {
  HUTS.forEach(([x, z, ry]) => {
    b.box('plaster', '#d8a878', [x, HUT_H / 2, z], [HUT_W, HUT_H, HUT_D], [0, ry, 0], [2, 2]);
    b.add('thatch', CONE, '#e0b860', [x, HUT_H + 0.75, z], [HUT_W * 0.82, 1.6, HUT_D * 0.95], [0, Math.PI / 4 + ry, 0]);
    const dx = Math.sin(ry) * (HUT_D / 2 + 0.03), dz = Math.cos(ry) * (HUT_D / 2 + 0.03);
    b.box('col', '#5a3a2a', [x + dx + 0.5 * Math.cos(ry), 0.8, z + dz - 0.5 * Math.sin(ry)], [0.8, 1.6, 0.05], [0, ry, 0]);   // door, proud of the wall
    b.box('col', '#b88a5e', [x, 0.12, z], [HUT_W + 0.3, 0.24, HUT_D + 0.3], [0, ry, 0]);   // mud plinth
  });
  // hand pump on its slab
  { const [x, , z] = PUMP; b.cyl('col', '#3f6a4a', [x, 0.5, z], 0.08, 1.0); b.box('col', '#3f6a4a', [x + 0.18, 1.0, z], [0.5, 0.06, 0.06], [0, 0, 0.4]); b.box('col', '#3f6a4a', [x - 0.1, 0.72, z + 0.1], [0.06, 0.06, 0.24]); b.box('col', '#b8b0a0', [x, 0.05, z], [0.8, 0.1, 0.8]); }
  // charpai (woven cot)
  { const [x, , z] = CHARPAI; b.box('col', '#8a5a32', [x, 0.42, z], [1.9, 0.08, 0.9]); for (const [dx, dz] of [[-0.85, -0.38], [0.85, -0.38], [-0.85, 0.38], [0.85, 0.38]]) b.box('col', '#6a4a2a', [x + dx, 0.2, z + dz], [0.08, 0.42, 0.08]);
    b.box('col', '#e8d8a8', [x, 0.47, z], [1.75, 0.03, 0.78]); }
  // goat post, a brass pot by the pump, a straw stack
  b.cyl('col', '#6a4a2a', [GOAT_POST[0], 0.5, GOAT_POST[2]], 0.06, 1.0);
  b.add('col', SPH, '#d8a040', [PUMP[0] + 0.5, 0.2, PUMP[2] + 0.3], [0.17, 0.17, 0.17]);
  b.add('thatch', CONE, '#e8c070', [-27, 0.9, 5.5], [1.2, 1.8, 1.2]);
  // the village board GEHLAUR on two posts
  { const [x, , z] = VSIGN; for (const e of [-0.75, 0.75]) b.box('col', '#6a4a2a', [x + e, 1.0, z - 0.06], [0.09, 2.0, 0.09]); b.box('col', '#5a3a26', [x, 1.9, z - 0.03], [1.9, 0.62, 0.05]); }
}
const signText = (key: string, text: string, bg: string, fg: string, w = 1024, h = 320, arrow = false) => card(key, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.lineWidth = 14; g.strokeStyle = fg; g.strokeRect(16, 16, w - 32, h - 32); g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(4, 4, w - 8, h - 8);
  g.fillStyle = fg; fit(g, text, arrow ? w * 0.55 : w - 100, h * 0.55); g.fillText(text, arrow ? w * 0.36 : w / 2, h / 2 + 6);
  if (arrow) { const x0 = w * 0.68, y = h / 2; g.beginPath(); g.moveTo(x0, y - 22); g.lineTo(x0 + 150, y - 22); g.lineTo(x0 + 150, y - 60); g.lineTo(x0 + 250, y); g.lineTo(x0 + 150, y + 60); g.lineTo(x0 + 150, y + 22); g.lineTo(x0, y + 22); g.closePath(); g.fill(); }
});
const Sun: React.FC<{s: number; tint: string}> = ({s, tint}) => {   // the sun's run across the sky (behind the ridge; below the ridge line at both ends)
  if (s <= 0) return null; const a = Math.PI * s, p: V3 = [-95 * Math.cos(a), 6 + 62 * Math.sin(a), -110];
  return <group><Glow p={p} s={22} c={tint} op={0.9} /><Glow p={p} s={8} c="#ffffff" op={1} /></group>;
};
/** the uncut rock in the slot: one box per layer from the back of the ridge to the cut front */
const Plug: React.FC<{cut: number; crack: number}> = ({cut, crack}) => {
  const m = useMemo(() => lookToon({map: paintRock(), vertexColors: false, color: '#a8927c'}), []);
  const zc = plugFront(cut);
  return <group>
    {LAYERS.map(([y0, y1, zf, zb], i) => { const front = Math.min(zf, zc); if (front - zb < 0.05) return null;
      return <mesh key={i} geometry={BOX} material={m} position={[0, (y0 + y1) / 2, (front + zb) / 2]} scale={[SLOT * 2, y1 - y0, front - zb]} castShadow receiveShadow />; })}
    {crack > 0.01 && zc > LAYERS[0][2] - 34 && <Q m={tm(crackTex(), 'crack', {alpha: true})}
      p={[STRIKE_PT[0], STRIKE_PT[1] + 1.1 * crack, zc + 0.012]} s={[1.6 * crack, 2.2 * crack]} />}
  </group>;
};
const crackTex = () => card('crack', 256, 352, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = INK; g.lineWidth = 9;
  g.beginPath(); g.moveTo(130, 10); g.lineTo(110, 80); g.lineTo(150, 140); g.lineTo(120, 210); g.lineTo(160, 280); g.lineTo(128, 352); g.stroke();
  g.lineWidth = 6; g.beginPath(); g.moveTo(150, 140); g.lineTo(210, 170); g.moveTo(120, 210); g.lineTo(60, 240); g.stroke(); });
/** hero hammer: grip at the origin, handle along +y, iron head on top */
const Hammer: React.FC<{p: V3; r: V3; sc?: number; glint?: number}> = ({p, r, sc = 1, glint = 0}) => sc <= 0.001 ? null : <group position={p} rotation={r} scale={sc}>
  <M g={CYL} m={cm('#8a5a32')} p={[0, 0.17, 0]} s={[0.018, 0.36, 0.018]} />
  <M m={cm('#3a3a42', 1)} p={[0, 0.36, 0]} s={[0.16, 0.065, 0.065]} />
  <M m={cm('#56565e', 1)} p={[0.085, 0.36, 0]} s={[0.012, 0.072, 0.072]} />
  <Glow p={[0.06, 0.4, 0.05]} s={0.12 + 0.1 * glint} c="#ffffff" op={0.15 + 0.85 * glint} />
</group>;
/** hero chisel: the tip at the origin pointing -z */
const Chisel: React.FC<{p: V3; r?: V3; sc?: number}> = ({p, r = [0, 0, 0], sc = 1}) => sc <= 0.001 ? null : <group position={p} rotation={r} scale={sc}>
  <M g={CYL} m={cm('#4a4a52', 1)} p={[0, 0, 0.12]} s={[0.014, 0.2, 0.014]} r={[Math.PI / 2, 0, 0]} />
  <M g={CONE} m={cm('#6a6a72', 1)} p={[0, 0, 0.005]} s={[0.014, 0.03, 0.014]} r={[-Math.PI / 2, 0, 0]} />
  <M g={CYL} m={cm('#5a3a26')} p={[0, 0, 0.23]} s={[0.019, 0.04, 0.019]} r={[Math.PI / 2, 0, 0]} />
</group>;
/** the brass water pot (lota / matka) */
const Pot: React.FC<{p: V3; r: number}> = ({p, r}) => <group position={p} rotation={[0, 0, r]}>
  <M g={SPH} m={cm('#d8a040', 1)} p={[0, 0, 0]} s={[0.13, 0.12, 0.13]} />
  <M g={CYL} m={cm('#c89030', 1)} p={[0, 0.12, 0]} s={[0.06, 0.06, 0.06]} />
  <M g={CYL} m={cm('#e0b050', 1)} p={[0, 0.155, 0]} s={[0.085, 0.018, 0.085]} />
</group>;
/** a toon goat: box body, ball head, stick legs, little horns */
const Goat: React.FC<{p: V3; ry: number; col: string}> = ({p, ry, col}) => <group position={p} rotation={[0, ry, 0]}>
  <M m={cm(col)} p={[0, 0.42, 0]} s={[0.56, 0.26, 0.24]} />
  <M g={SPH} m={cm(col)} p={[0.34, 0.6, 0]} s={[0.13, 0.12, 0.11]} />
  <M g={CONE} m={cm('#3a2a24')} p={[0.31, 0.74, 0.05]} s={[0.022, 0.1, 0.022]} r={[0, 0, 0.5]} /><M g={CONE} m={cm('#3a2a24')} p={[0.31, 0.74, -0.05]} s={[0.022, 0.1, 0.022]} r={[0, 0, 0.5]} />
  <M m={cm('#3a2a24')} p={[0.4, 0.62, 0.1]} s={[0.06, 0.03, 0.05]} /><M m={cm('#3a2a24')} p={[0.4, 0.62, -0.1]} s={[0.06, 0.03, 0.05]} />
  {[[-0.2, -0.08], [-0.2, 0.08], [0.2, -0.08], [0.2, 0.08]].map(([x, z], i) => <M key={i} g={CYL} m={cm('#3a2a24')} p={[x, 0.15, z]} s={[0.025, 0.3, 0.025]} />)}
  <M m={cm(col)} p={[-0.3, 0.52, 0]} s={[0.06, 0.1, 0.04]} r={[0, 0, -0.6]} />
</group>;
/** chips + dust at each strike: the strike clock `w` (frames), impact at phase 14 of 24 */
const Strike: React.FC<{w: number; p: V3}> = ({w, p}) => {
  const ps = useMemo(() => { const rnd = R(57); return Array.from({length: 10}, () => [(rnd() - 0.5) * 2, 0.6 + rnd(), 0.4 + rnd() * 0.8, rnd()]); }, []);
  if (w < 14) return null; const ph = w % 24; if (ph < 14) return null; const u = (ph - 14) / 10; if (u >= 1) return null;
  return <group>
    {ps.map(([dx, up, out, s], i) => <mesh key={i} geometry={BOX} material={cm('#c8b296')} position={[p[0] + dx * 0.25 * u, p[1] + up * 0.35 * u - 0.6 * u * u, p[2] + out * 0.2 * u]} rotation={[u * 6 + s, u * 4, 0]} scale={CHIP(u) * (0.7 + s)} />)}
    {[0, 1, 2].map((i) => <mesh key={'d' + i} geometry={SPH} material={puffMat('#e6d6bc', 0.55)} position={[p[0] + (i - 1) * 0.12, p[1] + 0.05 + 0.2 * u, p[2] + 0.12 + 0.15 * u]} scale={DUST(u)} />)}
  </group>;
};
/** Swing parallel to the rock. At phase 14 the iron head meets the raised end of the chisel. */
const Work: React.FC<{w: number}> = ({w}) => {
  const ph = w % 24, sm = (t: number) => t * t * (3 - 2 * t);
  const lift = ph < 10 ? 1.15 * sm(ph / 10) : ph < 14 ? 1.15 * (1 - ((ph - 10) / 4) ** 2)
    : 0.12 * Math.sin((ph - 14) * Math.PI / 10) * (1 - (ph - 14) / 10);
  const [x, y, z] = STRIKE_PT, tilt = Math.PI / 3;
  const grip: V3 = [x - 0.36, y + 0.25 * Math.sin(tilt) + 0.091, z + 0.25 * Math.cos(tilt)];
  return <group>
    <Chisel p={STRIKE_PT} r={[-tilt, 0, 0]} />
    <Hammer p={grip} r={[0, 0, lift - Math.PI / 2]} glint={ph >= 14 && ph < 17 ? 1 : 0} />
    <Strike w={w} p={STRIKE_PT} />
  </group>;
};
const tagTex = (t: string) => cardTex([t], NAVY, 1600, 300);
const counterTex = (n: number) => card('count' + n, 384, 448, (g, w, h) => {
  g.fillStyle = '#fbf8f0'; g.fillRect(0, 0, w, h); g.fillStyle = '#c8382a'; g.fillRect(0, 0, w, 92); g.fillStyle = '#fbf8f0'; fit(g, 'SAAL', w - 60, 64); g.fillText('SAAL', w / 2, 50);
  g.fillStyle = INK; if (n > 0) { fit(g, String(n), w - 60, 250); g.fillText(String(n), w / 2, 276); } g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(5, 5, w - 10, h - 10);
  g.fillStyle = '#3a3a40'; for (const x of [100, 284]) { g.beginPath(); g.arc(x, 20, 11, 0, 7); g.fill(); } });
const Gehlaur: React.FC<{fx: Stage['fx']; f: number; b: string; tod: Tod}> = ({fx, f, b, tod}) => {
  const ridge = useMeshes(ridgeStatic, 'ridge'), village = useMeshes(villageStatic, 'village');
  const ground = useMemo(() => { const t = paintDirt(); t.repeat.set(70, 70); return lookToon({map: t, color: '#d8b88a'}); }, []);
  const dusk = b === 'late', stops = dusk ? SKY_DUSK : tod === 'golden' ? SKY_GOLD : SKY_DAY;
  const hookK = fx.hookHam, glintK = cl(1 - Math.abs(f - (Math.round(T('hook', 'হাতুড়ি।') * 30) + 8)) / 10);
  return <group>
    <Dome c={[CX, 0, CZ]} r={DOME_R} stops={stops} />
    <mesh geometry={CIRC} material={ground} position={[CX, 0, CZ]} rotation={[-Math.PI / 2, 0, 0]} scale={[DOME_R - 1, DOME_R - 1, 1]} receiveShadow />
    <Group objs={ridge} />
    <Group objs={village} />
    <Plug cut={fx.cut} crack={fx.crack} />
    <Sun s={fx.sun} tint="#ffd27a" />
    {/* far-off town lights (only read at dusk) */}
    {[0, 1, 2, 3, 4].map((i) => <Glow key={i} p={[TOWN_LIGHT[0] - 5 + i * 2.6, TOWN_LIGHT[1] + (i % 2) * 0.6, TOWN_LIGHT[2] + 2.2]} s={dusk ? 4 : 1.5} c="#ffc070" op={dusk ? 0.95 : 0.15} />)}
    {/* warm light at the far end of the open cut */}
    <Glow p={[0, 4, LAYERS[0][3] - 3]} s={14} c="#ffe0a0" op={0.55 * fx.glow} />
    {/* village board, TOWN -> sign */}
    <Q m={tm(signText('gehlaur', 'GEHLAUR', '#f4ead6', '#7a2f1c', 1024, 320), 'gehlaurS')} p={[VSIGN[0], 1.9, VSIGN[2] + 0.02]} s={[1.8, 0.56]} />
    <PostSign p={TOWN_SIGN} y={1.6} s={[1.6, 0.5]} k={fx.townSign} t={signText('town', 'TOWN', '#f2b234', INK, 1024, 320, true)} tk="townS" ry={0.25} />
    {/* the goats, their buyer's coins, the hammer and chisel he bought */}
    {b === 'goats' && (() => { const [g1, g2] = GOATS(fx.goatK); return <group><Goat p={g1} ry={0.1} col="#f0ead8" /><Goat p={g2} ry={0.15} col="#7a5a3a" /></group>; })()}
    {b === 'town' && <group><Goat p={[GOAT_POST[0] - 0.6, 0, 5.4]} ry={0.3} col="#f0ead8" /><Goat p={[GOAT_POST[0], 0, 4.7]} ry={0.5} col="#7a5a3a" /></group>}
    {fx.coins > 0 && <group position={COINS} scale={pop(fx.coins)}><M g={SPH} m={cm('#e8d8b0')} p={[0, 0, 0]} s={[0.09, 0.075, 0.09]} /><M g={SPH} m={cm('#c8432a')} p={[0, 0.07, 0]} s={0.03} /></group>}
    {/* [hook] the hammer lands in his hand; [path] the old man's hammer at his side */}
    <Hammer p={HOOK_HAND} r={[0, 0, Math.PI - 0.15]} sc={pop(hookK)} glint={glintK} />
    {fx.pathHam > 0 && <Hammer p={[PATH_END[0] + 0.22, 0.42, PATH_END[2] + 0.02]} r={[0, 0, Math.PI - 0.15]} />}
    {fx.hamRest > 0 && <group position={REST_CENTRE} rotation={[0, REST_ANGLE, 0]}>
      <Hammer p={[-0.18, 0, 0]} r={[-Math.PI / 2, 0, -Math.PI / 2]} glint={0.3} />
    </group>}
    {/* the working hammer at the face */}
    {fx.work >= 0 && <Work w={fx.work} />}
    {/* the brass water pot */}
    {fx.pot > 0 && <Pot p={[fx.potX, fx.potY, fx.potZ]} r={fx.potR} />}
    {/* name tags (text only) */}
    <Card p={[FIELD_P[0], 1.85, FIELD_P[2]]} s={[1.9, 0.36]} k={fx.tagD} t={tagTex('DASHRATH MANJHI')} tk="tagD" />
    <Card p={TAG_F} s={[1.7, 0.36]} k={fx.tagF} t={cardTex(['FALGUNI DEVI'], RED, 1600, 340)} tk="tagF" />
    {/* [years] the counter board on two posts */}
    {fx.countK > 0 && <group position={COUNT_P}>
      {[-0.65, 0.65].map((e) => <M key={e} m={cm('#6a4a2a')} p={[e, -COUNT_P[1] / 2, -0.09]} s={[0.08, COUNT_P[1], 0.08]} />)}
      <group scale={[pop(fx.countK), pop(fx.countK), 1]}>
        <M m={cm('#5a3a26')} p={[0, 0, -0.03]} s={[COUNT_SIZE[0] + 0.1, COUNT_SIZE[1] + 0.1, 0.05]} />
        <Q m={tm(counterTex(fx.count), 'count' + fx.count)} p={[0, 0, 0.02]} s={COUNT_SIZE} />
      </group>
    </group>}
    {/* [path] 110 m standing on the path in the cut; [title] the MOUNTAIN MAN roadside board */}
    <Card p={[-1.15, 0.95, -21]} s={[1.5, 0.6]} k={fx.c110} lines={['110 m']} st={OCHRE} />
    <PostSign p={MAN_BOARD} y={2.0} s={[2.6, 0.8]} k={fx.board} t={signText('man', 'MOUNTAIN MAN', '#fbf3e0', '#7a2f1c', 1300, 400)} tk="manS" ry={-0.35} />
  </group>;
};

// ================= MAP: the painted map board in a dark study =================
const STUDY: [number, string][] = [[0, '#2a2440'], [0.4, '#4a3a58'], [0.5, '#8a5a4a'], [0.56, '#5a3a32'], [1, '#3a2a26']];
const MW = 1024, MH = 698;
const px = (u: number, v: number): [number, number] => [u * MW, v * MH];
const ROUTE: [number, number][] = [M_VIL, [0.45, 0.68], [0.7, 0.66], [0.88, 0.6], [0.93, 0.48], [0.88, 0.36], [0.8, 0.31], M_TOWN];
/** the map texture: route drawn to fraction r (quantized), its opacity, the green line to fraction g */
const mapTex = (r: number, op: number, g: number) => card(`map:${r}:${op}:${g}`, MW, MH, (c, w, h) => {
  c.fillStyle = '#efe2c0'; c.fillRect(0, 0, w, h); const rnd = R(23);
  for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(150,110,60,${0.04 + rnd() * 0.05})`; c.beginPath(); c.ellipse(rnd() * w, rnd() * h, 40 + rnd() * 90, 20 + rnd() * 50, rnd() * 3, 0, 7); c.fill(); }
  c.strokeStyle = 'rgba(80,120,160,.5)'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 140); c.bezierCurveTo(300, 100, 500, 190, w, 120); c.stroke();   // a river
  // the ridge: a thick brown band with hatching
  c.strokeStyle = '#8a5a3a'; c.lineWidth = 54; c.beginPath(); c.moveTo(...px(0.1, 0.5)); c.bezierCurveTo(...px(0.35, 0.46), ...px(0.6, 0.52), ...px(0.88, 0.48)); c.stroke();
  c.strokeStyle = 'rgba(36,23,38,.55)'; c.lineWidth = 4; for (let u = 0.12; u < 0.87; u += 0.025) { const [x, y] = px(u, 0.49 + 0.01 * Math.sin(u * 20)); c.beginPath(); c.moveTo(x - 8, y + 18); c.lineTo(x + 8, y - 18); c.stroke(); }
  // places: village + town dots
  for (const [p, col, rr] of [[M_VIL, '#c8382a', 18], [M_TOWN, '#1f3a5a', 24], [M_GAYA, '#1f3a5a', 14]] as [[number, number], string, number][]) { const [x, y] = px(...p); c.fillStyle = col; c.beginPath(); c.arc(x, y, rr, 0, 7); c.fill(); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); }
  // the long red dotted route round the ridge end, drawn to fraction r
  if (r > 0) { const pts = ROUTE.map((p) => px(...p)), seg: number[] = []; let L = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    c.save(); c.globalAlpha = op; c.strokeStyle = '#d02a20'; c.lineWidth = 14; c.setLineDash([26, 20]); c.beginPath(); c.moveTo(...pts[0]); let left = L * r;
    for (let i = 1; i < pts.length && left > 0; i++) { const k = Math.min(1, left / seg[i - 1]); c.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k); left -= seg[i - 1]; }
    c.stroke(); c.restore(); }
  // the short green line straight through the ridge, drawn to fraction g
  if (g > 0) { const [x0, y0] = px(...M_VIL), [x1, y1] = px(...M_TOWN); c.strokeStyle = '#1f9a4a'; c.lineWidth = 20; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + (x1 - x0) * g, y0 + (y1 - y0) * g); c.stroke(); }
  c.lineWidth = 12; c.strokeStyle = INK; c.strokeRect(6, 6, w - 12, h - 12);
});
const pinTex = () => card('pin', 128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#d8202a'; g.beginPath(); g.arc(w / 2, 44, 34, Math.PI * 0.85, Math.PI * 0.15); g.lineTo(w / 2, 124); g.closePath(); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#fbf3e0'; g.beginPath(); g.arc(w / 2, 44, 13, 0, 7); g.fill(); });
const arrowTex = (k: number) => card('arrow' + k, 512, 128, (g, w, h) => { g.clearRect(0, 0, w, h); const x1 = 20 + (w - 60) * k; g.fillStyle = '#fbf3e0'; g.strokeStyle = INK; g.lineWidth = 8;
  g.beginPath(); g.moveTo(20, h / 2 - 14); g.lineTo(Math.max(20, x1 - 50), h / 2 - 14); g.lineTo(Math.max(20, x1 - 50), h / 2 - 40); g.lineTo(x1 + 20, h / 2); g.lineTo(Math.max(20, x1 - 50), h / 2 + 40); g.lineTo(Math.max(20, x1 - 50), h / 2 + 14); g.lineTo(20, h / 2 + 14); g.closePath(); g.fill(); g.stroke(); });
const MapRoom: React.FC<{fx: Stage['fx']}> = ({fx}) => {
  const floor = useMeshes((b) => { b.add('col', CIRC, '#5a3a2a', [X_MAP, 0, 0], [MAP_DOME_R - 1, MAP_DOME_R - 1, 1], [-Math.PI / 2, 0, 0]);
    b.box('col', '#5a3a26', [MAP[0], MAP[1], MAP[2] - 0.06], [MAP_W + 0.24, MAP_H + 0.24, 0.1]);                       // board frame
    for (const e of [-1, 1]) b.box('col', '#4a2e20', [MAP[0] + e * (MAP_W / 2 - 0.3), (MAP[1] - MAP_H / 2) / 2, MAP[2] - 0.16], [0.12, MAP[1] - MAP_H / 2, 0.12]);   // easel legs
    b.box('col', '#7a4a2a', [X_MAP, 0.4, -2.6], [7, 0.8, 1.0]); }, 'map');
  const rq = Math.round(fx.route * 24) / 24, gq = Math.round(fx.green * 24) / 24, oq = Math.round(fx.routeOp * 8) / 8;
  const gp = onMap(...M_GAYA, 0.03);
  return <group>
    <Dome c={[X_MAP, 0, 0]} r={MAP_DOME_R} stops={STUDY} />
    <Group objs={floor} />
    <Q m={tm(mapTex(rq, oq, gq), `map:${rq}:${oq}:${gq}`)} p={[MAP[0], MAP[1], MAP[2] + 0.0]} s={[MAP_W, MAP_H]} />
    {fx.gaya > 0 && <Q m={tm(pinTex(), 'pin', {alpha: true})} p={[gp[0], gp[1] + 0.22 + 0.5 * (1 - cl(fx.gaya)), gp[2] + 0.02]} s={[0.36, 0.36]} />}
    <Card p={onMap(M_VIL[0], M_VIL[1] + 0.13, 0.12)} s={[1.35, 0.32]} k={fx.gehl} lines={['GEHLAUR']} st={RED} />
    <Card p={C_BIHAR} s={SZ_BIHAR} k={fx.bihar} lines={['BIHAR']} st={NAVY} />
    <Card p={C_GAYA} s={SZ_GAYA} k={fx.gaya} lines={['GAYA']} st={CREAM} />
    <Card p={C_55} s={SZ_55} k={fx.k55} lines={['55 KM']} st={RED} />
    <Card p={C_15} s={SZ_15} k={fx.k15} lines={['15 KM']} st={GREEN} />
    <Card p={C_1960} s={SZ_YEAR} k={fx.y60} lines={['1960']} st={OCHRE} />
    <Card p={C_1982} s={SZ_YEAR} k={fx.y82} lines={['1982']} st={OCHRE} />
    {fx.arrow > 0 && <Q m={tm(arrowTex(Math.round(fx.arrow * 12) / 12), 'arrow' + Math.round(fx.arrow * 12) / 12, {alpha: true})} p={[X_MAP, 2.45, 0.42]} s={[1.0, 0.25]} />}
  </group>;
};

// ================= the set =================
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
/** The tools grow from opposite palms as their names are spoken. */
const BoughtTools: React.FC<Pick<P, 'st' | 'f' | 'cam'>> = ({st, f, cam}) => {
  const {handL, handR} = charPts(st.people[0], f, cam);
  const tilt = 0.25, sc = pop(st.fx.tChi), length = 0.23 * sc;
  return <>
    <Hammer p={[handR.x, handR.y, handR.z + 0.04]} r={[0, 0, -tilt]} sc={pop(st.fx.tHam)} glint={st.fx.tHam} />
    <Chisel p={[handL.x - length * Math.sin(tilt), handL.y + length * Math.cos(tilt), handL.z + 0.04]} r={[Math.PI / 2, tilt, 0]} sc={sc} />
  </>;
};
export const SetBefore: React.FC<P> = ({f, st, tod, cam}) => {
  const b = shotAt(f).name;
  return (<>
    <Gehlaur fx={st.fx} f={f} b={b} tod={tod} />
    {b === 'goats' && st.fx.tHam > 0 && <BoughtTools st={st} f={f} cam={cam} />}
    <MapRoom fx={st.fx} />
  </>);
};
export const SetAfter: React.FC<P> = () => null;
void RZ0;
