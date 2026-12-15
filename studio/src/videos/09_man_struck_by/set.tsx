// SET - "09_man_struck_by": no kit has a forest national park, so this story builds its own sets in the kits' language (flat toon
// solids with vertex colours, painted canvas textures, the ink pass, dark ink #241726, orange / teal):
//   MEADOW   a wide grassy field under a storm sky: picnic blankets, planted parasols, a lone tree far away (the hook bolt hits it).
//   TOWER    a wooden fire watchtower on a ridge, rolling blue forested hills all round.
//   ROAD     a mountain road through pine forest; the open green ranger jeep (windscreen folded down) drives along it.
//   TRAIL    a forest clearing: the log ranger station (porch, bench, water bucket, the strike-counter board with seven bolt slots),
//            the SHENANDOAH NATIONAL PARK sign, the dirt path; the little cloud that follows him.
//   LAKE     a calm lake, a wooden dock, reeds, pine shore; the fishing rod; stormy, then at sunset for the ending.
//   EXHIBIT  a calm hall: GUINNESS WORLD RECORDS banner, the framed record with ROY SULLIVAN, the scorched hat in its glass case.
//   SKY      big toon storm clouds seen from below; the ending's fan of seven bolts.
// Hero props: THE BOLT (thick zig-zag, glowing yellow-white with an ink edge; one component for every strike) and THE RANGER HAT.
// Non-graphic: every strike is a flash, smoke puffs and a spark.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {lookColor, lookToon, type Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {particle, puffEnv} from '../../engine/look/particles';
import {charPts} from '../../engine/camera/camera';
import type {Stage} from './stage';
import {X_MD, X_TW, X_RD, X_TR, X_LK, X_EX, X_SK, DOME_R, BLANKETS, PARASOLS, TREE_MD, TW_FLOOR, TW_HALF, TW_ROOF, TW_APEX, BOOT_TW, RANGER_TW,
  ROAD_Z, LANE_Z, ST, DOOR, BOARD, SZ_BOARD, SEVEN, SZ_SEVEN, BENCH, BUCKET0, BUCKET_R, BUCKET_H, SIGN, SZ_SIGN, PATH_Z, RP, NAME, SZ_NAME, USA, SZ_USA,
  SZ_YEAR, CLOUD_Y, CL0, DOCK, BUCKET_LK, ROD_TIP, FLOAT, ROOM, BANNER, SZ_BANNER, CERT, SZ_CERT, PLINTH, PLINTH_H, PLINTH_W, CASE_S, HAT_C, PLAQUE,
  SZ_PLAQUE, FAN, type V3} from './layout';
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
const YEARS = ['1942', '1969', '1970', '1972', '1973', '1976', '1977'];

// ---------------- particles (registered so the PUFF gate can check they fade in and out) ----------------
const SMOKE = particle('park.smoke', (u) => (0.1 + 0.32 * u) * puffEnv(u));
const TUFT = particle('park.tuft', (u) => (0.05 + 0.12 * u) * puffEnv(u));
const DROP = particle('park.splash', (u) => 0.05 * puffEnv(u));

// ---------------- geometry builder (merged by material, vertex colours) ----------------
const BOX = new THREE.BoxGeometry(1, 1, 1), PLANE_G = new THREE.PlaneGeometry(1, 1), CYL = new THREE.CylinderGeometry(1, 1, 1, 20), SPH = new THREE.SphereGeometry(1, 18, 12),
  CONE = new THREE.ConeGeometry(1, 1, 14), CIRC = new THREE.CircleGeometry(1, 48), CONE4 = new THREE.ConeGeometry(1, 1, 4), TCYL = new THREE.CylinderGeometry(0.85, 1, 1, 20);
const HANDLE = new THREE.TorusGeometry(0.17, 0.008, 6, 20, Math.PI), STEER = new THREE.TorusGeometry(0.17, 0.022, 6, 20);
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
/** a storm (or sunset) sky with a ring of distant blue hills painted round the horizon */
const skyTex = (key: string, stops: [number, string][], hills: string[], seed: number) => card(key, 2048, 1024, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); stops.forEach(([k, col]) => gr.addColorStop(k, col)); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const rnd = R(seed);
  // soft cloud bands in the upper sky
  for (let i = 0; i < 26; i++) { const x = rnd() * w, y = h * (0.08 + rnd() * 0.3), rw = 120 + rnd() * 260; g.fillStyle = `rgba(${hills.length > 2 ? '30,38,60' : '255,220,190'},${0.12 + rnd() * 0.15})`;
    g.beginPath(); g.ellipse(x, y, rw, rw * 0.28, 0, 0, 7); g.fill(); }
  // hill ridges, far (pale) to near (darker), each a wavy band ending at the horizon
  hills.forEach((col, k) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, h * 0.5 + 2); const base = h * (0.43 + k * 0.022), amp = 26 - k * 5;
    for (let x = 0; x <= w; x += 16) g.lineTo(x, base - amp * (Math.sin(x / (90 + k * 40) + k * 2.1) * 0.6 + Math.sin(x / 37 + k) * 0.25 + 0.6)); g.lineTo(w, h * 0.5 + 2); g.closePath(); g.fill(); });
  g.fillStyle = hills.length ? hills[hills.length - 1] : '#3f5a50'; g.fillRect(0, h * 0.5, w, h * 0.5);
});
const STORM: [number, string][] = [[0, '#26304a'], [0.22, '#3c4a68'], [0.4, '#6a7e98'], [0.5, '#9aabb8'], [1, '#9aabb8']];
const STORM_HILLS = ['#7c90a6', '#5f7a8e', '#46646e'];
const stormSky = () => skyTex('sky-storm', STORM, STORM_HILLS, 7);
const SUNSET: [number, string][] = [[0, '#5a6ea8'], [0.22, '#b88aa8'], [0.38, '#f2a878'], [0.47, '#ffd08a'], [0.5, '#ffe2a8'], [1, '#ffe2a8']];
const sunsetSky = () => skyTex('sky-sunset', SUNSET, ['#c88a7a', '#8a6a7a'], 9);
const grassTex = (key: string, base: string, a: string, b: string) => card(key, 512, 512, (g, w, h) => { const rnd = R(5); g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 320; i++) { g.fillStyle = rnd() < 0.5 ? a : b; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 6 + rnd() * 14, 3 + rnd() * 5, rnd() * 3, 0, 7); g.fill(); } }, true);
const Ground: React.FC<{c: V3; r: number; k: string; base: string; a: string; b: string; y?: number}> = ({c, r, k, base, a, b, y = 0}) => {
  const m = useMemo(() => { const t = grassTex('g' + k, base, a, b).clone(); t.needsUpdate = true; t.repeat.set(r / 2.5, r / 2.5); return lookToon({map: t, color: '#ffffff'}); }, [k, base, a, b, r]);
  return <mesh geometry={CIRC} material={m} position={[c[0], y, c[2]]} rotation={[-Math.PI / 2, 0, 0]} scale={[r, r, 1]} receiveShadow />; };

// ---------------- shared pieces ----------------
/** a toon pine: trunk + three stacked cones */
function pine(b: Build, x: number, z: number, s: number, rnd: () => number, y = 0) {
  b.cyl('col', '#5a3a26', [x, y + 0.6 * s, z], 0.14 * s, 1.2 * s);
  const greens = ['#2f5a46', '#3a6a4e', '#2a4f44'];
  for (let i = 0; i < 3; i++) b.add('col', CONE, greens[(i + Math.floor(rnd() * 3)) % 3], [x, y + (1.3 + i * 0.85) * s, z], [(1.25 - i * 0.3) * s, 1.5 * s, (1.25 - i * 0.3) * s]);
}
/** a round leafy tree */
function leafy(b: Build, x: number, z: number, s: number, col: string, y = 0) {
  b.cyl('col', '#5a3a26', [x, y + 1.1 * s, z], 0.16 * s, 2.2 * s);
  b.add('col', SPH, col, [x, y + 2.8 * s, z], [1.3 * s, 1.1 * s, 1.3 * s]); b.add('col', SPH, col, [x + 0.7 * s, y + 2.4 * s, z + 0.2 * s], [0.8 * s, 0.7 * s, 0.8 * s]);
}
/** a far rolling hill (flattened sphere, below the ground at its edge) */
function hill(b: Build, x: number, z: number, rx: number, h: number, col: string) { b.add('col', SPH, col, [x, -h * 0.25, z], [rx, h, rx * 0.8]); }
/** forest ring round a place, skipping a keep-out test */
function forest(b: Build, cx: number, n: number, r0: number, r1: number, seed: number, keep: (x: number, z: number) => boolean) {
  const rnd = R(seed);
  for (let i = 0; i < n; i++) { const a = rnd() * Math.PI * 2, r = r0 + (r1 - r0) * Math.sqrt(rnd()), x = cx + Math.cos(a) * r, z = Math.sin(a) * r;
    if (!keep(x, z)) continue; pine(b, x, z, 0.9 + rnd() * 0.9, rnd); }
}

