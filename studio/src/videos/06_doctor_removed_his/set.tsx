// SET - "06_doctor_removed_his": no kit has snow or a polar base, so this story builds an ANTARCTICA set in the kits' language
// (flat toon solids with vertex colours, painted canvas textures, the ink pass, dark ink #241726, orange / teal palette):
//   ICE      a huge flat snowfield (drifts, pale-teal ice ridges to the horizon) under a sky dome: clear cold day / blizzard
//            (driving snow + ground drift through particle() + puffEnv). STATION: three low huts on stilts (warm orange windows),
//            a radio mast, a plain red flag, the RESEARCH STATION / 1961 board, a snow tractor. DOCTOR + arrow, NO FLIGHTS cards.
//   CABIN    the medical cabin (hero room): operating table + sheet, big round surgical lamp, instrument trolley (scalpel, syringe,
//            clamps), the small glass jar, a round mirror on a stand, wall clock, wall calendar, anatomy chart (the appendix glows),
//            a frosted window with the storm, a cot and an iron stove. Text cards PATIENT / 27 / name / APPENDICITIS / APPENDIX.
//   COMMON   the station's common room: mess table, radio desk, the empty doctor's chair with his white coat.
//   MAP      a globe in a warm dark study: it turns to the south pole, a red pin drops; 1961 / ANTARCTICA cards.
// Non-graphic: no blood, wound or open body anywhere; the sheet covers him; the appendix is a tiny cartoon pink bean.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {lookColor, lookToon, type Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {particle, puffEnv} from '../../engine/look/particles';
import {T} from '../../engine/core/clock';
import type {Stage} from './stage';
import {X_M, X_C, X_P, X_I, DOME_R, ROOM_M, ROOM_C, TABLE, TABLE_TOP, TABLE_L, TABLE_W, R_SIT, LAMP, TRAY, TRAY_TOP, JAR, MIRROR, CHART, CLOCK, CAL, WIN, COT, STOVE,
  HAND, SYR, TAG_PAT, CARD_27, CARD_NAME, CARD_APP, CARD_JAR, THERMO, STAR, CTABLE, CHAIR, RADIO, GLOBE, GLOBE_R, CARD_1961, CARD_ANT, HUTS, HUT_W, HUT_D, HUT_LIFT,
  HUT_H, FLAG, SIGN, MAST, TRACTOR, HOOK_P, CARD_DOC, DOC_TILT, CARD_FLY, SZ_PAT, SZ_27, SZ_NAME, SZ_APP, SZ_JAR, SZ_DOC, SZ_FLY, SZ_1961, SZ_ANT, SZ_SIGN, SZ_CHART,
  SZ_CAL, CLOCK_R, MIRROR_R, MIRROR_RY, type V3} from './layout';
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
const SNOW = particle('ice.snow', (u) => 0.085 * puffEnv(u));
const DRIFT = particle('ice.drift', (u) => (0.5 + 1.3 * u) * puffEnv(u));

// ---------------- geometry builder (merged by material, vertex colours) ----------------
const BOX = new THREE.BoxGeometry(1, 1, 1), PLANE_G = new THREE.PlaneGeometry(1, 1), CYL = new THREE.CylinderGeometry(1, 1, 1, 20), SPH = new THREE.SphereGeometry(1, 18, 12),
  CONE = new THREE.ConeGeometry(1, 1, 16), CIRC = new THREE.CircleGeometry(1, 40), CYL8 = new THREE.CylinderGeometry(1, 1, 1, 8);
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _c = new THREE.Color();
class Build {
  B: Record<string, THREE.BufferGeometry[]> = {};
  add(k: string, geo: THREE.BufferGeometry, col: string, p: V3, s: V3, r: V3 = [0, 0, 0]) {
    _m.compose(new THREE.Vector3(...p), _q.setFromEuler(_e.set(...r)), new THREE.Vector3(...s));
    const c = (geo.index ? geo.toNonIndexed() : geo.clone()); c.applyMatrix4(_m); const n = c.attributes.position.count, A = new Float32Array(n * 3); _c.copy(lookColor(col));
    for (let i = 0; i < n; i++) A.set([_c.r, _c.g, _c.b], i * 3); c.setAttribute('color', new THREE.BufferAttribute(A, 3));
    if (!c.attributes.uv) c.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    for (const a of Object.keys(c.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(a)) c.deleteAttribute(a);
    (this.B[k] ??= []).push(c);
  }
  box(k: string, col: string, p: V3, s: V3, r?: V3) { this.add(k, BOX, col, p, s, r); }
  cyl(k: string, col: string, p: V3, rad: number, h: number, r?: V3) { this.add(k, CYL, col, p, [rad, h, rad], r); }
  /** a geometry that already carries its own vertex colours (the faceted ice ridges) */
  raw(k: string, g: THREE.BufferGeometry) { const n = g.attributes.position.count; if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2)); (this.B[k] ??= []).push(g); }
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
/** additive glow sprite material (lamp halos, the appendix glow, glints) */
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
let _STAR: THREE.BufferGeometry | null = null;
const STARG = () => { if (_STAR) return _STAR; const sh = new THREE.Shape(); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 + Math.PI / 2, r = i % 2 ? 0.45 : 1; if (i) sh.lineTo(Math.cos(a) * r, Math.sin(a) * r); else sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); } sh.closePath(); return _STAR = new THREE.ShapeGeometry(sh); };
let _TOR: THREE.BufferGeometry | null = null;
const TORUS = () => _TOR ??= new THREE.TorusGeometry(1, 0.08, 10, 40);

// ---------------- text cards (pop on their words) ----------------
type Style = {bg: string; fg: string; edge?: string};
const RED: Style = {bg: '#c8382a', fg: '#fbf3e0'}, CREAM: Style = {bg: '#fbf3e0', fg: INK}, NAVY: Style = {bg: '#1f3a5a', fg: '#fbf3e0'};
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
const docTex = () => card('doc', 960, 512, (g, w, h) => {
  g.fillStyle = '#fbf8f0'; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 40); g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
  g.fillStyle = INK; fit(g, 'DOCTOR', w - 120, 190); g.fillText('DOCTOR', w / 2, 150);
  g.fillStyle = '#c8382a'; g.beginPath(); g.moveTo(w / 2 - 50, 270); g.lineTo(w / 2 + 50, 270); g.lineTo(w / 2 + 50, 370); g.lineTo(w / 2 + 120, 370); g.lineTo(w / 2, 480); g.lineTo(w / 2 - 120, 370); g.lineTo(w / 2 - 50, 370); g.closePath(); g.fill();
  g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); });
