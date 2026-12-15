// SET - "10_town_that_couldnt": no kit has a 1518 European town, so this story builds its own sets in the kits' language (flat toon
// solids with vertex colours, painted canvas textures, the ink pass, dark ink #241726, orange / teal):
//   SQUARE  cobbles ringed by half-timbered houses (cream plaster, brown beams, steep orange roofs), a stone well, the town hall,
//           a generic gothic spire behind the roofs; the wooden stage with bunting (built in [cure2]); a little crowd (minis).
//   LANE    a narrow cobbled street of house fronts, shutters, hanging signs (no words); Frau Troffea's door.
//   MAP     a parchment map pinned to a plank wall: JULY 1518, the Strasbourg pin, FRANCE.
//   HALL    the council chamber: dark wood panels, a long table, candles, a tall window.
//   CHAPEL  a small stone chapel on a green outside town, the path to its door, evening light.
//   STUDY   an expert's room: chalkboard, desk with books and an empty bread basket.
// Hero props: THE RED SHOES (worn red leather, cartoon) and THE WOODEN STAGE. Text only from the script.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {lookColor, lookToon, type Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {particle, puffEnv} from '../../engine/look/particles';
import {charPts} from '../../engine/camera/camera';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
import {MOOD} from './look';
import {X_SQ, X_LN, X_MP, X_HL, X_CH, X_ST, DOME_R, WELL, WELL_R, WELL_H, C, BACK_Z, FRONT_Z, SIDE_X, SPIRE, HALLF, STG, PLANK_H, POLE_H, BENCH, SHOES, CARD_HK, SZ_HK, TALLY, SZ_TALLY,
  C500, SZ_500, SCROLL, SZ_SCROLL, LAMPS, TS, SIT, FOLK, MINI_N, CNC_SQ, DRUM, LANE_Z, DOOR, NAME, SZ_NAME, MAP, SZ_MAP, PIN, JULY, SZ_JULY, STRAS, SZ_STRAS,
  FRANCE, SZ_FRANCE, ROOM, TABLE, WINDOW, CHP, CH_DIR, PATH_START, BOARD, SZ_BOARD, DESK, BASKET, SROOM, type V3} from './layout';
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

// ---------------- particles (registered so the PUFF gate can check they fade in and out) ----------------
const DUST = particle('town.dust', (u) => (0.05 + 0.16 * u) * puffEnv(u));

// ---------------- geometry builder (merged by material, vertex colours; an optional placement matrix for whole houses) ----------------
const BOX = new THREE.BoxGeometry(1, 1, 1), PLANE_G = new THREE.PlaneGeometry(1, 1), CYL = new THREE.CylinderGeometry(1, 1, 1, 20), SPH = new THREE.SphereGeometry(1, 18, 12),
  CONE = new THREE.ConeGeometry(1, 1, 14), CIRC = new THREE.CircleGeometry(1, 48), CONE4 = new THREE.ConeGeometry(1, 1, 4), TCYL = new THREE.CylinderGeometry(0.85, 1, 1, 20);
const RIM = new THREE.TorusGeometry(0.2, 0.025, 8, 28);
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _c = new THREE.Color();
class Build {
  B: Record<string, THREE.BufferGeometry[]> = {};
  pre: THREE.Matrix4 | null = null;
  add(k: string, geo: THREE.BufferGeometry, col: string, p: V3, s: V3, r: V3 = [0, 0, 0]) {
    _m.compose(new THREE.Vector3(...p), _q.setFromEuler(_e.set(...r)), new THREE.Vector3(...s));
    if (this.pre) _m.premultiply(this.pre);
    const c = (geo.index ? geo.toNonIndexed() : geo.clone()); c.applyMatrix4(_m); const n = c.attributes.position.count, A = new Float32Array(n * 3); _c.copy(lookColor(col));
    for (let i = 0; i < n; i++) A.set([_c.r, _c.g, _c.b], i * 3); c.setAttribute('color', new THREE.BufferAttribute(A, 3));
    if (!c.attributes.uv) c.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    for (const a of Object.keys(c.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(a)) c.deleteAttribute(a);
    c.clearGroups();
    (this.B[k] ??= []).push(c);
  }
  box(k: string, col: string, p: V3, s: V3, r?: V3) { this.add(k, BOX, col, p, s, r); }
  cyl(k: string, col: string, p: V3, rad: number, h: number, r?: V3) { this.add(k, CYL, col, p, [rad, h, rad], r); }
  /** run fn with every piece placed in a local frame at (x, 0, z) turned by ry */
  at(x: number, z: number, ry: number, fn: () => void) { const o = this.pre; this.pre = new THREE.Matrix4().makeRotationY(ry).setPosition(x, 0, z); fn(); this.pre = o; }
}
let _MATS: Record<string, THREE.Material> | null = null;
const MATS = () => _MATS ??= {
  col: lookToon({vertexColors: true}),
  gloss: lookToon({vertexColors: true}, 1),
  glow: new THREE.MeshBasicMaterial({vertexColors: true}),
};
/** merged meshes, built once per key for the whole render */
const MESHES = new Map<string, THREE.Object3D[]>();
function useMeshes(build: (b: Build) => void, key: string) {
  let meshes = MESHES.get(key);
  if (!meshes) {
    const b = new Build(); build(b); const M = MATS(); meshes = [];
    for (const [k, list] of Object.entries(b.B)) { const geo = mergeGeometries(list)!; const m = new THREE.Mesh(geo, M[k]);
      m.castShadow = k !== 'glow'; m.receiveShadow = true; m.frustumCulled = false; m.name = key; meshes.push(m); }
    MESHES.set(key, meshes);
  }
  return meshes;
}
const Group: React.FC<{objs: THREE.Object3D[]}> = ({objs}) => { const c = useMemo(() => objs.map((o) => o.clone()), [objs]); return <group>{c.map((o, i) => <primitive key={i} object={o} />)}</group>; };
const MAT = new Map<string, THREE.Material>();
const tm = (t: THREE.Texture, key: string, o: {alpha?: boolean; gloss?: number; basic?: boolean} = {}) => { let m = MAT.get(key); if (!m) {
  m = o.basic ? new THREE.MeshBasicMaterial({map: t, transparent: !!o.alpha, alphaTest: o.alpha ? 0.4 : 0, side: THREE.DoubleSide})
    : lookToon({map: t, transparent: !!o.alpha, alphaTest: o.alpha ? 0.4 : 0, side: THREE.DoubleSide}, o.gloss ?? 0); MAT.set(key, m); } return m; };
const cm = (c: string, gloss = 0) => { let m = MAT.get('c' + c + gloss); if (!m) { m = lookToon({color: c}, gloss); MAT.set('c' + c + gloss, m); } return m; };
/** soft see-through puff (writes no depth: never fights, never counts as a solid for the probes) */
const puffMat = (c: string, op: number) => { let m = MAT.get('p' + c + op); if (!m) { m = lookToon({color: c, transparent: true, opacity: op, depthWrite: false}); MAT.set('p' + c + op, m); } return m; };
let _GLOW: THREE.Texture | null = null;
const glowTex = () => _GLOW ??= card('glow', 128, 128, (g, w, h) => { const r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,0.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); });
const addM = (c: string) => { let m = MAT.get('a' + c); if (!m) { m = new THREE.MeshBasicMaterial({color: c, map: glowTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false}); MAT.set('a' + c, m); } return m; };
/** additive glow sprite facing the camera; one material per colour, so the opacity is set just before this mesh draws */
const Glow: React.FC<{p: V3; s: number; c: string; op: number; cam: THREE.Vector3}> = ({p, s, c, op, cam}) => { if (op <= 0.01 || s <= 0.001) return null; const m = addM(c) as THREE.MeshBasicMaterial;
  const ry = Math.atan2(cam.x - p[0], cam.z - p[2]), rx = -Math.atan2(cam.y - p[1], Math.hypot(cam.x - p[0], cam.z - p[2]));
  return <mesh geometry={PLANE_G} position={p} rotation={new THREE.Euler(rx, ry, 0, 'YXZ')} scale={[s, s, 1]} renderOrder={3} onBeforeRender={() => { m.opacity = op; }} material={m} />; };
const Q: React.FC<{m: THREE.Material; p: V3; s: [number, number]; r?: V3; sc?: number}> = ({m, p, s, r = [0, 0, 0], sc = 1}) => sc <= 0.001 ? null : <mesh geometry={PLANE_G} material={m} position={p} rotation={r} scale={[s[0] * sc, s[1] * sc, 1]} />;
const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3 | number; r?: V3}> = ({g = BOX, m, p, s, r = [0, 0, 0]}) => <mesh geometry={g} material={m} position={p} rotation={r} scale={s} castShadow receiveShadow />;
/** a dome around a place: back-faced sphere with a painted texture (never fogged) */
const Dome: React.FC<{c: V3; r: number; k: string; paint: () => THREE.Texture}> = ({c, r, k, paint}) => {
  const o = useMemo(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), new THREE.MeshBasicMaterial({map: paint(), side: THREE.BackSide, fog: false}));
    m.position.set(...c); m.renderOrder = -2; return m; },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [c.join(','), r, k]);
  return <primitive object={o} />;
};
/** night over the sky dome (a see-through darker dome just inside it; writes no depth) */
const NIGHT = new THREE.SphereGeometry(1, 32, 20);
const nightM = () => { let m = MAT.get('night'); if (!m) { m = new THREE.MeshBasicMaterial({color: '#141c46', transparent: true, opacity: 0, side: THREE.BackSide, depthWrite: false, fog: false}); MAT.set('night', m); } return m as THREE.MeshBasicMaterial; };
const Night: React.FC<{c: V3; k: number}> = ({c, k}) => { if (k <= 0.005) return null; const m = nightM();
  return <mesh geometry={NIGHT} material={m} position={c} scale={DOME_R - 0.5} renderOrder={-1} onBeforeRender={() => { m.opacity = 0.8 * k; }} />; };