// ---------------- text cards (pop on their words) ----------------
type Style = {bg: string; fg: string; edge?: string};
const CREAM: Style = {bg: '#fbf3e0', fg: INK}, NAVY: Style = {bg: '#1f3a5a', fg: '#fbf3e0'}, TEAL: Style = {bg: '#2f7f7a', fg: '#fbf3e0'},
  GOLD: Style = {bg: '#f2b234', fg: INK}, GREEN: Style = {bg: '#3f5a2e', fg: '#fbf3e0', edge: '#241726'};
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
/** the year card of a beat */
const YearCard: React.FC<{fx: Stage['fx']}> = ({fx}) => fx.year > 0 ? <Card p={[fx.yx, fx.yy, fx.yz]} s={SZ_YEAR} k={fx.year} lines={[YEARS[Math.round(fx.yi) - 1]]} st={GOLD} /> : null;

// ================= THE BOLT =================
const BOLTS = new Map<string, [THREE.BufferGeometry, THREE.BufferGeometry]>();
/** a zig-zag ribbon from (0,0) down to (0,-1) in the local xy plane: [core, ink] (unit length; scaled by the bolt's length) */
function boltGeo(seed: number) {
  const k = String(seed); let g = BOLTS.get(k); if (g) return g;
  const rnd = R(seed * 97 + 13), n = 9, pts: [number, number][] = [[0, 0]];
  for (let i = 1; i < n; i++) pts.push([(i % 2 ? 1 : -1) * (0.035 + rnd() * 0.05), -i / n]);
  pts.push([0, -1]);
  const ribbon = (wk: number) => { const sh = new THREE.Shape(), L: [number, number][] = [], Rr: [number, number][] = [];
    pts.forEach(([x, y], i) => { const wd = (0.03 - 0.018 * (i / n)) * wk; L.push([x - wd, y]); Rr.push([x + wd, y]); });
    sh.moveTo(...L[0]); for (const p of L.slice(1)) sh.lineTo(...p); for (const p of Rr.reverse()) sh.lineTo(...p); sh.closePath(); return new THREE.ShapeGeometry(sh); };
  g = [ribbon(1), ribbon(1.9)]; BOLTS.set(k, g); return g;
}
const boltCore = () => { let m = MAT.get('bolt-core'); if (!m) { m = new THREE.MeshBasicMaterial({color: '#fffbe6', transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false}); MAT.set('bolt-core', m); } return m as THREE.MeshBasicMaterial; };
const boltInk = () => { let m = MAT.get('bolt-ink'); if (!m) { m = new THREE.MeshBasicMaterial({color: '#3a2a50', transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false}); MAT.set('bolt-ink', m); } return m as THREE.MeshBasicMaterial; };
const _x = new THREE.Vector3(), _y = new THREE.Vector3(), _z = new THREE.Vector3(), _bm = new THREE.Matrix4();
const Bolt: React.FC<{p0: V3; p1: V3; k: number; seed: number; cam: THREE.Vector3}> = ({p0, p1, k, seed, cam}) => {
  if (k <= 0.04) return null;
  const [core, ink] = boltGeo(seed), L = Math.hypot(p0[0] - p1[0], p0[1] - p1[1], p0[2] - p1[2]); if (L < 0.1) return null;
  _y.set(p0[0] - p1[0], p0[1] - p1[1], p0[2] - p1[2]).normalize();
  _z.set(cam.x - p0[0], cam.y - p0[1], cam.z - p0[2]); _z.addScaledVector(_y, -_z.dot(_y)); if (_z.lengthSq() < 1e-6) _z.set(0, 0, 1); _z.normalize();
  _x.crossVectors(_y, _z).normalize(); _bm.makeBasis(_x, _y, _z); const q = new THREE.Quaternion().setFromRotationMatrix(_bm);
  const mc = boltCore(), mi = boltInk(), op = cl(k * 1.2);
  return <group>
    <group position={p0} quaternion={q} scale={[L, L, L]}>
      <mesh geometry={ink} material={mi} position={[0, 0, -0.002]} renderOrder={6} onBeforeRender={() => { mi.opacity = op * 0.85; }} />
      <mesh geometry={core} material={mc} renderOrder={7} onBeforeRender={() => { mc.opacity = op; }} />
    </group>
    <Glow p={p1} s={2.6 * k + 0.6} c="#ffe39a" op={0.9 * k} cam={cam} />
    <Glow p={[(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, (p0[2] + p1[2]) / 2]} s={L * 0.45} c="#c8d8ff" op={0.45 * k} cam={cam} />
    <Glow p={p1} s={1.2} c="#ff9a3a" op={0.6 * k} cam={cam} />
  </group>;
};

// ================= small props =================
/** one-shot burst of puffs (life u = 0..1), each puff through the particles registry */
const Burst: React.FC<{u: number; c: V3; n: number; spread: number; rise: number; seed: number; col: string; fn?: (u: number) => number; op?: number}> = ({u, c, n, spread, rise, seed, col, fn = SMOKE, op = 0.75}) => {
  const ps = useMemo(() => { const rnd = R(seed); return Array.from({length: n}, () => [rnd() * 2 - 1, rnd() * 2 - 1, 0.6 + rnd() * 0.6, rnd() * 0.25]); }, [n, seed]);
  if (u <= 0 || u >= 1) return null;
  return <group>{ps.map(([dx, dz, sp, d0], i) => { const v = cl((u - d0) / (1 - d0)), s = fn(v) * sp;
    return <mesh key={i} geometry={SPH} material={puffMat(col, op)} position={[c[0] + dx * spread * v, c[1] + rise * v * sp, c[2] + dz * spread * v]} scale={s} />; })}</group>;
};
/** the wide-brimmed ranger hat (unit: brim radius 0.21); scorched = black singe and a small burnt hole */
const Hat: React.FC<{p: V3; r?: V3; s?: number; scorched?: boolean}> = ({p, r = [0, 0, 0], s = 1, scorched = false}) => (
  <group position={p} rotation={r} scale={s}>
    {/* ink rim under the brim, the wide flat brim, the tapered crown, the band, the pinched four-dent peak */}
    <M g={CYL} m={cm('#241726')} p={[0, 0.006, 0]} s={[0.222, 0.012, 0.222]} />
    <M g={CYL} m={cm('#cfa86a')} p={[0, 0.014, 0]} s={[0.21, 0.016, 0.21]} />
    <M g={TCYL} m={cm('#c49a5c')} p={[0, 0.088, 0]} s={[0.118, 0.135, 0.118]} />
    <M g={CYL} m={cm('#5a3a1e')} p={[0, 0.04, 0]} s={[0.12, 0.032, 0.12]} />
    <M g={CONE4} m={cm('#c49a5c')} p={[0, 0.19, 0]} s={[0.1, 0.07, 0.1]} r={[0, Math.PI / 4, 0]} />
    {scorched && <group>
      {/* flat black singe marks hugging the crown and brim (no lumps), and a small burnt hole in the brim */}
      <M g={SPH} m={cm('#2a1e1a')} p={[0.03, 0.1, 0.07]} s={[0.045, 0.035, 0.04]} />
      <M g={CIRC} m={bm('#120c0a')} p={[-0.13, 0.0225, 0.08]} s={[0.035, 0.03, 1]} r={[-Math.PI / 2, 0, 0]} />
      <M g={SPH} m={cm('#3a2a22')} p={[0.15, 0.02, -0.04]} s={[0.06, 0.006, 0.045]} />
    </group>}
  </group>);
/** the metal water bucket (centre at its middle), tipped by rz */
const Bucket: React.FC<{p: V3; rz?: number}> = ({p, rz = 0}) => (
  <group position={p} rotation={[0, 0, rz]}>
    <M g={TCYL} m={cm('#9aa6ae', 1)} p={[0, 0, 0]} s={[BUCKET_R, BUCKET_H, BUCKET_R]} />
    <M g={CYL} m={cm('#3f8ac0')} p={[0, BUCKET_H / 2 - 0.04, 0]} s={[BUCKET_R * 0.93, 0.01, BUCKET_R * 0.93]} />
    <M g={CYL} m={cm('#6a767e', 1)} p={[0, BUCKET_H / 2, 0]} s={[BUCKET_R + 0.01, 0.02, BUCKET_R + 0.01]} />
    <mesh geometry={HANDLE} material={cm('#3a3a40')} position={[0, BUCKET_H / 2, 0]} />
  </group>);

// ================= MEADOW =================
function meadowStatic(b: Build) {
  const rnd = R(3);
  for (const [x, z, c] of BLANKETS) { b.box('col', c, [X_MD + x, 0.012, z], [1.4, 0.02, 1.0]); b.box('col', '#f4ead6', [X_MD + x, 0.026, z], [1.0, 0.012, 0.12]); b.box('col', '#f4ead6', [X_MD + x, 0.026, z], [0.12, 0.012, 0.7]);
    b.box('col', '#a8743a', [X_MD + x + 0.35, 0.1, z - 0.2], [0.32, 0.18, 0.22]); }   // picnic basket
  for (const [x, z, c] of PARASOLS) { b.cyl('col', '#f4ead6', [X_MD + x, 0.95, z], 0.025, 1.9); b.add('col', CONE, c, [X_MD + x, 2.0, z], [0.95, 0.4, 0.95]); }
  // the lone tree far behind
  leafy(b, TREE_MD[0], TREE_MD[2], 1.6, '#3f7a4a');
  // trees round the field edge, hills beyond
  for (let i = 0; i < 40; i++) { const a = rnd() * Math.PI * 2, r = 30 + rnd() * 14, x = X_MD + Math.cos(a) * r, z = Math.sin(a) * r; if (z > 10) continue; leafy(b, x, z, 1.2 + rnd() * 0.6, rnd() < 0.5 ? '#3f7a4a' : '#4f8a52'); }
  for (let i = 0; i < 16; i++) pine(b, X_MD - 40 + i * 5.4, -36 - rnd() * 4, 1.4 + rnd() * 0.6, rnd);
}
const Meadow: React.FC<{fx: Stage['fx']; cam: THREE.Vector3}> = ({fx, cam}) => {
  const objs = useMeshes(meadowStatic, 'meadow');
  return <group>
    <Dome c={[X_MD, 0, 0]} r={DOME_R} k="meadow" paint={stormSky} />
    <Ground c={[X_MD, 0, 0]} r={DOME_R - 1} k="meadow" base="#7fa45a" a="rgba(90,130,60,0.45)" b="rgba(170,190,90,0.35)" />
    <Group objs={objs} />
    <Burst u={fx.tree} c={[TREE_MD[0], 5.2, TREE_MD[2]]} n={10} spread={1.2} rise={2.4} seed={4} col="#5a5a66" />
    {fx.tree > 0 && <Glow p={[TREE_MD[0], 5.0, TREE_MD[2] + 0.5]} s={2.5} c="#ff8a3a" op={0.6 * (1 - fx.tree)} cam={cam} />}
  </group>;
};

// ================= TOWER =================
function towerStatic(b: Build) {
  const cx = X_TW, h = TW_FLOOR, H = TW_HALF, wood = '#8a5a34', dark = '#6a4428', rnd = R(17);
  // four splayed legs, cross braces every 1.5 m, a stair-ladder on the right side
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const x0 = cx + sx * 1.8, z0 = sz * 1.8, x1 = cx + sx * (H - 0.1), z1 = sz * (H - 0.1), L = Math.hypot(x1 - x0, h, z1 - z0);
    b.box('col', wood, [(x0 + x1) / 2, h / 2, (z0 + z1) / 2], [0.16, L, 0.16], [Math.atan2(z0 - z1, h) * -1, 0, Math.atan2(x0 - x1, h)]); }
  for (let y = 1.2; y < h - 0.4; y += 1.5) { const k = 1.8 - (1.8 - H + 0.1) * (y / h);
    for (const s of [-1, 1]) { b.box('col', dark, [cx, y, s * k], [2 * k, 0.08, 0.08]); b.box('col', dark, [cx + s * k, y, 0], [0.08, 0.08, 2 * k]); } }
  // cabin: floor slab, four corner posts, railing (rails + balusters), roof (pyramid), a lit window band at the back
  b.box('col', '#7a4a2a', [cx, h - 0.09, 0], [2 * H + 0.2, 0.18, 2 * H + 0.2]);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box('col', wood, [cx + sx * H, (h + TW_ROOF) / 2, sz * H], [0.12, TW_ROOF - h, 0.12]);
  for (const yy of [h + 0.55, h + 1.0]) for (const s of [-1, 1]) { b.box('col', wood, [cx, yy, s * H], [2 * H, 0.07, 0.07]); b.box('col', wood, [cx + s * H, yy, 0], [0.07, 0.07, 2 * H]); }
  for (let i = -3; i <= 3; i++) for (const s of [-1, 1]) { if (i === 0 || i === 1 || i === -1) { if (s === 1) continue; } b.box('col', dark, [cx + i * 0.38, h + 0.5, s * H], [0.04, 1.0, 0.04]); b.box('col', dark, [cx + s * H, h + 0.5, i * 0.38], [0.04, 1.0, 0.04]); }
  b.box('col', '#d8a050', [cx, h + 1.5, -H + 0.03], [2 * H - 0.3, 0.6, 0.04]);   // back wall window band (warm)
  b.box('col', '#7a4a2a', [cx, h + 2.0, -H + 0.02], [2 * H, 0.4, 0.06]);
  b.add('col', CONE4, '#3f5a3a', [cx, (TW_ROOF + TW_APEX) / 2, 0], [2 * H * 0.95 + 0.4, TW_APEX - TW_ROOF, 2 * H * 0.95 + 0.4], [0, Math.PI / 4, 0]);
  b.box('col', '#2a3a2a', [cx, TW_ROOF - 0.03, 0], [2 * H + 0.5, 0.08, 2 * H + 0.5]);
  b.cyl('gloss', '#c8c8cc', [cx, TW_APEX + 0.25, 0], 0.03, 0.6);   // the lightning rod on top
  // the ridge: rocks and grass mound, pines around, hills beyond
  b.add('col', SPH, '#6f8a5a', [cx, -2.2, 0], [9, 2.6, 8]);
  for (const [x, z, s] of [[-4, 2, 0.8], [3.5, 3, 0.6], [5, -3, 0.9], [-5, -4, 0.7]]) b.add('col', SPH, '#8a8a90', [cx + x, 0.1, z], [s, s * 0.6, s]);
  forest(b, cx, 110, 7, 40, 23, (x, z) => !(z > 3 && Math.abs(x - cx) < 10));
  const hc = ['#5f7a8e', '#4f6f7a', '#46646e', '#6a8a9a'];
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + rnd() * 0.2, r = 40 + rnd() * 6; hill(b, cx + Math.cos(a) * r, Math.sin(a) * r, 9 + rnd() * 6, 5 + rnd() * 5, hc[i % 4]); }
}
const Tower: React.FC<{fx: Stage['fx']; cam: THREE.Vector3}> = ({fx, cam}) => {
  const objs = useMeshes(towerStatic, 'tower');
  // the strike's glow runs from the roof apex down to his boot (zig 0..0.5) and out under the floor (0.5..1)
  const z = fx.zig, top: V3 = [X_TW, TW_APEX, 0], boot: V3 = BOOT_TW, out: V3 = [BOOT_TW[0] + 0.2, TW_FLOOR - 1.6, BOOT_TW[2] + 0.2];
  const zp: V3 = z <= 0.5 ? [top[0] + (boot[0] - top[0]) * z * 2, top[1] + (boot[1] - top[1]) * z * 2, top[2] + (boot[2] - top[2]) * z * 2]
    : [boot[0] + (out[0] - boot[0]) * (z - 0.5) * 2, boot[1] + (out[1] - boot[1]) * (z - 0.5) * 2, boot[2] + (out[2] - boot[2]) * (z - 0.5) * 2];
  const nu = fx.nail, nailP: V3 = [BOOT_TW[0] + 1.4 * nu, BOOT_TW[1] + 0.9 * 4 * nu * (1 - nu), BOOT_TW[2] + 0.9 * nu];
  return <group>
    <Dome c={[X_TW, 0, 0]} r={DOME_R} k="tower" paint={stormSky} />
    <Ground c={[X_TW, 0, 0]} r={DOME_R - 1} k="tower" base="#5f7f52" a="rgba(70,100,60,0.45)" b="rgba(130,150,80,0.3)" />
    <Group objs={objs} />
    {z > 0 && <group><Glow p={zp} s={1.0} c="#fff2b0" op={0.95} cam={cam} /><Glow p={zp} s={0.5} c="#ffffff" op={0.9} cam={cam} /></group>}
    <Burst u={fx.smoke} c={[fx.smx, fx.smy, fx.smz]} n={8} spread={0.35} rise={0.9} seed={5} col="#7a7a86" />
    {nu > 0 && nu < 1 && <group><Glow p={nailP} s={0.22} c="#ffe08a" op={1 - nu * 0.6} cam={cam} /><M g={SPH} m={bm('#fff4c8')} p={nailP} s={0.025} /></group>}
    <YearCard fx={fx} />
    <pointLight position={[X_TW, TW_FLOOR + 1.6, -0.6]} intensity={3} distance={5} decay={1.6} color={'#ffcf8a'} />
    {void RANGER_TW}
  </group>;
};

