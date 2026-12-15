// SET - "08_only_person_confirmed": no kit has a 1950s American house or outer space, so this story builds its own sets in the
// kits' language (flat toon solids with vertex colours, painted canvas textures, the ink pass, dark ink #241726, orange / teal):
//   LIVING   the 1950s living room (hero room): long teal sofa + patterned blanket, the floor-console radio (its lid dents), rug,
//            floor lamp, window onto the street, picture, side table with the report sheet. The ceiling is whole until [hole], then
//            a jagged hole with daylight and a light shaft; plaster / radio dust through particle() + puffEnv.
//   SPACE    deep blue starfield dome, the Earth's limb below with a soft atmosphere rim; the stone tumbles with a warm glow trail.
//   MUSEUM   a quiet hall: one glass case on a white plinth, the MUSEUM sign, a METEORITE label, a few framed pictures.
//   HOUSE    the small white clapboard house with its porch, lawn, autumn trees, the quiet street, the SYLACAUGA street sign,
//            neighbour houses; cards 30 NOVEMBER 1954 and AMERICA (map pin).
// The hero prop is THE STONE (one component drawn wherever stage.ts puts it): black, pitted, faceted, with a scorched rim.
// Non-graphic: the bonk is cartoon stars; the bruise is only a blue patch on the clipboard diagram.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {lookColor, lookToon, type Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {particle, puffEnv} from '../../engine/look/particles';
import type {Stage} from './stage';
import {X_L, X_S, X_M, X_H, DOME_R, SPACE_R, ROOM_L, SOFA, SOFA_L, SOFA_D, ANN_SIT, HIP, RADIO, RADIO_W, RADIO_D, RADIO_H, HOLE, HOLE_S, ROCK_R, RUG,
  LAMP_L, WIN_L, PIC, SIDE, SIDE_TOP, CLIP, SZ_CLIP, CARD_NAME, SZ_NAME, CARD_KG, SZ_KG, CARD_MET, SZ_MET, CARD_1ST, SZ_1ST, REPORT, SZ_REPORT, STAMP,
  SP, EARTH, EARTH_R, ROOM_M, PLINTH, PLINTH_H, PLINTH_W, CASE_S, SIGN_M, SZ_SIGN_M, LABEL_M, SZ_LABEL_M,
  HOUSE, HOUSE_W, HOUSE_D, HOUSE_H, RIDGE, PORCH, PTABLE, PTABLE_TOP, STREET_Z, SIGN_H, SZ_SIGN_H, CARD_CAL, SZ_CAL, CARD_USA, SZ_USA, ROOF_HIT,
  type V3} from './layout';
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
const DUST = particle('living.dust', (u) => (0.12 + 0.3 * u) * puffEnv(u));
const SNORE = particle('living.snore', (u) => 0.13 * puffEnv(u));

// ---------------- geometry builder (merged by material, vertex colours) ----------------
const BOX = new THREE.BoxGeometry(1, 1, 1), PLANE_G = new THREE.PlaneGeometry(1, 1), CYL = new THREE.CylinderGeometry(1, 1, 1, 20), SPH = new THREE.SphereGeometry(1, 18, 12),
  CONE = new THREE.ConeGeometry(1, 1, 16), CIRC = new THREE.CircleGeometry(1, 40);
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _c = new THREE.Color();
class Build {
  B: Record<string, THREE.BufferGeometry[]> = {};
  add(k: string, geo: THREE.BufferGeometry, col: string, p: V3, s: V3, r: V3 = [0, 0, 0]) {
    _m.compose(new THREE.Vector3(...p), _q.setFromEuler(_e.set(...r)), new THREE.Vector3(...s));
    const c = (geo.index ? geo.toNonIndexed() : geo.clone()); c.applyMatrix4(_m); const n = c.attributes.position.count, A = new Float32Array(n * 3); _c.copy(lookColor(col));
    for (let i = 0; i < n; i++) A.set([_c.r, _c.g, _c.b], i * 3); c.setAttribute('color', new THREE.BufferAttribute(A, 3));
    if (!c.attributes.uv) c.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    for (const a of Object.keys(c.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(a)) c.deleteAttribute(a);
    c.clearGroups();
    (this.B[k] ??= []).push(c);
  }
  box(k: string, col: string, p: V3, s: V3, r?: V3) { this.add(k, BOX, col, p, s, r); }
  cyl(k: string, col: string, p: V3, rad: number, h: number, r?: V3) { this.add(k, CYL, col, p, [rad, h, rad], r); }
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
const bm = (c: string, op = 1) => { let m = MAT.get('b' + c + op); if (!m) { m = new THREE.MeshBasicMaterial({color: c, transparent: op < 1, opacity: op, depthWrite: op >= 1}); MAT.set('b' + c + op, m); } return m; };
/** soft see-through puff (writes no depth: never fights, never counts as a solid for the probes) */
const puffMat = (c: string, op: number) => { let m = MAT.get('p' + c + op); if (!m) { m = lookToon({color: c, transparent: true, opacity: op, depthWrite: false}); MAT.set('p' + c + op, m); } return m; };
let _GLOW: THREE.Texture | null = null;
const glowTex = () => _GLOW ??= card('glow', 128, 128, (g, w, h) => { const r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,0.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); });
const addM = (c: string) => { let m = MAT.get('a' + c); if (!m) { m = new THREE.MeshBasicMaterial({color: c, map: glowTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false}); MAT.set('a' + c, m); } return m; };
/** additive glow sprite; one material per colour, so the opacity is set just before this mesh draws */
const Glow: React.FC<{p: V3; s: number; c: string; op: number; r?: V3}> = ({p, s, c, op, r = [0, 0, 0]}) => { if (op <= 0.01 || s <= 0.001) return null; const m = addM(c) as THREE.MeshBasicMaterial;
  return <mesh geometry={PLANE_G} position={p} rotation={r} scale={[s, s, 1]} renderOrder={3} onBeforeRender={() => { m.opacity = op; }} material={m} />; };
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
const gradTex = (key: string, stops: [number, string][]) => card(key, 1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); stops.forEach(([k, col]) => gr.addColorStop(k, col)); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
let _STAR: THREE.BufferGeometry | null = null;
const STARG = () => { if (_STAR) return _STAR; const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, r = i % 2 ? 0.45 : 1; if (i) sh.lineTo(Math.cos(a) * r, Math.sin(a) * r); else sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); } sh.closePath(); return _STAR = new THREE.ShapeGeometry(sh); };

// ---------------- text cards (pop on their words) ----------------
type Style = {bg: string; fg: string; edge?: string};
const RED: Style = {bg: '#c8382a', fg: '#fbf3e0'}, CREAM: Style = {bg: '#fbf3e0', fg: INK}, NAVY: Style = {bg: '#1f3a5a', fg: '#fbf3e0'}, TEAL: Style = {bg: '#2f7f7a', fg: '#fbf3e0'},
  GOLD: Style = {bg: '#f2b234', fg: INK};