/** a sky with far hills and a ring of far roofs painted round the horizon */
const skyTex = (key: string, stops: [number, string][], hills: string[], roofs: string | null, seed: number, clouds = 'rgba(255,255,255,') => card(key, 2048, 1024, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); stops.forEach(([k, col]) => gr.addColorStop(k, col)); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const rnd = R(seed);
  for (let i = 0; i < 22; i++) { const x = rnd() * w, y = h * (0.12 + rnd() * 0.26), rw = 90 + rnd() * 200; g.fillStyle = `${clouds}${0.35 + rnd() * 0.3})`;
    g.beginPath(); g.ellipse(x, y, rw, rw * 0.3, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(x + rw * 0.4, y - rw * 0.12, rw * 0.5, rw * 0.25, 0, 0, 7); g.fill(); }
  hills.forEach((col, k) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, h * 0.5 + 2); const base = h * (0.44 + k * 0.02), amp = 22 - k * 5;
    for (let x = 0; x <= w; x += 16) g.lineTo(x, base - amp * (Math.sin(x / (110 + k * 40) + k * 2.1) * 0.6 + Math.sin(x / 41 + k) * 0.25 + 0.6)); g.lineTo(w, h * 0.5 + 2); g.closePath(); g.fill(); });
  if (roofs) { g.fillStyle = roofs; let x = 0; const r2 = R(seed + 3);
    while (x < w) { const bw = 30 + r2() * 50, bh = 18 + r2() * 26, y = h * 0.5; g.fillRect(x, y - bh, bw, bh + 2); g.beginPath(); g.moveTo(x - 4, y - bh); g.lineTo(x + bw / 2, y - bh - 22 - r2() * 14); g.lineTo(x + bw + 4, y - bh); g.closePath(); g.fill(); x += bw + 2; } }
  g.fillStyle = hills.length ? hills[hills.length - 1] : '#6a8a5a'; g.fillRect(0, h * 0.5, w, h * 0.5);
});
const SUMMER: [number, string][] = [[0, '#4f8fc8'], [0.25, '#7fb4dc'], [0.44, '#cfe4ee'], [0.5, '#f2e6c8'], [1, '#f2e6c8']];
const summerSky = () => skyTex('sky-summer', SUMMER, ['#9ab8b0', '#7f9f8a'], '#8a6a5a', 7);
const DUSK: [number, string][] = [[0, '#3a4a8a'], [0.22, '#8a6aa0'], [0.38, '#f09a78'], [0.47, '#ffc88a'], [0.5, '#ffdca8'], [1, '#ffdca8']];
const duskSky = () => skyTex('sky-dusk', DUSK, ['#a87a7a', '#7a5a6a'], '#4a3448', 9, 'rgba(255,200,180,');
const EVENING: [number, string][] = [[0, '#3f5a96'], [0.25, '#8ab0d8'], [0.42, '#f2c89a'], [0.5, '#ffe0b0'], [1, '#ffe0b0']];
const eveningSky = () => skyTex('sky-evening', EVENING, ['#8aa890', '#6a8a6a'], null, 11, 'rgba(255,230,210,');
const roomDome = () => card('room-dome', 512, 256, (g, w, h) => { g.fillStyle = '#3a2a22'; g.fillRect(0, 0, w, h); });
const cobbleTex = (key: string, base: string, a: string, b: string) => card(key, 512, 512, (g, w, h) => { const rnd = R(5); g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 26) for (let x = (y / 26) % 2 ? 0 : -14; x < w; x += 30) { g.fillStyle = rnd() < 0.5 ? a : b; g.beginPath(); g.roundRect(x + 2 + rnd() * 2, y + 2, 25, 21, 8); g.fill(); } }, true);
const grassTex = (key: string, base: string, a: string, b: string) => card(key, 512, 512, (g, w, h) => { const rnd = R(5); g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 320; i++) { g.fillStyle = rnd() < 0.5 ? a : b; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 6 + rnd() * 14, 3 + rnd() * 5, rnd() * 3, 0, 7); g.fill(); } }, true);
const Ground: React.FC<{c: V3; r: number; k: string; t: () => THREE.Texture; rep?: number}> = ({c, r, k, t, rep = 2.5}) => {
  const m = useMemo(() => { const tx = t().clone(); tx.needsUpdate = true; tx.repeat.set(r / rep, r / rep); return lookToon({map: tx, color: '#ffffff'}); },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [k, r]);
  return <mesh geometry={CIRC} material={m} position={[c[0], 0, c[2]]} rotation={[-Math.PI / 2, 0, 0]} scale={[r, r, 1]} receiveShadow />; };
const cobbles = () => cobbleTex('cobbles', '#8a7a6a', '#b8a890', '#a8987e');
const grass = () => grassTex('grass', '#7fa45a', 'rgba(90,130,60,0.45)', 'rgba(170,190,90,0.35)');

// ---------------- text cards (pop on their words) ----------------
type Style = {bg: string; fg: string; edge?: string};
const CREAM: Style = {bg: '#fbf3e0', fg: INK}, TEAL: Style = {bg: '#2f7f7a', fg: '#fbf3e0'}, GOLD: Style = {bg: '#f2b234', fg: INK}, RED: Style = {bg: '#b2391f', fg: '#fbf3e0'};
const cardTex = (lines: string[], st: Style, w: number, h: number) => card(`t:${lines.join('|')}:${st.bg}:${w}x${h}`, w, h, (g) => {
  g.fillStyle = st.bg; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 34); g.fill(); g.lineWidth = 12; g.strokeStyle = st.edge ?? INK; g.stroke();
  g.fillStyle = st.fg; const n = lines.length, lh = (h - 40) / n;
  lines.forEach((l, i) => { fit(g, l, w - 90, Math.min(lh * 0.8, 230)); g.fillText(l, w / 2, 20 + lh * (i + 0.5)); });
});
/** a card standing in the world (backing board + painted face), scaled by pop; faces +z, rotated by ry */
const Card: React.FC<{p: V3; s: [number, number]; k: number; lines?: string[]; st?: Style; ry?: number; t?: THREE.Texture; tk?: string}> = ({p, s, k, lines = [], st = CREAM, ry = 0, t, tk}) => {
  if (k <= 0) return null; const sc = pop(k), px = Math.round(512 * s[0] / s[1]);
  return <group position={p} rotation={[0, ry, 0]} scale={[sc, sc, 1]}>
    <mesh geometry={BOX} material={cm('#2a2026')} position={[0, 0, -0.04]} scale={[s[0] + 0.08, s[1] + 0.08, 0.04]} />
    <Q m={t ? tm(t, tk!) : tm(cardTex(lines, st, Math.min(1600, px), 512), `t:${lines.join('|')}:${st.bg}`)} p={[0, 0, 0.01]} s={s} />
  </group>;
};
/** one-shot burst of puffs (life u = 0..1), each puff through the particles registry */
const Burst: React.FC<{u: number; c: V3; n: number; spread: number; rise: number; seed: number; col: string; fn?: (u: number) => number; op?: number}> = ({u, c, n, spread, rise, seed, col, fn = DUST, op = 0.7}) => {
  const ps = useMemo(() => { const rnd = R(seed); return Array.from({length: n}, () => [rnd() * 2 - 1, rnd() * 2 - 1, 0.6 + rnd() * 0.6, rnd() * 0.25]); }, [n, seed]);
  if (u <= 0 || u >= 1) return null;
  return <group>{ps.map(([dx, dz, sp, d0], i) => { const v = cl((u - d0) / (1 - d0)), s = fn(v) * sp;
    return <mesh key={i} geometry={SPH} material={puffMat(col, op)} position={[c[0] + dx * spread * v, c[1] + rise * v * sp, c[2] + dz * spread * v]} scale={s} />; })}</group>;
};