// ================= ROAD + the jeep =================
function roadStatic(b: Build) {
  const rnd = R(29);
  b.box('col', '#5a5a62', [X_RD, 0.01, ROAD_Z], [104, 0.02, 4.4]);
  b.box('col', '#8a7a5a', [X_RD, 0.006, ROAD_Z + 2.6], [104, 0.012, 0.8]); b.box('col', '#8a7a5a', [X_RD, 0.006, ROAD_Z - 2.6], [104, 0.012, 0.8]);
  for (let x = -50; x < 50; x += 4) b.box('col', '#f2d06a', [X_RD + x, 0.026, ROAD_Z], [1.8, 0.012, 0.12]);
  // wooden guard posts along the outer edge
  for (let x = -50; x < 50; x += 3) b.box('col', '#8a5a34', [X_RD + x, 0.35, ROAD_Z - 3.2], [0.12, 0.7, 0.12]);
  b.box('col', '#a87a4a', [X_RD, 0.6, ROAD_Z - 3.2], [100, 0.1, 0.06]);
  forest(b, X_RD, 200, 5, 46, 31, (x, z) => Math.abs(z - ROAD_Z) > 5.2 && !(z > 4 && z < 14 && Math.abs(x - X_RD) < 30));
  for (let i = 0; i < 18; i++) { const x = X_RD - 48 + i * 5.6; pine(b, x, 15 + rnd() * 6, 1.0 + rnd() * 0.8, rnd); }
  const hc = ['#5f7a8e', '#4f6f7a', '#46646e', '#6a8a9a'];
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, r = 42 + rnd() * 5; hill(b, X_RD + Math.cos(a) * r, Math.sin(a) * r, 10 + rnd() * 6, 7 + rnd() * 6, hc[i % 4]); }
}
function jeepStatic(b: Build) {
  const g = '#4f6a3a', dg = '#3a4f2c', blk = '#2a2a2e';
  b.box('col', g, [0, 0.66, 0], [3.3, 0.5, 1.6]);                                 // body tub
  b.box('col', g, [1.15, 0.86, 0], [1.0, 0.24, 1.5]);                             // hood
  b.box('col', dg, [1.66, 0.7, 0], [0.04, 0.42, 1.2]);                            // grille
  for (let i = -3; i <= 3; i++) b.box('col', blk, [1.69, 0.7, i * 0.12], [0.02, 0.34, 0.05]);
  for (const s of [-1, 1]) { b.box('col', dg, [1.1, 0.75, s * 0.86], [0.95, 0.1, 0.18]); b.box('col', dg, [-1.1, 0.75, s * 0.86], [0.95, 0.1, 0.18]); }   // fenders
  b.box('col', dg, [0.62, 1.0, 0], [0.12, 0.04, 1.45]);                           // folded-down windscreen frame lying on the cowl
  b.box('col', '#a8c4d0', [0.8, 0.995, 0], [0.32, 0.02, 1.3]);
  for (const s of [-1, 1]) b.box('col', '#6a4a2a', [-0.25, 0.8, s * 0.38], [0.55, 0.12, 0.55]);   // seats
  for (const s of [-1, 1]) b.box('col', '#6a4a2a', [-0.55, 1.08, s * 0.38], [0.12, 0.5, 0.55]);
  b.box('col', g, [-1.3, 0.98, 0], [0.7, 0.18, 1.55]);                             // rear deck
  b.cyl('col', blk, [-1.72, 0.85, 0], 0.32, 0.2, [0, 0, Math.PI / 2]);             // spare wheel
  b.box('col', '#f4ead6', [-0.6, 0.66, 0.81], [1.0, 0.18, 0.01]);                  // a pale stripe on the side
  for (const s of [-1, 1]) b.add('glow', SPH, '#ffe0a0', [1.67, 0.86, s * 0.55], [0.03, 0.09, 0.09]);   // headlamps
}
const WHEEL = new THREE.CylinderGeometry(0.36, 0.36, 0.26, 18);
const Jeep: React.FC<{fx: Stage['fx']}> = ({fx}) => {
  const objs = useMeshes(jeepStatic, 'jeep');
  if (!fx.jeep) return null;
  return <group position={[fx.jx, 0, LANE_Z]}>
    <Group objs={objs} />
    {[[1.1, 0.78], [1.1, -0.78], [-1.1, 0.78], [-1.1, -0.78]].map(([x, z], i) => <group key={i} position={[x, 0.36, z]} rotation={[Math.PI / 2, 0, 0]}>
      <mesh geometry={WHEEL} material={cm('#2a2a2e')} rotation={[0, fx.spin, 0]} castShadow />
      <M g={CYL} m={cm('#9aa6ae', 1)} p={[0, 0, 0]} s={[0.16, 0.27, 0.16]} />
    </group>)}
    {/* steering wheel in front of the driver */}
    <mesh geometry={STEER} material={cm('#2a2a2e')} position={[0.22, 1.12, -0.38]} rotation={[0, Math.PI / 2, 0.35]} />
    <M g={CYL} m={cm('#2a2a2e')} p={[0.4, 1.02, -0.38]} s={[0.02, 0.3, 0.02]} r={[0, 0, 0.9]} />
    <Card p={[-0.6, 0.66, 0.84]} s={[0.7, 0.16]} k={1} lines={['RANGER']} st={CREAM} />
  </group>;
};
const Road: React.FC<{fx: Stage['fx']; cam: THREE.Vector3}> = ({fx, cam}) => {
  const objs = useMeshes(roadStatic, 'road');
  return <group>
    <Dome c={[X_RD, 0, 0]} r={DOME_R} k="road" paint={stormSky} />
    <Ground c={[X_RD, 0, 0]} r={DOME_R - 1} k="road" base="#5f7f52" a="rgba(70,100,60,0.45)" b="rgba(130,150,80,0.3)" />
    <Group objs={objs} />
    <Jeep fx={fx} />
    {fx.jeep > 0 && [-1, 1].map((s) => <Glow key={s} p={[fx.jx + 1.75, 0.86, LANE_Z + s * 0.55]} s={0.5} c="#ffd08a" op={0.7} cam={cam} />)}
    <Burst u={fx.smoke} c={[fx.smx, fx.smy, fx.smz]} n={10} spread={0.5} rise={1.2} seed={6} col="#7a7a86" />
    <YearCard fx={fx} />
  </group>;
};