const flyTex = () => card('fly', 1024, 662, (g, w, h) => {
  g.fillStyle = '#fbf8f0'; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 44); g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
  // a little plane (top view): fuselage, wings, tail
  g.save(); g.translate(w / 2, 250); g.rotate(-0.5); g.fillStyle = '#5f86a8'; g.strokeStyle = INK; g.lineWidth = 9;
  g.beginPath(); g.roundRect(-190, -30, 380, 60, 30); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-30, -20); g.lineTo(40, -200); g.lineTo(90, -200); g.lineTo(70, -20); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-30, 20); g.lineTo(40, 200); g.lineTo(90, 200); g.lineTo(70, 20); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-170, -10); g.lineTo(-200, -90); g.lineTo(-160, -90); g.lineTo(-120, -10); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-170, 10); g.lineTo(-200, 90); g.lineTo(-160, 90); g.lineTo(-120, 10); g.closePath(); g.fill(); g.stroke(); g.restore();
  g.strokeStyle = '#c8202a'; g.lineWidth = 46; g.beginPath(); g.moveTo(w / 2 - 190, 80); g.lineTo(w / 2 + 190, 420); g.moveTo(w / 2 + 190, 80); g.lineTo(w / 2 - 190, 420); g.stroke();
  g.fillStyle = INK; fit(g, 'NO FLIGHTS', w - 120, 130); g.fillText('NO FLIGHTS', w / 2, 560); });