// ================= shared pieces =================
const PLASTER = ['#f2e6cc', '#efdcc0', '#f4ead6', '#e8d4b4', '#f0dcc8'], BEAM = '#5a3a24', ROOFS = ['#c8642e', '#d0532f', '#b8582a', '#c87a3a'], STONE = '#a8a098';
/** a half-timbered house in its local frame: front face at z 0 facing +z, body to z -d; door at dx (null = none); glowing windows */
function house(b: Build, w: number, d: number, h: number, rnd: () => number, door: number | null = 0, doorway = false) {
  const pl = PLASTER[Math.floor(rnd() * PLASTER.length)], roof = ROOFS[Math.floor(rnd() * ROOFS.length)];
  b.box('col', pl, [0, h / 2, -d / 2], [w, h, d]);
  b.box('col', STONE, [0, 0.35, -d / 2], [w + 0.06, 0.7, d + 0.06]);                       // stone plinth
  // timber frame on the front: corner posts, a middle post, floor beams, two braces
  for (const x of [-w / 2 + 0.07, w / 2 - 0.07, 0]) b.box('col', BEAM, [x, (h + 0.7) / 2, 0.03], [0.13, h - 0.7, 0.06]);
  for (const y of [h * 0.48, h - 0.08]) b.box('col', BEAM, [0, y, 0.04], [w, 0.13, 0.08]);
  for (const s of [-1, 1]) { const L = Math.hypot(w / 2 - 0.15, h * 0.48 - 0.75); b.box('col', BEAM, [s * w / 4, (0.75 + h * 0.48) / 2, 0.025], [0.1, L, 0.05], [0, 0, s * Math.atan2(w / 2 - 0.15, h * 0.48 - 0.75)]); }
  // windows on the upper floor (shutters), one lit
  const n = w > 3.6 ? 2 : 1;
  for (let i = 0; i < n; i++) { const x = n === 1 ? 0 : (i ? 1 : -1) * w / 4.2, y = h * 0.48 + (h * 0.52) / 2, lit = rnd() < 0.35;
    b.box(lit ? 'glow' : 'col', lit ? '#ffd48a' : '#3a3a4a', [x, y, 0.035], [0.62, 0.74, 0.03]);
    b.box('col', '#f0e6d0', [x, y - 0.42, 0.06], [0.8, 0.07, 0.1]);
    for (const s of [-1, 1]) b.box('col', i % 2 ? '#2f6f73' : '#3f7a5a', [x + s * 0.48, y, 0.03], [0.3, 0.78, 0.04]); }
  if (door !== null) {
    // Clear the stone front (z 0.03) and the centre timber (z 0.06) in the shoe close-up.
    if (doorway) b.box('col', '#1e1612', [door, 0.98, 0.055], [0.95, 1.95, 0.03]);
    else b.box('col', '#5a3420', [door, 0.98, 0.03], [0.92, 1.92, 0.06]);
    b.box('col', BEAM, [door, 2.0, 0.05], [1.12, 0.12, 0.1]);
  }
  // steep gable roof (ridge along x) + gable fill
  const rise = Math.min(3.2, d * 0.62), a = Math.atan2(rise, d / 2 + 0.45), len = Math.hypot(d / 2 + 0.5, rise) + 0.1;
  for (const s of [-1, 1]) b.box('col', roof, [0, h + rise / 2 + 0.05, -d / 2 + s * (d / 4 + 0.12)], [w + 0.5, 0.16, len], [s * a, 0, 0]);
  const sh = new THREE.Shape(); sh.moveTo(-d / 2, 0); sh.lineTo(d / 2, 0); sh.lineTo(0, rise); sh.closePath();
  b.add('col', new THREE.ExtrudeGeometry(sh, {depth: w - 0.02, bevelEnabled: false}), pl, [w / 2 - 0.01, h, -d / 2], [1, 1, 1], [0, -Math.PI / 2, 0]);
  if (rnd() < 0.5) b.box('col', '#8a4a3a', [w * 0.25, h + rise * 0.75, -d * 0.6], [0.45, 1.4, 0.45]);   // chimney
}
/** a row of houses along local x from x0 to x1 (the frame placed by b.at), fronts at z 0 +- a small jitter */
function row(b: Build, x0: number, x1: number, rnd: () => number, skip?: (x: number, w: number) => boolean) {
  let x = x0;
  while (x < x1 - 1.5) { const w = Math.min(x1 - x, 3.2 + rnd() * 1.3), cx = x + w / 2, jz = -rnd() * 0.3;
    if (!skip || !skip(cx, w)) { const pre = b.pre!.clone(); b.pre = pre.clone().multiply(new THREE.Matrix4().makeTranslation(cx, 0, jz)); house(b, w - 0.08, 5, 5.2 + rnd() * 1.8, rnd, (rnd() - 0.5) * (w - 1.4)); b.pre = pre; }
    x += w; }
}
function tree(b: Build, x: number, z: number, s: number, col: string) {
  b.cyl('col', '#5a3a26', [x, 1.1 * s, z], 0.16 * s, 2.2 * s);
  b.add('col', SPH, col, [x, 2.8 * s, z], [1.3 * s, 1.1 * s, 1.3 * s]); b.add('col', SPH, col, [x + 0.7 * s, 2.4 * s, z + 0.2 * s], [0.8 * s, 0.7 * s, 0.8 * s]);
}

// ================= SQUARE =================
function squareStatic(b: Build) {
  const rnd = R(3), X = X_SQ;
  // the well: stone rim, dark water, two posts, a little roof, the crossbar and a bucket
  b.add('col', CYL, '#9a948c', [WELL[0], WELL_H / 2, WELL[2]], [WELL_R, WELL_H, WELL_R]);
  b.add('col', CYL, '#a8a298', [WELL[0], WELL_H + 0.04, WELL[2]], [WELL_R + 0.05, 0.08, WELL_R + 0.05]);
  b.add('col', CYL, '#2a3a4a', [WELL[0], WELL_H + 0.09, WELL[2]], [WELL_R - 0.18, 0.02, WELL_R - 0.18]);
  for (const s of [-1, 1]) b.box('col', BEAM, [WELL[0] + s * (WELL_R - 0.1), WELL_H + 0.8, WELL[2]], [0.12, 1.6, 0.12]);
  b.cyl('col', '#7a5a3a', [WELL[0], WELL_H + 1.25, WELL[2]], 0.06, 2 * WELL_R - 0.1, [0, 0, Math.PI / 2]);
  for (const s of [-1, 1]) b.box('col', '#b8582a', [WELL[0], WELL_H + 1.78, WELL[2] + s * 0.32], [2 * WELL_R + 0.3, 0.08, 0.8], [s * 0.6, 0, 0]);
  b.add('col', TCYL, '#7a5a3a', [WELL[0] + 0.25, WELL_H + 0.95, WELL[2]], [0.13, 0.2, 0.13]);
  // the back row with the town hall, the side rows, the front row behind the cameras
  b.at(X, BACK_Z, 0, () => row(b, -18, 18, rnd, (cx, w) => Math.abs(cx - (HALLF.x - X)) < HALLF.w / 2 + w / 2 + 0.05));
  b.at(X - SIDE_X, 0, Math.PI / 2, () => row(b, -FRONT_Z, -BACK_Z, rnd));  // local +x = world -z
  b.at(X + SIDE_X, 0, -Math.PI / 2, () => row(b, BACK_Z, FRONT_Z, rnd));   // local +x = world +z
  b.at(X, FRONT_Z, Math.PI, () => row(b, -18, 18, rnd));
  // the town hall: a taller stone front with an arched door, steps and a balcony
  b.at(HALLF.x, BACK_Z, 0, () => {
    const {w, h} = HALLF;
    b.box('col', '#c8b89a', [0, h / 2, -2.6], [w, h, 5.2]);
    b.box('col', '#a89880', [0, 0.45, -2.6], [w + 0.08, 0.9, 5.28]);
    for (const x of [-w / 2 + 0.2, w / 2 - 0.2]) b.box('col', '#b0a088', [x, h / 2, 0.05], [0.4, h, 0.1]);
    b.box('col', '#4a2e1c', [0, 1.4, 0.03], [1.5, 2.8, 0.06]); b.add('col', CYL, '#4a2e1c', [0, 2.8, 0.03], [0.75, 0.06, 0.75], [Math.PI / 2, 0, 0]);
    for (let i = 0; i < 3; i++) b.box('col', '#b8b0a4', [0, 0.08 + i * 0.16, 0.55 - i * 0.22], [2.6 - i * 0.3, 0.16, 0.44]);
    for (const x of [-1.6, 1.6]) for (const y of [3.6, 5.6]) { b.box('glow', '#ffd48a', [x, y, 0.035], [0.7, 1.1, 0.03]); b.box('col', '#8a7a62', [x, y - 0.62, 0.07], [0.9, 0.1, 0.12]); }
    b.box('col', '#8a7a62', [0, 4.6, 0.3], [2.4, 0.12, 0.6]);
    const rise = 3.0, a = Math.atan2(rise, 2.6 + 0.45), len = Math.hypot(2.6 + 0.5, rise) + 0.1;
    for (const s of [-1, 1]) b.box('col', '#8a4a3a', [0, h + rise / 2 + 0.05, -2.6 + s * (1.3 + 0.12)], [w + 0.5, 0.16, len], [s * a, 0, 0]);
    b.box('col', '#c8b89a', [0, h + 1.0, -2.6], [w - 0.02, 2.0, 2.0]);
    b.add('col', CONE4, '#5a3a3a', [0, h + rise + 1.2, -1.2], [0.7, 2.4, 0.7], [0, Math.PI / 4, 0]);
  });
  // the spire behind the roofs (a generic gothic church tower)
  b.box('col', '#b8ae9e', [SPIRE[0], 7, SPIRE[2]], [3.4, 14, 3.4]);
  for (const s of [-1, 1]) b.box('col', '#3a3440', [SPIRE[0] + s * 0.6, 10.5, SPIRE[2] + 1.72], [0.5, 2.2, 0.06]);
  b.add('col', CONE4, '#5a6a7a', [SPIRE[0], 18.5, SPIRE[2]], [2.6, 9, 2.6], [0, Math.PI / 4, 0]);
  for (const s of [-1, 1]) for (const t of [-1, 1]) b.add('col', CONE4, '#5a6a7a', [SPIRE[0] + s * 1.6, 15, SPIRE[2] + t * 1.6], [0.35, 2.0, 0.35], [0, Math.PI / 4, 0]);
  // the empty bench, two iron lamp posts, barrels and sacks by the houses, a cart
  b.box('col', '#8a5a34', [BENCH[0], 0.42, BENCH[2]], [1.5, 0.06, 0.38]); for (const s of [-1, 1]) b.box('col', '#6a4428', [BENCH[0] + s * 0.65, 0.2, BENCH[2]], [0.07, 0.4, 0.34]);
  for (const [x, z] of LAMPS) { b.cyl('col', '#2a2a30', [x, 1.4, z], 0.06, 2.8); b.box('col', '#2a2a30', [x, 2.9, z], [0.32, 0.4, 0.32]); b.box('glow', '#ffe0a8', [x, 2.9, z], [0.26, 0.3, 0.36]); }
  for (const [x, z] of [[-10.6, -9.8], [-10.4, -8.9], [10.5, 4.6], [10.6, 5.5], [-10.6, 6.5]]) { b.add('col', TCYL, '#8a5a34', [X + x, 0.45, z], [0.36, 0.9, 0.36]);
    for (const y of [0.2, 0.7]) b.add('col', CYL, '#3a3a40', [X + x, y, z], [0.345, 0.05, 0.345]); }
  for (const [x, z] of [[10.4, 3.6], [-10.4, 7.4]]) b.add('col', SPH, '#d8c8a0', [X + x, 0.3, z], [0.35, 0.32, 0.3]);
  b.at(X + 9.2, -6.5, 0.4, () => { b.box('col', '#8a5a34', [0, 0.7, 0], [1.4, 0.12, 2.2]); for (const s of [-1, 1]) b.box('col', '#6a4428', [s * 0.72, 0.9, 0], [0.06, 0.36, 2.2]);
    for (const s of [-1, 1]) b.add('col', CYL, '#5a3a22', [s * 0.8, 0.45, 0.4], [0.45, 0.08, 0.45], [0, 0, Math.PI / 2]); b.box('col', '#6a4428', [0, 0.55, 1.6], [0.08, 0.08, 1.4]); });
  // a few flower boxes / tufts along the house feet
  for (let i = 0; i < 18; i++) { const x = X - 11 + i * 1.3 + rnd() * 0.3; b.add('col', SPH, i % 2 ? '#4f8a52' : '#3f7a4a', [x, 0.18, BACK_Z + 0.35], [0.3, 0.22, 0.22]); }
}
// ---- the wooden stage (built in [cure2]): planks, posts, steps, bunting ----
function stageStatic(b: Build) {
  const {x, z, w, d, h} = STG;
  b.box('col', '#8a5a34', [x, h / 2, z], [w, h, d]);
  for (let i = 0; i < 10; i++) b.box('col', i % 2 ? '#a8743a' : '#9a6a36', [x - w / 2 + 0.22 + i * (w - 0.44) / 9, h + PLANK_H / 2, z], [0.38, PLANK_H, d - 0.02]);
  for (const s of [-1, 1]) for (const t of [-1, 1]) b.box('col', '#6a4428', [x + s * (w / 2 + 0.05), h / 2, z + t * (d / 2 + 0.05)], [0.14, h + 0.06, 0.14]);
  for (let i = 0; i < 3; i++) b.box('col', '#7a4a2a', [x + w / 2 + 0.35 + i * 0.0, (i + 0.5) * h / 3, z - 0.2 + i * 0.0], [0.6 - i * 0.18, h / 3, 0.9]);
  // two tall poles at the back with a string of bunting between them
  for (const s of [-1, 1]) b.cyl('col', '#6a4428', [x + s * (w / 2 - 0.1), h + POLE_H / 2, z - d / 2 + 0.1], 0.05, POLE_H);
  const cols = ['#c8382a', '#f2b234', '#2f7f7a', '#f4ead6'];
  for (let i = 0; i < 13; i++) { const u = i / 12, px = x - w / 2 + 0.1 + u * (w - 0.2), py = h + 2.2 - 0.35 * Math.sin(Math.PI * u);
    b.add('col', CONE4, cols[i % 4], [px, py - 0.14, z - d / 2 + 0.1], [0.13, 0.26, 0.03], [Math.PI, Math.PI / 4, 0]); }
}
const TALLY10 = () => card('ten', 420, 420, (g, w, h) => { g.fillStyle = '#f2b234'; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 40); g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
  g.fillStyle = INK; g.font = `900 260px ${FONT}`; g.fillText('10', w / 2, h / 2 + 14); });