// ================= TRAIL + the ranger station =================
function trailStatic(b: Build) {
  const {x0, x1, z0, z1, h, ridge} = ST, cx = X_TR, W = x1 - x0, D = z1 - z0, zc = (z0 + z1) / 2, log = '#8a5a34', logD = '#6a4428';
  // ground pieces: dirt path, spur to the porch, porch deck
  b.box('col', '#b89a6a', [cx, 0.006, PATH_Z], [70, 0.012, 1.5]);
  b.box('col', '#b89a6a', [cx + 0.4, 0.006, (z1 + PATH_Z) / 2 + 0.5], [1.4, 0.012, PATH_Z - z1]);
  b.box('col', '#a07a4a', [cx, 0.02, z1 + 0.6], [W + 0.4, 0.04, 1.2]);
  for (let x = x0 - 0.1; x < x1 + 0.2; x += 0.4) b.box('col', '#7a5a34', [x, 0.042, z1 + 0.6], [0.02, 0.004, 1.2]);
  // log walls: body + horizontal log lines (front and sides), corner log ends
  b.box('col', log, [cx, h / 2, zc], [W, h, D]);
  for (let y = 0.22; y < h; y += 0.3) { b.box('col', logD, [cx, y, z1 + 0.006], [W, 0.05, 0.012]); for (const s of [-1, 1]) b.box('col', logD, [cx + s * (W / 2 + 0.006), y, zc], [0.012, 0.05, D]); }
  for (const s of [-1, 1]) for (const t of [z0, z1]) b.cyl('col', '#a87a4a', [cx + s * W / 2, h / 2, t], 0.13, h);
  // gable roof (ridge along x), overhanging the porch a little
  const rise = ridge - h, a = Math.atan2(rise, D / 2 + 0.45), len = Math.hypot(D / 2 + 0.5, rise) + 0.1;
  for (const s of [-1, 1]) b.box('col', '#3f5a3a', [cx, h + rise / 2 + 0.05, zc + s * (D / 4 + 0.12)], [W + 0.7, 0.14, len], [s * a, 0, 0]);
  const sh = new THREE.Shape(); sh.moveTo(-D / 2, 0); sh.lineTo(D / 2, 0); sh.lineTo(0, rise); sh.closePath();
  b.add('col', new THREE.ExtrudeGeometry(sh, {depth: W - 0.02, bevelEnabled: false}), log, [cx + W / 2 - 0.01, h, zc], [1, 1, 1], [0, -Math.PI / 2, 0]);
  b.box('col', '#a8443a', [cx + 2.0, ridge, zc - 0.6], [0.5, 1.4, 0.5]);   // chimney
  // door, window with a warm glow, window box
  b.box('col', '#4a2e1c', [DOOR[0], 1.0, z1 + 0.03], [0.95, 2.0, 0.06]); b.add('gloss', SPH, '#d8b040', [DOOR[0] - 0.33, 1.0, z1 + 0.075], [0.04, 0.04, 0.04]);
  b.box('col', '#f0e6d0', [DOOR[0], 2.06, z1 + 0.04], [1.15, 0.1, 0.06]);
  b.box('col', '#f0e6d0', [cx + 2.45, 1.45, z1 + 0.03], [0.9, 0.8, 0.05]); b.box('glow', '#ffcf7a', [cx + 2.45, 1.45, z1 + 0.06], [0.74, 0.64, 0.02]);
  b.box('col', '#f0e6d0', [cx + 2.45, 1.45, z1 + 0.075], [0.05, 0.64, 0.02]);
  // the counter board: dark wooden backing + a header plank (no words); the slots are drawn live
  b.box('col', '#4a2e1c', [BOARD[0], BOARD[1], BOARD[2] - 0.03], [SZ_BOARD[0] + 0.14, SZ_BOARD[1] + 0.14, 0.04]);
  b.box('col', '#a87a4a', [BOARD[0], BOARD[1] + SZ_BOARD[1] / 2 + 0.12, BOARD[2] - 0.02], [SZ_BOARD[0] + 0.3, 0.1, 0.05]);
  // bench under it
  b.box('col', '#8a5a34', [BENCH[0], 0.42, BENCH[2]], [1.5, 0.06, 0.36]); for (const s of [-1, 1]) b.box('col', '#6a4428', [BENCH[0] + s * 0.65, 0.2, BENCH[2]], [0.07, 0.4, 0.32]);
  // the park sign: two posts and a board (the text is a plane in front)
  for (const s of [-1, 1]) b.cyl('col', '#6a4428', [SIGN[0] + s * 1.0, SIGN[1] / 2 + 0.15, SIGN[2] - 0.08], 0.08, SIGN[1] + 0.9);
  b.box('col', '#5a3a22', [SIGN[0], SIGN[1], SIGN[2] - 0.02], [SZ_SIGN[0] + 0.12, SZ_SIGN[1] + 0.12, 0.08]);
  b.box('col', '#3f5a3a', [SIGN[0], SIGN[1] + SZ_SIGN[1] / 2 + 0.12, SIGN[2] - 0.02], [SZ_SIGN[0] + 0.3, 0.12, 0.14]);
  // a woodpile and a flagless pole by the station, stones along the path
  for (let i = 0; i < 6; i++) b.cyl('col', i % 2 ? '#a87a4a' : '#8a5a34', [x1 + 0.55, 0.15 + Math.floor(i / 3) * 0.28, z0 + 0.6 + (i % 3) * 0.3], 0.13, 0.9, [Math.PI / 2, 0, 0]);
  const rnd = R(41);
  for (let i = 0; i < 26; i++) { const x = cx - 26 + i * 2.1 + rnd(), s = 0.12 + rnd() * 0.14; b.add('col', SPH, '#8a8a90', [x, 0.04, PATH_Z + (i % 2 ? 0.85 : -0.85)], [s, s * 0.6, s]); }
  // forest: dense behind and at the sides, open in front of the station where the cameras stand
  forest(b, cx, 240, 7, 46, 43, (x, z) => !(z > -4.5 && Math.abs(x - cx) < 9.5) && !(z > 2 && Math.abs(x - cx) < 16) && !(z > -1 && z < 4 && Math.abs(x - SIGN[0]) < 2.5));
  for (let i = 0; i < 12; i++) pine(b, cx - 30 + i * 5.2 + rnd() * 2, 18 + rnd() * 8, 1.1 + rnd() * 0.7, rnd);
  const hc = ['#5f7a8e', '#4f6f7a', '#46646e', '#6a8a9a'];
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, r = 44 + rnd() * 4; hill(b, cx + Math.cos(a) * r, Math.sin(a) * r, 10 + rnd() * 6, 7 + rnd() * 6, hc[i % 4]); }
}
/** a counter slot tile: a bolt icon (grey / lit yellow) and, once lit, its year */
const slotTex = (i: number, lit: boolean) => card(`slot${i}${lit}`, 200, 440, (g, w, h) => {
  g.fillStyle = lit ? '#2a3a5a' : '#3a2a22'; g.beginPath(); g.roundRect(6, 6, w - 12, h - 12, 22); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.fillStyle = lit ? '#ffe04a' : '#6a5a50'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath();
  const P: [number, number][] = [[118, 30], [62, 160], [104, 160], [74, 290], [146, 128], [104, 128], [136, 30]];
  g.moveTo(...P[0]); for (const p of P.slice(1)) g.lineTo(...p); g.closePath(); g.fill(); g.stroke();
  if (lit) { g.fillStyle = '#fbf3e0'; fit(g, YEARS[i], w - 30, 70); g.fillText(YEARS[i], w / 2, 370); }
});
const signTex = () => card('psign', 1040, 400, (g, w, h) => { g.fillStyle = '#5a3a22'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e8d8b0'; g.lineWidth = 8; g.strokeRect(18, 18, w - 36, h - 36);
  g.fillStyle = '#f4e6c0'; fit(g, 'SHENANDOAH', w - 120, 150); g.fillText('SHENANDOAH', w / 2, 140); fit(g, 'NATIONAL PARK', w - 160, 104); g.fillText('NATIONAL PARK', w / 2, 290); });