// ================= ICE: snowfield, sky, station =================
const SKY_CLEAR: [number, string][] = [[0, '#3a74c4'], [0.28, '#6f9fd8'], [0.42, '#b4d0ec'], [0.5, '#e4eef6'], [1, '#e4eef6']];
const SKY_STORM: [number, string][] = [[0, '#5c6472'], [0.3, '#7f8896'], [0.45, '#a9b2bc'], [0.5, '#c4ccd4'], [1, '#c4ccd4']];
function snowTex() {
  const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(41); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 70; i++) { g.strokeStyle = rnd() < 0.6 ? 'rgba(150,185,215,0.35)' : 'rgba(255,255,255,0.9)'; g.lineWidth = 2 + rnd() * 4; const x = rnd() * 512, y = rnd() * 512, l = 30 + rnd() * 90;
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 8 - rnd() * 8, x + l, y); g.stroke(); }
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(170,200,225,${0.12 + rnd() * 0.2})`; g.beginPath(); g.arc(rnd() * 512, rnd() * 512, 1 + rnd() * 3, 0, 7); g.fill(); }
  return tex(c, true);
}
const Snowfield: React.FC = () => {
  const m = useMemo(() => { const t = snowTex(); t.repeat.set(26, 26); return lookToon({map: t, color: '#e8f0f6'}); }, []);
  return <mesh geometry={CIRC} material={m} position={[X_I, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[DOME_R - 1, DOME_R - 1, 1]} receiveShadow />;
};
const iceRidge = (seed: number, parts: [number, number, number, number, number][]) => {
  const out: THREE.BufferGeometry[] = [], rnd = R(seed);
  for (const [x, y, z, r, sy] of parts) { const g = new THREE.IcosahedronGeometry(r, 1).toNonIndexed(); const P = g.attributes.position;
    for (let i = 0; i < P.count; i++) { const k = 0.85 + rnd() * 0.3; P.setXYZ(i, P.getX(i) * k + x, Math.max(-0.5, P.getY(i) * k * sy + y), P.getZ(i) * k + z); }
    for (const a of Object.keys(g.attributes)) if (a !== 'position') g.deleteAttribute(a); out.push(g); }
  const g = mergeGeometries(out)!; g.computeVertexNormals();
  const P = g.attributes.position, N = g.attributes.normal, A = new Float32Array(P.count * 3), hi = lookColor('#f4fbfd'), lo = lookColor('#9fd2d8'), c = new THREE.Color();
  for (let i = 0; i < P.count; i++) { c.copy(lo).lerp(hi, cl(0.3 + 0.7 * N.getY(i))); A.set([c.r, c.g, c.b], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(A, 3)); return g;
};
function iceStatic(b: Build) {
  const rnd = R(7);
  // low drifts scattered over the field (never between the hook camera and the doctor: |x - hook| > 3 near the hook)
  for (let i = 0; i < 70; i++) { const a = rnd() * Math.PI * 2, r = 8 + rnd() * 85, x = X_I + Math.cos(a) * r, z = Math.sin(a) * r;
    if (Math.abs(x - HOOK_P[0]) < 4 && z > 20) continue; if (z > -20 && z < 0 && Math.abs(x - X_I) < 16) continue;
    b.add('col', SPH, rnd() < 0.5 ? '#eef4f8' : '#dfeaf2', [x, -0.05, z], [1.2 + rnd() * 3, 0.25 + rnd() * 0.35, 0.8 + rnd() * 2], [0, rnd() * 3, 0]); }
  // station huts on stilts
  HUTS.forEach(([x, z], i) => {
    const y0 = HUT_LIFT, wood = i === 1 ? '#3f7f86' : '#c2643a';
    for (const dx of [-HUT_W / 2 + 0.25, HUT_W / 2 - 0.25]) for (const dz of [-HUT_D / 2 + 0.25, HUT_D / 2 - 0.25]) b.cyl('col', '#5a4a40', [x + dx, y0 / 2, z + dz], 0.09, y0);
    b.box('col', '#4a3a32', [x, y0 + 0.06, z], [HUT_W + 0.1, 0.12, HUT_D + 0.1]);                           // floor deck
    b.box('col', wood, [x, y0 + HUT_H / 2, z], [HUT_W, HUT_H, HUT_D]);
    b.box('col', '#f4f8fb', [x, y0 + HUT_H + 0.12, z], [HUT_W + 0.45, 0.24, HUT_D + 0.45]);                // snowy roof slab
    b.add('col', SPH, '#f4f8fb', [x, y0 + HUT_H + 0.22, z], [HUT_W * 0.52, 0.45, HUT_D * 0.5]);            // snow on the roof
    const fz = z + HUT_D / 2;
    b.box('col', '#5a3a26', [x - 0.9, y0 + 0.85, fz + 0.03], [0.82, 1.65, 0.06]);                          // door
    b.box('col', '#e8d8b8', [x - 0.9, y0 + 1.72, fz + 0.035], [0.95, 0.1, 0.07]);
    for (let s = 0; s < 3; s++) b.box('col', '#6a5040', [x - 0.9, y0 * (s + 0.5) / 3, fz + 0.25 + (2 - s) * 0.24], [0.9, 0.08, 0.26]);   // steps
    b.box('col', '#f0e6d0', [x + 0.75, y0 + 1.45, fz + 0.025], [1.15, 0.85, 0.05]);                        // window frames
    b.box('glow', '#ffb35e', [x + 0.75, y0 + 1.45, fz + 0.07], [0.95, 0.65, 0.04]);                        // warm window (proud of the frame)
    for (const sx of [-1, 1]) b.add('col', SPH, '#eef4f8', [x + sx * (HUT_W / 2 + 0.2), 0.1, z], [0.9, 0.75, HUT_D * 0.55]);   // snow banked at the sides
  });
  // flag pole + radio mast (red / white bands)
  b.cyl('col', '#8a9098', [FLAG[0], 2.5, FLAG[2]], 0.05, 5); b.add('col', SPH, '#d8b040', [FLAG[0], 5.05, FLAG[2]], [0.09, 0.09, 0.09]);
  for (let k = 0; k < 6; k++) b.cyl('col', k % 2 ? '#f4f2ee' : '#c8382a', [MAST[0], 0.95 + k * 1.85, MAST[2]], 0.11, 1.85);
  for (const y of [3, 6.5, 10]) b.box('col', '#8a9098', [MAST[0], y, MAST[2]], [1.6, 0.06, 0.06]);
  // the RESEARCH STATION board on two posts
  for (const dx of [-1.1, 1.1]) b.box('col', '#5a3a26', [SIGN[0] + dx, 1.2, SIGN[2] - 0.08], [0.12, 2.4, 0.12]);
  b.box('col', '#f0e2c2', [SIGN[0], 1.75, SIGN[2]], [SZ_SIGN[0], SZ_SIGN[1], 0.08]);
  // snow tractor
  const [tx, , tz] = TRACTOR;
  b.box('col', '#e0782e', [tx, 0.95, tz], [2.2, 0.7, 1.3]); b.box('col', '#e0782e', [tx - 0.4, 1.75, tz], [1.0, 0.9, 1.15]);
  b.box('col', '#3a4a5a', [tx + 0.12, 1.85, tz], [0.04, 0.5, 0.95]); for (const s of [-1, 1]) b.box('col', '#2a2a30', [tx, 0.35, tz + s * 0.72], [2.5, 0.7, 0.36]);
  // pale ice ridges and far bergs out to the horizon (beyond every camera's subject)
  const ridges: [number, number, number, number, number][] = [[X_I - 62, 0, -72, 9, 0.7], [X_I - 50, 0, -78, 7, 0.9], [X_I + 38, 0, -84, 11, 0.6], [X_I + 52, 0, -76, 7, 0.8],
    [X_I + 84, 0, -30, 10, 0.6], [X_I - 88, 0, 6, 10, 0.55], [X_I + 4, 0, -96, 8, 0.6], [X_I - 30, 0, -92, 6, 0.8], [X_I + 86, 0, 30, 8, 0.5], [X_I - 80, 0, 48, 9, 0.5]];
  b.raw('col', iceRidge(13, ridges));
}
const signTex = () => card('sign', 1040, 440, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = INK; fit(g, 'RESEARCH STATION', w - 80, 120); g.fillText('RESEARCH STATION', w / 2, 140);
  g.fillStyle = '#c8382a'; fit(g, '1961', w - 80, 150); g.fillText('1961', w / 2, 320); });
const Flag: React.FC<{t: number}> = ({t}) => <group position={[FLAG[0], 4.5, FLAG[2]]}>
  {[0, 1, 2].map((i) => { const w = 0.42, a = 0.18 * Math.sin(t * 5 - i * 1.1); return <mesh key={i} geometry={PLANE_G} material={tm(card('flag', 8, 8, (g) => { g.fillStyle = '#c8202a'; g.fillRect(0, 0, 8, 8); }), 'flag')} position={[0.05 + w * (i + 0.5), 0, 0.02 * Math.sin(t * 5 - i)]} rotation={[0, a, 0]} scale={[w + 0.02, 0.8, 1]} />; })}
</group>;
const Blizzard: React.FC<{t: number; k: number}> = ({t, k}) => {
  const flakes = useMemo(() => { const rnd = R(77); return Array.from({length: 240}, () => [X_I - 15 + rnd() * 31, rnd() * 11, -16 + rnd() * 36, 0.6 + rnd() * 0.8, rnd()]); }, []);
  if (k <= 0) return null;
  return <group>{flakes.map(([x, y, z, sp, ph], i) => { const u = ((t * sp + ph) % 1 + 1) % 1, s = SNOW(u);
    return <mesh key={i} geometry={SPH} material={puffMat('#ffffff', 0.9)} position={[x + 5 - 10 * u, y + 1.5 - 3 * u, z]} scale={s} />; })}</group>;
};
const Drift: React.FC<{t: number; c: V3; n: number; k: number; span: number}> = ({t, c, n, k, span}) => {
  const ps = useMemo(() => { const rnd = R(5 + n); return Array.from({length: n}, () => [rnd() * span - span / 2, rnd() * span - span / 2, 0.4 + rnd() * 0.5, rnd()]); }, [n, span]);
  if (k <= 0) return null;
  return <group>{ps.map(([x, z, sp, ph], i) => { const u = ((t * sp * 0.5 + ph) % 1 + 1) % 1, s = DRIFT(u) * k;
    return <mesh key={i} geometry={SPH} material={puffMat('#f4f8fc', 0.45)} position={[c[0] + x + 3 - 6 * u, 0.12 + 0.3 * u, c[2] + z]} scale={[s, s * 0.28, s * 0.6]} />; })}</group>;
};
const Ice: React.FC<{fx: Stage['fx']; t: number}> = ({fx, t}) => {
  const objs = useMeshes(iceStatic, 'ice'), storm = fx.storm > 0;
  return <group>
    <Dome c={[X_I, 0, 0]} r={DOME_R} stops={storm ? SKY_STORM : SKY_CLEAR} />
    <Snowfield />
    <Group objs={objs} />
    <Q m={tm(signTex(), 'sign', {alpha: true})} p={[SIGN[0], 1.75, SIGN[2] + 0.052]} s={[SZ_SIGN[0] - 0.1, SZ_SIGN[1] - 0.1]} />
    <Flag t={t} />
    <Card p={CARD_DOC} s={SZ_DOC} k={fx.doc} rx={DOC_TILT} t={docTex()} tk="doc" />
    <Card p={CARD_FLY} s={SZ_FLY} k={fx.fly} t={flyTex()} tk="fly" />
    <Blizzard t={t} k={fx.storm} />
    <Drift t={t} c={[X_I, 0, -6]} n={storm ? 26 : 10} k={storm ? 1 : 0.6} span={22} />
    <Drift t={t} c={[HOOK_P[0], 0, HOOK_P[2] - 2]} n={10} k={0.7} span={12} />
  </group>;
};

// ================= CABIN (the medical room) =================
function roomShell(b: Build, R_: {x0: number; x1: number; z1: number; h: number}, wall: string, low: string, floor: string) {
  const {x0, x1, z1, h} = R_, cx = (x0 + x1) / 2, L = x1 - x0;
  b.box('col', floor, [cx, -0.06, z1 / 2], [L + 0.8, 0.12, z1 + 0.8]);                                    // floor
  for (let x = x0 + 0.4; x < x1; x += 0.8) b.box('col', '#8a6040', [x, 0.002, z1 / 2], [0.02, 0.004, z1]);  // board seams (flush strips)
  b.box('col', wall, [cx, h / 2, -0.15], [L + 0.6, h + 0.3, 0.3]);                                         // back wall
  b.box('col', low, [cx, 0.45, 0.02], [L, 0.9, 0.04]); b.box('col', '#7a4a2a', [cx, 0.92, 0.04], [L, 0.06, 0.06]);   // wainscot + rail
  for (const e of [x0 - 0.15, x1 + 0.15]) { b.box('col', wall, [e, h / 2, z1 / 2], [0.3, h + 0.3, z1 + 0.6]);
    b.box('col', low, [e + (e < cx ? 0.17 : -0.17), 0.45, z1 / 2], [0.04, 0.9, z1]); }
  b.box('col', wall, [cx, h / 2, z1 + 0.15], [L + 0.6, h + 0.3, 0.3]);                                     // front wall (behind the cameras)
  b.box('col', '#5a3a26', [cx + 1.5, 1.0, z1 - 0.03], [0.9, 2.0, 0.06]);                                   // its door
  b.box('col', '#e6dcc8', [cx, h + 0.1, z1 / 2], [L + 0.6, 0.2, z1 + 0.6]);                                // ceiling
  for (let z = 1; z < z1; z += 1.6) b.box('col', '#a8784e', [cx, h - 0.06, z], [L, 0.12, 0.14]);           // ceiling beams
}
function cabinStatic(b: Build) {
  roomShell(b, ROOM_M, '#eadfc8', '#3f8a80', '#b88a5e');
  // operating table: steel frame + white pad
  const [tx, , tz] = TABLE;
  b.box('gloss', '#c8d2d6', [tx, TABLE_TOP - 0.04, tz], [TABLE_L, 0.06, TABLE_W]);
  b.box('col', '#f6f6f2', [tx, TABLE_TOP + 0.01, tz], [TABLE_L - 0.08, 0.04, TABLE_W - 0.06]);
  for (const dx of [-0.8, 0.8]) for (const dz of [-0.28, 0.28]) b.cyl('gloss', '#9aa4aa', [tx + dx, (TABLE_TOP - 0.07) / 2, tz + dz], 0.035, TABLE_TOP - 0.07);
  // the surgical lamp: arm from the ceiling + dish (the glowing face is dynamic)
  b.cyl('gloss', '#9aa4aa', [LAMP[0], (LAMP[1] + 0.1 + ROOM_M.h) / 2, LAMP[2]], 0.035, ROOM_M.h - LAMP[1] - 0.1);
  b.add('gloss', CONE, '#4f6a6a', [LAMP[0], LAMP[1] + 0.12, LAMP[2]], [0.44, 0.22, 0.44]);
  b.cyl('gloss', '#3f5656', [LAMP[0], LAMP[1] + 0.0, LAMP[2]], 0.45, 0.05);
  // instrument trolley + instruments
  const [rx, , rz] = TRAY;
  b.box('gloss', '#c8d2d6', [rx, TRAY_TOP - 0.02, rz], [0.7, 0.04, 0.44]); b.box('gloss', '#c8d2d6', [rx, 0.3, rz], [0.66, 0.03, 0.4]);
  for (const dx of [-0.32, 0.32]) for (const dz of [-0.19, 0.19]) b.cyl('gloss', '#9aa4aa', [rx + dx, (TRAY_TOP - 0.04) / 2, rz + dz], 0.018, TRAY_TOP - 0.04);
  b.box('col', '#e6f0f0', [rx - 0.07, TRAY_TOP + 0.006, rz], [0.46, 0.012, 0.32]);                        // cloth
  b.box('gloss', '#e8eef2', [rx - 0.18, TRAY_TOP + 0.022, rz - 0.06], [0.13, 0.016, 0.022]);              // scalpel handle
  b.add('gloss', CONE, '#f4f8fa', [rx - 0.085, TRAY_TOP + 0.022, rz - 0.06], [0.018, 0.07, 0.006], [0, 0, -Math.PI / 2]);   // blade
  b.cyl('col', '#f2f2ee', [rx - 0.06, TRAY_TOP + 0.038, rz + 0.07], 0.02, 0.15, [0, 0, Math.PI / 2]);      // a second syringe
  for (const dx of [0.12, 0.2]) b.add('gloss', TORUS(), '#b8c2c8', [rx + dx - 0.1, TRAY_TOP + 0.02, rz - 0.07], [0.025, 0.025, 0.12], [Math.PI / 2, 0, 0]);   // clamp rings
  b.box('col', '#f8f4ea', [rx + 0.08, TRAY_TOP + 0.038, rz + 0.08], [0.12, 0.04, 0.1]);                    // gauze
  b.cyl('gloss', '#b8c2c8', [rx - 0.22, TRAY_TOP + 0.028, rz + 0.07], 0.065, 0.02);                       // lid left of the syringe
  // mirror stand base (the pole and disc are dynamic: they rise)
  b.cyl('gloss', '#7a868c', [MIRROR[0], 0.03, MIRROR[2]], 0.22, 0.06); b.cyl('gloss', '#9aa4aa', [MIRROR[0], 0.4, MIRROR[2]], 0.03, 0.74);
  // anatomy chart board, calendar board, clock body, window
  b.box('col', '#7a4a2a', [CHART[0], CHART[1], 0.02], [SZ_CHART[0] + 0.1, SZ_CHART[1] + 0.1, 0.02]);
  b.box('col', '#7a4a2a', [CAL[0], CAL[1], 0.02], [SZ_CAL[0] + 0.06, SZ_CAL[1] + 0.06, 0.02]);
  b.cyl('col', '#3f5656', [CLOCK[0], CLOCK[1], 0.045], CLOCK_R + 0.03, 0.05, [Math.PI / 2, 0, 0]);
  const [wx, wy] = WIN;
  for (const [dx, dy, sx, sy] of [[0, 0.5, 1.12, 0.1], [0, -0.5, 1.2, 0.12], [-0.53, 0, 0.08, 1.0], [0.53, 0, 0.08, 1.0]]) b.box('col', '#f0e6d0', [wx + dx, wy + dy, 0.04], [sx, sy, 0.06]);
  b.box('col', '#f0e6d0', [wx, wy, 0.06], [0.05, 0.9, 0.03]); b.box('col', '#f0e6d0', [wx, wy, 0.06], [1.0, 0.05, 0.03]);   // mullions (1.5 cm in front of the glass)
  // cot: frame, mattress, grey blanket, pillow
  const [cx, , cz] = COT;
  b.box('col', '#5a6a6a', [cx, 0.22, cz], [0.72, 0.08, 2.0]); for (const dz of [-0.95, 0.95]) b.box('col', '#5a6a6a', [cx, 0.3, cz + dz], [0.72, 0.6, 0.05]);
  b.box('col', '#f2eee4', [cx, 0.33, cz], [0.64, 0.14, 1.86]); b.box('col', '#6f7f8a', [cx, 0.42, cz + 0.25], [0.68, 0.06, 1.3]);
  b.box('col', '#ffffff', [cx, 0.45, cz - 0.7], [0.5, 0.1, 0.32]);
  // iron stove + pipe
  const [sx, , sz] = STOVE;
  b.cyl('col', '#2e2e34', [sx, 0.45, sz], 0.25, 0.9); b.cyl('col', '#2e2e34', [sx, (0.9 + ROOM_M.h) / 2, sz], 0.07, ROOM_M.h - 0.9);
  b.box('glow', '#ff9a3c', [sx, 0.42, sz + 0.25], [0.18, 0.12, 0.04]);
  // shelf with bottles on the back wall, a small cabinet
  b.box('col', '#7a4a2a', [X_M - 0.2, 1.9, 0.15], [1.2, 0.05, 0.3]);
  for (let i = 0; i < 6; i++) b.cyl('col', ['#3f8a80', '#c2643a', '#e8d8b8'][i % 3], [X_M - 0.7 + i * 0.2, 2.02, 0.15], 0.05, 0.2);
  b.box('col', '#e8e2d6', [X_M + 2.8, 0.6, 0.3], [0.8, 1.2, 0.5]); b.box('col', '#c8382a', [X_M + 2.8, 1.0, 0.56], [0.14, 0.04, 0.02]);
  b.box('col', '#c8382a', [X_M + 2.8, 1.0, 0.56], [0.04, 0.14, 0.021]);
}
const chartTex = () => card('chart', 512, 564, (g, w, h) => {
  g.fillStyle = '#fbf6e6'; g.fillRect(0, 0, w, h); g.fillStyle = '#3f8a80'; g.fillRect(0, 0, w, 50);
  g.strokeStyle = INK; g.lineWidth = 8; g.fillStyle = '#f4d8c0';
  g.beginPath(); g.arc(w / 2, 110, 46, 0, 7); g.fill(); g.stroke();                                         // head
  g.beginPath(); g.roundRect(w / 2 - 95, 165, 190, 260, 50); g.fill(); g.stroke();                          // torso
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(w / 2 + s * 92, 190); g.lineTo(w / 2 + s * 150, 380); g.stroke();
    g.beginPath(); g.moveTo(w / 2 + s * 45, 420); g.lineTo(w / 2 + s * 60, 545); g.stroke(); }
  g.strokeStyle = '#d89a8a'; g.lineWidth = 12; g.beginPath(); g.moveTo(w / 2 - 60, 300); for (let i = 0; i < 6; i++) g.quadraticCurveTo(w / 2 - 40 + i * 20, 280 + (i % 2) * 60, w / 2 - 50 + i * 22, 330); g.stroke();
  g.fillStyle = '#e06a5a'; g.beginPath(); g.ellipse(w * 0.42, h * 0.66, 12, 20, 0.3, 0, 7); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
  g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(3, 3, w - 6, h - 6); });
const crackTex = () => card('crack', 128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#241726'; g.lineWidth = 7;
  g.beginPath(); g.moveTo(20, 30); g.lineTo(52, 56); g.lineTo(44, 74); g.lineTo(80, 90); g.lineTo(108, 116); g.stroke(); g.beginPath(); g.moveTo(52, 56); g.lineTo(86, 40); g.stroke(); });
const clockTex = () => card('clock', 256, 256, (g, w, h) => { g.fillStyle = '#fbf8f0'; g.beginPath(); g.arc(w / 2, h / 2, 126, 0, 7); g.fill();
  g.fillStyle = INK; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.save(); g.translate(w / 2 + Math.sin(a) * 104, h / 2 - Math.cos(a) * 104); g.rotate(a); g.fillRect(-4, -12, 8, i % 3 ? 16 : 26); g.restore(); } });
const calTex = (day: number) => card('cal' + day, 256, 336, (g, w, h) => {
  g.fillStyle = '#fbf8f0'; g.fillRect(0, 0, w, h); g.fillStyle = '#c8382a'; g.fillRect(0, 0, w, 70);
  g.fillStyle = INK; const n = String(day); fit(g, n, w - 50, 200); g.fillText(n, w / 2, 200);
  g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(3, 3, w - 6, h - 6); });
const winTex = () => card('win', 256, 232, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9fb6c8'); gr.addColorStop(1, '#dce8f0');
  g.fillStyle = gr; g.fillRect(0, 0, w, h); const rnd = R(3); g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 3;
  for (let i = 0; i < 40; i++) { const x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 18, y + 10); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 32) g.lineTo(x, h - 30 - 14 * Math.sin(x * 0.07)); g.lineTo(w, h); g.fill(); });
const mirrorTex = (reflect: boolean) => card('mirror' + reflect, 256, 256, (g, w, h) => { const gr = g.createRadialGradient(w * 0.4, h * 0.35, 10, w / 2, h / 2, 130); gr.addColorStop(0, '#f4fbff'); gr.addColorStop(1, '#a8c4d4');
  g.fillStyle = gr; g.beginPath(); g.arc(w / 2, h / 2, 127, 0, 7); g.fill();
  // reflection: the lamp glow and a generic ball head in a cap, eyes closed (concentrating)
  g.fillStyle = 'rgba(255,240,200,0.9)'; g.beginPath(); g.arc(w * 0.68, h * 0.26, 26, 0, 7); g.fill();
  if (!reflect) {
    g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 9;
    g.beginPath(); g.moveTo(50, 112); g.lineTo(125, 45); g.stroke(); return;
  }
  g.fillStyle = '#f4e4d6'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(w * 0.45, h * 0.58, 52, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#bfe3d8'; g.beginPath(); g.arc(w * 0.45, h * 0.55, 54, Math.PI * 1.05, Math.PI * 1.95); g.fill(); g.stroke();
  g.lineWidth = 5; for (const dx of [-18, 18]) { g.beginPath(); g.arc(w * 0.45 + dx, h * 0.6, 9, 0.2, Math.PI - 0.2); g.stroke(); }
  g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 8; g.beginPath(); g.moveTo(60, 70); g.lineTo(96, 40); g.stroke(); });
/** the round surgical lamp face (glows with fx.lamp) + halo + the white flare on "cut" */
const Lamp: React.FC<{on: number; flare: number}> = ({on, flare}) => {
  const c = new THREE.Color('#6a6a5c').lerp(new THREE.Color('#fff6dc'), cl(on + flare));
  const m = useMemo(() => new THREE.MeshBasicMaterial({color: '#ffffff'}), []); m.color.copy(c);
  return <group>
    <mesh geometry={CIRC} material={m} position={[LAMP[0], LAMP[1] - 0.03, LAMP[2]]} rotation={[Math.PI / 2, 0, 0]} scale={[0.4, 0.4, 1]} />
    <Glow p={[LAMP[0], LAMP[1] - 0.06, LAMP[2] + 0.02]} s={1.2 + 4 * flare} c="#ffe8b8" op={0.35 * on + 0.9 * flare} r={[Math.PI / 2, 0, 0]} />
    {flare > 0 && <Glow p={[LAMP[0], LAMP[1] - 0.25, LAMP[2] + 0.4]} s={2 + 5 * flare} c="#ffffff" op={0.9 * flare} />}
  </group>;
};
const ClockHands: React.FC<{h: number}> = ({h}) => { const ha = -((h % 12) / 12) * Math.PI * 2, ma = -(h % 1) * Math.PI * 2;
  return <group position={[CLOCK[0], CLOCK[1], 0]}>
    <group position={[0, 0, 0.098]} rotation={[0, 0, ha]}><M m={cm(INK)} p={[0, 0.06, 0]} s={[0.03, 0.13, 0.008]} /></group>
    <group position={[0, 0, 0.11]} rotation={[0, 0, ma]}><M m={cm(INK)} p={[0, 0.09, 0]} s={[0.018, 0.19, 0.008]} /></group>
    <M g={CYL} m={cm('#c8382a')} p={[0, 0, 0.118]} s={[0.02, 0.008, 0.02]} r={[Math.PI / 2, 0, 0]} />
  </group>; };
const CALENDAR_DAYS = [1, 4, 7, 10, 14];
const Calendar: React.FC<{progress: number}> = ({progress}) => {
  const index = Math.min(CALENDAR_DAYS.length - 1, Math.floor(progress * CALENDAR_DAYS.length));
  const day = CALENDAR_DAYS[index];
  return <Q m={tm(calTex(day), 'cal' + day)} p={[CAL[0], CAL[1], 0.042]} s={SZ_CAL} />;
};
const Chart: React.FC<{glow: number; crack: number; t: number}> = ({glow, crack, t}) => {
  const ax = CHART[0] + (0.42 - 0.5) * SZ_CHART[0], ay = CHART[1] + (0.5 - 0.66) * SZ_CHART[1];
  const cm_ = useMemo(() => new THREE.MeshBasicMaterial({map: crackTex(), transparent: true, depthWrite: false}), []);
  return <group>
    <Q m={tm(chartTex(), 'chart')} p={[CHART[0], CHART[1], 0.04]} s={SZ_CHART} />
    <Glow p={[ax, ay, 0.05]} s={0.22 + 0.25 * glow} c="#ff3a2a" op={glow * (0.8 + 0.2 * Math.sin(t * 9))} />
    {crack > 0.01 && <mesh geometry={PLANE_G} material={cm_} position={[ax, ay, 0.055]} scale={[0.16 * crack + 0.01, 0.16 * crack + 0.01, 1]} />}
  </group>; };
const Mirror: React.FC<{k: number; reflect: boolean}> = ({k, reflect}) => { const y = 1.0 + 0.18 * k;
  return <group position={[MIRROR[0], 0, MIRROR[2]]}>
    <M g={CYL} m={cm('#b8c2c8', 1)} p={[0, (0.77 + y - MIRROR_R) / 2, 0]} s={[0.022, Math.max(0.05, y - MIRROR_R - 0.77 + 0.06), 0.022]} />
    <group position={[0, y, 0]} rotation={[0, MIRROR_RY, 0]}>
      <M g={CYL} m={cm('#7a868c', 1)} p={[0, 0, -0.012]} s={[MIRROR_R + 0.03, 0.02, MIRROR_R + 0.03]} r={[Math.PI / 2, 0, 0]} />
      <mesh geometry={CIRC} material={tm(mirrorTex(reflect), 'mirror' + reflect, {basic: true})} position={[0, 0, 0.01]} scale={[MIRROR_R, MIRROR_R, 1]} />
    </group>
  </group>; };
const Thermo: React.FC<{k: number; lvl: number}> = ({k, lvl}) => { if (k <= 0) return null; const sc = pop(k);
  return <group position={THERMO} scale={sc}>
    <M m={cm('#fbf8f0')} p={[0, 0.04, 0]} s={[0.1, 0.66, 0.04]} />
    <M g={SPH} m={cm('#d8302a')} p={[0, -0.32, 0]} s={0.075} />
    <M m={cm('#d8302a')} p={[0, -0.27 + (0.08 + 0.46 * lvl) / 2, 0.033]} s={[0.034, 0.08 + 0.46 * lvl, 0.012]} />
    {[0, 1, 2, 3, 4].map((i) => <M key={i} m={cm(INK)} p={[0.035, -0.15 + i * 0.1, 0.03]} s={[0.022, 0.008, 0.012]} />)}
  </group>; };
const Syringe: React.FC<{k: number}> = ({k}) => <group position={[SYR[0], SYR[1] + 0.1 - 0.12 * k, SYR[2]]} rotation={[0.25, 0, -0.15]}>
  <M g={CYL} m={cm('#eef4f6', 1)} p={[0, 0, 0]} s={[0.022, 0.13, 0.022]} />
  {/* The teal band sits 7 mm proud of the opaque barrel. */}
  <M g={CYL} m={cm('#7fc8c0')} p={[0, -0.02, 0]} s={[0.029, 0.07, 0.029]} />
  <M g={CYL} m={cm('#9aa4aa', 1)} p={[0, 0.1 - 0.05 * k, 0]} s={[0.007, 0.1, 0.007]} />
  <M g={CYL} m={cm('#9aa4aa', 1)} p={[0, 0.15 - 0.05 * k, 0]} s={[0.03, 0.008, 0.03]} />
  <M g={CYL} m={cm('#c8d2d6', 1)} p={[0, -0.1, 0]} s={[0.003, 0.07, 0.003]} />
</group>;
/** his gloved hand holding the blade: trembles (shake 1) -> steady (0); the blade glints */
const Hand: React.FC<{shake: number; f: number}> = ({shake, f}) => {
  const dx = shake * (0.006 * Math.sin(f * 1.9) + 0.004 * Math.sin(f * 3.3 + 1)), dy = shake * 0.005 * Math.sin(f * 2.6 + 2), rz = shake * 0.03 * Math.sin(f * 2.2);
  const g = cm('#459f99'), glint = cl((f - Math.round(T('hand', 'তবুও') * 30) - 10) / 20) * (0.6 + 0.4 * Math.sin(f * 0.35));
  return <group position={[HAND[0] + dx, HAND[1] + dy, HAND[2]]} rotation={[0.2, -0.1, rz]}>
    <M g={CYL} m={cm('#d3e5eb')} p={[0.24, 0, -0.02]} s={[0.054, 0.4, 0.054]} r={[0, 0.1, -Math.PI / 2]} />
    <M g={SPH} m={g} p={[0, 0, 0]} s={[0.07, 0.05, 0.085]} />
    {[0, 1, 2, 3].map((i) => <M key={i} g={SPH} m={g} p={[-0.055, -0.005 - i * 0.004, 0.06 - i * 0.032]} s={[0.025, 0.022, 0.022]} />)}
    <M g={SPH} m={g} p={[0.0, 0.035, 0.06]} s={[0.02, 0.018, 0.04]} />
    <M m={cm('#364d65', 1)} p={[-0.06, 0.01, 0.02]} s={[0.18, 0.016, 0.022]} r={[0, 0.2, 0]} />
    <mesh geometry={CONE} material={cm('#afc3d2', 1)} position={[-0.175, 0.01, 0.045]} rotation={[0, 0.2, Math.PI / 2]} scale={[0.02, 0.07, 0.009]} castShadow />
    <Glow p={[-0.2, 0.02, 0.07]} s={0.09 + 0.05 * glint} c="#ffffff" op={0.25 + 0.75 * glint} />
  </group>;
};
const Cabin: React.FC<{fx: Stage['fx']; f: number; t: number}> = ({fx, f, t}) => {
  const objs = useMeshes(cabinStatic, 'cabin');
  const ns = Math.round(T('self', 'নিজেই') * 30), glint = cl(1 - Math.abs(f - ns - 6) / 12);
  const jarH = 0.14; // Keep the rim low enough to see the full tray during the overhead push.
  const jarM = useMemo(() => new THREE.MeshBasicMaterial({color: '#d8f0f4', transparent: true, opacity: 0.35, depthWrite: false}), []);
  return <group>
    <Group objs={objs} />
    <mesh geometry={CIRC} material={tm(clockTex(), 'clock', {alpha: true})} position={[CLOCK[0], CLOCK[1], 0.08]} scale={[CLOCK_R, CLOCK_R, 1]} />
    <ClockHands h={fx.clock} />
    <Calendar progress={fx.cal} />
    <Chart glow={fx.glow} crack={fx.crack} t={t} />
    <Q m={tm(winTex(), 'win')} p={[WIN[0], WIN[1], 0.03]} s={[1.0, 0.9]} />
    <Lamp on={fx.lamp} flare={fx.flare} />
    <Mirror k={fx.mirror} reflect={fx.mirror > 0} />
    {/* the sheet over his lap while he sits on the table */}
    {fx.lap > 0 && <group><M m={cm('#f8f8f4')} p={[R_SIT[0], 0.56, R_SIT[2] + 0.3]} s={[0.72, 0.08, 0.62]} /><M m={cm('#eef0ec')} p={[R_SIT[0], 0.36, R_SIT[2] + 0.62]} s={[0.74, 0.42, 0.03]} /></group>}
    {/* the jar on the trolley; the little bean drops in */}
    <mesh geometry={CYL} material={jarM} position={[JAR[0], JAR[1] + jarH / 2, JAR[2]]} scale={[0.07, jarH, 0.07]} />
    {[0.021, jarH - 0.002].map(y => <M key={y} g={TORUS()} m={cm('#2f666d')} p={[JAR[0], JAR[1] + y, JAR[2]]} s={[0.071, 0.071, 0.064]} r={[Math.PI / 2, 0, 0]} />)}
    {fx.bean > 0 && <M g={SPH} m={bm('#cf496b')} p={[JAR[0], JAR[1] + 0.063 + 0.23 * (1 - fx.bean), JAR[2]]} s={[0.034, 0.047, 0.032]} r={[0, 0, -0.38]} />}
    {fx.syr > 0 && <Syringe k={fx.syrK} />}
    {fx.hand > 0 && <Hand shake={fx.shake} f={f} />}
    <Thermo k={fx.therm} lvl={fx.thermK} />
    {fx.star > 0 && <mesh geometry={STARG()} material={bm('#f0502a')} position={STAR} scale={0.14 * pop(fx.star)} rotation={[0, 0, t * 0.8]} />}
    <Glow p={[TRAY[0] - 0.07, TRAY_TOP + 0.05, TRAY[2] - 0.04]} s={0.18} c="#ffffff" op={glint} />
    <Card p={TAG_PAT} s={SZ_PAT} k={fx.pat} lines={['PATIENT']} st={NAVY} />
    <Card p={CARD_27} s={SZ_27} k={fx.c27} lines={['27']} st={NAVY} />
    <Card p={CARD_NAME} s={SZ_NAME} k={fx.cName} lines={['LEONID ROGOZOV']} st={NAVY} />
    <Card p={CARD_APP} s={SZ_APP} k={fx.cApp} lines={['APPENDICITIS']} st={RED} />
    <Card p={CARD_JAR} s={SZ_JAR} k={fx.cJar} lines={['APPENDIX']} st={CREAM} />
  </group>;
};

// ================= COMMON room =================
function commonStatic(b: Build) {
  roomShell(b, ROOM_C, '#e2d2b4', '#7a4a2a', '#a87a50');
  const [tx, , tz] = CTABLE;
  b.box('col', '#8a5a34', [tx, 0.72, tz], [2.0, 0.06, 0.8]); for (const dx of [-0.9, 0.9]) for (const dz of [-0.32, 0.32]) b.box('col', '#6a4428', [tx + dx, 0.35, tz + dz], [0.06, 0.7, 0.06]);
  b.box('col', '#f0e6d0', [tx, 0.756, tz], [1.7, 0.012, 0.5]);                                              // oilcloth
  for (const [dx, c] of [[-0.6, '#c2643a'], [0.1, '#3f8a80'], [0.6, '#e8d8b8']] as [number, string][]) b.cyl('col', c, [tx + dx, 0.82, tz + 0.05], 0.045, 0.11);   // mugs
  b.cyl('col', '#3a3a40', [tx, 2.46, tz], 0.012, 0.68); b.add('col', CONE, '#2f6f73', [tx, 2.05, tz], [0.3, 0.22, 0.3]);   // hanging lamp
  b.box('glow', '#ffd9a0', [tx, 1.94, tz], [0.24, 0.02, 0.24]);
  // radio desk + radio set
  const [rx, , rz] = RADIO;
  b.box('col', '#7a4a2a', [rx, 0.78, rz], [1.2, 0.05, 0.6]); for (const dx of [-0.55, 0.55]) b.box('col', '#5a3a22', [rx + dx, 0.38, rz], [0.06, 0.76, 0.55]);
  b.box('col', '#4a5a4a', [rx, 1.05, rz - 0.05], [0.8, 0.5, 0.35]); for (let i = 0; i < 3; i++) b.cyl('col', '#e8d8b8', [rx - 0.25 + i * 0.25, 1.0, rz + 0.13], 0.05, 0.03, [Math.PI / 2, 0, 0]);
  b.box('glow', '#ffcf6a', [rx, 1.18, rz + 0.13], [0.5, 0.08, 0.02]);
  // the empty doctor's chair (seat, legs, back) facing the camera
  const [cx, , cz] = CHAIR;
  b.box('col', '#8a5a34', [cx, 0.47, cz], [0.5, 0.05, 0.46]); for (const dx of [-0.22, 0.22]) for (const dz of [-0.2, 0.2]) b.box('col', '#6a4428', [cx + dx, 0.23, cz + dz], [0.04, 0.46, 0.04]);
  b.box('col', '#8a5a34', [cx, 0.85, cz - 0.21], [0.5, 0.7, 0.04]);
  // wall: a pinned station chart, a shelf, a small window
  b.box('col', '#f4efe2', [X_C - 1.6, 1.7, 0.03], [1.1, 0.7, 0.02]); b.box('col', '#3f8a80', [X_C - 1.6, 1.7, 0.045], [0.7, 0.35, 0.01]);
  b.box('col', '#7a4a2a', [X_C + 1.2, 1.9, 0.15], [1.4, 0.05, 0.3]); for (let i = 0; i < 5; i++) b.box('col', ['#c2643a', '#3f8a80', '#e8d8b8'][i % 3], [X_C + 0.7 + i * 0.25, 2.04, 0.15], [0.16, 0.24, 0.2]);
  for (const [dx, dy, sx, sy] of [[0, 0.4, 0.9, 0.08], [0, -0.4, 0.9, 0.08], [-0.41, 0, 0.08, 0.8], [0.41, 0, 0.08, 0.8]]) b.box('col', '#f0e6d0', [X_C + 3.0 + dx, 1.6 + dy, 0.04], [sx, sy, 0.06]);
}
const Common: React.FC<{coat: number}> = ({coat}) => { const objs = useMeshes(commonStatic, 'common');
  return <group>
    <Group objs={objs} />
    <Q m={tm(winTex(), 'win')} p={[X_C + 3.0, 1.6, 0.03]} s={[0.76, 0.72]} />
    {coat > 0 && <group position={[CHAIR[0], 0, CHAIR[2] - 0.17]}>
      <M m={cm('#f6f6f2')} p={[0, 0.95, 0]} s={[0.56, 0.42, 0.07]} />
      {/* The tilted hem clears the seat by 8 mm and sits 15 mm inside each edge. */}
      <M m={cm('#f6f6f2')} p={[0, 0.685, 0.06]} s={[0.47, 0.36, 0.05]} r={[0.15, 0, 0]} />
      <M m={cm('#e8e8e2')} p={[-0.3, 0.8, 0.02]} s={[0.1, 0.5, 0.08]} r={[0, 0, 0.12]} /><M m={cm('#e8e8e2')} p={[0.3, 0.8, 0.02]} s={[0.1, 0.5, 0.08]} r={[0, 0, -0.12]} />
    </group>}
  </group>; };

// ================= MAP: the globe =================
const STUDY: [number, string][] = [[0, '#2a2440'], [0.4, '#4a3a58'], [0.5, '#8a5a4a'], [0.56, '#5a3a32'], [1, '#3a2a26']];
const globeTex = () => card('globe', 1024, 512, (g, w, h) => {
  g.fillStyle = '#2f78b8'; g.fillRect(0, 0, w, h); const rnd = R(17);
  const blob = (cx: number, cy: number, rx: number, ry: number, col: string) => { g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath();
    for (let i = 0; i <= 18; i++) { const a = i / 18 * Math.PI * 2, k = 0.75 + rnd() * 0.45; g.lineTo(cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k); } g.closePath(); g.fill(); g.stroke(); };
  for (const [cx, cy, rx, ry] of [[180, 140, 110, 70], [260, 300, 60, 90], [520, 130, 120, 60], [560, 260, 70, 90], [760, 150, 150, 70], [850, 320, 70, 45]]) blob(cx, cy, rx, ry, rnd() < 0.5 ? '#e8d8a0' : '#8ab86a');
  g.fillStyle = '#f6fbff'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 32) g.lineTo(x, h - 52 - 16 * Math.sin(x * 0.03) - rnd() * 10); g.lineTo(w, h); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 2; for (let y = 64; y < h; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } });
const MapRoom: React.FC<{fx: Stage['fx']}> = ({fx}) => {
  const floor = useMeshes((b) => { b.add('col', CIRC, '#5a3a2a', [X_P, 0, 0], [39, 39, 1], [-Math.PI / 2, 0, 0]);
    b.cyl('col', '#6a4428', [GLOBE[0], 0.05, GLOBE[2]], 0.42, 0.1); b.cyl('col', '#8a5a34', [GLOBE[0], 0.3, GLOBE[2]], 0.05, 0.5);
    b.box('col', '#7a4a2a', [X_P, 0.4, -2.6], [5, 0.8, 1.0]); b.box('col', '#f0e2c2', [X_P - 1.2, 0.86, -2.6], [0.9, 0.1, 0.6]); }, 'map');
  const tilt = -1.25 * fx.globe, gm = useMemo(() => lookToon({map: globeTex()}, 1), []);
  return <group>
    <Dome c={[X_P, 0, 0]} r={40} stops={STUDY} />
    <Group objs={floor} />
    <group position={GLOBE}>
      <mesh geometry={TORUS()} material={cm('#c8a050', 1)} rotation={[0, 0, 0]} scale={[GLOBE_R + 0.1, GLOBE_R + 0.1, 0.4]} castShadow />
      <group rotation={[tilt, 0.6, 0]}>
        <mesh geometry={SPH} material={gm} scale={GLOBE_R} castShadow receiveShadow />
        {/* A short pushpin keeps the red head close to the pole through the camera arc. */}
        {fx.pin > 0 && <group position={[0, -GLOBE_R - 0.35 * (1 - fx.pin), 0]}>
          <M g={CYL} m={cm('#c8d2d6', 1)} p={[0, -0.045, 0]} s={[0.012, 0.09, 0.012]} />
          <M g={SPH} m={cm('#d8202a', 1)} p={[0, -0.09, 0]} s={0.07} />
        </group>}
      </group>
    </group>
    <Card p={CARD_1961} s={SZ_1961} k={fx.y61} lines={['1961']} st={RED} />
    <Card p={CARD_ANT} s={SZ_ANT} k={fx.ant} lines={['ANTARCTICA']} st={NAVY} />
  </group>;
};

// ================= the set =================
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st}) => {
  const fx = st.fx, t = f / 30;
  return (<>
    <Ice fx={fx} t={t} />
    <Cabin fx={fx} f={f} t={t} />
    <Common coat={fx.coat} />
    <MapRoom fx={fx} />
  </>);
};
export const SetAfter: React.FC<P> = () => null;
void X_M; void TABLE;