const scrollTex = () => card('scroll', 660, 480, (g, w, h) => { g.fillStyle = '#f2e2b8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#a8804a'; g.lineWidth = 10; g.strokeRect(10, 10, w - 20, h - 20);
  const rnd = R(17); g.strokeStyle = '#5a3a24'; g.lineWidth = 5;
  for (let r = 0; r < 7; r++) { const y = 70 + r * 52; let x = 50; while (x < w - 60) { const l = 20 + rnd() * 60; g.beginPath(); g.moveTo(x, y); g.lineTo(Math.min(w - 50, x + l), y); g.stroke(); x += l + 14; } }
  // tally marks: rows of little stick dancers
  g.strokeStyle = '#8a3020'; g.lineWidth = 4; for (let i = 0; i < 18; i++) { const x = 60 + i * 31, y = 420; g.beginPath(); g.moveTo(x, y + 20); g.lineTo(x, y - 6); g.moveTo(x - 9, y - 18); g.lineTo(x, y - 6); g.lineTo(x + 9, y - 18); g.stroke(); g.beginPath(); g.arc(x, y - 24, 5, 0, 7); g.stroke(); } });
/** the hero red shoes (worn red leather, pale scuffs), toes toward +z; centre at the soles' middle */
const Shoes: React.FC<{p: V3; tap: number}> = ({p, tap}) => (
  <group position={[p[0], p[1] + 0.03 * tap, p[2]]} rotation={[-0.25 * tap, 0, 0]}>
    {[-1, 1].map((s) => <group key={s} position={[s * 0.065, 0, 0]} rotation={[0, -s * 0.08, 0]}>
      <M m={cm('#3a2420')} p={[0, 0.012, 0]} s={[0.085, 0.024, 0.24]} />
      <M g={SPH} m={cm('#c8282a', 1)} p={[0, 0.045, 0.03]} s={[0.046, 0.04, 0.1]} />
      <M m={cm('#b0242a')} p={[0, 0.06, -0.07]} s={[0.08, 0.07, 0.09]} />
      <M m={cm('#3a2420')} p={[0, 0.035, -0.105]} s={[0.07, 0.04, 0.03]} />
      <M g={SPH} m={cm('#e88a7a')} p={[s * 0.02, 0.06, 0.1]} s={[0.018, 0.012, 0.022]} />
      <M m={cm('#f2d0b0')} p={[0, 0.1, -0.06]} s={[0.05, 0.012, 0.03]} />
    </group>)}
  </group>);

// ---- the little crowd: instanced toon figures (named char: so the probes treat them as people) ----
type Mini = {x: number; z: number; ph: number; s: number};
const MINIS: Mini[] = (() => {
  const rnd = R(77), out: Mini[] = [], avoid: [number, number, number][] = [[TS[0], TS[2], 0.8], ...FOLK.map(([, x, z]) => [C[0] + x, C[2] + z, 0.8] as [number, number, number]),
    ...CNC_SQ.map((p) => [p[0], p[2], 1.0] as [number, number, number]), [SIT[0], SIT[2], 0.8]];
  let guard = 0;
  while (out.length < MINI_N && guard++ < 20000) {
    const a = rnd() * Math.PI * 2, r = 3.0 + Math.sqrt(rnd()) * 8.6, x = C[0] + Math.cos(a) * r, z = C[2] + Math.sin(a) * r;
    if (z > 4.0 || z < BACK_Z + 1.3 || Math.abs(x - X_SQ) > SIDE_X - 1.3) continue;
    // Leave an aisle between the well and the record barrel for the low push to the shoes.
    if (z > C[2] && Math.abs(x - SIT[0]) < 2.3) continue;
    if (x > STG.x - STG.w / 2 - 0.9 && x < STG.x + STG.w / 2 + 1.4 && z > STG.z - STG.d / 2 - 0.6 && z < STG.z + STG.d / 2 + 0.7) continue;
    if (Math.hypot(x - WELL[0], z - WELL[2]) < WELL_R + 0.6) continue;
    if (x > HALLF.x - 3.2 && x < HALLF.x + 3.2 && z < BACK_Z + 3.4) continue;
    if (Math.abs(x - BENCH[0]) < 1.2 && Math.abs(z - BENCH[2]) < 0.7) continue;
    if (Math.abs(x - CARD_HK[0]) < 1.3 && Math.abs(z - CARD_HK[2]) < 0.8) continue;
    if (LAMPS.some(([lx, lz]) => Math.hypot(x - lx, z - lz) < 0.52)) continue;
    if (Math.abs(x - (X_SQ + 9.2)) < 2 && Math.abs(z + 6.5) < 2) continue;
    if (avoid.some(([ax, az, ar]) => Math.hypot(x - ax, z - az) < ar)) continue;
    if (out.some((m) => Math.hypot(m.x - x, m.z - z) < 0.62)) continue;
    out.push({x, z, ph: rnd() * Math.PI * 2, s: 0.88 + rnd() * 0.2});
  }
  out.sort((p, q) => Math.hypot(p.x - C[0], p.z - C[2]) - Math.hypot(q.x - C[0], q.z - C[2]));
  return out;
})();
const MINI_COLS = ['#c8382a', '#2f7f7a', '#f2b234', '#5b7fb5', '#8f6aa8', '#3f9a8c', '#c86a2a', '#7a4a2a', '#4a6a9a', '#a8443a'];
const miniBody = (() => { let g: THREE.BufferGeometry | null = null; return () => g ??= (() => {
  const body = new THREE.CylinderGeometry(0.11, 0.19, 0.55, 12); body.translate(0, 0.33, 0);
  const arms = [-1, 1].map((s) => { const a = new THREE.BoxGeometry(0.06, 0.36, 0.06); a.translate(0, 0.18, 0); a.rotateZ(-s * 0.5); a.translate(s * 0.12, 0.52, 0); return a; });
  const legs = [-1, 1].map((s) => { const l = new THREE.BoxGeometry(0.07, 0.12, 0.07); l.translate(s * 0.07, 0.03, 0); return l; });
  const all = [body, ...arms, ...legs].map((q) => { const n = q.index ? q.toNonIndexed() : q; for (const a of Object.keys(n.attributes)) if (!['position', 'normal'].includes(a)) n.deleteAttribute(a); return n; });
  return mergeGeometries(all)!; })(); })();