const usaTex = () => card('usa', 760, 248, (g, w, h) => { g.fillStyle = '#1f3a5a'; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 34); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#d0202a'; g.beginPath(); g.arc(110, 100, 52, Math.PI, 0); g.lineTo(110, 210); g.closePath(); g.fill(); g.lineWidth = 8; g.stroke();
  g.fillStyle = '#fbf3e0'; g.beginPath(); g.arc(110, 100, 20, 0, 7); g.fill();
  g.fillStyle = '#fbf3e0'; fit(g, 'AMERICA', w - 260, 130); g.fillText('AMERICA', w / 2 + 70, h / 2 + 6); });
const sevenTex = () => card('seven', 420, 480, (g, w, h) => { g.fillStyle = '#f2b234'; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 40); g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
  g.fillStyle = INK; g.font = `900 400px ${FONT}`; g.fillText('7', w / 2, h / 2 + 20); });
const cloudGeo = (() => { let g: THREE.BufferGeometry | null = null; return () => g ??= mergeGeometries([[0, 0, 0, 0.55], [0.45, -0.05, 0.05, 0.42], [-0.45, -0.06, 0, 0.4], [0.2, 0.25, -0.05, 0.38], [-0.2, 0.2, 0.08, 0.36]]
  .map(([x, y, z, r]) => { const s = new THREE.SphereGeometry(1, 16, 10); s.scale(r, r * 0.8, r); s.translate(x, y, z); return s; }))!; })();