const cardTex = (lines: string[], st: Style, w: number, h: number) => card(`t:${lines.join('|')}:${st.bg}:${w}x${h}`, w, h, (g) => {
  g.fillStyle = st.bg; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 34); g.fill(); g.lineWidth = 12; g.strokeStyle = st.edge ?? INK; g.stroke();
  g.fillStyle = st.fg; const n = lines.length, lh = (h - 40) / n;
  lines.forEach((l, i) => { fit(g, l, w - 90, Math.min(lh * 0.8, 230)); g.fillText(l, w / 2, 20 + lh * (i + 0.5)); });
});
/** a card standing in the world (backing board + painted face), scaled by pop; faces +z, rotated by rx / ry */
const Card: React.FC<{p: V3; s: [number, number]; k: number; lines?: string[]; st?: Style; ry?: number; rx?: number; t?: THREE.Texture; tk?: string}> = ({p, s, k, lines = [], st = CREAM, ry = 0, rx = 0, t, tk}) => {
  if (k <= 0) return null; const sc = pop(k), px = Math.round(512 * s[0] / s[1]);
  return <group position={p} rotation={[rx, ry, 0]} scale={[sc, sc, 1]}>
    <mesh geometry={BOX} material={cm('#2a2026')} position={[0, 0, -0.04]} scale={[s[0] + 0.08, s[1] + 0.08, 0.04]} />
    <Q m={t ? tm(t, tk!) : tm(cardTex(lines, st, Math.min(1600, px), 512), `t:${lines.join('|')}:${st.bg}`)} p={[0, 0, 0.01]} s={s} />
  </group>;
};