const MINI_HEAD = new THREE.SphereGeometry(0.17, 14, 10);
const _mm = new THREE.Matrix4(), _mq = new THREE.Quaternion(), _me = new THREE.Euler(), _mv = new THREE.Vector3(), _ms = new THREE.Vector3();
const Minis: React.FC<{f: number; k: number; dance: number; sag: number; cam: THREE.Vector3}> = ({f, k, dance, sag, cam}) => {
  const o = useMemo(() => {
    const body = new THREE.InstancedMesh(miniBody(), lookToon({color: '#ffffff'}), MINI_N), headM = new THREE.InstancedMesh(MINI_HEAD, lookToon({color: '#fdf9f6'}), MINI_N);
    MINIS.forEach((_, i) => body.setColorAt(i, lookColor(MINI_COLS[i % MINI_COLS.length])));
    body.name = 'char:minis'; headM.name = 'char:minis-heads'; body.frustumCulled = headM.frustumCulled = false; body.castShadow = true;
    const g = new THREE.Group(); g.add(body, headM); return {g, body, headM};
  }, []);
  const n = k * MINIS.length;
  MINIS.forEach((m, i) => {
    const s = cl((n - i) / 5) * m.s, bob = dance * 0.11 * Math.abs(Math.sin(f * 0.37 + m.ph)) * (1 - 0.6 * sag), yaw = Math.atan2(cam.x - m.x, cam.z - m.z) + 0.3 * Math.sin(m.ph * 3);
    const lean = sag * (0.3 + 0.2 * Math.sin(m.ph * 5)), sway = dance * 0.12 * Math.sin(f * 0.185 + m.ph);
    _me.set(lean, yaw, sway, 'YXZ'); _mq.setFromEuler(_me); _ms.set(s, s * (1 - 0.12 * sag), s);
    _mv.set(m.x, bob, m.z); _mm.compose(_mv, _mq, _ms); o.body.setMatrixAt(i, _mm);
    const hp = new THREE.Vector3(0, 0.78, 0).applyQuaternion(_mq).multiplyScalar(s * (1 - 0.12 * sag)); _mv.set(m.x + hp.x, bob + hp.y, m.z + hp.z); _ms.set(s, s, s);
    _mm.compose(_mv, _mq, _ms); o.headM.setMatrixAt(i, _mm);
  });
  o.body.instanceMatrix.needsUpdate = true; o.headM.instanceMatrix.needsUpdate = true; if (o.body.instanceColor) o.body.instanceColor.needsUpdate = true;
  return <primitive object={o.g} />;
};

type Rk = {hand: THREE.Vector3; mouth: THREE.Vector3} | null;
const Square: React.FC<{fx: Stage['fx']; f: number; cam: THREE.Vector3; sky: 'summer' | 'dusk'; night: number; sack: Rk; pipe: Rk}> = ({fx, f, cam, sky, night, sack, pipe}) => {
  const objs = useMeshes(squareStatic, 'square'), st = useMeshes(stageStatic, 'stage');
  const sk = fx.stage, sp = sk > 0 ? pop(sk) : 0;
  const paper = Math.max(0.04, SZ_SCROLL[1] * fx.scroll);
  // the sack: from his hand to the cobbles
  const s0: V3 = sack ? [sack.hand.x + 0.05, sack.hand.y - 0.12, sack.hand.z + 0.05] : [FOLK[0][1] + C[0] + 0.3, 0.5, FOLK[0][2] + C[2] + 0.1], s1: V3 = [FOLK[0][1] + C[0] + 0.35, 0.17, FOLK[0][2] + C[2] + 0.25];
  const su = fx.sack, sackP: V3 = [s0[0] + (s1[0] - s0[0]) * su, s0[1] + (s1[1] - s0[1]) * su * su, s0[2] + (s1[2] - s0[2]) * su];
  return <group>
    <Dome c={[X_SQ, 0, 0]} r={DOME_R} k={'square-' + sky} paint={sky === 'dusk' ? duskSky : summerSky} />
    <Night c={[X_SQ, 0, 0]} k={night} />
    <Ground c={[X_SQ, 0, 0]} r={DOME_R - 1} k="square" t={cobbles} />
    <Group objs={objs} />
    {sk > 0 && <group position={[0, 0, 0]} scale={[1, Math.max(0.02, sp), 1]}><Group objs={st} /></group>}
    {fx.play > 0 && <group>
      <M g={CYL} m={cm('#c8642e')} p={[DRUM[0], DRUM[1] + 0.32, DRUM[2]]} s={[0.2, 0.28, 0.2]} r={[Math.PI / 2, 0, 0]} />
      <M g={CYL} m={cm('#f4ead6')} p={[DRUM[0], DRUM[1] + 0.32, DRUM[2] + 0.15]} s={[0.17, 0.01, 0.17]} r={[Math.PI / 2, 0, 0]} />
      <M m={cm('#6a4428')} p={[DRUM[0], DRUM[1] + 0.09, DRUM[2]]} s={[0.05, 0.18, 0.05]} />
    </group>}
    {pipe && <mesh geometry={CYL} material={cm('#e8c878')} position={[(pipe.hand.x + pipe.mouth.x) / 2, (pipe.hand.y + pipe.mouth.y) / 2, (pipe.hand.z + pipe.mouth.z) / 2 + 0.04]}
      quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(pipe.mouth.x - pipe.hand.x, pipe.mouth.y - pipe.hand.y, pipe.mouth.z - pipe.hand.z).normalize())}
      scale={[0.018, Math.max(0.1, pipe.hand.distanceTo(pipe.mouth) + 0.12), 0.018]} />}
    {fx.yr > 0 && <group>
      {[-1, 1].map((s) => <M key={s} g={CYL} m={cm('#6a4428')} p={[CARD_HK[0] + s * 0.6, (CARD_HK[1] - SZ_HK[1] / 2) / 2 + 0.02, CARD_HK[2] - 0.1]} s={[0.06, CARD_HK[1] - SZ_HK[1] / 2 + 0.04, 0.06]} />)}
      <Card p={CARD_HK} s={SZ_HK} k={fx.yr} lines={['1518']} st={GOLD} />
    </group>}
    <Card p={TALLY} s={SZ_TALLY} k={fx.tally} t={TALLY10()} tk="ten" />
    {fx.scroll > 0 && <group>
      <M g={TCYL} m={cm('#8a5a34')} p={[SCROLL[0], 0.42, SCROLL[2] - 0.15]} s={[0.38, 0.84, 0.38]} />
      <M g={CYL} m={cm('#3a3a40')} p={[SCROLL[0], 0.62, SCROLL[2] - 0.15]} s={[0.37, 0.05, 0.37]} />
      {/* The sheet and spindles tilt about the same top edge. The lower roll stays behind the paper as it opens. */}
      <group position={[SCROLL[0], SCROLL[1] + SZ_SCROLL[1] / 2, SCROLL[2]]} rotation={[-0.12, 0, 0]}>
        <Q m={tm(scrollTex(), 'scroll')} p={[0, -paper / 2, 0.01]} s={[SZ_SCROLL[0], paper]} />
        {[0.025, -paper - 0.025].map((y, i) => <M key={i} g={CYL} m={cm('#c8a46a')} p={[0, y, -0.03]} s={[0.04, SZ_SCROLL[0] + 0.12, 0.04]} r={[0, 0, Math.PI / 2]} />)}
      </group>
    </group>}
    {fx.sackOn > 0 && <M g={SPH} m={cm('#c8b088')} p={sackP} s={[0.17, 0.17, 0.14]} />}
    {fx.shoes > 0 && <Shoes p={SHOES} tap={fx.tap} />}
    <Card p={C500} s={SZ_500} k={fx.c500} lines={['500']} st={GOLD} />
    <Burst u={fx.dust} c={[SIT[0], 0.08, SIT[2] + 0.25]} n={7} spread={0.35} rise={0.4} seed={9} col="#c8b8a0" />
    {fx.mini > 0 && <Minis f={f} k={fx.mini} dance={fx.mdance} sag={fx.msag} cam={cam} />}
    {sky === 'dusk' && <Glow p={[X_SQ - 8, 6, -40]} s={14} c="#ffc890" op={0.6} cam={cam} />}
  </group>;
};