const Trail: React.FC<{fx: Stage['fx']; cam: THREE.Vector3; t: number; rk: Rk}> = ({fx, cam, t, rk}) => {
  const objs = useMeshes(trailStatic, 'trail');
  const S7 = [fx.s1, fx.s2, fx.s3, fx.s4, fx.s5, fx.s6, fx.s7], sw = SZ_BOARD[0] / 7;
  // the bucket: by the door (0) -> in his hand (1) -> tipped over his head (bover)
  let bp: V3 = [BUCKET0[0], BUCKET_H / 2 + 0.005, BUCKET0[2]], brz = 0;
  if (rk && fx.bucket > 0) { const hand: V3 = [rk.hand.x + 0.04, rk.hand.y - BUCKET_H / 2 - 0.06, rk.hand.z + 0.06], u = fx.bucket;
    bp = [bp[0] + (hand[0] - bp[0]) * u, bp[1] + (hand[1] - bp[1]) * u, bp[2] + (hand[2] - bp[2]) * u];
    if (fx.bover > 0) { const o: V3 = [rk.top.x, rk.top.y + 0.22, rk.top.z + 0.05], v = fx.bover; bp = [bp[0] + (o[0] - bp[0]) * v, bp[1] + (o[1] - bp[1]) * v, bp[2] + (o[2] - bp[2]) * v]; brz = Math.PI * 0.8 * v; } }
  // the hat knocked off in [hair]: from his head in an arc onto the porch boards
  const hu = fx.hat, h0: V3 = [RP[0], 1.42, RP[2]], h1: V3 = [RP[0] + 0.95, 0.045, RP[2] + 0.45];
  const hp: V3 = [h0[0] + (h1[0] - h0[0]) * hu, h0[1] + (h1[1] - h0[1]) * hu + 1.1 * 4 * hu * (1 - hu), h0[2] + (h1[2] - h0[2]) * hu];
  return <group>
    <Dome c={[X_TR, 0, 0]} r={DOME_R} k="trail" paint={stormSky} />
    <Ground c={[X_TR, 0, 0]} r={DOME_R - 1} k="trail" base="#6f8a4a" a="rgba(80,110,60,0.45)" b="rgba(150,150,80,0.3)" />
    <Group objs={objs} />
    {/* the counter board slots */}
    {S7.map((s, i) => { const k = Math.max(s, fx.tease), x = BOARD[0] - SZ_BOARD[0] / 2 + sw * (i + 0.5);
      return <group key={i}>
        <Q m={tm(slotTex(i, k > 0.5), `slot${i}${k > 0.5}`)} p={[x, BOARD[1] - 0.02, BOARD[2] + 0.005]} s={[sw * 0.82, SZ_BOARD[1] * 0.86]} />
        {k > 0.02 && <Glow p={[x, BOARD[1] + 0.12, BOARD[2] + 0.06]} s={0.55} c="#ffd84a" op={0.55 * k} cam={cam} />}
      </group>; })}
    <Card p={SEVEN} s={SZ_SEVEN} k={fx.seven} t={sevenTex()} tk="seven" />
    {fx.seven > 0 && <Glow p={[SEVEN[0], SEVEN[1], SEVEN[2] + 0.1]} s={1.6} c="#ffd27a" op={0.45 * fx.seven} cam={cam} />}
    <Q m={tm(signTex(), 'psign')} p={[SIGN[0], SIGN[1], SIGN[2] + 0.035]} s={SZ_SIGN} />
    <Card p={NAME} s={SZ_NAME} k={fx.name} lines={['ROY SULLIVAN']} st={TEAL} />
    <Card p={USA} s={SZ_USA} k={fx.usa} t={usaTex()} tk="usa" />
    <YearCard fx={fx} />
    <Bucket p={bp} rz={brz} />
    <Burst u={fx.splash} c={[bp[0], bp[1] - 0.1, bp[2]]} n={16} spread={0.45} rise={-1.4} seed={12} col="#8ac4e8" fn={DROP} op={0.85} />
    {fx.hat > 0 && <Hat p={hp} r={[0.4 * hu, 6 * hu, 0.9 * hu * (1 - hu)]} />}
    {/* smoke at the strike point / at his head (from his rig) */}
    <Burst u={fx.smoke} c={[fx.smx, fx.smy, fx.smz]} n={8} spread={0.3} rise={0.9} seed={7} col="#7a7a86" />
    {rk && <Burst u={fx.head} c={[rk.top.x, rk.top.y, rk.top.z]} n={8} spread={0.32} rise={0.8} seed={8} col="#7a7a86" />}
    {rk && fx.tuft > 0 && [0, 1, 2].map((i) => { const u = ((t * 0.5 + i / 3) % 1 + 1) % 1, s = TUFT(u);
      return <mesh key={i} geometry={SPH} material={puffMat('#6a6a76', 0.7)} position={[rk.top.x + 0.05 * Math.sin(i * 2 + u * 4), rk.top.y - 0.02 + 0.55 * u, rk.top.z + 0.02]} scale={s} />; })}
    {rk && fx.tuft > 0 && <M g={SPH} m={cm('#2a2020')} p={[rk.top.x, rk.top.y - 0.03, rk.top.z - 0.02]} s={[0.17, 0.07, 0.12]} />}
    {/* the little cloud that follows him */}
    {fx.cloud > 0 && <group position={[fx.cx, CLOUD_Y + 0.05 * Math.sin(t * 2), CL0[2]]}>
      <mesh geometry={cloudGeo()} material={cm('#4a5470')} castShadow />
      {[0, 1, 2, 3].map((i) => { const u = ((t * 1.3 + i / 4) % 1 + 1) % 1; return <M key={i} m={puffMat('#a8c8e8', 0.75)} p={[-0.35 + i * 0.23, -0.5 - 0.9 * u, 0.05]} s={[0.012, 0.16, 0.012]} />; })}
    </group>}
    <pointLight position={[X_TR + 2.45, 1.5, ST.z1 + 0.8]} intensity={3} distance={4} decay={1.6} color={'#ffcf8a'} />
  </group>;
};