// ================= THE STONE =================
let _ROCK: THREE.BufferGeometry | null = null;
/** faceted, pitted black stone with a scorched rim (unit radius) */
const rockGeo = () => { if (_ROCK) return _ROCK;
  const g = new THREE.IcosahedronGeometry(1, 2).toNonIndexed(), P = g.attributes.position, rnd = R(23), key = (x: number, y: number, z: number) => `${x.toFixed(3)},${y.toFixed(3)},${z.toFixed(3)}`;
  const kmap = new Map<string, number>();
  for (let i = 0; i < P.count; i++) { const k = key(P.getX(i), P.getY(i), P.getZ(i)); if (!kmap.has(k)) kmap.set(k, 0.84 + rnd() * 0.24); const s = kmap.get(k)!; P.setXYZ(i, P.getX(i) * s, P.getY(i) * s, P.getZ(i) * s); }
  for (const a of Object.keys(g.attributes)) if (a !== 'position') g.deleteAttribute(a);
  g.computeVertexNormals();
  const A = new Float32Array(P.count * 3), c = new THREE.Color(), base = lookColor('#36302f'), dark = lookColor('#1a1617'), burn = lookColor('#7a4a2c');
  for (let f = 0; f < P.count; f += 3) { const r = rnd(), y = (P.getY(f) + P.getY(f + 1) + P.getY(f + 2)) / 3;
    c.copy(r < 0.22 ? dark : base).lerp(burn, y < -0.55 ? 0.6 : 0); if (r > 0.85) c.lerp(lookColor('#5a5250'), 0.6);
    for (let j = 0; j < 3; j++) A.set([c.r, c.g, c.b], (f + j) * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(A, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(P.count * 2), 2));
  return _ROCK = g; };
const Rock: React.FC<{fx: Stage['fx']}> = ({fx}) => {
  const m = useMemo(() => lookToon({vertexColors: true}, 1), []);
  if (fx.rock <= 0.001) return null;
  const s = ROCK_R * pop(fx.rock), p: V3 = [fx.rx, fx.ry, fx.rz];
  return <group>
    <mesh geometry={rockGeo()} material={m} position={p} rotation={[fx.spin * 0.7, fx.spin, fx.spin * 0.3]} scale={[s, s * 0.8, s * 0.95]} castShadow receiveShadow name="stone" />
    {fx.trail > 0 && <group>
      <Glow p={[p[0], p[1], p[2] - 0.05]} s={0.9 * fx.trail + 0.3} c="#ffb060" op={0.85 * fx.trail} />
      {[1, 2, 3, 4, 5, 6, 7].map((i) => <Glow key={i} p={[p[0] + fx.tx * i * 0.28, p[1] + fx.ty * i * 0.28, p[2] - 0.06]} s={(0.55 - i * 0.05) * (0.5 + fx.trail)} c="#ff7a2a" op={fx.trail * (1 - i / 8)} />)}
    </group>}
  </group>;
};

// ================= LIVING ROOM =================
const SKY_DAY: [number, string][] = [[0, '#3a74c4'], [0.3, '#7aa8dc'], [0.46, '#c4dcf0'], [0.5, '#eaf2f8'], [1, '#eaf2f8']];
const hx0 = HOLE[0] - HOLE_S / 2, hx1 = HOLE[0] + HOLE_S / 2, hz0 = HOLE[2] - HOLE_S / 2, hz1 = HOLE[2] + HOLE_S / 2;
function livingStatic(b: Build) {
  const {x0, x1, z1, h} = ROOM_L, cx = X_L, L = x1 - x0;
  const wall = '#ead8b2', low = '#3f8a80', floor = '#a8744a';
  b.box('col', floor, [cx, -0.06, z1 / 2], [L + 0.8, 0.12, z1 + 0.8]);                                          // floor
  b.box('col', wall, [cx, h / 2, -0.15], [L + 0.6, h + 0.3, 0.3]);                                              // back wall
  b.box('col', low, [cx, 0.42, 0.02], [L, 0.84, 0.04]); b.box('col', '#7a4a2a', [cx, 0.86, 0.045], [L, 0.06, 0.05]);   // wainscot + rail
  for (const e of [x0 - 0.15, x1 + 0.15]) { b.box('col', wall, [e, h / 2, z1 / 2], [0.3, h + 0.3, z1 + 0.6]);
    b.box('col', low, [e + (e < cx ? 0.17 : -0.17), 0.42, z1 / 2], [0.04, 0.84, z1]); }
  b.box('col', wall, [cx, h / 2, z1 + 0.15], [L + 0.6, h + 0.3, 0.3]);                                          // front wall (behind the cameras)
  b.box('col', '#7a4a2a', [cx + 2.0, 1.0, z1 - 0.03], [0.9, 2.0, 0.06]);                                        // its door
  // ceiling around the hole (the hole is patched until [hole])
  const cc = '#f2ead8', y = h + 0.1;
  b.box('col', cc, [(x0 - 0.3 + hx0) / 2, y, z1 / 2], [hx0 - x0 + 0.3, 0.2, z1 + 0.6]);
  b.box('col', cc, [(hx1 + x1 + 0.3) / 2, y, z1 / 2], [x1 + 0.3 - hx1, 0.2, z1 + 0.6]);
  b.box('col', cc, [HOLE[0], y, (hz0 - 0.3) / 2], [HOLE_S, 0.2, hz0 + 0.3]);
  b.box('col', cc, [HOLE[0], y, (hz1 + z1 + 0.3) / 2], [HOLE_S, 0.2, z1 + 0.3 - hz1]);
  b.box('col', '#c8a878', [cx, h - 0.04, 0.06], [L, 0.08, 0.12]);                                               // crown moulding
  // the sofa: base, two seat cushions, back, arms, short legs
  const [sx, , sz] = SOFA, D = SOFA_D;
  b.box('col', '#2a6f6a', [sx, 0.21, sz], [SOFA_L - 0.02, 0.26, D]);
  for (const s of [-1, 1]) b.box('col', '#2f7f7a', [sx + s * 0.48, 0.38, sz + 0.1], [0.92, 0.08, D - 0.2]);
  b.box('col', '#2f7f7a', [sx, 0.66, sz - D / 2 + 0.11], [SOFA_L - 0.4, 0.5, 0.22]);
  for (const s of [-1, 1]) { b.box('col', '#2a6f6a', [sx + s * (SOFA_L / 2 - 0.1), 0.35, sz], [0.2, 0.56, D]);
    b.cyl('col', '#3a2618', [sx + s * (SOFA_L / 2 - 0.12), 0.04, sz + 0.3], 0.03, 0.08); b.cyl('col', '#3a2618', [sx + s * (SOFA_L / 2 - 0.12), 0.04, sz - 0.3], 0.03, 0.08); }
  b.box('col', '#f2b234', [sx + 0.78, 0.6, sz - 0.12], [0.34, 0.3, 0.12], [0.2, -0.3, 0]);                      // a mustard cushion
  // the floor-console radio: wooden cabinet, cloth speaker, glowing dial, knobs, little legs
  const [rx, , rz] = RADIO, W = RADIO_W, RD = RADIO_D;
  b.box('col', '#8a5a34', [rx, 0.08 + (RADIO_H - 0.11) / 2, rz], [W, RADIO_H - 0.11, RD]);
  for (const s of [-1, 1]) for (const t of [-1, 1]) b.cyl('col', '#3a2618', [rx + s * (W / 2 - 0.06), 0.04, rz + t * (RD / 2 - 0.06)], 0.03, 0.08);
  b.box('col', '#e0cfa6', [rx, 0.42, rz + RD / 2 + 0.01], [W - 0.22, 0.44, 0.02]);
  for (let i = 0; i < 5; i++) b.box('col', '#a8865a', [rx, 0.24 + i * 0.09, rz + RD / 2 + 0.026], [W - 0.26, 0.018, 0.012]);
  b.box('col', '#6a4428', [rx, 0.76, rz + RD / 2 + 0.01], [W - 0.16, 0.16, 0.02]);
  b.box('glow', '#ffcf6a', [rx, 0.76, rz + RD / 2 + 0.028], [0.46, 0.06, 0.02]);
  for (const s of [-1, 1]) b.cyl('col', '#e8d8b8', [rx + s * 0.34, 0.76, rz + RD / 2 + 0.035], 0.04, 0.03, [Math.PI / 2, 0, 0]);
  // rug (three layers, each 8 mm proud of the last)
  b.box('col', '#b2391f', [RUG[0], 0.008, RUG[2]], [2.8, 0.012, 1.8]);
  b.box('col', '#e8c878', [RUG[0], 0.016, RUG[2]], [2.4, 0.012, 1.4]);
  b.box('col', '#b2391f', [RUG[0], 0.024, RUG[2]], [1.9, 0.012, 0.9]);
  // floor lamp: base, pole, shade, warm bulb
  const [lx, , lz] = LAMP_L;
  b.cyl('col', '#3a2618', [lx, 0.02, lz], 0.18, 0.04); b.cyl('gloss', '#c8a050', [lx, 0.8, lz], 0.02, 1.56);
  b.add('col', CONE, '#f4e2b8', [lx, 1.6, lz], [0.28, 0.32, 0.28]); b.box('glow', '#ffe0a0', [lx, 1.43, lz], [0.2, 0.02, 0.2]);
  // window onto the street (frame + mullions; the view is a painted plane)
  const [wx, wy] = WIN_L;
  for (const [dx, dy, sx_, sy_] of [[0, 0.55, 1.32, 0.1], [0, -0.55, 1.4, 0.12], [-0.62, 0, 0.08, 1.1], [0.62, 0, 0.08, 1.1]]) b.box('col', '#f0e6d0', [wx + dx, wy + dy, 0.04], [sx_, sy_, 0.06]);
  b.box('col', '#f0e6d0', [wx, wy, 0.06], [0.05, 1.0, 0.03]); b.box('col', '#f0e6d0', [wx, wy, 0.06], [1.2, 0.05, 0.03]);
  b.box('col', '#c8382a', [wx - 0.85, wy - 0.05, 0.05], [0.22, 1.3, 0.04]); b.box('col', '#c8382a', [wx + 0.85, wy - 0.05, 0.05], [0.22, 1.3, 0.04]);   // curtains
  // picture over the sofa
  b.box('col', '#7a4a2a', [PIC[0], PIC[1], 0.02], [1.08, 0.68, 0.03]);
  // side table (the report sheet lies on it)
  const [tx, , tz] = SIDE;
  b.cyl('col', '#8a5a34', [tx, SIDE_TOP - 0.02, tz], 0.34, 0.04); b.cyl('col', '#6a4428', [tx, (SIDE_TOP - 0.04) / 2, tz], 0.04, SIDE_TOP - 0.04); b.cyl('col', '#6a4428', [tx, 0.02, tz], 0.2, 0.04);
  // a plant by the window, a small shelf with books
  b.cyl('col', '#c2643a', [cx - 3.8, 0.2, 0.5], 0.18, 0.4); b.add('col', SPH, '#4f8a4a', [cx - 3.8, 0.7, 0.5], [0.32, 0.42, 0.32]);
  b.box('col', '#7a4a2a', [cx + 2.9, 1.6, 0.15], [1.1, 0.05, 0.3]);
  for (let i = 0; i < 6; i++) b.box('col', ['#c2643a', '#3f8a80', '#e8d8b8', '#5b7fb5'][i % 4], [cx + 2.5 + i * 0.15, 1.74, 0.15], [0.11, 0.24 - (i % 3) * 0.03, 0.2]);
}
const winTex = () => card('win', 300, 250, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8ab8e6'); gr.addColorStop(0.6, '#d8e8f4'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#8fae5a'; g.fillRect(0, h * 0.72, w, h); g.fillStyle = '#7a7a80'; g.fillRect(0, h * 0.82, w, h * 0.08);
  for (const [x, r, c] of [[50, 40, '#e0782e'], [240, 48, '#c8382a'], [150, 30, '#f2b234']] as [number, number, string][]) { g.fillStyle = '#5a3a26'; g.fillRect(x - 5, h * 0.5, 10, h * 0.25); g.fillStyle = c; g.beginPath(); g.arc(x, h * 0.45, r, 0, 7); g.fill(); } });
const picTex = () => card('pic', 320, 200, (g, w, h) => { g.fillStyle = '#f4dcae'; g.fillRect(0, 0, w, h); g.fillStyle = '#e0782e'; g.beginPath(); g.arc(w * 0.7, h * 0.35, 28, 0, 7); g.fill();
  g.fillStyle = '#3f8a80'; g.beginPath(); g.moveTo(0, h); g.lineTo(w * 0.35, h * 0.4); g.lineTo(w * 0.6, h); g.fill(); g.fillStyle = '#2f6f73'; g.beginPath(); g.moveTo(w * 0.4, h); g.lineTo(w * 0.75, h * 0.5); g.lineTo(w, h); g.fill(); });