// ================= LANE =================
function laneStatic(b: Build) {
  const rnd = R(29), X = X_LN;
  b.box('col', '#7a6a5a', [X, 0.012, 2.4], [46, 0.024, 0.5]);   // raised gutter beyond the dancers' feet
  // the back row: Frau Troffea's house is the one with its door at DOOR (a dark doorway; the leaf is live)
  b.at(X, LANE_Z, 0, () => {
    const houses: [number, number][] = [[-21, 3.6], [-17.3, 3.9], [-13.3, 3.4], [-9.8, 4.0], [-5.7, 3.5], [-2.1, 3.4], [1.5, 3.4], [5.0, 3.8], [8.9, 3.5], [12.5, 4.0], [16.6, 3.6], [20.3, 3.6]];
    houses.forEach(([cx, w]) => { const pre = b.pre!.clone(); b.pre = pre.clone().multiply(new THREE.Matrix4().makeTranslation(cx, 0, cx === DOOR[0] - X ? 0 : -rnd() * 0.25));
      house(b, w - 0.08, 5, 5.4 + rnd() * 1.6, rnd, cx === DOOR[0] - X ? 0 : (rnd() - 0.5) * (w - 1.4), cx === DOOR[0] - X); b.pre = pre; });
    // hanging signs on iron brackets (no words)
    for (const [x, c] of [[-5.0, '#2f7f7a'], [3.6, '#c8642e'], [10.5, '#f2b234']] as [number, string][]) { b.box('col', '#2a2a30', [x, 2.75, 0.45], [0.05, 0.05, 0.9]);
      b.box('col', c, [x, 2.35, 0.8], [0.05, 0.55, 0.55]); b.box('col', '#2a2a30', [x, 2.68, 0.8], [0.02, 0.12, 0.02]); }
    // a barrel and a bench by the doors
    b.add('col', TCYL, '#8a5a34', [-3.6, 0.45, 0.6], [0.36, 0.9, 0.36]); for (const y of [0.2, 0.7]) b.add('col', CYL, '#3a3a40', [-3.6, y, 0.6], [0.345, 0.05, 0.345]);
    b.box('col', '#8a5a34', [6.6, 0.42, 0.45], [1.4, 0.06, 0.38]); for (const s of [-1, 1]) b.box('col', '#6a4428', [6.6 + s * 0.6, 0.2, 0.45], [0.07, 0.4, 0.34]);
  });
  b.at(X, 9.5, Math.PI, () => row(b, -22, 22, rnd));
}
const Lane: React.FC<{fx: Stage['fx']}> = ({fx}) => {
  const objs = useMeshes(laneStatic, 'lane'), a = -1.75 * fx.door;
  return <group>
    <Dome c={[X_LN, 0, 0]} r={DOME_R} k="lane" paint={summerSky} />
    <Ground c={[X_LN, 0, 0]} r={DOME_R - 1} k="lane" t={cobbles} />
    <Group objs={objs} />
    <group position={[DOOR[0] - 0.46, 0, LANE_Z + 0.11]} rotation={[0, a, 0]}>
      <M m={cm('#6a3a22')} p={[0.46, 0.97, 0]} s={[0.9, 1.92, 0.05]} />
      <M m={cm('#4a2a18')} p={[0.46, 1.4, 0.035]} s={[0.8, 0.08, 0.02]} />
      <M m={cm('#4a2a18')} p={[0.46, 0.5, 0.035]} s={[0.8, 0.08, 0.02]} />
      <M g={SPH} m={cm('#d8b040', 1)} p={[0.8, 0.98, 0.05]} s={0.035} />
    </group>
    <Card p={NAME} s={SZ_NAME} k={fx.name} lines={['FRAU TROFFEA']} st={TEAL} />
  </group>;
};

