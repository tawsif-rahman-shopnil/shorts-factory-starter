// SET - "02_17_year_old": no kit fits a sky / jungle story, so the rooms are story props, each closed in its own dome (VOID):
//   SKY     storm dome, cloud banks, the airliner (generic, no airline livery) that breaks apart, the lightning, the falling
//           seat with the clouds streaming up past it, the "3 KM" bar, the "92" board
//   JUNGLE  forest floor with tall trees, ferns, vines, the stream (flowing toward -x), the crash seat; canopy seen from the side
//   MEMORY  the father's study (desk, books, specimen jars, the drawn map on the wall)
//   RIVER   riverbank, a moored dugout boat, a thatched hut, a log, the "DAY 10" card
// Flat toon solids with vertex colours + painted canvas textures (same language as the kits); the ink pass outlines them.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {lookColor, lookToon, type Tod} from '../../engine/look/look';
import {particle, puffEnv} from '../../engine/look/particles';
import type {Stage} from './stage';
import {X_M, X_S, X_J, X_R, DOME_R, PLANE, DATE, GS, ALT, BOARD, CANOPY, WAKE, STREAM_Z, ROOM_M, DESK, MAP, RIVER_Z, BOAT, HUT, LOG, DAY10, type V3} from './layout';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (t: number) => { t = cl(t); return t * t * (3 - 2 * t); };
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
function paintGrass() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(13); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) { g.strokeStyle = `rgba(${rnd() < 0.5 ? '40,90,30' : '200,230,150'},${0.15 + rnd() * 0.25})`; g.lineWidth = 2; const x = rnd() * 256, y = rnd() * 256; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 4, y - 6 - rnd() * 6); g.stroke(); }
  return tex(c, true);
}
function paintBoards() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(21); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) { g.fillStyle = 'rgba(60,40,30,.25)'; g.fillRect(0, y, 256, 3); for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(90,60,40,${0.05 + rnd() * 0.06})`; g.fillRect(rnd() * 256, y + 6 + rnd() * 20, 30 + rnd() * 60, 2); } }
  return tex(c, true);
}
function paintWater() {   // ripples + glints, tiles along the flow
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
  col: lookToon({vertexColors: true}), dirt: lookToon({map: paintDirt(), vertexColors: true}), grass: lookToon({map: paintGrass(), vertexColors: true}),
  boards: lookToon({map: paintBoards(), vertexColors: true}), leaf: lookToon({vertexColors: true, side: THREE.DoubleSide}),
  sky: lookToon({vertexColors: true, fog: false}),   // things in the sky room stay crisp (no blue day fog in the storm)
  storm: lookToon({vertexColors: true, fog: false, emissive: new THREE.Color('#000000')}),
};
function useMeshes(build: (b: Build) => void, key: string) {
  return useMemo(() => {
    const b = new Build(); build(b); const M = MATS(), meshes: THREE.Object3D[] = [];
    for (const [k, list] of Object.entries(b.B)) { const geo = mergeGeometries(list.map((g) => { if (g.attributes.uv1) g.deleteAttribute('uv1'); return g; }))!; const m = new THREE.Mesh(geo, M[k]);
      m.castShadow = !['dirt', 'grass', 'storm'].includes(k); m.receiveShadow = true; m.frustumCulled = false; meshes.push(m); }
    return meshes;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}
const Group: React.FC<{objs: THREE.Object3D[]}> = ({objs}) => <group>{objs.map((o, i) => <primitive key={i} object={o} />)}</group>;
const MAT = new Map<string, THREE.Material>();
const tm = (t: THREE.Texture, key: string, o: {alpha?: boolean; fog?: boolean} = {}) => { let m = MAT.get(key); if (!m) { m = lookToon({map: t, transparent: !!o.alpha, alphaTest: o.alpha ? 0.4 : 0, side: THREE.DoubleSide, fog: o.fog ?? true}); MAT.set(key, m); } return m; };
const cm = (c: string, fog = true) => { let m = MAT.get('c' + c + fog); if (!m) { m = lookToon({color: c, fog}); MAT.set('c' + c + fog, m); } return m; };
/** see-through overlay material (never a solid surface for the probes) */
const om = (key: string, c: string, o: number, add = false) => { let m = MAT.get('o' + key) as THREE.MeshBasicMaterial | undefined;
  if (!m) { m = new THREE.MeshBasicMaterial({color: c, transparent: true, depthWrite: false, fog: false, toneMapped: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending}); MAT.set('o' + key, m); }
  m.opacity = o; return m; };
const Q: React.FC<{m: THREE.Material; p: V3; s: [number, number]; r?: V3; sc?: number}> = ({m, p, s, r = [0, 0, 0], sc = 1}) => sc <= 0.001 ? null : <mesh geometry={PLANE_G} material={m} position={p} rotation={r} scale={[s[0] * sc, s[1] * sc, 1]} />;

/** a dome around a room: back-faced sphere with a gradient (never fogged) */
const Dome: React.FC<{c: V3; r: number; stops: [number, string][]; clouds?: string}> = ({c, r, stops, clouds}) => {
  const o = useMemo(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), new THREE.MeshBasicMaterial({map: paintDome(stops, clouds), side: THREE.BackSide, fog: false})); m.position.set(...c); return m; },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [c.join(','), r]);
  return <primitive object={o} />;
};

// ================= SKY =================
const SKY_C: V3 = [X_S, 30, 20];
/** keep cloud banks out of the camera zones (plane, falling seat, 92 board) */
const ZONES: [number, number, number, number, number, number][] = [
  [PLANE[0] - 30, PLANE[0] + 30, PLANE[1] - 12, PLANE[1] + 22, PLANE[2] - 12, PLANE[2] + 42],
  [GS[0] - 26, GS[0] + 26, GS[1] - 10, GS[1] + 26, GS[2] - 14, GS[2] + 32],
  [BOARD[0] - 16, BOARD[0] + 16, BOARD[1] - 15, BOARD[1] + 15, BOARD[2] - 4, BOARD[2] + 22],
];
const inZone = (p: V3, r: number) => ZONES.some((z) => p[0] > z[0] - r && p[0] < z[1] + r && p[1] > z[2] - r && p[1] < z[3] + r && p[2] > z[4] - r && p[2] < z[5] + r);
const StormStatic: React.FC = () => {
  const objs = useMeshes((b) => {
    const rnd = R(101), greys = ['#4a5068', '#565d78', '#3e4460', '#626a86', '#2e3348'];
    for (let n = 0, tries = 0; n < 150 && tries < 4000; tries++) {
      const a = rnd() * Math.PI * 2, d = 25 + rnd() * 70, p: V3 = [SKY_C[0] + Math.cos(a) * d, SKY_C[1] - 30 + rnd() * 95, SKY_C[2] + Math.sin(a) * d], r = 5 + rnd() * 9;
      if (inZone(p, r * 1.6)) continue; n++;
      for (let k = 0; k < 4; k++) b.add('storm', ICO, greys[Math.floor(rnd() * greys.length)], [p[0] + (rnd() - 0.5) * r * 1.6, p[1] + (rnd() - 0.5) * r * 0.5, p[2] + (rnd() - 0.5) * r * 1.6], [r * (0.6 + rnd() * 0.5), r * (0.45 + rnd() * 0.3), r * (0.6 + rnd() * 0.5)]);
    }
    // the cloud deck far under the falling seat (also hides the engine's floor shadow / halo that sit at y = 0 under her)
    for (let i = 0; i < 40; i++) { const x = GS[0] + (rnd() - 0.5) * 90, z = GS[2] + (rnd() - 0.5) * 90, r = 8 + rnd() * 8;
      b.add('storm', ICO, greys[i % 4], [x, -2 + rnd() * 4, z], [r * 1.4, r * 0.55, r * 1.3]); }
    b.add('storm', ICO, greys[1], [GS[0], -1, GS[2]], [12, 6, 12]);
  }, 'storm');
  return <Group objs={objs} />;
};
/** generic airliner, nose +x, split at x = 0 into a front and a rear part (they separate with brk) */
const planePart = (b: Build, front: boolean) => {
  const W = '#eeeae2', BL = '#2f5f9a', GR = '#c8ccd4', K = 'sky';
  if (front) {
    b.add(K, CYL, W, [3.015, 0, 0], [1.3, 5.97, 1.3], [0, 0, Math.PI / 2]);   // break face at x = +0.03 (the halves never share a face, COPLANAR)
    b.add(K, SPH, W, [6, -0.05, 0], [2.2, 1.28, 1.28]);
    b.box(K, '#2a2f44', [7.2, 0.45, 0], [0.7, 0.3, 1.5], [0, 0, -0.5]);   // cockpit windows
    b.box(K, BL, [3.015, -0.15, 0], [5.97, 0.2, 2.72]);                    // side stripe (stands 6 cm off the skin)
    b.box(K, GR, [0.9, -0.55, 0], [3.0, 0.22, 15], [0, 0.12, 0]);        // wings
    for (const z of [-3.6, 3.6]) { b.add(K, CYL, '#9aa0ac', [1.6, -1.15, z], [0.45, 2.0, 0.45], [0, 0, Math.PI / 2]); b.add(K, CYL, '#3a3f52', [2.62, -1.15, z], [0.32, 0.05, 0.32], [0, 0, Math.PI / 2]); }
    for (let x = 0.5; x < 5.2; x += 0.62) for (const z of [-1.3, 1.3]) b.box(K, '#2a2f44', [x, 0.38, z], [0.22, 0.26, 0.08]);
  } else {
    b.add(K, CYL, W, [-3.515, 0, 0], [1.3, 6.97, 1.3], [0, 0, Math.PI / 2]);   // break face at x = -0.03
    b.add(K, CONE, W, [-8.5, 0.2, 0], [1.3, 3, 1.3], [0, 0, Math.PI / 2]);
    b.box(K, BL, [-3.515, -0.15, 0], [6.97, 0.2, 2.72]);
    b.box(K, BL, [-8.4, 2.1, 0], [2.4, 3.0, 0.22], [0, 0, 0.35]);         // tail fin (plain blue, no airline name)
    b.box(K, GR, [-8.6, 0.45, 0], [1.6, 0.15, 5.5], [0, 0.15, 0]);        // stabilisers
    for (let x = -6.6; x < -0.4; x += 0.62) for (const z of [-1.3, 1.3]) b.box(K, '#2a2f44', [x, 0.38, z], [0.22, 0.26, 0.08]);
  }
  // the dark break disc (shows once it splits): its own one per half, faces at 0.015 / 0.02 from the seam, 10 mm off the hull's break face
  b.add(K, CYL, '#3a3040', [front ? 0.0175 : -0.0175, 0, 0], [1.22, 0.005, 1.22], [0, 0, Math.PI / 2]);
};
const Plane: React.FC<{f: number; brk: number}> = ({f, brk}) => {
  const fr = useMeshes((b) => planePart(b, true), 'planeF'), rr = useMeshes((b) => planePart(b, false), 'planeR');
  const t = f / 30, k = sm(brk);
  const debris = useMemo(() => { const r = R(55); return Array.from({length: 16}, () => ({d: [r() * 2 - 1, r() * 1.4 - 0.9, r() * 2 - 1] as V3, s: 0.2 + r() * 0.5, sp: r() * 6, c: r() < 0.5 ? '#eeeae2' : '#9aa0ac'})); }, []);
  return <group position={[PLANE[0], PLANE[1] + 0.25 * Math.sin(t * 1.7), PLANE[2]]} rotation={[0.04 * Math.sin(t * 2.1), 0, 0.03 * Math.sin(t * 1.3)]}>
    <group position={[3 * k, -2.5 * k, 0.5 * k]} rotation={[0.2 * k, 0, -0.35 * k]}><Group objs={fr} /></group>
    <group position={[-3.5 * k, -5 * k, -0.5 * k]} rotation={[-0.3 * k, 0, 0.7 * k]}><Group objs={rr} /></group>
    {brk > 0.01 && debris.map((q, i) => <mesh key={i} geometry={BOX} material={cm(q.c, false)} position={[q.d[0] * 7 * k, q.d[1] * 7 * k, q.d[2] * 7 * k]} rotation={[q.sp * k, q.sp * 0.7 * k, 0]} scale={[q.s, q.s * 0.15, q.s * 0.7]} />)}
  </group>;
};
/** the lightning bolt: zigzag from the cloud top onto the rear of the plane */
const BOLT_PTS = (() => { const r = R(77), a: V3 = [PLANE[0] + 2, PLANE[1] + 34, PLANE[2] - 3], b: V3 = [PLANE[0] - 4.5, PLANE[1] + 1.3, PLANE[2]], o: V3[] = [];
  for (let i = 0; i <= 9; i++) { const u = i / 9, j = i === 0 || i === 9 ? 0 : 1; o.push([a[0] + (b[0] - a[0]) * u + j * (r() - 0.5) * 4, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u + j * (r() - 0.5) * 2]); } return o; })();
const Bolt: React.FC<{k: number}> = ({k}) => {
  if (k < 0.02) return null;
  return <group>{BOLT_PTS.slice(1).map((p, i) => { const q = BOLT_PTS[i], d = new THREE.Vector3(p[0] - q[0], p[1] - q[1], p[2] - q[2]), L = d.length(), mid: V3 = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2];
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    return <group key={i}><mesh geometry={BOX} material={om('bolt', '#f4f8ff', k)} position={mid} quaternion={quat} scale={[0.22, L, 0.22]} />
      <mesh geometry={BOX} material={om('boltG', '#8fa8ff', 0.45 * k, true)} position={mid} quaternion={quat} scale={[0.9, L, 0.9]} /></group>; })}</group>;
};
/** the date card fades out: its own see-through material (never a solid for the probes) */
let _dateM: THREE.MeshToonMaterial | null = null;
const dateMat = (o: number) => { if (!_dateM) _dateM = lookToon({map: dateTex(), transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide}); _dateM.opacity = o; return _dateM; };
const dateTex = () => card('date', 1024, 272, (g, w, h) => { g.fillStyle = '#b2271f'; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 36); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#fbf3e0'; fit(g, '24 DECEMBER 1971', w - 110, 132); g.fillText('24 DECEMBER 1971', w / 2, h / 2 + 8); });
/** clouds streaming up past the falling seat + wind streaks (recycled: sizes through the particle registry) */
const CSTREAM = particle('sky.cloudStream', (u) => (0.7 + 0.6 * u) * puffEnv(u));
const STREAK = particle('sky.windStreak', (u) => puffEnv(u));
const STREAM_P = (() => { const r = R(303), o: {a: number; d: number; ph: number; s: number; c: string}[] = [];
  while (o.length < 30) { const a = r() * Math.PI * 2, d = 4 + r() * 16; if (Math.cos(a) > 0.1 && Math.abs(Math.sin(a)) * d < 9) continue;   // never between the cameras (+z side) and her
    o.push({a, d, ph: r(), s: 1.6 + r() * 2.4 + d * 0.15, c: ['#7a82a0', '#8e96b2', '#6a7290'][o.length % 3]}); } return o; })();
const STREAK_P = (() => { const r = R(404), o: {a: number; d: number; ph: number}[] = [];
  while (o.length < 24) { const a = r() * Math.PI * 2, d = 1.4 + r() * 3.5; if (Math.cos(a) > 0.25) continue; o.push({a, d, ph: r()}); } return o; })();
const FallStream: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  return <group>
    {STREAM_P.map((q, i) => { const u = (t * 0.55 + q.ph) % 1, s = q.s * CSTREAM(u); if (s < 0.01) return null;
      return <mesh key={'c' + i} geometry={ICO} material={cm(q.c, false)} position={[GS[0] + Math.sin(q.a) * q.d, GS[1] - 30 + u * 60, GS[2] + Math.cos(q.a) * q.d]} scale={[s, s * 0.7, s]} />; })}
    {STREAK_P.map((q, i) => { const u = (t * 1.6 + q.ph) % 1, k = STREAK(u); if (k < 0.01) return null;
      return <mesh key={'s' + i} geometry={BOX} material={om('streak', '#e8eeff', 0.45)} position={[GS[0] + Math.sin(q.a) * q.d, GS[1] - 7 + u * 15, GS[2] + Math.cos(q.a) * q.d]} scale={[0.035, 3.2 * k, 0.035]} />; })}
  </group>;
};
/** the "3 KM" height bar: the marker runs from 3 KM down to 0 */
const altTex = () => card('alt', 192, 640, (g, w, h) => { g.fillStyle = '#1f2638'; g.beginPath(); g.roundRect(6, 6, w - 12, h - 12, 24); g.fill(); g.lineWidth = 10; g.strokeStyle = '#fbf3e0'; g.stroke();
  g.fillStyle = '#e8302a'; g.fillRect(20, 20, w - 40, 96); g.fillStyle = '#fbf3e0'; fit(g, '3 KM', w - 50, 60); g.fillText('3 KM', w / 2, 70);
  g.fillStyle = '#fbf3e0'; g.fillRect(w / 2 - 5, 140, 10, h - 230); for (let y = 140; y <= h - 90; y += 41) g.fillRect(w / 2 - 26, y, 52, 6);
  fit(g, '0', w - 60, 56); g.fillText('0', w / 2, h - 50); });
const altY = (px: number) => ALT[1] + 0.88 * (1 - 2 * px / 640);   // canvas row -> world y on the 1.76 m card
const ALT_TOP = altY(140), ALT_BOT = altY(640 - 90);
/** the "92" board: a grid of 92 seat icons that go dark, one stays lit */
const LIT_I = 56;
const DARK_ORDER = (() => { const r = R(92), a = Array.from({length: 92}, (_, i) => i).filter((i) => i !== LIT_I); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; })();
const boardTex = (n: number, lit: boolean) => card(`b92:${n}:${lit}`, 800, 1000, (g, w, h) => {
  g.fillStyle = '#172033'; g.fillRect(0, 0, w, h); g.lineWidth = 14; g.strokeStyle = '#fbf3e0'; g.strokeRect(10, 10, w - 20, h - 20);
  const dark = new Set(DARK_ORDER.slice(0, n));
  for (let i = 0; i < 92; i++) { const c = i % 10, r = Math.floor(i / 10), x = 60 + 34 + 68 * c, y = 360 + 31 + 62 * r, on = !dark.has(i), me = i === LIT_I && lit;
    g.fillStyle = me ? '#fff3a0' : on ? '#f2b234' : '#3a4256'; g.beginPath(); g.roundRect(x - 22, y - 24, 44, 22, 6); g.fill(); g.beginPath(); g.roundRect(x - 22, y - 2, 44, 20, 5); g.fill();
    if (me) { g.lineWidth = 6; g.strokeStyle = '#ffffff'; g.beginPath(); g.arc(x, y - 3, 36, 0, 7); g.stroke(); } }
});
const n92Tex = () => card('n92', 512, 300, (g, w, h) => { g.fillStyle = '#f2b234'; fit(g, '92', w - 40, 260); g.lineWidth = 16; g.strokeStyle = INK; g.strokeText('92', w / 2, h / 2 + 10); g.fillText('92', w / 2, h / 2 + 10); });

// ================= SEAT (the airline seat row she is strapped into) =================
const SeatRow: React.FC = () => {
  const objs = useMeshes((b) => {
    const F = '#4a5f8a', D = '#2f3a52', K = 'col', z0 = -0.18;
    b.box(K, '#3a3d48', [0, 0.2, z0], [1.5, 0.4, 0.44]);
    for (const x of [-0.55, 0, 0.55]) { b.box(K, F, [x, 0.43, z0], [0.48, 0.08, 0.52]); b.box(K, F, [x, 0.845, z0 - 0.24], [0.46, 0.75, 0.1]); b.box(K, '#eef0f4', [x, 1.12, z0 - 0.18], [0.3, 0.16, 0.03]); }
    for (const x of [-0.83, -0.275, 0.275, 0.83]) b.box(K, D, [x, 0.66, z0 - 0.02], [0.05, 0.06, 0.42]);
    for (const x of [-0.83, 0.83]) b.box(K, D, [x, 0.55, z0 - 0.2], [0.05, 0.2, 0.05]);
    b.box(K, '#c8a040', [0, 0.56, 0.06], [0.42, 0.045, 0.02]);   // the seat belt across her lap
  }, 'seat');
  return <Group objs={objs} />;
};

// ================= JUNGLE =================
const nearSeg = (x: number, z: number, a: [number, number], b: [number, number]) => { const dx = b[0] - a[0], dz = b[1] - a[1], u = cl(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)); return Math.hypot(x - a[0] - u * dx, z - a[1] - u * dz); };
/** open ground the cameras look through: the crash clearing, the stream walk, the canopy view corridor */
const openAt = (x: number, z: number) => Math.hypot(x - WAKE[0], z - WAKE[2]) < 7 || (z > WAKE[2] && z < WAKE[2] + 18 && Math.abs(x - WAKE[0]) < 0.75 * (z - WAKE[2]) + 4)
  || (x > X_J - 30 && x < X_J - 3 && z > STREAM_Z - 3.2 && z < STREAM_Z + 14);
const lowAt = (x: number, z: number) => x > CANOPY[0] - 16 && x < CANOPY[0] + 22 && z > CANOPY[2] + 3.5 && z < CANOPY[2] + 46;
const JungleStatic: React.FC = () => {
  const objs = useMeshes((b) => {
    const rnd = R(211), greens = ['#2f6a34', '#3c7a3a', '#2a5a30', '#4a8a44', '#356e2e'], barks = ['#5a4232', '#6a4e38', '#4a3828'];
    b.box('dirt', '#6a6a3e', [X_J, -0.05, -10], [240, 0.1, 240], undefined, [4, 4]);
    // trees
    for (let gx = -95; gx <= 95; gx += 5.2) for (let gz = -100; gz <= 70; gz += 5.2) {
      const x = X_J + gx + (rnd() - 0.5) * 3.6, z = gz + (rnd() - 0.5) * 3.6;
      if (Math.hypot(x - X_J, z + 10) > 100 || openAt(x, z) || Math.hypot(x - CANOPY[0], z - CANOPY[2]) < 3.5) { rnd(); rnd(); continue; }
      const low = lowAt(x, z), H = low ? 4 + rnd() * 3 : 10 + rnd() * 5, tr = 0.22 + rnd() * 0.25;
      b.add('col', CYL, barks[Math.floor(rnd() * 3)], [x, H / 2 - 0.15, z], [tr, H + 0.3, tr]);   // foot 15 cm into the ground (COPLANAR with the floor top)
      const n = low ? 2 : 3; for (let k = 0; k < n; k++) { const r = (low ? 1.8 : 2.6) + rnd() * 1.4;
        b.add('col', ICO, greens[Math.floor(rnd() * greens.length)], [x + (rnd() - 0.5) * 2.4, H + (rnd() - 0.2) * 1.4, z + (rnd() - 0.5) * 2.4], [r, r * 0.7, r]); }
      if (!low && rnd() < 0.35) b.add('col', CYL, '#3e6a2e', [x + 0.6, H - 3.5, z + 0.3], [0.035, 7, 0.035]);   // hanging vine
    }
    // the tree she lands on (its crown top at the landing height) + crowns round it
    b.add('col', CYL, barks[0], [CANOPY[0], 5.35, CANOPY[2]], [0.4, 11.3, 0.4]);
    b.add('col', ICO, greens[1], [CANOPY[0], CANOPY[1] - 2.4, CANOPY[2]], [3.4, 2.6, 3.2]);
    for (const [dx, dz, r] of [[-3.6, -1, 2.8], [3.4, -1.6, 3.0], [0.4, -3.8, 3.2], [-2.6, 2.4, 2.2], [2.8, 2.2, 2.4]]) b.add('col', ICO, greens[(dx > 0 ? 3 : 0)], [CANOPY[0] + dx, CANOPY[1] - 2.8, CANOPY[2] + dz], [r, r * 0.7, r]);
    // undergrowth: ferns and bushes (not in the clearing / camera corridors)
    for (let i = 0; i < 900; i++) { const x = X_J + (rnd() - 0.5) * 150, z = -10 + (rnd() - 0.5) * 150, s = 0.4 + rnd() * 0.8;
      if (openAt(x, z) && !(Math.hypot(x - WAKE[0], z - WAKE[2]) > 4.5 && Math.hypot(x - WAKE[0], z - WAKE[2]) < 7 && z < WAKE[2])) continue;
      if (Math.abs(z - STREAM_Z) < 1.2) continue;
      if (rnd() < 0.55) b.add('leaf', CONE, greens[i % 5], [x, s * 0.45 - 0.03, z],   // base 3 cm under the floor top (double-sided base, COPLANAR)
 [s * 0.9, s * 0.9, s * 0.9], [0, rnd() * 3, 0]);
      else b.add('col', ICO, greens[(i + 2) % 5], [x, s * 0.35, z], [s, s * 0.6, s]); }
    // the stream bed: dark wet stones on both banks
    for (let x = X_J - 60; x < X_J + 30; x += 0.9) for (const e of [-1, 1]) { const s = 0.12 + rnd() * 0.18;
      b.add('col', SPH, rnd() < 0.5 ? '#6a6a62' : '#5a5a54', [x + rnd() * 0.5, s * 0.3, STREAM_Z + e * (0.78 + rnd() * 0.15)], [s * 1.4, s, s * 1.2]); }
    // crash clearing: broken branches and torn leaves round the seat
    for (const [dx, dz, ry, L] of [[1.6, -1.2, 0.4, 2.2], [-1.8, 0.6, -0.9, 1.6], [0.4, -2.4, 1.3, 2.6]]) b.add('col', CYL, barks[1], [WAKE[0] + dx, 0.1, WAKE[2] + dz], [0.08, L, 0.08], [Math.PI / 2, ry, 0]);
    for (let i = 0; i < 40; i++) { const a = rnd() * 7, d = 0.9 + rnd() * 3; b.add('leaf', PLANE_G, greens[i % 5], [WAKE[0] + Math.cos(a) * d, 0.015, WAKE[2] + Math.sin(a) * d], [0.28, 0.16, 1], [-Math.PI / 2, 0, rnd() * 3]); }
  }, 'jungle');
  return <Group objs={objs} />;
};
const Water: React.FC<{f: number; p: V3; s: [number, number]; flow: number; key2: string; col: string}> = ({f, p, s, flow, key2, col}) => {
  const m = useMemo(() => { const t = paintWater(); t.repeat.set(s[0] / 3, s[1] / 3); return lookToon({map: t, color: col}); }, [key2]);   // eslint-disable-line react-hooks/exhaustive-deps
  (m.map as THREE.Texture).offset.x = (f / 30) * flow;
  return <mesh geometry={PLANE_G} material={m} position={p} rotation={[-Math.PI / 2, 0, 0]} scale={[s[0], s[1], 1]} receiveShadow />;
};
/** leaves bursting from the canopy as the seat lands (one shot, not recycled) */
const LEAVES = (() => { const r = R(808); return Array.from({length: 36}, () => ({d: [r() * 2 - 1, 0.3 + r() * 1.2, r() * 2 - 1] as V3, sp: r() * 8, c: ['#3c7a3a', '#4a8a44', '#2f6a34'][Math.floor(r() * 3)]})); })();
const Burst: React.FC<{k: number}> = ({k}) => { if (k <= 0 || k >= 1) return null; const e = 1 - (1 - k) * (1 - k);
  return <group>{LEAVES.map((q, i) => <mesh key={i} geometry={PLANE_G} material={cm(q.c)} position={[CANOPY[0] + q.d[0] * 4 * e, CANOPY[1] + 0.3 + q.d[1] * 3 * e - 2.5 * k * k, CANOPY[2] + q.d[2] * 4 * e]}
    rotation={[q.sp * k, q.sp * 0.6 * k, 0]} scale={0.32 * (1 - k * 0.8)} />)}</group>; };
/** rain over the stream walk (recycled drops through the registry) */
const RAIN = particle('jungle.rain', (u) => puffEnv(u));
const RAIN_P = (() => { const r = R(505); return Array.from({length: 260}, () => ({x: X_J - 24 + r() * 20, z: STREAM_Z - 6 + r() * 14, ph: r()})); })();
const Rain: React.FC<{f: number; k: number}> = ({f, k}) => { if (k <= 0) return null; const t = f / 30;
  return <group>{RAIN_P.map((q, i) => { const u = (t * 1.7 + q.ph) % 1, s = RAIN(u); if (s < 0.02) return null;
    return <mesh key={i} geometry={BOX} material={om('rain', '#dfe8ff', 0.5 * k)} position={[q.x, 6.5 - u * 7, q.z]} scale={[0.02, 0.55 * s, 0.02]} />; })}</group>; };
/** insects buzzing round her head */
const Bugs: React.FC<{f: number; k: number; p: V3 | null}> = ({f, k, p}) => { if (k <= 0 || !p) return null; const t = f / 30;
  return <group>{Array.from({length: 9}, (_, i) => { const a = t * (3 + i * 0.37) + i * 2.1, r = 0.35 + 0.12 * Math.sin(t * 2 + i);
    return <mesh key={i} geometry={SPH} material={cm('#1e1a22')} position={[p[0] + Math.cos(a) * r, 1.25 + 0.25 * Math.sin(a * 1.3 + i), p[2] - 0.25 + Math.sin(a) * r * 0.5]} scale={0.022 * k} />; })}</group>; };

// ================= MEMORY: the father's study =================
const MemoryStatic: React.FC = () => {
  const objs = useMeshes((b) => {
    const {x0, x1, z1, h} = ROOM_M, cx = (x0 + x1) / 2, wall = '#e9d8b8', low = '#7a5a3a';
    b.box('col', wall, [cx, h / 2, -0.15], [x1 - x0 + 0.4, h + 0.2, 0.3]);
    b.box('col', low, [cx, 0.45, 0.02], [x1 - x0, 0.9, 0.06]); b.box('col', '#5a3e28', [cx, 0.92, 0.055], [x1 - x0, 0.05, 0.05]);
    for (const e of [x0 - 0.1, x1 + 0.1]) b.box('col', wall, [e, h / 2, z1 / 2], [0.2, h + 0.2, z1]);
    b.box('boards', '#a87a4a', [cx, -0.01, z1 / 2], [x1 - x0 + 0.4, 0.02, z1], undefined, [1, 1]);
    b.box('col', '#f2e6cc', [cx, h + 0.1, z1 / 2], [x1 - x0 + 0.4, 0.2, z1]);
    // desk + chair (he sits behind it, facing +z)
    const [dx, , dz] = DESK; b.box('col', '#5a3a26', [dx, 0.73, dz], [1.6, 0.06, 0.8]); b.box('col', '#4a3020', [dx, 0.35, dz + 0.37], [1.5, 0.62, 0.04]);
    for (const e of [-1, 1]) b.box('col', '#4a3020', [dx + e * 0.74, 0.35, dz], [0.08, 0.7, 0.74]);
    b.box('col', '#7a5030', [dx, 0.47, dz - 0.74], [0.55, 0.06, 0.5]); b.box('col', '#7a5030', [dx, 0.85, dz - 1.0], [0.55, 0.7, 0.06]);
    for (const [a, c] of [[-0.24, -0.97], [0.24, -0.97], [-0.24, -0.53], [0.24, -0.53]]) b.box('col', '#5a3420', [dx + a, 0.22, dz + c], [0.05, 0.44, 0.05]);
    // on the desk: an open notebook, a magnifier, a specimen jar, books
    b.box('col', '#f6f0de', [dx + 0.25, 0.77, dz + 0.1], [0.5, 0.02, 0.34], [0, 0.15, 0]); b.box('col', '#3a3a40', [dx + 0.25, 0.785, dz + 0.1], [0.01, 0.01, 0.3], [0, 0.15, 0]);
    b.add('col', CYL, '#b8d8c8', [dx - 0.5, 0.88, dz - 0.15], [0.1, 0.24, 0.1]); b.add('col', SPH, '#4a8a44', [dx - 0.5, 0.86, dz - 0.15], [0.06, 0.08, 0.06]);
    b.add('col', CYL, '#3a3040', [dx - 0.1, 0.77, dz + 0.22], [0.07, 0.015, 0.07]);
    for (let k = 0; k < 3; k++) b.box('col', ['#8a3a2a', '#2f5a3a', '#3d4a66'][k], [dx + 0.6, 0.79 + k * 0.05, dz - 0.2], [0.3, 0.05, 0.22], [0, (k - 1) * 0.12, 0]);
    // bookshelf on the left, a butterfly case and leaf prints on the wall, a plant
    b.box('col', '#5a3a26', [x0 + 0.9, 1.1, 0.25], [1.4, 2.2, 0.42]);
    for (let s = 0; s < 4; s++) { b.box('col', '#4a3020', [x0 + 0.9, 0.3 + s * 0.52, 0.5], [1.34, 0.04, 0.02]);
      for (let k = 0; k < 9; k++) b.box('col', ['#8a3a2a', '#2f5a3a', '#3d4a66', '#c8a040', '#6a4a7a'][(k + s) % 5], [x0 + 0.32 + k * 0.14, 0.47 + s * 0.52, 0.35], [0.1, 0.28 + ((k * 7 + s) % 3) * 0.04, 0.24]); }   // spines stand 1 cm proud of the shelf face (COPLANAR)
    b.box('col', '#5a3a26', [x0 + 2.6, 1.95, 0.03], [0.62, 0.48, 0.03]); b.box('col', '#f4ead6', [x0 + 2.6, 1.95, 0.05], [0.54, 0.4, 0.01]);
    for (const [x, y, c] of [[-0.12, 0.06, '#e8a030'], [0.12, 0.04, '#3a8ad0'], [0, -0.1, '#d04a3a']] as [number, number, string][]) b.box('col', c, [x0 + 2.6 + x, 1.95 + y, 0.062], [0.1, 0.06, 0.008]);
    b.add('col', CYL, '#8a5a3a', [x1 - 0.6, 0.25, 0.7], [0.22, 0.5, 0.22]); for (let k = 0; k < 6; k++) b.add('leaf', CONE, '#3c7a3a', [x1 - 0.6 + Math.cos(k) * 0.12, 0.8, 0.7 + Math.sin(k) * 0.12], [0.18, 0.7, 0.18], [Math.cos(k) * 0.4, 0, Math.sin(k) * 0.4]);
    // the map's wooden frame on the wall + the hanging lamp
    b.box('col', '#5a3a26', [MAP[0], MAP[1], 0.015], [1.72, 1.32, 0.03]);
    b.add('col', CYL, '#3a3a40', [dx, h - 0.35, dz], [0.02, 0.7, 0.02]); b.add('col', CONE, '#2f5a3a', [dx, h - 0.75, dz], [0.28, 0.2, 0.28]);
  }, 'memory');
  return <Group objs={objs} />;
};
/** the drawn map: 0 paper, 1 water, 2 + the stream running downhill, 3 + people and a hut at the bottom */
const mapTex = (step: number) => card('map' + step, 640, 480, (g, w, h) => {
  g.fillStyle = '#f2e6c8'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(120,90,50,.35)'; g.lineWidth = 3;
  for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, 90 + i * 34); for (let x = 0; x <= w; x += 40) g.lineTo(x, 90 + i * 34 + Math.sin(x * 0.02 + i) * 14 + x * 0.12); g.stroke(); }   // hill contours
  g.fillStyle = 'rgba(60,110,50,.5)'; for (let i = 0; i < 16; i++) { const x = 30 + (i * 97) % (w - 60), y = 40 + (i * 53) % 140; g.beginPath(); g.moveTo(x, y - 16); g.lineTo(x - 11, y + 8); g.lineTo(x + 11, y + 8); g.fill(); }   // trees
  if (step >= 1) { g.fillStyle = '#2f7fd0'; g.beginPath(); g.moveTo(120, 50); g.quadraticCurveTo(150, 95, 120, 110); g.quadraticCurveTo(90, 95, 120, 50); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); }
  if (step >= 2) { g.strokeStyle = '#2f7fd0'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(120, 115); g.bezierCurveTo(200, 200, 260, 170, 330, 260); g.bezierCurveTo(390, 330, 440, 320, 500, 380); g.stroke();
    g.strokeStyle = '#c8202a'; g.lineWidth = 8; g.beginPath(); g.moveTo(230, 150); g.lineTo(330, 225); g.stroke(); g.fillStyle = '#c8202a'; g.beginPath(); g.moveTo(350, 240); g.lineTo(312, 234); g.lineTo(336, 206); g.fill(); }
  if (step >= 3) { g.fillStyle = '#8a5a32'; g.fillRect(520, 360, 70, 46); g.fillStyle = '#c8a45a'; g.beginPath(); g.moveTo(510, 362); g.lineTo(555, 322); g.lineTo(600, 362); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.strokeRect(520, 360, 70, 46);
    for (const x of [450, 480]) { g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(x, 392, 9, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x, 401); g.lineTo(x, 430); g.moveTo(x - 12, 412); g.lineTo(x + 12, 412); g.moveTo(x, 430); g.lineTo(x - 9, 448); g.moveTo(x, 430); g.lineTo(x + 9, 448); g.stroke(); } }
  g.lineWidth = 8; g.strokeStyle = 'rgba(36,23,38,.6)'; g.strokeRect(4, 4, w - 8, h - 8);
});

// ================= RIVER =================
const RiverStatic: React.FC = () => {
  const objs = useMeshes((b) => {
    const rnd = R(611), greens = ['#2f6a34', '#3c7a3a', '#4a8a44', '#356e2e'];
    b.box('grass', '#7a9a4a', [X_R, -0.05, (RIVER_Z + 100) / 2], [240, 0.1, 100 - RIVER_Z], undefined, [2, 2]);
    b.box('dirt', '#7a6448', [X_R, -0.04, RIVER_Z + 0.5], [240, 0.12, 1.4], undefined, [3, 3]);                 // muddy bank edge
    b.box('col', '#2e3e40', [X_R, -0.7, -45], [240, 0.2, 90]);                                                   // river bed under the water
    b.box('grass', '#6a8a42', [X_R, 0.05, -82], [240, 0.3, 60], undefined, [2, 2]);                             // far bank
    for (let i = 0; i < 260; i++) { const x = X_R + (rnd() - 0.5) * 200, z = -56 - rnd() * 40, H = 7 + rnd() * 6;
      b.add('col', CYL, '#5a4232', [x, H / 2 - 0.15, z], [0.3, H + 0.3, 0.3]); for (let k = 0; k < 2; k++) { const r = 2.4 + rnd() * 1.6; b.add('col', ICO, greens[(i + k) % 4], [x + (rnd() - 0.5) * 2, H + rnd(), z + (rnd() - 0.5) * 2], [r, r * 0.7, r]); } }
    // near-bank trees round the clearing (left, right and behind the cameras)
    for (let i = 0; i < 200; i++) { const a = rnd() * Math.PI * 2, d = 24 + rnd() * 62, x = X_R + Math.cos(a) * d, z = 4 + Math.sin(a) * d;
      if (z < RIVER_Z + 1) { continue; } const H = 8 + rnd() * 6;
      b.add('col', CYL, '#5a4232', [x, H / 2 - 0.15, z], [0.3, H + 0.3, 0.3]); for (let k = 0; k < 2; k++) { const r = 2.4 + rnd() * 1.6; b.add('col', ICO, greens[(i + k) % 4], [x + (rnd() - 0.5) * 2, H + rnd(), z + (rnd() - 0.5) * 2], [r, r * 0.7, r]); } }
    for (let i = 0; i < 120; i++) { const x = X_R + (rnd() - 0.5) * 60, z = RIVER_Z + 2 + rnd() * 30, s = 0.4 + rnd() * 0.6; if (Math.abs(x - X_R) < 12 && z < 8) continue;
      b.add('leaf', CONE, greens[i % 4], [x, s * 0.45 - 0.03, z], [s * 0.9, s * 0.9, s * 0.9]); }
    // the hut: plank walls, a dark door, a thatched pyramid roof; a woodpile
    const [hx, , hz] = HUT; b.box('boards', '#9a744a', [hx, 0.975, hz], [3.0, 2.05, 2.6], undefined, [1, 1]);   // foot 5 cm into the ground
    b.box('col', '#3a2a20', [hx - 0.5, 0.87, hz + 1.31], [0.8, 1.7, 0.06]); b.box('col', '#3a2a20', [hx + 0.85, 1.25, hz + 1.31], [0.6, 0.45, 0.06]);
    b.add('col', PYR, '#c8a45a', [hx, 2.7, hz], [2.7, 1.4, 2.7], [0, Math.PI / 4, 0]);
    for (let k = 0; k < 9; k++) b.add('col', CYL, '#7a5a3a', [hx + 2.0, 0.12 + Math.floor(k / 3) * 0.22, hz - 0.6 + (k % 3) * 0.26], [0.11, 1.0, 0.11], [Math.PI / 2, 0, 0]);
    // the log she sits on (top at 0.47 m), the mooring post and rope, the dugout boat on the water
    b.add('col', CYL, '#6a4e38', [LOG[0], 0.235, LOG[2]], [0.235, 1.8, 0.235], [0, 0, Math.PI / 2]);
    b.add('col', CYL, '#5a4232', [BOAT[0] + 2.6, 0.5, RIVER_Z + 0.4], [0.08, 1.1, 0.08]);
    b.add('col', CYL, '#c8b088', [BOAT[0] + 2.35, 0.32, (RIVER_Z + 0.4 + BOAT[2]) / 2 + 0.2], [0.015, 1.1, 0.015], [Math.PI / 2 - 0.15, 0.5, 0]);
    b.box('col', '#6a4a30', [BOAT[0], 0.1, BOAT[2]], [4.2, 0.4, 0.9]); b.box('col', '#3a2a1e', [BOAT[0], 0.26, BOAT[2]], [3.7, 0.1, 0.62]);
    b.add('col', CONE, '#6a4a30', [BOAT[0] + 2.35, 0.12, BOAT[2]], [0.45, 0.5, 0.36], [0, 0, -Math.PI / 2]); b.add('col', CONE, '#6a4a30', [BOAT[0] - 2.35, 0.12, BOAT[2]], [0.45, 0.5, 0.36], [0, 0, Math.PI / 2]);
    b.box('col', '#8a6a44', [BOAT[0] + 0.4, 0.36, BOAT[2] + 0.1], [1.6, 0.05, 0.12], [0, 0.3, 0.1]);   // paddle
  }, 'river');
  return <Group objs={objs} />;
};
const day10Tex = () => card('day10', 640, 240, (g, w, h) => { g.fillStyle = '#d8b07a'; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 30); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(90,60,30,.35)'; g.lineWidth = 4; for (let y = 50; y < h - 20; y += 44) { g.beginPath(); g.moveTo(30, y); g.lineTo(w - 30, y + 6); g.stroke(); }
  g.fillStyle = INK; fit(g, 'DAY 10', w - 100, 150); g.fillText('DAY 10', w / 2, h / 2 + 8); });

// ================= the set =================
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const STORM_DOME: [number, string][] = [[0, '#121626'], [0.32, '#262d4a'], [0.5, '#4a5476'], [0.62, '#3a4262'], [1, '#181c2c']];
const JUNGLE_DOME: [number, string][] = [[0, '#8fb0c4'], [0.42, '#c8dcd4'], [0.5, '#a8c4a0'], [0.56, '#3e5e36'], [1, '#22361e']];
const RIVER_DOME: [number, string][] = [[0, '#3c7fd6'], [0.36, '#7fb2e8'], [0.48, '#d8e8f2'], [0.52, '#6a8a52'], [1, '#2e4a2a']];
const MEMORY_DOME: [number, string][] = [[0, '#3a2a20'], [1, '#2a1e18']];
export const SetBefore: React.FC<P> = ({f, st}) => {
  const fx = st.fx, t = f / 30, girl = st.people.find((p) => p.who === 'youngwoman');
  const storm = MATS().storm as THREE.MeshToonMaterial; storm.emissive.set('#9ab0ff').multiplyScalar(0.9 * fx.glow);
  return (<>
    {/* SKY */}
    <Dome c={SKY_C} r={DOME_R} stops={STORM_DOME} />
    <StormStatic />
    {fx.plane > 0 && <Plane f={f} brk={fx.brk} />}
    <Bolt k={fx.bolt} />
    {fx.date > 0.01 && <Q m={dateMat(fx.date)} p={DATE} s={[6.4, 1.7]} />}
    {fx.stream > 0 && <FallStream f={f} />}
    {fx.alt > 0 && <group>
      <mesh geometry={BOX} material={cm('#1a1f2e', false)} position={[ALT[0], ALT[1], ALT[2] - 0.02]} scale={[0.62 * pop(fx.alt), 1.82 * pop(fx.alt), 0.04]} />
      <Q m={tm(altTex(), 'alt', {fog: false})} p={[ALT[0], ALT[1], ALT[2] + 0.02]} s={[0.56, 1.76]} sc={pop(fx.alt)} />
      <mesh geometry={BOX} material={cm('#ffd24a', false)} position={[ALT[0], ALT_TOP + (ALT_BOT - ALT_TOP) * fx.altK, ALT[2] + 0.05]} scale={[0.3 * pop(fx.alt), 0.07 * pop(fx.alt), 0.02]} />
    </group>}
    <group>
      <mesh geometry={BOX} material={cm('#2a3048', false)} position={[BOARD[0], BOARD[1], BOARD[2] - 0.05]} scale={[4.3, 5.3, 0.1]} />
      <Q m={tm(boardTex(Math.floor(fx.dark * 91 + 1e-6), fx.lit > 0.5), `b92:${Math.floor(fx.dark * 91 + 1e-6)}:${fx.lit > 0.5}`, {fog: false})} p={[BOARD[0], BOARD[1], BOARD[2] + 0.03]} s={[4, 5]} />
      <Q m={tm(n92Tex(), 'n92', {alpha: true, fog: false})} p={[BOARD[0], BOARD[1] + 1.55, BOARD[2] + 0.07]} s={[2.4, 1.4]} sc={pop(fx.board)} />
      {fx.lit > 0 && <mesh geometry={PLANE_G} material={om('lit', '#fff3a0', 0.35 * fx.lit * (0.8 + 0.2 * Math.sin(t * 6)), true)} position={[BOARD[0] + 0.51, BOARD[1] - 1.0, BOARD[2] + 0.1]} scale={0.7} />}
    </group>
    {/* the seat she is strapped into (follows her through sky, canopy and the forest floor) */}
    <group position={[fx.seatX, fx.seatY, fx.seatZ]} rotation={[0, fx.seatR, 0]}><SeatRow /></group>
    {/* JUNGLE */}
    <Dome c={[X_J, 0, 0]} r={DOME_R} stops={JUNGLE_DOME} />
    <JungleStatic />
    <Water f={f} p={[X_J - 15, 0.012, STREAM_Z]} s={[90, 1.4]} flow={-0.35} key2="stream" col="#7fb8d8" />
    <Burst k={fx.burst} />
    <Rain f={f} k={fx.rain} />
    <Bugs f={f} k={fx.bugs} p={girl && girl.p[0] > X_J - 40 && girl.p[0] < X_J + 40 ? girl.p : null} />
    {/* MEMORY */}
    <Dome c={[X_M, 0, 0]} r={60} stops={MEMORY_DOME} />
    <MemoryStatic />
    <Q m={tm(mapTex(fx.map), 'map' + fx.map)} p={MAP} s={[1.6, 1.2]} />
    {/* RIVER */}
    <Dome c={[X_R, 0, 0]} r={DOME_R} stops={RIVER_DOME} clouds="rgba(255,255,255,.9)" />
    <RiverStatic />
    <Water f={f} p={[X_R, -0.08, -45]} s={[240, 80]} flow={0.05} key2="river" col="#5a8aa8" />
    <mesh geometry={BOX} material={cm('#5a3a26')} position={[DAY10[0], DAY10[1], DAY10[2] - 0.04]} scale={[3.3 * pop(fx.day10), 1.28 * pop(fx.day10), 0.04]} visible={fx.day10 > 0} />
    <Q m={tm(day10Tex(), 'day10')} p={[DAY10[0], DAY10[1], DAY10[2] + 0.01]} s={[3.2, 1.2]} sc={fx.day10 > 0 ? pop(fx.day10) : 0} />
  </>);
};
export const SetAfter: React.FC<P> = () => null;