const blanketTex = () => card('blanket', 256, 256, (g, w, h) => { g.fillStyle = '#e8d8b8'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? 'rgba(208,83,47,0.75)' : 'rgba(47,111,115,0.6)'; g.fillRect(i * 32, 0, 14, h); g.fillRect(0, i * 32, w, 14); } }, true);
const zTex = () => card('z', 128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#1f3a5a'; g.font = `900 110px ${FONT}`; g.fillText('Z', w / 2, h / 2 + 6); });
const clipTex = () => card('clip', 420, 560, (g, w, h) => { g.fillStyle = '#fbf8f0'; g.fillRect(0, 0, w, h); g.strokeStyle = INK; g.lineWidth = 10;
  g.fillStyle = '#f4dcc8'; g.beginPath(); g.arc(w / 2, 90, 48, 0, 7); g.fill(); g.stroke();                       // a simple body outline: head, torso, legs
  g.beginPath(); g.roundRect(w / 2 - 80, 150, 160, 220, 46); g.fill(); g.stroke();
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(w / 2 + s * 78, 175); g.lineTo(w / 2 + s * 130, 330); g.stroke(); g.beginPath(); g.moveTo(w / 2 + s * 40, 365); g.lineTo(w / 2 + s * 52, 520); g.stroke(); }
  g.lineWidth = 4; g.strokeStyle = 'rgba(36,23,38,0.4)'; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(30, 470 + i * 26); g.lineTo(130, 470 + i * 26); g.stroke(); } });
const patchTex = () => card('patch', 128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); const r = g.createRadialGradient(w / 2, h / 2, 6, w / 2, h / 2, 60);
  r.addColorStop(0, 'rgba(40,52,150,1)'); r.addColorStop(0.7, 'rgba(70,90,190,0.95)'); r.addColorStop(1, 'rgba(70,90,190,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); });
const reportTex = () => card('report', 500, 660, (g, w, h) => { g.fillStyle = '#fbf8f0'; g.fillRect(0, 0, w, h); g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(4, 4, w - 8, h - 8);
  g.fillStyle = INK; fit(g, 'REPORT', w - 80, 64); g.fillText('REPORT', w / 2, 60); g.fillRect(40, 100, w - 80, 6);
  // a drawing of the stone
  g.fillStyle = '#3a3436'; g.beginPath(); const rnd = R(9); for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI * 2, r = 70 + rnd() * 22; g.lineTo(w / 2 + Math.cos(a) * r * 1.2, 230 + Math.sin(a) * r * 0.85); } g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#1a1617'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(w / 2 - 50 + rnd() * 100, 205 + rnd() * 50, 7 + rnd() * 6, 0, 7); g.fill(); }
  g.fillStyle = INK; fit(g, 'ANN HODGES', w - 80, 58); g.fillText('ANN HODGES', w / 2, 380);
  g.lineWidth = 5; g.strokeStyle = 'rgba(36,23,38,0.35)'; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(50, 440 + i * 36); g.lineTo(w - 50 - (i % 2) * 90, 440 + i * 36); g.stroke(); } });
const proofTex = () => card('proof', 360, 160, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#d0202a'; g.lineWidth = 12; g.beginPath(); g.roundRect(10, 10, w - 20, h - 20, 18); g.stroke();
  g.fillStyle = '#d0202a'; fit(g, 'PROOF', w - 60, 110); g.fillText('PROOF', w / 2, h / 2 + 4); });
