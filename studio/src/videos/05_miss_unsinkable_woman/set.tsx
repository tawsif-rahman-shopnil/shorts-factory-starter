// SET - "05_miss_unsinkable_woman": no kit has ships or open sea, so this story builds a SEA set in the kits' language (flat toon
// solids with vertex colours, painted canvas textures, the ink pass), plus a deck, a ward, a title backdrop and an underwater room:
//   SEA     a toon ocean disc (scrolling ripples = the ships sail) under a sky dome: day / starry night / dawn glow / war haze.
//   LINER   the hero prop: one four-funnel liner (black hull, red boot-topping, white decks, buff funnels, portholes that glow
//           orange at night, lifeboats); the bow name is painted text (OLYMPIC / TITANIC). States: dent, scrape, pitch, roll, sink.
//   HOSPITAL the same liner as a hospital ship: white hull, green band, red crosses, BRITANNIC.
//   WARSHIP a grey cruiser with a ram bow, turrets, HMS HAWKE on the hull.   ICEBERG  faceted white / pale teal berg.
//   LIFEBOAT white boat with oars and the painted number 16.   MINE  a spiked sea mine.   DEBRIS  deck chairs, crates, planks.
//   DECK    promenade deck of a liner: planks, white deck house, rail, lifeboats on davits, funnels, tea table, calendar, lifebuoy.
//   WARD    hospital ward: beds, portholes, a red cross.   TITLE  warm backdrop: year cards, three ship models.   UNDER  teal water.
// Recycled particles (smoke, chunks, mist, bubbles, wake) go through particle() + puffEnv (PUFF).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {lookColor, lookToon, type Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {particle, puffEnv} from '../../engine/look/particles';
import type {Stage, ShipF, BoatF} from './stage';
import {D2R, X_D, X_W, X_T, X_U, SEA_R, SEA_DOME, DECK_DOME, DECK_SEA_Y, LINER, WAR, NAME_L, NAME_SZ, NAME_W, NAME_WSZ, CONTACT, ICE, C1500, BOAT, NUM16_L,
  BLAST, MINE, DECK, TEA, TEA_TOP, NAMETAG, CAL, BUOY, BUOY_R, WARD, BEDS, BED_Z, BED_TOP, YEAR, MODELS, MODEL_K, PLINTH_H, UV, JB, type V3} from './layout';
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

// ---------------- particles (recycled: registered so the PUFF gate can check they fade in and out) ----------------
const SMOKE = particle('sea.smoke', (u) => (0.7 + 1.9 * u) * puffEnv(u));
const CHUNK = particle('sea.chunk', (u) => 0.32 * puffEnv(u));
const MIST = particle('sea.mist', (u) => (1.0 + 1.4 * u) * puffEnv(u));
const BUBBLE = particle('sea.bubble', (u) => (0.05 + 0.05 * u) * puffEnv(u));
const WAKE = particle('sea.wake', (u) => (0.6 + 1.6 * u) * puffEnv(u));
const BLASTP = particle('sea.blast', (u) => (1.2 + 2.6 * u) * puffEnv(u));

// ---------------- geometry builder (merged by material, vertex colours) ----------------
const BOX = new THREE.BoxGeometry(1, 1, 1), PLANE_G = new THREE.PlaneGeometry(1, 1), CYL = new THREE.CylinderGeometry(1, 1, 1, 18), SPH = new THREE.SphereGeometry(1, 16, 12),
  CONE = new THREE.ConeGeometry(1, 1, 12), CIRC = new THREE.CircleGeometry(1, 32), CYL8 = new THREE.CylinderGeometry(1, 1, 1, 8);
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
  /** a thin box between two points on the floor plane (x, z) at height y0..y1 */
  wall(k: string, col: string, a: [number, number], b: [number, number], y0: number, y1: number, th: number) {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz);
    this.box(k, col, [(a[0] + b[0]) / 2, (y0 + y1) / 2, (a[1] + b[1]) / 2], [L + th * 0.6, y1 - y0, th], [0, -Math.atan2(dz, dx), 0]);
  }
}
let _MATS: Record<string, THREE.Material> | null = null;
const MATS = () => _MATS ??= {
  col: lookToon({vertexColors: true}),
  gloss: lookToon({vertexColors: true}, 1),
  boards: lookToon({map: paintBoards(), vertexColors: true}),
  ice: lookToon({vertexColors: true}, 0.5),   // faceted: the berg's normals are per face (non-indexed, see iceGeo)
  glow: new THREE.MeshBasicMaterial({vertexColors: true}),
};
/** merged meshes, built once per key for the whole render (ships come and go per beat: never rebuild them) */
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
/** each use of a shared mesh list needs its own Object3D copies (a primitive can only have one parent) */
const Group: React.FC<{objs: THREE.Object3D[]}> = ({objs}) => { const c = useMemo(() => objs.map((o) => o.clone()), [objs]); return <group>{c.map((o, i) => <primitive key={i} object={o} />)}</group>; };
const MAT = new Map<string, THREE.Material>();
const tm = (t: THREE.Texture, key: string, o: {alpha?: boolean; fog?: boolean; gloss?: number; basic?: boolean} = {}) => { let m = MAT.get(key); if (!m) {
  m = o.basic ? new THREE.MeshBasicMaterial({map: t, transparent: !!o.alpha, alphaTest: o.alpha ? 0.4 : 0, side: THREE.DoubleSide, fog: o.fog ?? true})
    : lookToon({map: t, transparent: !!o.alpha, alphaTest: o.alpha ? 0.4 : 0, side: THREE.DoubleSide, fog: o.fog ?? true}, o.gloss ?? 0); MAT.set(key, m); } return m; };