// ================= LAKE =================
function lakeStatic(b: Build) {
  const cx = X_LK, rnd = R(53);
  // shore behind the lake (raised bank) and the pine shore
  b.box('col', '#6f8a4a', [cx, 0.1, -9 - 14], [100, 0.4, 28]);
  b.box('col', '#b8a070', [cx, 0.03, -9.2], [100, 0.2, 1.2]);
  forest(b, cx, 150, 12, 46, 61, (x, z) => z < -10);
  // reeds along the water's edge and by the dock
  for (let i = 0; i < 40; i++) { const x = cx - 20 + rnd() * 40, z = -8.2 + rnd() * 1.4; b.box('col', rnd() < 0.5 ? '#5a7a3a' : '#7a8a4a', [x, 0.35, z], [0.04, 0.7 + rnd() * 0.4, 0.04], [0, 0, (rnd() - 0.5) * 0.3]); }
  for (let i = 0; i < 14; i++) { const x = cx - 2.4 - rnd() * 1.5, z = -6 + rnd() * 5; b.box('col', '#5a7a3a', [x, 0.3, z], [0.04, 0.6 + rnd() * 0.3, 0.04], [0, 0, (rnd() - 0.5) * 0.3]); }
  // the dock: deck planks on posts
  const {x, w, z0, z1, top} = DOCK;
  b.box('col', '#8a5a34', [x, top - 0.05, (z0 + z1) / 2], [w, 0.1, z1 - z0]);
  for (let z = z0 + 0.15; z < z1; z += 0.3) b.box('col', '#6a4428', [x, top + 0.002, z], [w, 0.004, 0.02]);
  for (const s of [-1, 1]) for (let z = z0 + 0.3; z < z1; z += 1.5) b.cyl('col', '#5a3a22', [x + s * (w / 2 - 0.05), top / 2 - 0.2, z], 0.07, top + 0.5);
  // far hills across the lake
  const hc = ['#5f7a8e', '#4f6f7a', '#46646e', '#6a8a9a'];
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, r = 44 + rnd() * 4; hill(b, cx + Math.cos(a) * r, Math.sin(a) * r, 10 + rnd() * 6, 6 + rnd() * 6, hc[i % 4]); }
}
const waterTex = () => card('water', 512, 512, (g, w, h) => { g.fillStyle = '#3f7a96'; g.fillRect(0, 0, w, h); const rnd = R(3);
  for (let i = 0; i < 160; i++) { g.strokeStyle = rnd() < 0.5 ? 'rgba(170,210,230,0.45)' : 'rgba(40,80,110,0.4)'; g.lineWidth = 3; const x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 20 + rnd() * 30, y); g.stroke(); } }, true);
const Lake: React.FC<{fx: Stage['fx']; cam: THREE.Vector3; rk: Rk; show: boolean}> = ({fx, cam, rk, show}) => {
  const objs = useMeshes(lakeStatic, 'lake');
  const wm = useMemo(() => { const t = waterTex().clone(); t.needsUpdate = true; t.repeat.set(16, 16); return lookToon({map: t, color: '#ffffff'}, 1); }, []);
  const sun = fx.sunset > 0;
  const hand: V3 | null = rk ? [rk.hand.x, rk.hand.y, rk.hand.z] : null;
  const seg = (a: V3, b: V3, r: number, m: THREE.Material, k: string) => { const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    return <mesh key={k} geometry={CYL} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={[r, L, r]} />; };
  const fu = fx.fish, fishP: V3 = [FLOAT[0] + 0.4 - 0.8 * fu, 1.1 * Math.sin(Math.PI * fu), FLOAT[2] + 0.2];
  return <group>
    {show && (sun ? <Dome c={[X_LK, 0, 0]} r={DOME_R} k="lake-sunset" paint={sunsetSky} /> : <Dome c={[X_LK, 0, 0]} r={DOME_R} k="lake" paint={stormSky} />)}
    <mesh geometry={CIRC} material={wm} position={[X_LK, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[DOME_R - 1, DOME_R - 1, 1]} receiveShadow />
    <Group objs={objs} />
    <Bucket p={[BUCKET_LK[0], BUCKET_LK[1] + BUCKET_H / 2 + 0.003, BUCKET_LK[2]]} />
    {hand && <group>
      {seg(hand, ROD_TIP, 0.018, cm('#6a4428'), 'rod')}
      {seg(ROD_TIP, FLOAT, 0.004, fx.rod > 0.05 ? bm('#fff4c0') : bm('#e8e8e8'), 'line')}
    </group>}
    <M g={SPH} m={cm('#d0202a')} p={FLOAT} s={0.06} />
    {fx.rod > 0.05 && <Glow p={[(ROD_TIP[0] + FLOAT[0]) / 2, (ROD_TIP[1] + FLOAT[1]) / 2, (ROD_TIP[2] + FLOAT[2]) / 2]} s={1.6} c="#fff0a0" op={fx.rod} cam={cam} />}
    {fu > 0 && fu < 1 && <group position={fishP} rotation={[0, 0, -Math.PI * (fu - 0.5)]}>
      <M g={SPH} m={cm('#c8a050')} p={[0, 0, 0]} s={[0.2, 0.08, 0.06]} />
      <M g={CONE4} m={cm('#c8a050')} p={[0.22, 0, 0]} s={[0.08, 0.1, 0.03]} r={[0, 0, -Math.PI / 2]} />
      <M g={SPH} m={bm('#241726')} p={[-0.13, 0.02, 0.05]} s={0.015} />
    </group>}
    <YearCard fx={fx} />
    {sun && <pointLight position={[X_LK + 6, 6, -10]} intensity={30} distance={40} decay={1.2} color={'#ffb070'} />}
    {sun && <Glow p={[X_LK + 4, 3.5, -40]} s={14} c="#ffd08a" op={0.7} cam={cam} />}
  </group>;
};

// ================= EXHIBIT =================
function hallStatic(b: Build) {
  const {x0, x1, z1, h} = ROOM, cx = X_EX, L = x1 - x0, wall = '#c8d6d2', low = '#4f6a72';
  b.box('col', '#7a5a40', [cx, -0.06, z1 / 2], [L + 0.8, 0.12, z1 + 0.8]);
  b.box('col', wall, [cx, h / 2, -0.15], [L + 0.6, h + 0.3, 0.3]);
  b.box('col', low, [cx, 0.3, 0.02], [L, 0.6, 0.04]);
  for (const e of [x0 - 0.15, x1 + 0.15]) { b.box('col', wall, [e, h / 2, z1 / 2], [0.3, h + 0.3, z1 + 0.6]); b.box('col', low, [e + (e < cx ? 0.17 : -0.17), 0.3, z1 / 2], [0.04, 0.6, z1]); }
  b.box('col', wall, [cx, h / 2, z1 + 0.15], [L + 0.6, h + 0.3, 0.3]);
  b.box('col', '#f4f2ec', [cx, h + 0.1, z1 / 2], [L + 0.6, 0.2, z1 + 0.6]);
  // plinth, the case's wooden base, brass case edges
  b.box('col', '#f4f2ec', [PLINTH[0], PLINTH_H / 2, PLINTH[2]], [PLINTH_W, PLINTH_H, PLINTH_W]);
  b.box('col', '#3a3a40', [PLINTH[0], 0.03, PLINTH[2]], [PLINTH_W + 0.06, 0.06, PLINTH_W + 0.06]);
  b.box('col', '#6a4428', [PLINTH[0], PLINTH_H + 0.015, PLINTH[2]], [CASE_S + 0.04, 0.03, CASE_S + 0.04]);
  const c0 = PLINTH_H + 0.03, hs = CASE_S / 2, e = 0.012, [px, , pz] = PLINTH;
  for (const s of [-1, 1]) for (const t of [-1, 1]) b.box('gloss', '#c8a050', [px + s * hs, c0 + hs, pz + t * hs], [e, CASE_S, e]);
  for (const s of [-1, 1]) { b.box('gloss', '#c8a050', [px, c0 + CASE_S, pz + s * hs], [CASE_S, e, e]); b.box('gloss', '#c8a050', [px + s * hs, c0 + CASE_S, pz], [e, e, CASE_S]); }
  // hat stand inside the case
  b.cyl('col', '#3a3a40', [px, c0 + 0.01, pz], 0.06, 0.02);
  // banner rods, certificate frame, other framed pictures, side plinths, a bench
  b.box('col', '#c8a050', [BANNER[0], BANNER[1] + SZ_BANNER[1] / 2 + 0.06, 0.05], [SZ_BANNER[0] + 0.3, 0.06, 0.06]);
  b.box('col', '#7a4a2a', [CERT[0], CERT[1], 0.01], [SZ_CERT[0] + 0.16, SZ_CERT[1] + 0.16, 0.02]);
  for (const [x, c] of [[-4.0, '#3f8a80'], [4.3, '#c2643a']] as [number, string][]) { b.box('col', '#7a4a2a', [cx + x, 1.8, 0.01], [0.9, 0.7, 0.02]); b.box('col', c, [cx + x, 1.8, 0.03], [0.72, 0.52, 0.02]); }
  b.box('col', '#6a4428', [cx - 3.0, 0.42, 7.0], [1.6, 0.06, 0.45]); for (const s of [-1, 1]) b.box('col', '#3a2618', [cx - 3.0 + s * 0.7, 0.2, 7.0], [0.06, 0.4, 0.4]);
}
const bannerTex = () => card('banner', 1360, 420, (g, w, h) => { g.fillStyle = '#1f3a5a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#f2b234'; g.lineWidth = 12; g.strokeRect(14, 14, w - 28, h - 28);
  g.fillStyle = '#f2b234'; fit(g, 'GUINNESS', w - 140, 170); g.fillText('GUINNESS', w / 2, 140); g.fillStyle = '#fbf3e0'; fit(g, 'WORLD RECORDS', w - 140, 130); g.fillText('WORLD RECORDS', w / 2, 300); });
const certTex = () => card('cert', 780, 600, (g, w, h) => { g.fillStyle = '#fbf6e8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c8a050'; g.lineWidth = 14; g.strokeRect(16, 16, w - 32, h - 32);
  g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(36, 36, w - 72, h - 72);
  // a cartoon bolt
  g.fillStyle = '#ffd84a'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); const P: [number, number][] = [[420, 60], [330, 230], [395, 230], [345, 360], [470, 190], [405, 190], [460, 60]];
  g.moveTo(...P[0]); for (const p of P.slice(1)) g.lineTo(...p); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = INK; fit(g, 'ROY SULLIVAN', w - 140, 78); g.fillText('ROY SULLIVAN', w / 2, 430);
  for (let i = 0; i < 7; i++) { const x = 120 + i * 90, y = 520; g.fillStyle = '#c8a050'; g.beginPath(); g.moveTo(x + 6, y - 26); g.lineTo(x - 12, y + 4); g.lineTo(x + 2, y + 4); g.lineTo(x - 6, y + 28); g.lineTo(x + 14, y - 6); g.lineTo(x, y - 6); g.lineTo(x + 12, y - 26); g.closePath(); g.fill(); }
});
const sealTex = () => card('seal', 256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#e0a832'; g.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, r = i % 2 ? 108 : 124; g.lineTo(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r); } g.closePath(); g.fill();
  g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); g.fillStyle = '#c8382a'; g.beginPath(); g.arc(w / 2, h / 2, 70, 0, 7); g.fill(); g.fillStyle = '#fbf3e0'; g.font = `900 110px ${FONT}`; g.fillText('7', w / 2, h / 2 + 8); });