// ================= MAP =================
function mapStatic(b: Build) {
  const X = X_MP;
  b.box('col', '#6a4a32', [X, 3, -0.15], [20, 6, 0.3]);
  for (let i = -24; i <= 24; i++) b.box('col', i % 2 ? '#5a3e2a' : '#7a5a3a', [X + i * 0.4, 3, 0.012], [0.03, 6, 0.024]);
  b.box('col', '#5a4030', [X, -0.05, 5], [20, 0.1, 10.2]);
  b.box('col', '#4a3020', [X, 0.06, 0.15], [20, 0.12, 0.3]);
  // the map's wooden frame and four nails
  b.box('col', '#3a2618', [MAP[0], MAP[1], MAP[2] - 0.04], [SZ_MAP[0] + 0.16, SZ_MAP[1] + 0.16, 0.03]);
  for (const s of [-1, 1]) for (const t of [-1, 1]) b.add('gloss', SPH, '#8a8a90', [MAP[0] + s * (SZ_MAP[0] / 2 - 0.08), MAP[1] + t * (SZ_MAP[1] / 2 - 0.08), MAP[2] + 0.012], [0.025, 0.025, 0.012]);
  // a candle shelf under the map
  b.box('col', '#6a4428', [X - 2.6, 1.0, 0.25], [0.8, 0.05, 0.5]);
  b.cyl('col', '#f4ead6', [X - 2.6, 1.17, 0.25], 0.04, 0.3);
}
const mapTex = () => card('map', 1200, 880, (g, w, h) => {
  g.fillStyle = '#f0deb0'; g.fillRect(0, 0, w, h);
  const rnd = R(23); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(160,120,70,${0.05 + rnd() * 0.08})`; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 20 + rnd() * 80, 10 + rnd() * 40, rnd() * 3, 0, 7); g.fill(); }
  g.strokeStyle = '#8a6a3a'; g.lineWidth = 10; g.strokeRect(14, 14, w - 28, h - 28);
  // land masses (no real borders): soft green-ochre blobs, a blue river running north, hills, little towns
  g.fillStyle = '#d8c890'; g.beginPath(); g.moveTo(60, 120); for (let x = 60; x <= w - 60; x += 40) g.lineTo(x, 100 + 30 * Math.sin(x / 90)); g.lineTo(w - 60, h - 70); g.lineTo(60, h - 70); g.closePath(); g.fill();
  g.strokeStyle = '#4f8ac0'; g.lineWidth = 12; g.beginPath(); g.moveTo(870, h - 70); g.bezierCurveTo(820, 600, 900, 420, 830, 260); g.bezierCurveTo(800, 170, 860, 140, 840, 100); g.stroke();
  g.strokeStyle = '#8a6a3a'; g.lineWidth = 5; for (let i = 0; i < 14; i++) { const x = 120 + rnd() * 600, y = 200 + rnd() * 500; g.beginPath(); g.moveTo(x - 22, y + 10); g.lineTo(x, y - 14); g.lineTo(x + 22, y + 10); g.stroke(); }
  g.fillStyle = '#6a4a2a'; for (let i = 0; i < 9; i++) { const x = 140 + rnd() * 860, y = 180 + rnd() * 560; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); }
  g.strokeStyle = '#6a4a2a'; g.lineWidth = 4; g.beginPath(); g.arc(w - 130, h - 150, 60, 0, 7); g.stroke(); g.beginPath(); g.moveTo(w - 130, h - 220); g.lineTo(w - 130, h - 80); g.moveTo(w - 200, h - 150); g.lineTo(w - 60, h - 150); g.stroke();
});
const Map_: React.FC<{fx: Stage['fx']; cam: THREE.Vector3}> = ({fx, cam}) => {
  const objs = useMeshes(mapStatic, 'map'), pu = fx.pin, py = PIN[1] + 0.9 * (1 - pu);
  return <group>
    <Dome c={[X_MP, 0, 0]} r={DOME_R} k="map" paint={roomDome} />
    <Group objs={objs} />
    <Q m={tm(mapTex(), 'map')} p={MAP} s={SZ_MAP} />
    {pu > 0 && <group position={[PIN[0], py, PIN[2]]}>
      <M g={CYL} m={cm('#8a8a90', 1)} p={[0, -0.06, 0.02]} s={[0.008, 0.12, 0.008]} r={[0.5, 0, 0]} />
      <M g={SPH} m={cm('#d0202a', 1)} p={[0, 0, 0.06]} s={0.07} />
    </group>}
    {pu > 0.95 && <Glow p={[PIN[0], PIN[1], PIN[2] + 0.1]} s={0.5} c="#ffd08a" op={0.5} cam={cam} />}
    <Card p={JULY} s={SZ_JULY} k={fx.july} lines={['JULY 1518']} st={GOLD} />
    <Card p={STRAS} s={SZ_STRAS} k={fx.stras} lines={['STRASBOURG']} st={RED} />
    <Card p={FRANCE} s={SZ_FRANCE} k={fx.france} lines={['FRANCE']} st={TEAL} />
    <Glow p={[X_MP - 2.6, 1.42, 0.27]} s={0.6} c="#ffc070" op={0.8} cam={cam} />
    <pointLight position={[X_MP - 2.2, 1.6, 1.0]} intensity={3} distance={6} decay={1.5} color={'#ffcf8a'} />
  </group>;
};

// ================= HALL =================
// Keep the candles and their light together on the far edge, clear of the councillors' faces during the push in.
const CANDLES = [-1.95, -0.7, 0.7, 1.95].map(dx => ({x: TABLE.x + dx, z: TABLE.z - 0.34}));
function hallStatic(b: Build) {
  const {x0, x1, z1, h} = ROOM, cx = X_HL, L = x1 - x0, wall = '#6a4a32', low = '#4a3020';
  b.box('col', '#5a3e2a', [cx, -0.06, z1 / 2], [L + 0.8, 0.12, z1 + 0.8]);
  for (let i = 0; i < 14; i++) b.box('col', i % 2 ? '#4a3222' : '#5a3e2a', [x0 + 0.45 + i * 0.85, 0.004, z1 / 2], [0.8, 0.008, z1]);
  b.box('col', wall, [cx, h / 2, -0.15], [L + 0.6, h + 0.3, 0.3]);
  for (let i = 0; i < 12; i++) b.box('col', i % 2 ? '#7a5638' : '#6a4a32', [x0 + 0.5 + i * 1.0, 1.0, 0.03], [0.9, 1.6, 0.06]);   // panels
  // Stop the chair rail at the window jambs so it never crosses the glass.
  for (const [a, bEnd] of [[x0, WINDOW[0] - 0.66], [WINDOW[0] + 0.66, x1]]) {
    b.box('col', low, [(a + bEnd) / 2, 1.9, 0.05], [bEnd - a, 0.1, 0.1]);
  }
  for (const e of [x0 - 0.15, x1 + 0.15]) b.box('col', wall, [e, h / 2, z1 / 2], [0.3, h + 0.3, z1 + 0.6]);
  b.box('col', wall, [cx, h / 2, z1 + 0.15], [L + 0.6, h + 0.3, 0.3]);
  b.box('col', '#3a2a1e', [cx, h + 0.1, z1 / 2], [L + 0.6, 0.2, z1 + 0.6]);
  for (let z = 1; z < z1; z += 2.5) b.box('col', '#2a1e16', [cx, h - 0.12, z], [L, 0.22, 0.22]);   // ceiling beams
  // tall window onto the square (a painted, lit pane) with its frame and mullions
  b.box('col', '#3a2618', [WINDOW[0], WINDOW[1], 0.04], [1.3, 2.5, 0.08]);
  b.box('glow', '#bfe0f0', [WINDOW[0], WINDOW[1], 0.09], [1.1, 2.3, 0.02]);
  b.box('col', '#3a2618', [WINDOW[0], WINDOW[1], 0.11], [0.06, 2.3, 0.03]); b.box('col', '#3a2618', [WINDOW[0], WINDOW[1] + 0.3, 0.125], [1.1, 0.06, 0.03]);
  // red banners with a gold edge on the back wall (no words)
  for (const x of [cx - 3.6, cx - 0.0]) { b.box('col', '#c8a050', [x, 3.0, 0.08], [0.9, 1.4, 0.04]); b.box('col', '#8a2a2a', [x, 3.0, 0.11], [0.78, 1.28, 0.03]); }
  // the long table: top, apron, legs; three tall chairs' backs behind the councillors
  const {x, z, w, d, h: th} = TABLE;
  b.box('col', '#5a3420', [x, th - 0.04, z], [w, 0.08, d]); b.box('col', '#4a2a18', [x, th - 0.17, z], [w - 0.2, 0.18, d - 0.2]);
  for (const s of [-1, 1]) for (const t of [-1, 1]) b.box('col', '#3a2214', [x + s * (w / 2 - 0.15), (th - 0.08) / 2, z + t * (d / 2 - 0.12)], [0.1, th - 0.08, 0.1]);
  b.box('col', '#a8443a', [x, th + 0.005, z], [w - 0.6, 0.01, 0.5]);   // runner
  for (const s of [-1, 0, 1]) { b.box('col', '#4a2a18', [x + s * 1.35, 0.9, 0.45], [0.6, 1.8, 0.08]); b.box('col', '#c8a050', [x + s * 1.35, 1.82, 0.45], [0.5, 0.1, 0.1]); }
  for (const c of CANDLES) {
    b.cyl('col', '#c8a050', [c.x, th + 0.015, c.z], 0.06, 0.03);
    b.cyl('col', '#f4ead6', [c.x, th + 0.16, c.z], 0.03, 0.26);
  }
  b.box('col', '#7a2a2a', [x + 0.1, th + 0.035, z - 0.05], [0.4, 0.05, 0.3]);
  // Flat parchment colour keeps the narrow page edge from flashing as the camera settles.
  b.box('glow', '#d4ac72', [x + 0.1, th + 0.066, z - 0.05], [0.36, 0.012, 0.26]);
}
const Hall: React.FC<{cam: THREE.Vector3}> = ({cam}) => {
  const objs = useMeshes(hallStatic, 'hall'), {x, z, h} = TABLE;
  return <group>
    <Group objs={objs} />
    {CANDLES.map(c => <Glow key={c.x} p={[c.x, h + 0.35, c.z]} s={0.28} c="#ffc070" op={0.9} cam={cam} />)}
    <pointLight position={[x, h + 0.6, z + 0.4]} intensity={4} distance={5} decay={1.5} color={'#ffcf8a'} />
  </group>;
};

// ================= CHAPEL =================
function chapelStatic(b: Build) {
  const rnd = R(41), {x, z0, z1, w, h} = CHP, zc = (z0 + z1) / 2, D = z1 - z0, st = '#b8b0a0';
  b.box('col', st, [x, h / 2, zc], [w, h, D]);
  b.box('col', '#9a9284', [x, 0.3, zc], [w + 0.08, 0.6, D + 0.08]);
  // gable roof with its ridge along z, the front gable filled
  const rise = 1.9, a = Math.atan2(rise, w / 2 + 0.35), len = Math.hypot(w / 2 + 0.4, rise) + 0.1;
  for (const s of [-1, 1]) b.box('col', '#7a4a3a', [x + s * (w / 4 + 0.1), h + rise / 2 + 0.05, zc], [len, 0.16, D + 0.5], [0, 0, -s * a]);
  const sh = new THREE.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(w / 2, 0); sh.lineTo(0, rise); sh.closePath();
  b.add('col', new THREE.ExtrudeGeometry(sh, {depth: D - 0.02, bevelEnabled: false}), st, [x, h, z0 + 0.01], [1, 1, 1]);
  // bell tower on the front, door, round window, side windows (warm)
  b.box('col', st, [x, h + rise + 0.6, z1 - 0.6], [1.1, 1.6, 1.1]); b.box('col', '#3a3440', [x, h + rise + 0.75, z1 - 0.04], [0.5, 0.7, 0.04]);
  b.add('col', CONE4, '#5a6a7a', [x, h + rise + 2.2, z1 - 0.6], [0.95, 1.6, 0.95], [0, Math.PI / 4, 0]);
  b.box('col', '#4a2e1c', [x, 1.05, z1 + 0.03], [1.1, 2.1, 0.06]); b.add('col', CYL, '#4a2e1c', [x, 2.1, z1 + 0.03], [0.55, 0.06, 0.55], [Math.PI / 2, 0, 0]);
  b.add('glow', CYL, '#ffd48a', [x, h + 0.75, z1 + 0.025], [0.38, 0.03, 0.38], [Math.PI / 2, 0, 0]);
  for (const s of [-1, 1]) b.box('glow', '#ffd48a', [x + s * (w / 2 + 0.02), 1.9, zc], [0.03, 1.0, 0.5]);
  // the path from the field up to the door (along CH_DIR), stones beside it
  const L = 12, ang = Math.atan2(CH_DIR[0], CH_DIR[2]), c0: V3 = [PATH_START[0] - CH_DIR[0] * (L / 2 - 0.2), 0.013, PATH_START[2] - CH_DIR[2] * (L / 2 - 0.2)];
  b.box('col', '#c8b08a', c0, [1.5, 0.026, L], [0, ang, 0]);
  for (let i = 0; i < 16; i++) { const u = i / 15 * L, s = i % 2 ? 1 : -1, px = PATH_START[0] - CH_DIR[0] * u + s * 0.95 * CH_DIR[2], pz = PATH_START[2] - CH_DIR[2] * u - s * 0.95 * CH_DIR[0];
    b.add('col', SPH, '#9a9a9a', [px, 0.04, pz], [0.14, 0.09, 0.12]); }
  // a low stone wall round the chapel yard, trees, far hills
  for (let i = 0; i < 9; i++) b.box('col', '#a8a090', [x - 8 + i * 0.95, 0.3, z0 - 3], [0.9, 0.6, 0.4]);
  for (let i = 0; i < 26; i++) { const ag = rnd() * Math.PI * 2, r = 13 + rnd() * 26, tx = x + Math.cos(ag) * r, tz = Math.sin(ag) * r; if (tz > 6) continue; tree(b, tx, tz, 1.1 + rnd() * 0.6, rnd() < 0.5 ? '#3f7a4a' : '#5a8a4a'); }
  for (let i = 0; i < 10; i++) { const ag = i / 10 * Math.PI * 2, r = 44; b.add('col', SPH, ['#7f9f8a', '#6a8a7a'][i % 2], [x + Math.cos(ag) * r, -2, Math.sin(ag) * r], [12, 7, 10]); }
}
const Chapel: React.FC<{cam: THREE.Vector3; night: number}> = ({cam, night}) => {
  const objs = useMeshes(chapelStatic, 'chapel');
  return <group>
    <Dome c={[X_CH, 0, 0]} r={DOME_R} k="chapel" paint={eveningSky} />
    <Night c={[X_CH, 0, 0]} k={night} />
    <Ground c={[X_CH, 0, 0]} r={DOME_R - 1} k="chapel" t={grass} />
    <Group objs={objs} />
    <Glow p={[X_CH + 10, 5, -42]} s={16} c="#ffc890" op={0.55} cam={cam} />
    <pointLight position={[CHP.x, 2.2, CHP.z1 + 1.2]} intensity={3} distance={6} decay={1.5} color={'#ffcf8a'} />
  </group>;
};

// ================= STUDY =================
function studyStatic(b: Build) {
  const {x0, x1, z1, h} = SROOM, cx = X_ST, L = x1 - x0, wall = '#d8c8a8';
  b.box('col', '#7a5a40', [cx, -0.06, z1 / 2], [L + 0.8, 0.12, z1 + 0.8]);
  b.box('col', wall, [cx, h / 2, -0.15], [L + 0.6, h + 0.3, 0.3]);
  b.box('col', '#8a6a4a', [cx, 0.45, 0.03], [L, 0.9, 0.06]);
  for (const e of [x0 - 0.15, x1 + 0.15]) b.box('col', wall, [e, h / 2, z1 / 2], [0.3, h + 0.3, z1 + 0.6]);
  b.box('col', wall, [cx, h / 2, z1 + 0.15], [L + 0.6, h + 0.3, 0.3]);
  b.box('col', '#f0e6d0', [cx, h + 0.1, z1 / 2], [L + 0.6, 0.2, z1 + 0.6]);
  // the chalkboard: wooden frame, dark green slate, a chalk ledge
  b.box('col', '#6a4428', [BOARD[0], BOARD[1], 0.03], [SZ_BOARD[0] + 0.2, SZ_BOARD[1] + 0.2, 0.06]);
  b.box('col', '#2f4a3a', [BOARD[0], BOARD[1], 0.07], [SZ_BOARD[0], SZ_BOARD[1], 0.03]);
  b.box('col', '#6a4428', [BOARD[0], BOARD[1] - SZ_BOARD[1] / 2 - 0.12, 0.12], [SZ_BOARD[0] + 0.2, 0.05, 0.14]);
  // a bookshelf on the left wall side of the back wall
  b.box('col', '#6a4428', [cx - 3.6, 1.2, 0.25], [1.4, 2.4, 0.45]);
  const rnd = R(61), bc = ['#a8443a', '#2f6f73', '#c8952e', '#4a6a9a', '#7a3b22'];
  for (const y of [0.5, 1.2, 1.9]) { b.box('col', '#4a2e1c', [cx - 3.6, y - 0.28, 0.5], [1.3, 0.04, 0.02]); for (let i = 0; i < 8; i++) b.box('col', bc[Math.floor(rnd() * 5)], [cx - 4.2 + i * 0.15, y - 0.08, 0.38], [0.11, 0.34 + rnd() * 0.06, 0.26]); }
  // the desk with books, the empty bread basket, a candle
  const {x, z, w, d, h: dh} = DESK;
  b.box('col', '#6a4428', [x, dh - 0.03, z], [w, 0.06, d]); for (const s of [-1, 1]) for (const t of [-1, 1]) b.box('col', '#4a2e1c', [x + s * (w / 2 - 0.08), (dh - 0.06) / 2, z + t * (d / 2 - 0.08)], [0.07, dh - 0.06, 0.07]);
  for (let i = 0; i < 3; i++) b.box('col', bc[i], [x + 0.45, dh + 0.05 + i * 0.09, z - 0.12], [0.36 - i * 0.03, 0.085, 0.26]);
  b.add('col', CYL, '#a8743a', [BASKET[0], BASKET[1] + 0.055, BASKET[2]], [0.2, 0.11, 0.2]);
  b.add('col', RIM, '#8a5a2a', [BASKET[0], BASKET[1] + 0.125, BASKET[2]], [1, 1, 1], [Math.PI / 2, 0, 0]);
  b.cyl('col', '#f4ead6', [x - 0.55, dh + 0.14, z - 0.2], 0.03, 0.26);
  // a framed picture of the town (painted roofs) on the right
  b.box('col', '#6a4428', [cx + 3.0, 2.0, 0.03], [1.1, 0.8, 0.04]); b.box('col', '#c8642e', [cx + 3.0, 2.0, 0.06], [0.92, 0.62, 0.02]);
}
const chalk = (key: string, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) => card(key, 512, 512, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#f4f4ec'; g.fillStyle = '#f4f4ec'; g.lineWidth = 12; draw(g, w, h); });
const basketChalk = () => chalk('ch-basket', (g) => { g.beginPath(); g.moveTo(110, 260); g.lineTo(150, 400); g.lineTo(362, 400); g.lineTo(402, 260); g.closePath(); g.stroke();
  g.beginPath(); g.ellipse(256, 260, 146, 34, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(140, 320); g.lineTo(372, 320); g.stroke(); for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(170 + i * 44, 270); g.lineTo(186 + i * 40, 398); g.stroke(); }
  g.lineWidth = 9; g.beginPath(); g.moveTo(256, 120); g.lineTo(256, 200); g.stroke(); g.beginPath(); g.arc(256, 100, 18, 0, 7); g.stroke(); g.font = `900 90px ${FONT}`; g.fillText('?', 330, 170); });
const cloudChalk = () => chalk('ch-cloud', (g) => {
  for (const [x, w] of [[110, 90], [230, 110], [370, 90]] as [number, number][]) { g.beginPath(); g.moveTo(x - w / 2, 430); g.lineTo(x - w / 2, 340); g.lineTo(x, 290); g.lineTo(x + w / 2, 340); g.lineTo(x + w / 2, 430); g.stroke(); }
  g.fillStyle = '#c8ccd0'; for (const [x, y, r] of [[200, 150, 70], [290, 130, 80], [370, 160, 60], [140, 170, 50]] as [number, number, number][]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  g.lineWidth = 8; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(150 + i * 50, 240); g.lineTo(140 + i * 50, 272); g.stroke(); } });
const hysteriaChalk = () => card('ch-mass', 1024, 300, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#fbf6d8'; fit(g, 'MASS HYSTERIA', w - 60, 150); g.fillText('MASS HYSTERIA', w / 2, h / 2 + 8); });
const Study: React.FC<{fx: Stage['fx']; cam: THREE.Vector3}> = ({fx, cam}) => {
  // The two drawings share a row. Keep the writing 12 mm in front of both during the reveal.
  const objs = useMeshes(studyStatic, 'study'), bz = BOARD[2] + 0.035, bw = SZ_BOARD[0], bh = SZ_BOARD[1];
  const rv = fx.b3, mw = bw * 0.9;
  return <group>
    <Group objs={objs} />
    <Q m={tm(basketChalk(), 'ch-basket', {alpha: true})} p={[BOARD[0] - bw * 0.27, BOARD[1] + bh * 0.16, bz]} s={[0.78, 0.78]} sc={pop(fx.b1)} />
    <Q m={tm(cloudChalk(), 'ch-cloud', {alpha: true})} p={[BOARD[0] + bw * 0.25, BOARD[1] + bh * 0.16, bz]} s={[0.78, 0.78]} sc={pop(fx.b2)} />
    {rv > 0.01 && <mesh geometry={PLANE_G} material={(() => { const t = hysteriaChalk().clone(); t.needsUpdate = true; t.repeat.set(rv, 1); return tm(t, 'ch-mass-' + Math.round(rv * 40), {alpha: true}); })()}
      position={[BOARD[0] - mw / 2 + mw * rv / 2, BOARD[1] - bh * 0.26, bz + 0.012]} scale={[mw * rv, bh * 0.44, 1]} />}
    <Glow p={[DESK.x - 0.55, DESK.h + 0.36, DESK.z - 0.2]} s={0.3} c="#ffc070" op={0.9} cam={cam} />
    {void BASKET}
  </group>;
};

// ================= the set =================
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
/** which place the camera is in (each place sits in its own dome or room; draw only that one) */
const placeOf = (x: number) => { const P = [X_SQ, X_LN, X_MP, X_HL, X_CH, X_ST]; let k = 0; for (let i = 1; i < P.length; i++) if (Math.abs(x - P[i]) < Math.abs(x - P[k])) k = i; return P[k]; };
export const SetBefore: React.FC<P> = ({f, st, cam, vel}) => {
  const fx = st.fx, at = placeOf(cam.x), beat = shotAt(f).name, night = MOOD(f);
  const pts = (who: string, key: 'handR'): Rk => { const i = st.people.findIndex((p) => p.who === who); if (i < 0) return null; const q = charPts(st.people[i], f, cam, vel[i]); return {hand: q[key], mouth: q.mouth}; };
  return (<>
    {at === X_SQ && <Square fx={fx} f={f} cam={cam} sky={beat === 'why' ? 'dusk' : 'summer'} night={beat === 'hours' ? night : 0} sack={fx.sackOn > 0 ? pts('tw1', 'handR') : null} pipe={fx.play > 0 ? pts('mus2', 'handR') : null} />}
    {at === X_LN && <Lane fx={fx} />}
    {at === X_MP && <Map_ fx={fx} cam={cam} />}
    {at === X_HL && <Hall cam={cam} />}
    {at === X_CH && <Chapel cam={cam} night={0} />}
    {at === X_ST && <Study fx={fx} cam={cam} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