const cm = (c: string, gloss = 0) => { let m = MAT.get('c' + c + gloss); if (!m) { m = lookToon({color: c}, gloss); MAT.set('c' + c + gloss, m); } return m; };
const bm = (c: string, op = 1) => { let m = MAT.get('b' + c + op); if (!m) { m = new THREE.MeshBasicMaterial({color: c, transparent: op < 1, opacity: op, depthWrite: op >= 1}); MAT.set('b' + c + op, m); } return m; };
/** soft see-through puff (writes no depth, so two puffs that line up never fight: COPLANAR) */
const puffMat = (c: string, op: number) => { let m = MAT.get('p' + c + op); if (!m) { m = lookToon({color: c, transparent: true, opacity: op, depthWrite: false}); MAT.set('p' + c + op, m); } return m; };
const Q: React.FC<{m: THREE.Material; p: V3; s: [number, number]; r?: V3; sc?: number}> = ({m, p, s, r = [0, 0, 0], sc = 1}) => sc <= 0.001 ? null : <mesh geometry={PLANE_G} material={m} position={p} rotation={r} scale={[s[0] * sc, s[1] * sc, 1]} />;
const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3 | number; r?: V3}> = ({g = BOX, m, p, s, r = [0, 0, 0]}) => <mesh geometry={g} material={m} position={p} rotation={r} scale={s} castShadow receiveShadow />;
function paintDome(stops: [number, string][], stars = 0, seed = 5) {
  const c = cv(1024, 512), g = c.getContext('2d')!, gr = g.createLinearGradient(0, 0, 0, 512);
  stops.forEach(([k, col]) => gr.addColorStop(k, col)); g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  const rnd = R(seed); for (let i = 0; i < stars; i++) { const y = rnd() * 220, a = 0.4 + rnd() * 0.6, r = 0.6 + rnd() * 1.4; g.fillStyle = `rgba(255,250,235,${a})`; g.beginPath(); g.arc(rnd() * 1024, y, r, 0, 7); g.fill(); }
  return tex(c);
}
/** a dome around a room: back-faced sphere with a gradient (never fogged) */
const Dome: React.FC<{c: V3; r: number; stops: [number, string][]; stars?: number; op?: number}> = ({c, r, stops, stars = 0, op = 1}) => {
  const o = useMemo(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), new THREE.MeshBasicMaterial({map: paintDome(stops, stars), side: THREE.BackSide, fog: false, transparent: op < 1, depthWrite: op >= 1}));
    m.position.set(...c); m.renderOrder = -2; return m; },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [c.join(','), r, stops.map((s) => s.join(':')).join('|'), stars]);
  (o.material as THREE.MeshBasicMaterial).opacity = op;
  return op <= 0.001 ? null : <primitive object={o} />;
};
function paintBoards() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(21); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) { g.fillStyle = 'rgba(60,40,30,.28)'; g.fillRect(0, y, 256, 3); for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(90,60,40,${0.05 + rnd() * 0.06})`; g.fillRect(rnd() * 256, y + 6 + rnd() * 20, 30 + rnd() * 60, 2); } }
  return tex(c, true);
}
function paintRipples(seed: number) {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(seed); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 80; i++) { g.strokeStyle = rnd() < 0.55 ? '#6a8aa8' : '#ffffff'; g.globalAlpha = 0.25 + rnd() * 0.35; g.lineWidth = 2 + rnd() * 3; const x = rnd() * 256, y = rnd() * 256, l = 16 + rnd() * 36;
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 5, x + l, y); g.stroke(); }
  g.globalAlpha = 1; return tex(c, true);
}

// ---------------- text cards (pop on their words) ----------------
type Style = {bg: string; fg: string; edge?: string};
const RED: Style = {bg: '#b2271f', fg: '#fbf3e0'}, CREAM: Style = {bg: '#fbf3e0', fg: INK}, NAVY: Style = {bg: '#1f2f52', fg: '#fbf3e0'};
const cardTex = (lines: string[], st: Style, w: number, h: number) => card(`t:${lines.join('|')}:${st.bg}:${w}x${h}`, w, h, (g) => {
  g.fillStyle = st.bg; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 34); g.fill(); g.lineWidth = 12; g.strokeStyle = st.edge ?? INK; g.stroke();
  g.fillStyle = st.fg; const n = lines.length, lh = (h - 40) / n;
  lines.forEach((l, i) => { fit(g, l, w - 90, Math.min(lh * 0.8, 230)); g.fillText(l, w / 2, 20 + lh * (i + 0.5)); });
});
/** a card standing in the world (backing board + painted face), scaled by pop; faces +z rotated by ry */
const Card: React.FC<{p: V3; s: [number, number]; k: number; lines: string[]; st: Style; ry?: number}> = ({p, s, k, lines, st, ry = 0}) => {
  if (k <= 0) return null; const sc = pop(k), px = Math.round(512 * s[0] / s[1]);
  return <group position={p} rotation={[0, ry, 0]} scale={[sc, sc, 1]}>
    <mesh geometry={BOX} material={cm('#2a2026')} position={[0, 0, -0.04]} scale={[s[0] + 0.08, s[1] + 0.08, 0.04]} />
    <Q m={tm(cardTex(lines, st, Math.min(1600, px), 512), `t:${lines.join('|')}:${st.bg}`)} p={[0, 0, 0.01]} s={s} />
  </group>;
};

// ================= SEA: water + skies =================
const SKY_DAY: [number, string][] = [[0, '#2f6fd0'], [0.3, '#5f9ae2'], [0.42, '#a9cdf0'], [0.5, '#c8dcef'], [1, '#bcd2ee']];
const SKY_NIGHT: [number, string][] = [[0, '#060a1c'], [0.32, '#14204a'], [0.47, '#2b3866'], [0.5, '#37426c'], [1, '#37426c']];
const SKY_DAWN: [number, string][] = [[0, 'rgba(0,0,0,0)'], [0.3, 'rgba(120,90,160,0.25)'], [0.44, 'rgba(240,140,130,0.85)'], [0.5, 'rgba(255,190,140,1)'], [1, 'rgba(200,150,150,1)']];
const SKY_HAZE: [number, string][] = [[0, '#7f95a8'], [0.36, '#a3b4c0'], [0.48, '#c2ccd2'], [0.5, '#c6d2dc'], [1, '#bcd2ee']];
const SKY_GOLD: [number, string][] = [[0, '#3f52b0'], [0.3, '#7a74c0'], [0.4, '#d08aa4'], [0.46, '#f6a070'], [0.5, '#e8b49c'], [1, '#e8b49c']];
const UNDER: [number, string][] = [[0, '#9fe0dc'], [0.3, '#3fa6b0'], [0.55, '#1e6f86'], [1, '#123c58']];
const WARM: [number, string][] = [[0, '#f3d9a8'], [0.45, '#f0c890'], [0.55, '#e2b47c'], [1, '#c8925a']];
const Ocean: React.FC<{c: V3; r: number; y: number; col: string; flow: number; t: number; k: string}> = ({c, r, y, col, flow, t, k}) => {
  const m = useMemo(() => { const tx = paintRipples(k.length * 13 + 7); tx.repeat.set(r / 7, r / 7); return lookToon({map: tx, color: '#ffffff'}, 1); }, [k, r]);
  (m as THREE.MeshToonMaterial).color.copy(lookColor(col)); const tx = (m as THREE.MeshToonMaterial).map!; tx.offset.set(-(t * (0.35 + flow)) / 7 % 1, (t * 0.05) % 1);
  return <mesh geometry={CIRC} material={m} position={[c[0], y, c[2]]} rotation={[-Math.PI / 2, 0, 0]} scale={[r, r, 1]} receiveShadow />;
};

// ================= SHIPS =================
type Outline = [number, number][];
const LINER_O: Outline = [[20, 0], [15.5, 1.9], [13, 2.5], [-16, 2.5], [-18.6, 2.0], [-19.8, 1.0], [-20, 0]];
const WAR_O: Outline = [[15, 0], [11, 1.8], [-12, 1.8], [-14.4, 1.2], [-15, 0]];
const BOAT_O: Outline = [[2.1, 0], [1.4, 0.7], [-1.4, 0.7], [-1.95, 0.4], [-2.1, 0]];
const full = (o: Outline, kx = 1, kz = 1): Outline => [...o.map(([x, z]) => [x * kx, z * kz] as [number, number]), ...o.slice(1, -1).reverse().map(([x, z]) => [x * kx, -z * kz] as [number, number])];
/** a prism of the outline (top view x, z) from y0 to y1 */
const prism = (o: Outline, y0: number, y1: number, kx = 1, kz = 1) => {
  const pts = full(o, kx, kz), sh = new THREE.Shape(); sh.moveTo(pts[0][0], -pts[0][1]); for (const [x, z] of pts.slice(1)) sh.lineTo(x, -z); sh.closePath();
  const g = new THREE.ExtrudeGeometry(sh, {depth: y1 - y0, bevelEnabled: false, curveSegments: 2}); g.rotateX(-Math.PI / 2); g.translate(0, y0, 0); return g;
};
const FUNNELS = [6.5, 2.0, -2.5, -7.0];
// The first visible frame of the nine-frame pop is the smallest. At MODEL_K * pop(1/9)
// a 0.21 m detail on the liner projects 6.09 mm from the miniature's surface.
const MODEL_RELIEF = 0.21;
function linerBody(b: Build, hosp: boolean, model = false) {
  const hull = hosp ? '#eef0ee' : '#26262e';
  const section = (lo: number, hi: number, colour: string) => b.add('col', prism(LINER_O, lo, hi), colour, [0, 0, 0], [1, 1, 1]);
  section(LINER.keel, -0.15, hosp ? '#2f8a4a' : '#a8302a');
  if (hosp && model) { // Inlay the stripe in the miniature hull.
    section(-0.15, 1.55, hull);
    section(1.55, 1.85, '#2f8a4a');
    section(1.85, LINER.top, hull);
  } else {
    section(-0.15, LINER.top, hull);
    if (hosp) b.add('col', prism(LINER_O, 1.55, 1.85, 1.006, 1.008), '#2f8a4a', [0, 0, 0], [1, 1, 1]);
  }
  const y0 = LINER.top + (model ? MODEL_RELIEF : 0.06);
  b.add('boards', prism(LINER_O, LINER.top, y0, 0.97, 0.96), '#c8a878', [0, 0, 0], [1, 1, 1]);
  if (hosp) for (const x of [-7, 3]) for (const s of [-1, 1]) {
    const depth = model ? MODEL_RELIEF : 0.05, z = s * (model ? LINER.B / 2 + depth / 2 : 2.52);
    b.box('col', '#c8202a', [x, 2.55, z], [0.36, 1.2, depth]);
    for (const dx of [-0.39, 0.39]) b.box('col', '#c8202a', [x + dx, 2.55, z], [0.42, 0.36, depth]);
  }
  // superstructure
  const W = '#f4f1ea';
  b.box('col', W, [-2.25, (y0 + 5.3) / 2, 0], [25.5, 5.3 - y0, 4.1]);
  b.box('col', W, [-2.25, 6.2, 0], [19.5, 1.8, 3.6]);
  b.box('col', W, [8.55, 6.3, 0], [2.1, 2.0, 3.2]);
  const bridgeDepth = model ? MODEL_RELIEF : 0.04;
  b.box('col', '#3a3a44', [9.6 + bridgeDepth / 2, 6.5, 0], [bridgeDepth, 0.5, 2.6]);
  // End the miniature funnels at the black caps so their sides don't overlap.
  const funnelTop = model ? 11.72 - 1.06 / 2 : 12.2;
  for (const x of FUNNELS) {
    b.add('col', CYL, '#d89a3c', [x, (7.1 + funnelTop) / 2, 0], [0.85, funnelTop - 7.1, 0.7]);
    b.add('col', CYL, '#1e1e24', [x, 11.72, 0], [0.88, 1.06, 0.73]);
  }
  // masts + a rigging line
  b.add('col', CYL8, '#6a4a32', [15, 8.1, 0], [0.12, 9.7, 0.12]); b.add('col', CYL8, '#6a4a32', [-16.5, 7.6, 0], [0.12, 8.7, 0.12]);
  // lifeboats along the boat deck (inboard of the upper house edge)
  for (let x = -11; x <= 6; x += 2.4) if (!FUNNELS.some((f) => Math.abs(f - x) < 1.0)) for (const s of [-1, 1]) b.box('col', '#fbf8f0', [x, 5.42, s * 1.94], [1.6, 0.24, 0.22]);
}
/** portholes / windows: dark by day, warm orange at night (separate meshes, swapped by `lit`; never both, so they never fight) */
function linerLights(b: Build, k: 'glow' | 'col', col: string, model = false) {
  const pane = (x: number, y: number, side: number, w: number, h: number, depth: number) => {
    const d = model ? MODEL_RELIEF : depth;
    for (const s of [-1, 1]) b.box(k, col, [x, y, s * (side + d / 2)], [w, h, d]);
  };
  for (let x = -16; x <= 8.6; x += 0.9) for (const y of [1.4, 2.3]) if (!(Math.abs(x + 7) < 0.75 || Math.abs(x - 3) < 0.75)) pane(x, y, LINER.B / 2, 0.22, 0.22, 0.024);
  for (let x = -14; x <= 9.5; x += 1.1) pane(x, 4.3, 2.05, 0.52, 0.34, 0.03);
  for (let x = -11.5; x <= 7; x += 1.1) pane(x, 6.25, 1.8, 0.46, 0.3, 0.03);
}
function warBody(b: Build) {
  const G = '#76808c', G2 = '#8a94a0';
  b.add('col', prism(WAR_O, WAR.keel, WAR.top), G, [0, 0, 0], [1, 1, 1]);
  b.add('col', prism(WAR_O, WAR.top, WAR.top + 0.05, 0.97, 0.95), '#5a6068', [0, 0, 0], [1, 1, 1]);
  const y0 = WAR.top + 0.05;
  b.box('col', G2, [0, y0 + 0.75, 0], [12, 1.5, 2.4]); b.box('col', G2, [4.5, y0 + 2.05, 0], [3, 1.1, 2.0]); b.box('col', '#2a2e36', [6.02, y0 + 2.2, 0], [0.04, 0.35, 1.6]);
  for (const x of [-1, -4]) { b.add('col', CYL, '#6a7480', [x, y0 + 3.1, 0], [0.62, 3.1, 0.55]); b.add('col', CYL, '#1e1e24', [x, y0 + 4.42, 0], [0.65, 0.5, 0.58]); }
  for (const [x, d] of [[9.5, 1], [-9.5, -1]] as [number, number][]) { b.box('col', G2, [x, y0 + 0.45, 0], [1.6, 0.9, 1.5]);
    for (const s of [-0.28, 0.28]) b.add('col', CYL8, '#4a525c', [x + d * 1.6, y0 + 0.5, s], [0.09, 1.9, 0.09], [0, 0, Math.PI / 2]); }
  b.add('col', CYL8, '#4a525c', [2.5, y0 + 4.4, 0], [0.09, 7, 0.09]);
}
const NAMES = ['OLYMPIC', 'TITANIC', 'BRITANNIC', 'HMS HAWKE'];
const nameTex = (name: string, n: number, fg: string) => card(`name:${name}:${n}:${fg}`, 1024, 200, (g, w, h) => {
  g.clearRect(0, 0, w, h); g.fillStyle = fg; fit(g, name, w - 40, 150); g.textAlign = 'left';
  const full_ = g.measureText(name).width; let x = (w - full_) / 2; for (let i = 0; i < Math.min(n, name.length); i++) { g.fillText(name[i], x, h / 2 + 6); x += g.measureText(name[i]).width; } });
/** both sides of a ship carry the name plate */
const NamePlates: React.FC<{ship: ShipF; model?: boolean}> = ({ship, model}) => {
  const name = NAMES[ship.name], war = ship.k === 2, at = war ? NAME_W : NAME_L, sz = war ? NAME_WSZ : NAME_SZ, n = Math.round(cl(ship.nk) * name.length);
  if (n <= 0) return null;
  const fg = ship.k === 1 ? '#1f5a36' : ship.k === 2 ? '#f4f1ea' : '#f2e6c4', m = tm(nameTex(name, n, fg), `name:${name}:${n}:${fg}`, {alpha: true});
  const z = model ? LINER.B / 2 + MODEL_RELIEF : at[2];
  return <group>{[1, -1].map((s) => <Q key={s} m={m} p={[at[0], at[1], s * z]} s={sz} r={[0, s > 0 ? 0 : Math.PI, 0]} />)}</group>;
};
const Smoke: React.FC<{xs: number[]; y: number; t: number; dark?: boolean}> = ({xs, y, t, dark}) => <group>
  {xs.map((x, j) => Array.from({length: 4}, (_, i) => { const u = ((t * 0.32 + i / 4 + j * 0.13) % 1 + 1) % 1, s = SMOKE(u);
    return <mesh key={j * 10 + i} geometry={SPH} material={puffMat(dark ? '#4a4a52' : '#e6e2da', 0.85)} position={[x - 3.2 * u, y + 0.6 + 3.4 * u, 0.25 * Math.sin(i * 2.1)]} scale={[s, s * 0.8, s]} />; }))}
</group>;
const Ship: React.FC<{s: ShipF; t: number; model?: boolean}> = ({s, t, model}) => {
  const suffix = model ? '-model' : '';
  const body = useMeshes(s.k === 2 ? warBody : (b) => linerBody(b, s.k === 1, model),
    (s.k === 2 ? 'war' : s.k === 1 ? 'hosp' : 'liner') + suffix);
  const lights = useMeshes((b) => linerLights(b, s.lit ? 'glow' : 'col', s.lit ? '#ffb35e' : '#3a3e4c', model),
    (s.lit ? 'liner-glow' : 'liner-dark') + suffix);
  return <group position={[s.x, s.y, s.z]} rotation={[0, s.ry, 0]}>
    <group rotation={[s.roll * D2R, 0, s.pitch * D2R]}>
      <Group objs={body} />
      {s.k !== 2 && <Group objs={lights} />}
      <NamePlates ship={s} model={model} />
      {s.dent > 0 && <group>
        <Q m={tm(dentTex(), 'dent', {alpha: true})} p={[CONTACT[0], 1.15, LINER.B / 2 + 0.03]} s={[2.0, 1.5]} />
        <M m={cm('#16161c')} p={[CONTACT[0], 1.0, LINER.B / 2 - 0.05]} s={[1.1, 0.7, 0.14]} /></group>}
      {s.scrape > 0 && <Q m={tm(scrapeTex(), 'scrape', {alpha: true})} p={[12.6 - 3.3 * s.scrape, 0.75, LINER.B / 2 + 0.03]} s={[6.6 * s.scrape, 0.7]} />}
      {s.smoke > 0 && <Smoke xs={s.k === 2 ? [-1, -4] : FUNNELS} y={s.k === 2 ? WAR.top + 4.7 : 12.3} t={t} dark={s.k === 2} />}
    </group>
    {/* wake + bow wave (flat puffs on the water, no depth write) */}
    {!model && Array.from({length: 6}, (_, i) => { const u = ((t * 0.5 + i / 6) % 1 + 1) % 1, w = WAKE(u), L = s.k === 2 ? WAR.L / 2 : LINER.L / 2;
      return <mesh key={'w' + i} geometry={CIRC} material={puffMat('#f4f8fa', 0.55)} position={[-L - 1 - 9 * u, 0.04 + 0.002 * i, (i % 2 ? 1 : -1) * (1.2 + 2.2 * u)]} rotation={[-Math.PI / 2, 0, 0]} scale={[w * 1.6, w, 1]} />; })}
  </group>;
};
const dentTex = () => card('dent', 256, 192, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(14,14,18,0.95)'; g.beginPath();
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, r = (i % 2 ? 0.32 : 0.46) * h; g.lineTo(w / 2 + Math.cos(a) * r * 1.3, h / 2 + Math.sin(a) * r); } g.closePath(); g.fill();
  g.strokeStyle = 'rgba(200,200,210,0.9)'; g.lineWidth = 5; for (const [a, b, c, d] of [[60, 60, 120, 110], [150, 50, 110, 120], [90, 140, 170, 130]]) { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); } });
const scrapeTex = () => card('scrape', 512, 64, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(220,226,232,0.95)'; g.lineWidth = 6;
  for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(0, 12 + i * 10); for (let x = 0; x <= w; x += 32) g.lineTo(x, 12 + i * 10 + Math.sin(x * 0.05 + i) * 4); g.stroke(); } });

// ================= ICEBERG, DEBRIS, MINE, BLAST =================
const iceGeo = (() => { if (typeof document === 'undefined') return null as any;
  const parts: THREE.BufferGeometry[] = [], rnd = R(91);
  for (const [x, y, z, r, sy] of [[0, 1.5, 0, 3.6, 1.6], [1.6, 0.8, 1.2, 2.4, 1.3], [-1.8, 0.6, -0.6, 2.6, 1.1], [0.4, 4.6, -0.3, 1.8, 1.4]]) {
    const g = new THREE.IcosahedronGeometry(r, 1), P = g.attributes.position;
    // A shared corner has one radius even though each flat-shaded triangle owns a copy.
    const radii = new Map<string, number>();
    for (let i = 0; i < P.count; i++) {
      const key = [P.getX(i), P.getY(i), P.getZ(i)].join(',');
      const k = radii.get(key) ?? 0.85 + rnd() * 0.3;
      radii.set(key, k);
      P.setXYZ(i, P.getX(i) * k + x, P.getY(i) * k * sy + y, P.getZ(i) * k + z);
    }
    parts.push(g); }
  const g = mergeGeometries(parts.map((p) => { for (const a of Object.keys(p.attributes)) if (a !== 'position') p.deleteAttribute(a); return p; }))!; g.computeVertexNormals();
  const P = g.attributes.position, N = g.attributes.normal, A = new Float32Array(P.count * 3), hi = lookColor('#f4fbfd'), lo = lookColor('#9fd6dc'), c = new THREE.Color();
  for (let i = 0; i < P.count; i++) { c.copy(lo).lerp(hi, cl(0.35 + 0.65 * N.getY(i))); A.set([c.r, c.g, c.b], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(A, 3)); return g; })();
const Iceberg: React.FC<{fx: Stage['fx']; t: number}> = ({fx, t}) => <group>
  <mesh geometry={iceGeo} material={MATS().ice} position={ICE} castShadow receiveShadow />
  {fx.chunks > 0 && Array.from({length: 6}, (_, i) => { const u = ((t * 0.7 + i / 6) % 1 + 1) % 1, s = CHUNK(u);
    return <mesh key={i} geometry={BOX} material={cm('#e8f6f8', 0.5)} position={[ICE[0] - 2 - (i % 3) * 1.1 - 1.5 * u, 5.4 * (1 - u * u) + 0.1, ICE[2] - 2.2 - 0.5 * u]} rotation={[t * 3 + i, t * 2, i]} scale={s} />; })}
</group>;
const Mist: React.FC<{k: number; t: number}> = ({k, t}) => k <= 0 ? null : <group>
  {Array.from({length: 9}, (_, i) => { const u = ((t * 0.18 + i / 9) % 1 + 1) % 1, s = MIST(u) * k, a = i * 2.4;
    return <mesh key={i} geometry={SPH} material={puffMat('#eef6fa', 0.5)} position={[4 + Math.cos(a) * (1.4 + i * 0.25) - 1.2 * u, 0.15 + 0.35 * u, 9 + Math.sin(a) * (1.1 + i * 0.2)]} scale={[s, s * 0.32, s]} />; })}
</group>;
const DEBRIS: [number, number, number, number][] = [[-3.5, 1.8, 0.6, 0], [2.6, 2.4, 2.1, 1], [-1.2, -2.6, 4.2, 2], [4.2, -1.4, 1.0, 0], [-5.2, -0.8, 2.6, 1], [0.6, 3.6, 5.0, 2], [6.0, 1.6, 3.4, 3], [-2.4, 4.4, 0.2, 3]];
const Debris: React.FC<{t: number}> = ({t}) => <group>
  {DEBRIS.map(([x, z, r, k], i) => { const y = 0.05 * Math.sin(t * 1.4 + i), ry = r + 0.08 * Math.sin(t * 0.5 + i);
    return <group key={i} position={[x, y, z]} rotation={[0.05 * Math.sin(t + i), ry, 0.04 * Math.cos(t * 1.2 + i)]}>
      {k === 0 && <><M m={cm('#a8743a')} p={[0, 0.05, 0]} s={[1.3, 0.08, 0.55]} /><M m={cm('#8a5a2e')} p={[-0.6, 0.22, 0]} s={[0.08, 0.36, 0.55]} r={[0, 0, 0.5]} /></>}
      {k === 1 && <M m={cm('#9a6a3a')} p={[0, 0.06, 0]} s={[0.7, 0.4, 0.7]} />}
      {k === 2 && <M m={cm('#b8884a')} p={[0, 0.04, 0]} s={[2.2, 0.08, 0.3]} />}
      {k === 3 && <mesh geometry={RING()} material={cm('#e8e2d6')} position={[0, 0.06, 0]} rotation={[Math.PI / 2, 0, 0]} />}
    </group>; })}
</group>;
let _RING: THREE.BufferGeometry | null = null;
const RING = () => _RING ??= new THREE.TorusGeometry(0.42, 0.09, 10, 32);
const Mine: React.FC<{t: number}> = ({t}) => { const y = 0.25 + 0.08 * Math.sin(t * 2.2);
  return <group position={[MINE[0], y, MINE[2]]} rotation={[0.1 * Math.sin(t * 1.3), t * 0.2, 0.08 * Math.cos(t * 1.7)]}>
    <M g={SPH} m={cm('#2e3036', 1)} p={[0, 0, 0]} s={0.46} />
    {Array.from({length: 10}, (_, i) => { const a = i / 10 * Math.PI * 2, e = (i % 2 ? 0.45 : -0.2); const d = new THREE.Vector3(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e));
      return <mesh key={i} geometry={CONE} material={cm('#4a4c54', 1)} position={d.clone().multiplyScalar(0.52).toArray()} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d)} scale={[0.06, 0.2, 0.06]} />; })}
    <M g={CYL8} m={cm('#3a3a40')} p={[0, -0.6, 0]} s={[0.025, 0.5, 0.025]} />
  </group>; };
/** the mine's water column against the bow: one rising column (one-shot) + recycled spray puffs while it lasts */
const Blast: React.FC<{k: number; t: number}> = ({k, t}) => { if (k <= 0 || k >= 1) return null;
  const h = 14 * Math.sin(Math.PI * Math.min(1, k * 1.4)) * (k < 0.7 ? 1 : 1 - (k - 0.7) / 0.3), wd = 2.2 + 2.5 * k;
  return <group position={BLAST}>
    {h > 0.1 && <mesh geometry={CONE} material={puffMat('#f6fbfc', 0.92)} position={[0, h / 2, 0]} scale={[wd, h, wd]} rotation={[Math.PI, 0, 0]} />}
    {Array.from({length: 8}, (_, i) => { const u = ((t * 0.9 + i / 8) % 1 + 1) % 1, s = BLASTP(u) * (1 - k * 0.6), a = i * 0.8;
      return <mesh key={i} geometry={SPH} material={puffMat('#ffffff', 0.85)} position={[Math.cos(a) * 2.2 * u, h * (0.4 + 0.6 * u), Math.sin(a) * 2.2 * u]} scale={s} />; })}
  </group>; };
const Spray: React.FC<{k: number; at: V3}> = ({k, at}) => { if (k <= 0 || k >= 1) return null;
  return <group position={at}>{Array.from({length: 9}, (_, i) => { const a = i * 0.7, r = 0.4 + 2.6 * k, s = 0.5 * (1 - k) + 0.05;
    return <mesh key={i} geometry={SPH} material={puffMat('#ffffff', 0.85)} position={[Math.cos(a) * r * 0.6, 0.4 + 2.2 * Math.sin(Math.PI * k) * (0.6 + 0.4 * (i % 3) / 2), 0.6 + Math.abs(Math.sin(a)) * r]} scale={s} />; })}</group>; };

// ================= LIFEBOAT =================
function boatBody(b: Build) {
  const pts = full(BOAT_O);
  for (let i = 0; i < pts.length; i++) { const a = pts[i], c = pts[(i + 1) % pts.length]; b.wall('col', '#f4f1ea', a, c, -0.35, BOAT.gun, 0.06); b.wall('col', '#8a5a32', a, c, BOAT.gun, BOAT.gun + 0.05, 0.09); }
  b.add('boards', prism(BOAT_O, -0.3, BOAT.floor, 0.95, 0.93), '#9a7048', [0, 0, 0], [1, 1, 1]);
  for (const x of [-1.15, -0.2, 1.0]) b.box('col', '#7a5030', [x, BOAT.seat - 0.03, 0], [0.24, 0.06, 1.26]);
}
const num16Tex = () => card('num16', 256, 160, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#1f2f52'; fit(g, '16', w - 20, 140); g.fillText('16', w / 2, h / 2 + 6); });
const Lifeboat: React.FC<{b: BoatF}> = ({b}) => {
  const body = useMeshes(boatBody, 'boat');
  return <group position={[b.x, 0, b.z]} rotation={[0, b.ry, 0]}>
    <Group objs={body} />
    {[1, -1].map((s) => <group key={s}>
      <group position={[0.45, BOAT.gun + 0.04, s * 0.72]} rotation={[s * (0.5 + 0.1 * Math.sin(b.row)), 0.5 * Math.sin(b.row), 0]}>
        <M g={CYL8} m={cm('#b8884a')} p={[0, 0, s * 1.0]} s={[0.035, 2.0, 0.035]} r={[Math.PI / 2, 0, 0]} />
        <M m={cm('#b8884a')} p={[0, 0, s * 1.95]} s={[0.04, 0.16, 0.32]} />
      </group>
      {b.num > 0 && <Q m={tm(num16Tex(), 'num16', {alpha: true})} p={[NUM16_L[0], NUM16_L[1], s * NUM16_L[2]]} s={[0.56, 0.35]} r={[0, s > 0 ? 0 : Math.PI, 0]} />}
    </group>)}
  </group>;
};
const Splash: React.FC<{k: number; at: V3}> = ({k, at}) => { if (k <= 0 || k >= 1) return null;
  return <group position={at}>
    <mesh geometry={RING()} material={puffMat('#ffffff', Math.round(8 * (1 - k)) / 10)} rotation={[Math.PI / 2, 0, 0]} scale={[1 + 3 * k, 1 + 3 * k, 0.4]} position={[0, 0.06, 0]} />
    {Array.from({length: 8}, (_, i) => { const a = i * 0.785; return <mesh key={i} geometry={SPH} material={puffMat('#ffffff', 0.9)} position={[Math.cos(a) * 0.9 * k, 1.6 * Math.sin(Math.PI * k), Math.sin(a) * 0.9 * k]} scale={0.16 * (1 - k) + 0.02} />; })}
  </group>; };

// ================= DECK =================
function deckStatic(b: Build) {
  const {x0, x1, z0, z1, wallH, railZ, railH} = DECK, L = x1 - x0, cx = (x0 + x1) / 2;
  b.box('boards', '#c8a070', [cx, -0.15, (z0 + z1) / 2 - 0.3], [L, 0.3, z1 - z0 + 0.6], undefined, [1.2, 1.2]);
  b.box('col', '#26262e', [cx, -5.45, z1 - 0.15], [L, 10.3, 0.3]);                                       // the hull side under the rail
  b.box('col', '#f4f1ea', [cx, wallH / 2, z0 - 0.3], [L, wallH, 0.6]);                                  // deck house
  b.box('col', '#f4f1ea', [cx, wallH + 0.1, z0 - 4.5], [L, 0.2, 10.4]);                                 // the boat deck above (roof)
  b.box('col', '#e8e2d6', [cx, wallH, z0 + 0.8], [L - 0.2, 0.16, 1.6]);                                 // its overhang (faces 2 cm off the roof's)
  for (let x = x0 + 2; x < x1; x += 3) { b.box('col', '#3a4a5c', [x, 1.7, z0 + 0.02], [1.1, 0.9, 0.04]); b.box('col', '#a8743a', [x, 2.2, z0 + 0.035], [1.2, 0.08, 0.03]); }
  for (let x = x0 + 9.5; x < x1; x += 12) b.box('col', '#7a4a2a', [x, 1.0, z0 + 0.03], [0.95, 2.0, 0.06]);   // doors
  // rail: posts, top rail, mid rail
  for (let x = x0; x <= x1; x += 1.1) b.box('col', '#f4f1ea', [x, railH / 2, railZ], [0.05, railH, 0.05]);
  b.box('col', '#a8743a', [cx, railH + 0.03, railZ], [L, 0.07, 0.12]); b.box('col', '#f4f1ea', [cx, railH * 0.5, railZ], [L, 0.035, 0.035]);
  // deck chairs along the house
  for (const x of [X_D - 9, X_D - 7.6, X_D + 7.5, X_D + 9, X_D + 12]) { b.box('col', '#a8743a', [x, 0.25, z0 + 0.9], [0.6, 0.06, 1.1]); b.box('col', '#a8743a', [x, 0.55, z0 + 0.38], [0.6, 0.6, 0.06], [-0.35, 0, 0]);
    for (const dx of [-0.26, 0.26]) b.box('col', '#7a5030', [x + dx, 0.12, z0 + 0.9], [0.05, 0.24, 1.0]); }
  // tea table: cloth top, pedestal, foot
  b.add('col', CYL, '#f6f2ea', [TEA[0], TEA_TOP - 0.02, TEA[2]], [0.45, 0.04, 0.45]); b.add('col', CYL8, '#5a3a22', [TEA[0], (TEA_TOP - 0.04) / 2, TEA[2]], [0.05, TEA_TOP - 0.04, 0.05]);
  b.add('col', CYL, '#5a3a22', [TEA[0], 0.02, TEA[2]], [0.25, 0.04, 0.25]);
  b.add('col', SPH, '#f4f1ea', [TEA[0] - 0.1, TEA_TOP + 0.1, TEA[2] - 0.12], [0.11, 0.09, 0.11]);       // teapot
  for (const [dx, dz] of [[0.18, -0.2], [-0.2, 0.12]]) { b.add('col', CYL, '#f4f1ea', [TEA[0] + dx, TEA_TOP + 0.035, TEA[2] + dz], [0.045, 0.07, 0.045]); b.add('col', CYL, '#e8e2d6', [TEA[0] + dx, TEA_TOP + 0.005, TEA[2] + dz], [0.075, 0.01, 0.075]); }
  // lifeboats on davits outboard of the rail
  for (const x of [X_D - 12, X_D + 14]) { b.box('col', '#fbf8f0', [x, 2.5, z1 + 1.1], [3.6, 0.6, 1.1]); b.box('col', '#8a5a32', [x, 2.83, z1 + 1.1], [3.6, 0.06, 1.2]);
    for (const dx of [-1.5, 1.5]) { b.box('col', '#3a3a44', [x + dx, 1.9, z1 + 0.2], [0.1, 3.8, 0.1]); b.box('col', '#3a3a44', [x + dx, 3.75, z1 + 0.65], [0.1, 0.1, 1.0]); } }
  // funnels above the deck house
  for (const x of [X_D - 16, X_D + 4, X_D + 24]) { b.add('col', CYL, '#d89a3c', [x, 7.7, z0 - 6], [1.5, 8.6, 1.25]); b.add('col', CYL, '#1e1e24', [x, 11.4, z0 - 6], [1.54, 1.8, 1.29]); }
}
const calTex = (i: number) => card('cal' + i, 256, 320, (g, w, h) => { const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  g.fillStyle = '#fbf8f0'; g.fillRect(0, 0, w, h); g.fillStyle = '#b2271f'; g.fillRect(0, 0, w, 86); g.fillStyle = '#fbf8f0'; fit(g, MON[i % 12], w - 40, 64); g.fillText(MON[i % 12], w / 2, 46);
  g.fillStyle = INK; for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) g.fillRect(24 + c * 36, 112 + r * 40, 22, 22);
  g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(3, 3, w - 6, h - 6); });
const buoyTex = () => card('buoy', 512, 512, (g, w, h) => {
  g.clearRect(0, 0, w, h); const cx = w / 2, cy = h / 2, ro = 250, ri = 160;
  g.beginPath(); g.arc(cx, cy, ro, 0, 2 * Math.PI); g.arc(cx, cy, ri, 0, 2 * Math.PI, true); g.fillStyle = '#fbf8f0'; g.fill();
  g.fillStyle = '#c8202a'; for (const a of [0, Math.PI]) { g.beginPath(); g.arc(cx, cy, ro, a - 0.2, a + 0.2); g.arc(cx, cy, ri, a + 0.2, a - 0.2, true); g.closePath(); g.fill(); }
  g.lineWidth = 6; g.strokeStyle = INK; g.beginPath(); g.arc(cx, cy, ro - 3, 0, 7); g.stroke(); g.beginPath(); g.arc(cx, cy, ri + 3, 0, 7); g.stroke();
  const arc = (txt: string, a0: number, a1: number, top: boolean) => { g.font = `900 52px ${FONT}`; g.fillStyle = '#1f2f52'; const n = txt.length;
    for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * (i + 0.5) / n, r = (ro + ri) / 2; g.save(); g.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r); g.rotate(top ? a + Math.PI / 2 : a - Math.PI / 2); g.fillText(txt[i], 0, 0); g.restore(); } };
  arc('MISS', -Math.PI * 0.5 - 0.56, -Math.PI * 0.5 + 0.56, true);
  arc('UNSINKABLE', Math.PI * 0.5 + 1.23, Math.PI * 0.5 - 1.23, false);
});
const Deck: React.FC<{fx: Stage['fx']; tod: Tod; t: number}> = ({fx, tod, t}) => {
  const objs = useMeshes(deckStatic, 'deck'), gold = tod === 'golden', ci = Math.floor(fx.cal * 3);
  return <group>
    <Dome c={[X_D, 0, 0]} r={DECK_DOME} stops={gold ? SKY_GOLD : SKY_DAY} />
    <Ocean c={[X_D, 0, 0]} r={DECK_DOME - 2} y={DECK_SEA_Y} col={gold ? '#3a7c98' : '#2a7fa8'} flow={1.2} t={t} k="deck" />
    <Group objs={objs} />
    {fx.cup > 0 && <group position={[TEA[0] - 0.22, TEA_TOP, TEA[2] + 0.2]}><M g={CYL} m={cm('#f4f1ea')} p={[0, 0.035, 0]} s={[0.045, 0.07, 0.045]} /><M g={CYL} m={cm('#e8e2d6')} p={[0, 0.005, 0]} s={[0.075, 0.01, 0.075]} /></group>}
    <Card p={NAMETAG[0]} s={NAMETAG[1]} k={fx.tag} lines={['VIOLET JESSOP']} st={NAVY} />
    <M m={cm('#5a3a22')} p={[CAL[0][0], CAL[0][1], CAL[0][2] - 0.02]} s={[CAL[1][0] + 0.08, CAL[1][1] + 0.08, 0.02]} />
    <Q m={tm(calTex(ci), 'cal' + ci)} p={[CAL[0][0], CAL[0][1], CAL[0][2] + 0.006]} s={CAL[1]} />
    <mesh geometry={RING()} material={cm('#e8e2d6')} position={BUOY} scale={[BUOY_R / 0.42, BUOY_R / 0.42, 1]} castShadow />
    <Q m={tm(buoyTex(), 'buoy', {alpha: true})} p={[BUOY[0], BUOY[1], BUOY[2] + 0.1]} s={[BUOY_R * 2.36, BUOY_R * 2.36]} />
    {fx.suit > 0 && <group position={[fx.sx, 0, fx.sz]}><M m={cm('#8a4a2a')} p={[0, 0.22, 0]} s={[0.46, 0.36, 0.16]} /><M m={cm('#3a2a20')} p={[0, 0.43, 0]} s={[0.16, 0.05, 0.04]} /></group>}
  </group>;
};

// ================= WARD =================
function wardStatic(b: Build) {
  const {x0, x1, z1, h} = WARD, cx = (x0 + x1) / 2, L = x1 - x0;
  b.box('col', '#eef0ea', [cx, h / 2, -0.15], [L + 0.4, h + 0.2, 0.3]);
  b.box('col', '#cfe0dc', [cx, 0.45, 0.02], [L, 0.9, 0.04]); b.box('col', '#3f9a8c', [cx, 0.92, 0.03], [L, 0.05, 0.05]);
  for (const e of [x0 - 0.1, x1 + 0.1]) b.box('col', '#eef0ea', [e, h / 2, z1 / 2], [0.2, h + 0.2, z1]);
  b.box('boards', '#b8a080', [cx, -0.01, z1 / 2], [L + 0.4, 0.02, z1], undefined, [1, 1]);
  b.box('col', '#f6f6f0', [cx, h + 0.1, z1 / 2], [L + 0.4, 0.2, z1]);
  b.box('col', '#3a3a40', [cx, -0.05, z1 / 2], [L + 40, 0.04, z1 + 40]);
  for (const x of BEDS) {
    for (const dx of [-0.42, 0.42]) for (const dz of [BED_Z - 0.95, BED_Z + 0.95]) b.box('col', '#d8dce0', [x + dx, 0.3, dz], [0.05, 0.6, 0.05]);
    b.box('col', '#d8dce0', [x, 0.75, BED_Z - 0.97], [0.9, 0.5, 0.04]);
    b.box('col', '#f8f8f4', [x, 0.42, BED_Z], [0.84, 0.16, 1.9]);
    b.box('col', '#5f9ab0', [x, BED_TOP - 0.02, BED_Z + 0.25], [0.88, 0.06, 1.3]);
    b.box('col', '#ffffff', [x, BED_TOP + 0.02, BED_Z - 0.72], [0.6, 0.1, 0.36]);
    b.box('col', '#e2d6c0', [x + 0.75, 0.3, 0.32], [0.4, 0.6, 0.4]);
  }
  for (const x of [X_W - 6, X_W - 3, X_W, X_W + 3, X_W + 6]) { b.add('col', new THREE.TorusGeometry(0.3, 0.05, 8, 24), '#b8904a', [x, 2.1, 0.06], [1, 1, 1]); b.add('col', CIRC, '#a8d0e6', [x, 2.1, 0.02], [0.3, 0.3, 1]); }
  b.box('col', '#c8202a', [X_W, 2.74, 0.025], [0.16, 0.42, 0.03]);
  for (const dx of [-0.145, 0.145]) b.box('col', '#c8202a', [X_W + dx, 2.74, 0.025], [0.13, 0.16, 0.03]);
}
const Ward: React.FC = () => { const objs = useMeshes(wardStatic, 'ward');
  return <group><Dome c={[X_W, 0, 0]} r={30} stops={[[0, '#3a3a40'], [1, '#2a2a30']]} /><Group objs={objs} /></group>; };

// ================= TITLE =================
const ICONS = ['crash', 'ice', 'boom'];
const iconTex = (k: string) => card('icon:' + k, 256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#fbf3e0'; g.beginPath(); g.arc(w / 2, h / 2, 118, 0, 7); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  if (k === 'ice') { g.fillStyle = '#bfe6ee'; g.beginPath(); g.moveTo(60, 180); g.lineTo(110, 60); g.lineTo(150, 110); g.lineTo(196, 180); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#2f6fa0'; g.fillRect(40, 180, 176, 20); }
  else { const n = k === 'boom' ? 12 : 8, c = k === 'boom' ? '#f2992a' : '#c8202a'; g.fillStyle = c; g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * Math.PI * 2, r = i % 2 ? 50 : 100; g.lineTo(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r); } g.closePath(); g.fill(); g.stroke();
    if (k === 'boom') { g.fillStyle = '#ffd860'; g.beginPath(); g.arc(w / 2, h / 2, 34, 0, 7); g.fill(); } } });
const Title: React.FC<{fx: Stage['fx']; t: number}> = ({fx, t}) => {
  const floor = useMeshes((b) => { b.add('col', CIRC, '#e8c493', [X_T, 0, 0], [40, 40, 1], [-Math.PI / 2, 0, 0]);
    for (const m of MODELS) b.box('col', '#2a5f7a', [m[0], PLINTH_H / 2, m[2]], [3.2, PLINTH_H, 0.9]); }, 'title');
  const years = ['', '1911', '1912', '1916'];
  return <group>
    <Dome c={[X_T, 0, 0]} r={40} stops={WARM} />
    <Group objs={floor} />
    {fx.year > 0 && <Card p={YEAR[0]} s={YEAR[1]} k={fx.yk} lines={[years[fx.year]]} st={fx.year === 2 ? NAVY : RED} />}
    {fx.m.map((k, i) => k > 0 && <group key={i}>
      <group position={[MODELS[i][0], PLINTH_H + 0.006 - LINER.keel * MODEL_K * pop(k), MODELS[i][2]]} scale={MODEL_K * pop(k)}>
        <Ship s={{k: i === 2 ? 1 : 0, x: 0, y: 0, z: 0, ry: 0, pitch: 0, roll: 0, name: i, nk: 1, dent: 0, scrape: 0, lit: 0, smoke: 0}} t={t} model />
      </group>
      <Card p={[MODELS[i][0], 2.16, MODELS[i][2] - 0.2]} s={[3.12, 0.92]} k={k} lines={[NAMES[i]]} st={CREAM} />
      {fx.ic[i] > 0 && <Q m={tm(iconTex(ICONS[i]), 'icon:' + ICONS[i], {alpha: true})} p={[MODELS[i][0], 3.52, MODELS[i][2] - 0.2]} s={[1.45, 1.45]} sc={pop(fx.ic[i])} />}
    </group>)}
  </group>;
};

// ================= UNDER =================
const Under: React.FC<{fx: Stage['fx']; t: number}> = ({fx, t}) => {
  const floor = useMeshes((b) => { b.add('col', CIRC, '#4f9a8c', [X_U, 0, 0], [38, 38, 1], [-Math.PI / 2, 0, 0]);
    const rnd = R(33); for (let i = 0; i < 14; i++) { const a = rnd() * 7, r = 5 + rnd() * 14; b.add('col', SPH, '#3a6a6a', [X_U + Math.cos(a) * r, 0, Math.sin(a) * r - 4], [0.5 + rnd(), 0.4 + rnd() * 0.6, 0.5 + rnd()]); } }, 'under');
  const hx = X_U + fx.hull;
  return <group>
    <Dome c={[X_U, 0, 0]} r={40} stops={UNDER} />
    <Group objs={floor} />
    <group position={[hx, 0, 0]}>
      <M m={cm('#1e2a34')} p={[0, 9.2, -0.5]} s={[44, 3.6, 9]} />
      <M m={cm('#1c3542')} p={[0, 7.3, -0.5]} s={[44, 0.3, 8.2]} />
      <M m={cm('#16202a')} p={[0, 7.0 - 1.5 * fx.fin, 0]} s={[2.8, 0.6 + 3 * fx.fin, 0.3]} />
    </group>
    {Array.from({length: 4}, (_, i) => <mesh key={'r' + i} geometry={PLANE_G} material={bm('#dff8f4', 0.12)} position={[X_U - 6 + i * 4, 6, -6]} rotation={[0, 0, 0.35]} scale={[1.4, 16, 1]} />)}
    {Array.from({length: 10}, (_, i) => { const u = ((t * 0.4 + i / 10) % 1 + 1) % 1, s = BUBBLE(u);
      return <mesh key={'b' + i} geometry={SPH} material={puffMat('#e8fbff', 0.7)} position={[UV[0] + 0.3 * Math.sin(i * 2.3) + (i % 3 - 1) * 0.25, UV[1] + 1.2 + 3 * u, 0.25 + 0.2 * Math.cos(i)]} scale={s} />; })}
    {fx.stars > 0 && Array.from({length: 5}, (_, i) => { const a = t * 4 + i * 1.257; return <mesh key={'s' + i} geometry={STAR()} material={bm('#ffd84a')} position={[UV[0] + Math.cos(a) * 0.42, UV[1] + 1.62 + 0.06 * Math.sin(a * 2), 0.3 + Math.sin(a) * 0.3]} rotation={[0, 0, a]} scale={0.11} />; })}
  </group>;
};
let _STAR: THREE.BufferGeometry | null = null;
const STAR = () => { if (_STAR) return _STAR; const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, r = i % 2 ? 0.45 : 1; if (i) sh.lineTo(Math.cos(a) * r, Math.sin(a) * r); else sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); } sh.closePath(); return _STAR = new THREE.ShapeGeometry(sh); };

// ================= the set =================
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, tod}) => {
  const fx = st.fx, t = f / 30, jv = JB;
  const seaCol = fx.sky === 2 ? '#5d7f8e' : fx.sky === 1 ? '#1f5a7a' : '#2a7fa8';
  return (<>
    {/* SEA */}
    <Dome c={[0, 0, 0]} r={SEA_DOME} stops={fx.sky === 1 ? SKY_NIGHT : fx.sky === 2 ? SKY_HAZE : SKY_DAY} stars={fx.sky === 1 ? 420 : 0} />
    {fx.dawn > 0 && <Dome c={[0, 0, 0]} r={SEA_DOME - 3} stops={SKY_DAWN} op={fx.dawn} />}
    <Ocean c={[0, 0, 0]} r={SEA_R} y={0} col={seaCol} flow={fx.flow} t={t} k="sea" />
    {fx.ships.map((s, i) => <Ship key={i} s={s} t={t} />)}
    {fx.boats.map((b, i) => <Lifeboat key={i} b={b} />)}
    {fx.ice > 0 && <Iceberg fx={fx} t={t} />}
    <Mist k={fx.mist} t={t} />
    {fx.debris > 0 && <Debris t={t} />}
    <Card p={C1500[0]} s={C1500[1]} k={fx.c1500} lines={['1,500+']} st={NAVY} />
    <Spray k={fx.spray} at={[CONTACT[0], 0, CONTACT[2]]} />
    <Blast k={fx.blast} t={t} />
    {fx.mine > 0 && <Mine t={t} />}
    <Splash k={fx.splash} at={[jv[0] - 0.2 * Math.cos(0.15), 0, jv[2] + 2.0 + 0.2 * Math.sin(0.15)]} />
    {/* DECK, WARD, TITLE, UNDER */}
    <Deck fx={fx} tod={tod} t={t} />
    <Ward />
    <Title fx={fx} t={t} />
    <Under fx={fx} t={t} />
  </>);
};
export const SetAfter: React.FC<P> = () => null;