const Hall: React.FC<{fx: Stage['fx']; cam: THREE.Vector3}> = ({fx, cam}) => {
  const objs = useMeshes(hallStatic, 'hall');
  const glassM = useMemo(() => new THREE.MeshBasicMaterial({color: '#d8f0f4', transparent: true, opacity: 0.12, depthWrite: false}), []);
  return <group>
    <Group objs={objs} />
    <mesh geometry={BOX} material={glassM} position={[PLINTH[0], PLINTH_H + 0.03 + CASE_S / 2, PLINTH[2]]} scale={CASE_S} renderOrder={5} />
    <Hat p={[HAT_C[0], HAT_C[1] + 0.005, HAT_C[2]]} r={[0.08, 0.5, 0]} s={1.05} scorched />
    <Glow p={[HAT_C[0], HAT_C[1] + 0.3, HAT_C[2] + 0.1]} s={1.3} c="#ffe0a8" op={0.3} cam={cam} />
    <Q m={tm(bannerTex(), 'banner')} p={[BANNER[0], BANNER[1], BANNER[2] + 0.02]} s={SZ_BANNER} />
    <Q m={tm(certTex(), 'cert')} p={[CERT[0], CERT[1], CERT[2] + 0.005]} s={SZ_CERT} />
    {fx.icons > 0 && [0, 1, 2, 3, 4, 5, 6].map((i) => <Glow key={i} p={[CERT[0] - SZ_CERT[0] / 2 + (120 + i * 90) / 780 * SZ_CERT[0], CERT[1] + SZ_CERT[1] / 2 - 520 / 600 * SZ_CERT[1], CERT[2] + 0.04]} s={0.22} c="#ffd84a" op={0.8 * fx.icons} cam={cam} />)}
    {fx.seal > 0 && <Q m={tm(sealTex(), 'seal', {alpha: true})} p={[CERT[0] + SZ_CERT[0] / 2 - 0.2, CERT[1] - SZ_CERT[1] / 2 + 0.22, CERT[2] + 0.03]} s={[0.3, 0.3]} sc={pop(fx.seal) * (1 + 0.6 * (1 - cl(fx.seal * 1.5)))} />}
    <Card p={PLAQUE} s={SZ_PLAQUE} k={1} lines={['RANGER HAT']} st={CREAM} />
  </group>;
};

// ================= SKY =================
function skyStatic(b: Build) {
  const rnd = R(71), cols = ['#3d4866', '#4a5574', '#55607e', '#343e5a'];
  for (let i = 0; i < 70; i++) { const x = X_SK + (rnd() - 0.5) * 70, z = -8 + (rnd() - 0.5) * 60, y = 20 + rnd() * 9, r = 4 + rnd() * 6;
    b.add('col', SPH, cols[i % 4], [x, y, z], [r, r * 0.45, r]); }
}
const skyDomeTex = () => card('sky-dark', 1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1e2640'); gr.addColorStop(0.5, '#4a5a78'); gr.addColorStop(1, '#2a3448'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
const Sky: React.FC<{fx: Stage['fx']; cam: THREE.Vector3}> = ({fx, cam}) => {
  const objs = useMeshes(skyStatic, 'sky');
  const E = [fx.e1, fx.e2, fx.e3, fx.e4, fx.e5, fx.e6, fx.e7];
  return <group>
    <Dome c={[X_SK, 0, 0]} r={DOME_R} k="sky" paint={skyDomeTex} />
    <Ground c={[X_SK, 0, 0]} r={DOME_R - 1} k="sky" base="#3a4a3a" a="rgba(30,40,30,0.4)" b="rgba(60,70,50,0.3)" />
    <Group objs={objs} />
    {FAN.map(([a, b], i) => <Bolt key={i} p0={a} p1={b} k={E[i]} seed={100 + i} cam={cam} />)}
    {E.map((k, i) => k > 0.02 && <Glow key={'g' + i} p={[FAN[i][0][0], FAN[i][0][1] + 0.5, FAN[i][0][2]]} s={9} c="#c8d8ff" op={0.5 * k} cam={cam} />)}
  </group>;
};

// ================= the set =================
type Rk = {top: THREE.Vector3; hand: THREE.Vector3} | null;
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
/** which place the camera is in (each place sits in its own dome; draw only that one) */
const placeOf = (x: number) => { const P = [X_MD, X_TW, X_RD, X_TR, X_LK, X_EX, X_SK]; let k = 0; for (let i = 1; i < P.length; i++) if (Math.abs(x - P[i]) < Math.abs(x - P[k])) k = i; return P[k]; };
export const SetBefore: React.FC<P> = ({f, st, cam, vel}) => {
  const fx = st.fx, t = f / 30, at = placeOf(cam.x);
  const i = st.people.findIndex((p) => p.who === 'ranger' || p.who === 'rangerh');
  let rk: Rk = null;
  if (i >= 0) { const q = charPts(st.people[i], f, cam, vel[i]); rk = {top: q.top, hand: q.handR}; }
  const boltP0: V3 = [fx.b0x, fx.b0y, fx.b0z], boltP1: V3 = [fx.b1x, fx.b1y, fx.b1z];
  return (<>
    {at === X_MD && <Meadow fx={fx} cam={cam} />}
    {at === X_TW && <Tower fx={fx} cam={cam} />}
    {at === X_RD && <Road fx={fx} cam={cam} />}
    {at === X_TR && <Trail fx={fx} cam={cam} t={t} rk={rk} />}
    {at === X_LK && <Lake fx={fx} cam={cam} rk={rk} show />}
    {at === X_EX && <Hall fx={fx} cam={cam} />}
    {at === X_SK && <Sky fx={fx} cam={cam} />}
    <Bolt p0={boltP0} p1={boltP1} k={fx.bolt} seed={fx.bseed} cam={cam} />
    {fx.brows > 0 && rk && [-1, 1].map((s) => <Burst key={s} u={fx.brows} c={[rk!.top.x + 0.02, rk!.top.y - 0.17, rk!.top.z + s * 0.1]} n={4} spread={0.08} rise={0.35} seed={20 + s} col="#6a6a76" fn={TUFT} />)}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
void X_EX; void SZ_SEVEN;