/** plaster / radio dust: a one-shot burst (life u = 0..1), each puff through the particles registry */
const Burst: React.FC<{u: number; c: V3; n: number; spread: number; down: number; seed: number; col: string}> = ({u, c, n, spread, down, seed, col}) => {
  const ps = useMemo(() => { const rnd = R(seed); return Array.from({length: n}, () => [rnd() * 2 - 1, rnd() * 2 - 1, 0.6 + rnd() * 0.6, rnd() * 0.25]); }, [n, seed]);
  if (u <= 0 || u >= 1) return null;
  return <group>{ps.map(([dx, dz, sp, d0], i) => { const v = cl((u - d0) / (1 - d0)), s = DUST(v) * sp;
    return <mesh key={i} geometry={SPH} material={puffMat(col, 0.7)} position={[c[0] + dx * spread * v, c[1] - down * v * sp, c[2] + dz * spread * v]} scale={s} />; })}</group>;
};
const Living: React.FC<{fx: Stage['fx']; t: number; f: number}> = ({fx, t}) => {
  const objs = useMeshes(livingStatic, 'living'), h = ROOM_L.h;
  const shaftM = useMemo(() => new THREE.MeshBasicMaterial({color: '#fff2cc', transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide}), []);
  const lapP: V3 = [ANN_SIT[0] + 0.02, 0.56, ANN_SIT[2] + 0.3], fold: V3 = [SOFA[0] + 0.78, 0.47, SOFA[2] + 0.12], bk = fx.blanket;
  const bp: V3 = [fold[0] + (lapP[0] - fold[0]) * bk, fold[1] + (lapP[1] - fold[1]) * bk, fold[2] + (lapP[2] - fold[2]) * bk];
  const head: V3 = [ANN_SIT[0] + 0.05, 1.02, ANN_SIT[2] + 0.1];
  return <group>
    <Dome c={[X_L, 0, 0]} r={40} k="living" paint={() => gradTex('sky-day', SKY_DAY)} />
    <Group objs={objs} />
    <Q m={tm(winTex(), 'win')} p={[WIN_L[0], WIN_L[1], 0.03]} s={[1.2, 1.0]} />
    <Q m={tm(picTex(), 'pic')} p={[PIC[0], PIC[1], 0.04]} s={[1.0, 0.6]} />
    {/* the ceiling: a patch over the hole until it bursts; then jagged broken edges and the daylight shaft */}
    {fx.hole < 0.5 && <M m={cm('#f2ead8')} p={[HOLE[0], h - 0.012, HOLE[2]]} s={[HOLE_S + 0.1, 0.006, HOLE_S + 0.1]} />}
    {fx.hole >= 0.5 && <group>
      {[[-1, 0], [1, 0], [0, -1], [0, 1]].map(([a, c], i) => <M key={i} m={cm('#d8c8a8')} p={[HOLE[0] + a * (HOLE_S / 2 - 0.02), h - 0.03, HOLE[2] + c * (HOLE_S / 2 - 0.02)]}
        s={[a ? 0.08 : HOLE_S * 0.7, 0.05, c ? 0.08 : HOLE_S * 0.7]} r={[0.3 * c, 0.4 * (i + 1), 0.3 * a]} />)}
      <mesh geometry={CYL} material={shaftM} position={[HOLE[0] - 0.1, h / 2, HOLE[2] + 0.1]} scale={[HOLE_S * 0.42 * fx.shaft, h, HOLE_S * 0.42 * fx.shaft]} rotation={[0.04, 0, 0.04]} renderOrder={4} />
      <Glow p={[HOLE[0], h - 0.05, HOLE[2]]} s={1.4 * fx.shaft} c="#fff4d8" op={0.6 * fx.shaft} r={[Math.PI / 2, 0, 0]} />
      <Glow p={[HOLE[0] - 0.2, 0.03, HOLE[2] + 0.3]} s={1.0 * fx.shaft} c="#ffe6b0" op={0.35 * fx.shaft} r={[-Math.PI / 2, 0, 0]} />
    </group>}
    <Burst u={fx.dust} c={[HOLE[0], h - 0.1, HOLE[2]]} n={14} spread={0.7} down={0.9} seed={3} col="#f4ecdc" />
    {/* the radio lid (dented after the hit) */}
    <M m={cm('#7a4a2a')} p={[RADIO[0], RADIO_H - 0.015, RADIO[2]]} s={[RADIO_W + 0.04, 0.03, RADIO_D + 0.04]} r={[0, 0, 0.05 * fx.dent]} />
    {fx.dent > 0 && <group>
      <mesh geometry={CIRC} material={bm('#1e1414')} position={[RADIO[0] - 0.1, RADIO_H + 0.012, RADIO[2] + 0.02]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.17 * fx.dent, 0.13 * fx.dent, 1]} />
      {[0, 1, 2, 3, 4].map((i) => <M key={i} m={cm('#a8784e')} p={[RADIO[0] - 0.1 + 0.16 * Math.cos(i * 1.3), RADIO_H + 0.03, RADIO[2] + 0.02 + 0.11 * Math.sin(i * 1.3)]} s={[0.07 * fx.dent, 0.02, 0.025]} r={[0.3, i * 1.3, 0.5]} />)}
    </group>}
    <Burst u={fx.dustR} c={[RADIO[0] - 0.1, RADIO_H + 0.12, RADIO[2] + 0.05]} n={10} spread={0.45} down={-0.3} seed={8} col="#e8dcc4" />
    {/* the patterned blanket: folded on the sofa arm (0) -> over her lap (1) */}
    <M m={tm(blanketTex(), 'blanket')} p={bp} s={[0.5 + 0.3 * bk, 0.09, 0.46 + 0.16 * bk]} />
    {bk > 0.05 && <M m={tm(blanketTex(), 'blanket')} p={[bp[0], bp[1] - 0.18 * bk, bp[2] + 0.31 + 0.02 * bk]} s={[0.5 + 0.32 * bk, 0.36 * bk, 0.03]} />}
    {/* snore Zs drifting up from her head (recycled, registered) */}
    {fx.snore > 0 && [0, 1, 2].map((i) => { const u = ((t * 0.45 + i / 3) % 1 + 1) % 1, s = SNORE(u) * fx.snore;
      return <Q key={i} m={tm(zTex(), 'z', {alpha: true})} p={[head[0] + 0.2 + 0.35 * u, head[1] + 0.12 + 0.45 * u, head[2] + 0.1]} s={[1, 1]} sc={s} />; })}
    {/* bonk stars round her side */}
    {fx.stars > 0 && [0, 1, 2, 3].map((i) => { const a = i / 4 * Math.PI * 2 + t * 4;
      return <mesh key={i} geometry={STARG()} material={bm('#ffd23a')} position={[HIP[0] + 0.26 * Math.cos(a), HIP[1] + 0.3 + 0.06 * Math.sin(a * 2), HIP[2] + 0.2 + 0.12 * Math.sin(a)]} scale={0.075 * pop(fx.stars)} rotation={[0, 0, t * 3]} />; })}
    {/* ice pack at her side */}
    {fx.ice > 0 && <M g={SPH} m={cm('#a8d8f0', 1)} p={[HIP[0] + 0.04, HIP[1] - 0.02, HIP[2] + 0.12]} s={[0.1, 0.07, 0.06]} />}
    {/* the doctor's clipboard with the body diagram; the blue patch blooms on its hip */}
    {fx.clip > 0 && <group position={CLIP}>
      <M m={cm('#8a5a34')} p={[0, 0, -0.012]} s={[SZ_CLIP[0] + 0.05, SZ_CLIP[1] + 0.06, 0.014]} />
      <Q m={tm(clipTex(), 'clip')} p={[0, -0.01, 0.002]} s={[SZ_CLIP[0] - 0.02, SZ_CLIP[1] - 0.04]} />
      <M m={cm('#b8c2c8', 1)} p={[0, SZ_CLIP[1] / 2 + 0.005, 0.006]} s={[0.12, 0.04, 0.012]} />
      {fx.bruise > 0.01 && <Q m={tm(patchTex(), 'patch', {alpha: true})} p={[0.05, -0.07, 0.012]} s={[0.12, 0.12]} sc={0.2 + 0.8 * fx.bruise} />}
    </group>}
    {/* the report sheet on the side table; the stamp thumps down; PROOF */}
    <Q m={tm(reportTex(), 'report')} p={REPORT} s={SZ_REPORT} r={[-Math.PI / 2, 0, 0]} />
    {fx.proof > 0 && <Q m={tm(proofTex(), 'proof', {alpha: true})} p={STAMP} s={[0.2, 0.09]} r={[-Math.PI / 2, 0, -0.12]} sc={pop(fx.proof)} />}
    {/* the stamp swings in from the right, thumps down and swings back out (it never hangs over the middle of the sheet) */}
    {fx.stampY < 0.999 && <group position={[STAMP[0] + 0.45 * fx.stampY, STAMP[1] + 0.012 + 0.25 * fx.stampY, STAMP[2]]} rotation={[0, -0.12, 0]}>
      <M m={cm('#c8382a')} p={[0, 0.02, 0]} s={[0.2, 0.03, 0.1]} />
      <M m={cm('#7a4a2a')} p={[0, 0.06, 0]} s={[0.18, 0.05, 0.08]} />
      <M g={CYL} m={cm('#8a5a34')} p={[0, 0.14, 0]} s={[0.025, 0.12, 0.025]} />
      <M g={SPH} m={cm('#8a5a34')} p={[0, 0.22, 0]} s={0.05} />
    </group>}
    <Card p={CARD_NAME} s={SZ_NAME} k={fx.name} lines={['ANN HODGES']} st={TEAL} />
    <Card p={CARD_KG} s={SZ_KG} k={fx.kg} lines={['4 KG']} st={RED} />
    <Card p={CARD_MET} s={SZ_MET} k={fx.met} lines={['METEORITE']} st={NAVY} />
    <Card p={CARD_1ST} s={SZ_1ST} k={fx.first} lines={['1ST']} st={GOLD} />
    {fx.first > 0 && <Glow p={[CARD_1ST[0], CARD_1ST[1], CARD_1ST[2] - 0.1]} s={1.6} c="#ffd27a" op={0.5 * fx.first} />}
  </group>;
};

// ================= SPACE =================
const spaceTex = () => card('space', 2048, 1024, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#05081a'); gr.addColorStop(0.5, '#0c1640'); gr.addColorStop(1, '#14204e'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const rnd = R(31);
  for (let i = 0; i < 3; i++) { const x = rnd() * w, y = h * (0.2 + rnd() * 0.5), r = g.createRadialGradient(x, y, 0, x, y, 260); r.addColorStop(0, i % 2 ? 'rgba(90,60,150,0.35)' : 'rgba(40,110,150,0.3)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); }
  for (let i = 0; i < 1400; i++) { const x = rnd() * w, y = rnd() * h, s = rnd(); g.fillStyle = `rgba(255,${230 + Math.round(rnd() * 25)},${200 + Math.round(rnd() * 55)},${0.4 + s * 0.6})`; g.beginPath(); g.arc(x, y, s < 0.92 ? 1.2 + s : 3.2, 0, 7); g.fill(); }
});
const earthTex = () => card('earth', 1024, 512, (g, w, h) => {
  g.fillStyle = '#2f78b8'; g.fillRect(0, 0, w, h); const rnd = R(17);
  const blob = (cx: number, cy: number, rx: number, ry: number, col: string) => { g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath();
    for (let i = 0; i <= 18; i++) { const a = i / 18 * Math.PI * 2, k = 0.75 + rnd() * 0.45; g.lineTo(cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k); } g.closePath(); g.fill(); g.stroke(); };
  for (let i = 0; i < 14; i++) blob(rnd() * w, 30 + rnd() * h * 0.5, 50 + rnd() * 90, 25 + rnd() * 45, rnd() < 0.5 ? '#7ab060' : '#d8c890');
  g.fillStyle = 'rgba(255,255,255,0.8)'; for (let i = 0; i < 40; i++) { g.beginPath(); g.ellipse(rnd() * w, rnd() * h * 0.6, 30 + rnd() * 70, 6 + rnd() * 8, 0, 0, 7); g.fill(); }
});
const Space: React.FC = () => {
  const earthM = useMemo(() => new THREE.MeshBasicMaterial({map: earthTex(), fog: false}), []);
  const atmoM = useMemo(() => new THREE.MeshBasicMaterial({color: '#7ec8ff', transparent: true, opacity: 0.4, side: THREE.BackSide, depthWrite: false, blending: THREE.AdditiveBlending, fog: false}), []);
  return <group>
    <Dome c={[X_S, SP[1], 0]} r={SPACE_R} k="space" paint={spaceTex} />
    <mesh geometry={SPH} material={earthM} position={EARTH} scale={EARTH_R} rotation={[0.3, 0.8, 0]} />
    <mesh geometry={SPH} material={atmoM} position={EARTH} scale={EARTH_R * 1.04} />
    <mesh geometry={SPH} material={cm('#c8c4bc')} position={[X_S - 22, SP[1] + 14, -40]} scale={2.2} />
    <pointLight position={[X_S + 5, SP[1] + 6, 6]} intensity={40} distance={40} decay={1.2} color={'#dbe6ff'} />
    <pointLight position={[X_S - 3, SP[1] + 1, 3]} intensity={10} distance={14} decay={1.2} color={'#ffb070'} />
  </group>;
};

// ================= MUSEUM =================
function museumStatic(b: Build) {
  const {x0, x1, z1, h} = ROOM_M, cx = X_M, L = x1 - x0, wall = '#c8d6d2', low = '#4f6a72';
  b.box('col', '#7a5a40', [cx, -0.06, z1 / 2], [L + 0.8, 0.12, z1 + 0.8]);
  b.box('col', wall, [cx, h / 2, -0.15], [L + 0.6, h + 0.3, 0.3]);
  b.box('col', low, [cx, 0.3, 0.02], [L, 0.6, 0.04]);
  for (const e of [x0 - 0.15, x1 + 0.15]) { b.box('col', wall, [e, h / 2, z1 / 2], [0.3, h + 0.3, z1 + 0.6]); b.box('col', low, [e + (e < cx ? 0.17 : -0.17), 0.3, z1 / 2], [0.04, 0.6, z1]); }
  b.box('col', wall, [cx, h / 2, z1 + 0.15], [L + 0.6, h + 0.3, 0.3]);
  b.box('col', '#f4f2ec', [cx, h + 0.1, z1 / 2], [L + 0.6, 0.2, z1 + 0.6]);
  // the white plinth + a wooden base slab for the case
  b.box('col', '#f4f2ec', [PLINTH[0], PLINTH_H / 2, PLINTH[2]], [PLINTH_W, PLINTH_H, PLINTH_W]);
  b.box('col', '#3a3a40', [PLINTH[0], 0.03, PLINTH[2]], [PLINTH_W + 0.06, 0.06, PLINTH_W + 0.06]);
  b.box('col', '#6a4428', [PLINTH[0], PLINTH_H + 0.015, PLINTH[2]], [CASE_S + 0.04, 0.03, CASE_S + 0.04]);
  // brass edges of the glass case
  const c0 = PLINTH_H + 0.03, hs = CASE_S / 2, e = 0.012, [px, , pz] = PLINTH;
  for (const s of [-1, 1]) for (const t of [-1, 1]) b.box('gloss', '#c8a050', [px + s * hs, c0 + hs, pz + t * hs], [e, CASE_S, e]);
  for (const s of [-1, 1]) for (const yy of [c0, c0 + CASE_S]) { b.box('gloss', '#c8a050', [px, yy, pz + s * hs], [CASE_S, e, e]); b.box('gloss', '#c8a050', [px + s * hs, yy, pz], [e, e, CASE_S]); }
  // the MUSEUM sign board, framed pictures, side plinths with vases, a bench
  b.box('col', '#1f3a5a', [SIGN_M[0], SIGN_M[1], 0.02], [SZ_SIGN_M[0] + 0.1, SZ_SIGN_M[1] + 0.1, 0.03]);
  for (const [x, c] of [[-3.0, '#c2643a'], [3.0, '#3f8a80']] as [number, string][]) { b.box('col', '#7a4a2a', [cx + x, 1.7, 0.02], [1.0, 0.8, 0.03]); b.box('col', c, [cx + x, 1.7, 0.04], [0.8, 0.6, 0.02]);
    b.box('col', '#f4f2ec', [cx + x, 0.45, 0.6], [0.5, 0.9, 0.5]); b.cyl('col', x < 0 ? '#3f8a80' : '#c2643a', [cx + x, 1.05, 0.6], 0.12, 0.3); }
  b.box('col', '#6a4428', [cx - 2.6, 0.42, 5.0], [1.6, 0.06, 0.45]); for (const s of [-1, 1]) b.box('col', '#3a2618', [cx - 2.6 + s * 0.7, 0.2, 5.0], [0.06, 0.4, 0.4]);
}
const Museum: React.FC<{fx: Stage['fx']}> = ({fx}) => {
  const objs = useMeshes(museumStatic, 'museum');
  const glassM = useMemo(() => new THREE.MeshBasicMaterial({color: '#d8f0f4', transparent: true, opacity: 0.14, depthWrite: false}), []);
  const signT = useMemo(() => card('msign', 960, 240, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#fbf3e0'; fit(g, 'MUSEUM', w - 80, 170); g.fillText('MUSEUM', w / 2, h / 2 + 6); }), []);
  return <group>
    <Group objs={objs} />
    <mesh geometry={BOX} material={glassM} position={[PLINTH[0], PLINTH_H + 0.03 + CASE_S / 2, PLINTH[2]]} scale={CASE_S} renderOrder={5} />
    <Q m={tm(signT, 'msign', {alpha: true, basic: true})} p={[SIGN_M[0], SIGN_M[1], 0.045]} s={SZ_SIGN_M} />
    <Glow p={[SIGN_M[0], SIGN_M[1], 0.06]} s={3.0} c="#ffd27a" op={0.35 * fx.msign} />
    <Glow p={[PLINTH[0], PLINTH_H + 0.4, PLINTH[2] + 0.1]} s={1.4} c="#ffe0a8" op={0.3} />
    <Card p={LABEL_M} s={SZ_LABEL_M} k={1} lines={['METEORITE']} st={CREAM} />
  </group>;
};

// ================= HOUSE + street =================
const SKY_AUTUMN: [number, string][] = [[0, '#4a86cc'], [0.3, '#86b2e0'], [0.45, '#cfe2f2'], [0.5, '#f0ece0'], [1, '#f0ece0']];
const grassTex = () => { const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(5); g.fillStyle = '#9ab860'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 300; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(120,150,70,0.4)' : 'rgba(200,170,80,0.35)'; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 6 + rnd() * 14, 3 + rnd() * 5, rnd() * 3, 0, 7); g.fill(); }
  return tex(c, true); };
const Lawn: React.FC = () => { const m = useMemo(() => { const t = grassTex(); t.repeat.set(30, 30); return lookToon({map: t, color: '#ffffff'}); }, []);
  return <mesh geometry={CIRC} material={m} position={[X_H, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[DOME_R - 1, DOME_R - 1, 1]} receiveShadow />; };
/** a gable house body + roof (ridge along x), front at +z (or -z when flip) */
function gableHouse(b: Build, x: number, z: number, W: number, D: number, H: number, rise: number, body: string, roof: string, flip = false) {
  b.box('col', '#9a8a7a', [x, 0.15, z], [W + 0.1, 0.3, D + 0.1]);
  b.box('col', body, [x, H / 2, z], [W, H, D]);
  const sh = new THREE.Shape(); sh.moveTo(-D / 2, 0); sh.lineTo(D / 2, 0); sh.lineTo(0, rise); sh.closePath();
  const gab = new THREE.ExtrudeGeometry(sh, {depth: W, bevelEnabled: false});
  b.add('col', gab, body, [x + W / 2, H, z], [1, 1, 1], [0, -Math.PI / 2, 0]);
  const a = Math.atan2(rise, D / 2), len = Math.hypot(D / 2, rise) + 0.45, off = 0.07;
  for (const s of [-1, 1]) { const mx = s * (D / 4), my = rise / 2, ox = -0.2 * Math.cos(a) * -s, oy = -0.2 * Math.sin(a);
    b.box('col', roof, [x, H + my + off * Math.cos(a) + oy, z + mx + s * off * Math.sin(a) + ox * -1], [W + 0.5, 0.12, len], [s * a, 0, 0]); }
  b.box('col', roof, [x, H + rise + 0.05, z], [W + 0.5, 0.12, 0.2]);
  void flip;
}
function houseStatic(b: Build) {
  const [hx, , hz] = HOUSE, fz = hz + HOUSE_D / 2;
  // ground pieces: street, centre dashes, sidewalk, path to the porch
  b.box('col', '#5a5a62', [X_H, 0.008, STREET_Z], [200, 0.016, 5]);
  for (let x = -96; x < 96; x += 4) b.box('col', '#f2d06a', [X_H + x, 0.02, STREET_Z], [1.8, 0.012, 0.14]);
  b.box('col', '#d8d2c4', [X_H, 0.02, 8.2], [200, 0.04, 1.6]);
  b.box('col', '#cfc6b4', [hx, 0.014, (PORCH.z1 + 7.4) / 2], [1.2, 0.028, 7.4 - PORCH.z1]);
  // the house: body, clapboard lines, roof, chimney
  gableHouse(b, hx, hz, HOUSE_W, HOUSE_D, HOUSE_H, RIDGE - HOUSE_H, '#f4f0e6', '#7a3a2a');
  for (let y = 0.45; y < HOUSE_H; y += 0.3) { b.box('col', '#ddd6c8', [hx, y, fz + 0.008], [HOUSE_W, 0.025, 0.016]); b.box('col', '#ddd6c8', [hx, y, hz - HOUSE_D / 2 - 0.008], [HOUSE_W, 0.025, 0.016]);
    for (const s of [-1, 1]) b.box('col', '#ddd6c8', [hx + s * (HOUSE_W / 2 + 0.008), y, hz], [0.016, 0.025, HOUSE_D]); }
  b.box('col', '#a8443a', [hx - 2.0, RIDGE - 0.2, hz - 1.2], [0.5, 1.8, 0.5]); b.box('col', '#5a3a2a', [hx - 2.0, RIDGE + 0.72, hz - 1.2], [0.6, 0.08, 0.6]);
  // door, windows with shutters (front and sides)
  b.box('col', '#2f7f7a', [hx, 1.0, fz + 0.03], [0.95, 2.0, 0.06]); b.add('gloss', SPH, '#d8b040', [hx + 0.34, 1.0, fz + 0.075], [0.04, 0.04, 0.04]);
  b.box('col', '#f0e6d0', [hx, 2.06, fz + 0.035], [1.15, 0.12, 0.07]);
  for (const s of [-1, 1]) { const wx = hx + s * 2.0;
    b.box('col', '#ffffff', [wx, 1.45, fz + 0.03], [1.2, 1.1, 0.06]); b.box('col', '#5a7a9a', [wx, 1.45, fz + 0.05], [1.0, 0.9, 0.04]);
    b.box('col', '#ffffff', [wx, 1.45, fz + 0.08], [0.05, 0.9, 0.02]); b.box('col', '#ffffff', [wx, 1.45, fz + 0.08], [1.0, 0.05, 0.02]);
    for (const t of [-1, 1]) b.box('col', '#2f5a4a', [wx + t * 0.75, 1.45, fz + 0.03], [0.26, 1.15, 0.04]);
    for (const zz of [-1.4, 1.2]) { b.box('col', '#ffffff', [hx + s * (HOUSE_W / 2 + 0.03), 1.45, hz + zz], [0.06, 1.0, 1.0]); b.box('col', '#5a7a9a', [hx + s * (HOUSE_W / 2 + 0.05), 1.45, hz + zz], [0.04, 0.8, 0.8]); } }
  // the porch: deck, two front posts, roof, a rocking chair, the little table
  b.box('col', '#a89a88', [hx, 0.01, (PORCH.z0 + PORCH.z1) / 2], [PORCH.x1 - PORCH.x0, 0.02, PORCH.z1 - PORCH.z0]);
  for (const x of [PORCH.x0 + 0.1, PORCH.x1 - 0.1]) b.cyl('col', '#ffffff', [x, PORCH.h / 2, PORCH.z1 - 0.09], 0.08, PORCH.h);
  b.box('col', '#f4f0e6', [hx, PORCH.h + 0.08, (PORCH.z0 + PORCH.z1) / 2 + 0.1], [PORCH.x1 - PORCH.x0 + 0.2, 0.16, PORCH.z1 - PORCH.z0 + 0.2]);
  b.box('col', '#7a3a2a', [hx, PORCH.h + 0.2, (PORCH.z0 + PORCH.z1) / 2 + 0.1], [PORCH.x1 - PORCH.x0 + 0.3, 0.08, PORCH.z1 - PORCH.z0 + 0.3]);
  b.box('col', '#8a5a34', [hx - 2.55, 0.45, PORCH.z0 + 0.5], [0.5, 0.06, 0.45]); b.box('col', '#8a5a34', [hx - 2.55, 0.8, PORCH.z0 + 0.3], [0.5, 0.65, 0.05]);
  const [tx, , tz] = PTABLE;
  b.cyl('col', '#f0e6d0', [tx, PTABLE_TOP - 0.02, tz], 0.3, 0.04); b.cyl('col', '#6a4428', [tx, (PTABLE_TOP - 0.04) / 2, tz], 0.035, PTABLE_TOP - 0.04); b.cyl('col', '#6a4428', [tx, 0.035, tz], 0.18, 0.03);
  // street sign, mailbox, lamp posts
  b.cyl('col', '#8a9098', [SIGN_H[0], 1.25, SIGN_H[2]], 0.05, 2.5);
  b.box('col', '#2f7a4a', [SIGN_H[0], 2.25, SIGN_H[2]], [SZ_SIGN_H[0], SZ_SIGN_H[1], 0.05]);
  b.cyl('col', '#6a4428', [hx - 4.5, 0.5, 7.2], 0.04, 1.0); b.box('col', '#3f5a8a', [hx - 4.5, 1.08, 7.2], [0.22, 0.2, 0.42]);   // mailbox, clear of the porch cameras
  for (const x of [-10, 10, 30, -30]) { b.cyl('col', '#3a3a40', [X_H + x, 1.9, 9.15], 0.06, 3.8); b.add('col', SPH, '#fff2cc', [X_H + x, 3.9, 9.15], [0.2, 0.2, 0.2]); }
  // picket fences at the sides (never between the cameras and the porch)
  for (const s of [-1, 1]) for (let x = 6; x < 13; x += 0.25) b.box('col', '#f4f0e6', [hx + s * x, 0.4, 7.25], [0.08, 0.8, 0.03]);
  for (const s of [-1, 1]) b.box('col', '#f4f0e6', [hx + s * 9.5, 0.55, 7.23], [7, 0.06, 0.02]);
  // autumn trees
  const rnd = R(12), cols = ['#e0782e', '#c8382a', '#f2b234', '#d0532f'];
  for (const [x, z, k] of [[-6.6, -1.8, 1.0], [7.0, -1.2, 1.1], [-5.2, -6.5, 1.2], [4.2, -7.2, 1.0], [-12, 3, 1.2], [12.5, 2.5, 1.1], [-9.5, -11, 1.3], [10.5, -12, 1.2],
    [-18, 18, 1.2], [16, 19, 1.1], [-25, -4, 1.3], [24, -6, 1.2]] as [number, number, number][]) {
    b.cyl('col', '#5a3a26', [X_H + x, 1.1 * k, z], 0.16 * k, 2.2 * k);
    for (let i = 0; i < 3; i++) b.add('col', SPH, cols[Math.floor(rnd() * 4)], [X_H + x + (rnd() - 0.5) * 1.0 * k, (2.6 + rnd() * 0.9) * k, z + (rnd() - 0.5) * 1.0 * k], [1.1 * k, 0.95 * k, 1.1 * k]); }
  // neighbour houses along the street and across it
  gableHouse(b, X_H - 15, 0, 6, 5.5, 2.6, 1.6, '#e8d8b8', '#3f5a6a'); gableHouse(b, X_H + 15, 0, 6.5, 5.5, 2.7, 1.7, '#cfe0e0', '#7a4a3a');
  gableHouse(b, X_H - 8, 22, 6, 5.5, 2.6, 1.6, '#f0d8c0', '#5a4a6a'); gableHouse(b, X_H + 9, 22, 6.5, 5.5, 2.6, 1.6, '#e8e8d8', '#7a3a2a');
  gableHouse(b, X_H - 30, 1, 6, 5.5, 2.6, 1.6, '#f4e6c8', '#4a6a5a'); gableHouse(b, X_H + 30, 1, 6, 5.5, 2.6, 1.6, '#e0d0c0', '#6a3a2a');
}
const signTex = () => card('signh', 960, 230, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#fbf3e0'; fit(g, 'SYLACAUGA', w - 80, 150); g.fillText('SYLACAUGA', w / 2, h / 2 + 6); });
const calTex = () => card('cal', 640, 520, (g, w, h) => { g.fillStyle = '#fbf8f0'; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 30); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#c8382a'; g.beginPath(); g.roundRect(14, 14, w - 28, 120, [24, 24, 0, 0]); g.fill();
  g.fillStyle = '#fbf3e0'; fit(g, 'NOVEMBER', w - 100, 84); g.fillText('NOVEMBER', w / 2, 76);
  g.fillStyle = INK; fit(g, '30', w - 100, 250); g.fillText('30', w / 2, 290);
  g.fillStyle = '#2f7f7a'; fit(g, '1954', w - 100, 90); g.fillText('1954', w / 2, 452); });
const usaTex = () => card('usa', 760, 248, (g, w, h) => { g.fillStyle = '#1f3a5a'; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 34); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#d0202a'; g.beginPath(); g.arc(110, 100, 52, Math.PI, 0); g.lineTo(110, 210); g.closePath(); g.fill(); g.lineWidth = 8; g.stroke();   // a map pin
  g.fillStyle = '#fbf3e0'; g.beginPath(); g.arc(110, 100, 20, 0, 7); g.fill();
  g.fillStyle = '#fbf3e0'; fit(g, 'AMERICA', w - 260, 130); g.fillText('AMERICA', w / 2 + 70, h / 2 + 6); });
const House: React.FC<{fx: Stage['fx']}> = ({fx}) => {
  const objs = useMeshes(houseStatic, 'house');
  return <group>
    <Dome c={[X_H, 0, 0]} r={DOME_R} k="autumn" paint={() => gradTex('sky-autumn', SKY_AUTUMN)} />
    <Lawn />
    <Group objs={objs} />
    <Q m={tm(signTex(), 'signh', {alpha: true})} p={[SIGN_H[0], 2.25, SIGN_H[2] + 0.03]} s={[SZ_SIGN_H[0] - 0.08, SZ_SIGN_H[1] - 0.06]} />
    <Card p={CARD_CAL} s={SZ_CAL} k={fx.cal} t={calTex()} tk="cal" />
    <Card p={CARD_USA} s={SZ_USA} k={fx.usa} t={usaTex()} tk="usa" />
    {fx.roof > 0.01 && <group>
      <Glow p={[ROOF_HIT[0], ROOF_HIT[1] + 0.4, ROOF_HIT[2]]} s={2 + 5 * fx.roof} c="#ffffff" op={fx.roof} r={[-Math.PI / 2, 0, 0]} />
      <Glow p={[ROOF_HIT[0], ROOF_HIT[1] + 0.3, ROOF_HIT[2]]} s={1.2 + 2.5 * fx.roof} c="#ff9a3a" op={0.8 * fx.roof} r={[-Math.PI / 2, 0, 0]} />
    </group>}
  </group>;
};

// ================= the set =================
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st}) => {
  const fx = st.fx, t = f / 30;
  return (<>
    <Living fx={fx} t={t} f={f} />
    <Space />
    <Museum fx={fx} />
    <House fx={fx} />
    <Rock fx={fx} />
  </>);
};
export const SetAfter: React.FC<P> = () => null;
void X_M; void RADIO_D;
