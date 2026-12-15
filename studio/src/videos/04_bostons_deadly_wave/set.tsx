// SET - "04_bostons_deadly_wave": the downtown kit street (engine/kits/downtown Town + StreetClock + the street kit's horse,
// the grocery kit's shop front fills its gap) and the story pieces, built in the kits' language (flat toon solids with vertex
// colours, painted canvas textures, the ink pass):
//   TANK    the hero prop: a huge riveted steel tank across the street end (plate seams, rivet rows, ladder, roof). States: whole,
//           cutaway panels open ([tank]), three rivets popping with a puff each ([burst]), the -x wall torn open on two hinges.
//   WAVE    a glossy dark-brown wall (one extruded profile, scaled by its height) that sweeps down the street; behind it a
//           flat sticky flood with slow ripples. Drips fall from the crest (recycled -> particle() + puffEnv).
//   EL      the elevated railway on steel posts along the far sidewalk; one span sags in [buildings].
//   HOUSE   a small wooden house on the near corner that tips over in [buildings].
//   STUDIO  a warm plain backdrop: the molasses barrel and ladle ([syrup]); water vs molasses glasses ([sticky]).
//   OFFICE  the inspector's office: desk, lamp, papers, the tank drawing, the magnifier, the clipboard and the stamp.
// Real public figures: none. Text cards pop on their words from stage fx.
import React, {useMemo, useRef, useLayoutEffect} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {lookColor, lookToon, type Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {ThingsView} from '../../engine/kits/downtown/street';
import {particle, puffEnv} from '../../engine/look/particles';
import type {Stage} from './stage';
import {TANK, TANK_R, TANK_H, ROOF_H, TANK_FILL, D2R, DOOR_A0, DOOR_A1, DOOR_Y, CUT_A0, CUT_A1, CUT_Y0, CUT_Y1, RIVETS, DRIP, EL, EL_POSTS,
  EL_BEND, EL_SAG, HOUSE, HOUSE_W, HOUSE_D, HOUSE_H, WAVE_Z0, WAVE_Z1, FLOOD_X1, C_1919, C_JAN, C_BOS, C_21, C_150, RUN0, BOOT, STRETCHER,
  SNIFF1, X_S, BARREL, BARREL_R, BARREL_TOP, SYRUP_Y, TABLE, TABLE_TOP, GLASS_W, GLASS_M, BOWL_W, BOWL_M, X_O, ROOM_O, DESK, DRAWING, LENS,
  CLIP, type V3} from './layout';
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
const CREST = particle('boston.crest', (u) => 0.16 * puffEnv(u) * (0.6 + 0.4 * u));
const LADLE = particle('boston.ladle', (u) => 0.05 * puffEnv(u));
const DROP = particle('boston.drop', (u) => (u < 0.55 ? 0.2 + 0.8 * u / 0.55 : 1) * puffEnv(u));
const SMELL = particle('boston.smell', (u) => (0.5 + 0.7 * u) * puffEnv(u));
const SPLASH = particle('boston.splash', (u) => 0.03 * puffEnv(u));
const PUFF = (u: number) => (0.25 + 0.6 * u) * puffEnv(u);   // one-shot rivet puff (not recycled)

// ---------------- geometry builder (merged by material, vertex colours) ----------------
const BOX = new THREE.BoxGeometry(1, 1, 1), PLANE_G = new THREE.PlaneGeometry(1, 1), CYL = new THREE.CylinderGeometry(1, 1, 1, 16), SPH = new THREE.SphereGeometry(1, 16, 12),
  RIV = new THREE.SphereGeometry(1, 6, 4), CONE = new THREE.ConeGeometry(1, 1, 16), CIRC = new THREE.CircleGeometry(1, 24);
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
function paintBoards() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(21); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) { g.fillStyle = 'rgba(60,40,30,.28)'; g.fillRect(0, y, 256, 3); for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(90,60,40,${0.05 + rnd() * 0.06})`; g.fillRect(rnd() * 256, y + 6 + rnd() * 20, 30 + rnd() * 60, 2); } }
  return tex(c, true);
}
function paintWave() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(41); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 48; i++) { const x = rnd() * 256, y = rnd() * 256, w = 26 + rnd() * 44, h = 14 + rnd() * 28;
    g.fillStyle = rnd() < 0.55 ? 'rgba(34,12,4,.22)' : 'rgba(218,136,56,.18)';
    g.beginPath(); g.ellipse(x, y, w, h, 0.2, 0, 7); g.fill(); }
  return tex(c, true);
}
function paintRipples(dark: string, light: string, seed: number) {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(seed); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 55; i++) { g.strokeStyle = rnd() < 0.55 ? dark : light; g.globalAlpha = 0.22 + rnd() * 0.3; g.lineWidth = 3 + rnd() * 4; const x = rnd() * 256, y = rnd() * 256, l = 24 + rnd() * 48;
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 5, x + l, y); g.stroke(); }
  g.globalAlpha = 1; return tex(c, true);
}
let _MATS: Record<string, THREE.Material> | null = null;
const MATS = () => _MATS ??= {
  col: lookToon({vertexColors: true}),
  steel: lookToon({vertexColors: true, side: THREE.DoubleSide}, 1),
  boards: lookToon({map: paintBoards(), vertexColors: true}),
  syrup: lookToon({map: paintWave(), vertexColors: true}, 1.5),
  cold: lookToon({vertexColors: true, side: THREE.DoubleSide}),
};
/** molasses for plain meshes (no vertex colours) */
const SYR = () => cm('#522409', 1.5);
let _G: Record<string, THREE.BufferGeometry> | null = null;
/** story geometries built once (never per frame) */
const G = () => _G ??= {
  bowl: new THREE.SphereGeometry(0.13, 16, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), glass: new THREE.CylinderGeometry(0.1, 0.085, 0.28, 20, 1, true),
  glassFill: new THREE.CylinderGeometry(0.075, 0.075, 0.12, 20), ring: new THREE.TorusGeometry(0.2, 0.025, 8, 32),
};
function useMeshes(build: (b: Build) => void, key: string) {
  return useMemo(() => {
    const b = new Build(); build(b); const M = MATS(), meshes: THREE.Object3D[] = [];
    for (const [k, list] of Object.entries(b.B)) { const geo = mergeGeometries(list.map((g) => { if (g.attributes.uv1) g.deleteAttribute('uv1'); return g; }))!; const m = new THREE.Mesh(geo, M[k]);
      m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; m.name = key; meshes.push(m); }
    return meshes;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}
const Group: React.FC<{objs: THREE.Object3D[]}> = ({objs}) => <group>{objs.map((o, i) => <primitive key={i} object={o} />)}</group>;
const MAT = new Map<string, THREE.Material>();
const tm = (t: THREE.Texture, key: string, o: {alpha?: boolean; fog?: boolean; gloss?: number; basic?: boolean} = {}) => { let m = MAT.get(key); if (!m) { m = o.basic ? new THREE.MeshBasicMaterial({map: t, transparent: !!o.alpha, alphaTest: o.alpha ? 0.4 : 0, side: THREE.DoubleSide}) : lookToon({map: t, transparent: !!o.alpha, alphaTest: o.alpha ? 0.4 : 0, side: THREE.DoubleSide, fog: o.fog ?? true}, o.gloss ?? 0); MAT.set(key, m); } return m; };
const cm = (c: string, gloss = 0) => { let m = MAT.get('c' + c + gloss); if (!m) { m = lookToon({color: c}, gloss); MAT.set('c' + c + gloss, m); } return m; };
const glassMat = () => { let m = MAT.get('glass'); if (!m) { m = new THREE.MeshBasicMaterial({color: '#cfe6f2', transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide}); MAT.set('glass', m); } return m; };
const Q: React.FC<{m: THREE.Material; p: V3; s: [number, number]; r?: V3; sc?: number}> = ({m, p, s, r = [0, 0, 0], sc = 1}) => sc <= 0.001 ? null : <mesh geometry={PLANE_G} material={m} position={p} rotation={r} scale={[s[0] * sc, s[1] * sc, 1]} />;
const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3 | number; r?: V3}> = ({g = BOX, m, p, s, r = [0, 0, 0]}) => <mesh geometry={g} material={m} position={p} rotation={r} scale={s} castShadow receiveShadow />;
/** a segment between two points (rope, pole, strand) */
const Seg: React.FC<{a: V3; b: V3; r: number; m: THREE.Material}> = ({a, b, r, m}) => {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length(); if (L < 1e-4) return null;
  return <mesh geometry={CYL} material={m} position={A.clone().lerp(B, 0.5)} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())} scale={[r, L, r]} castShadow />;
};
function paintDome(stops: [number, string][]) {
  const c = cv(512, 512), g = c.getContext('2d')!, gr = g.createLinearGradient(0, 0, 0, 512);
  stops.forEach(([k, col]) => gr.addColorStop(k, col)); g.fillStyle = gr; g.fillRect(0, 0, 512, 512); return tex(c);
}
/** a dome around a room: back-faced sphere with a gradient (never fogged) */
const Dome: React.FC<{c: V3; r: number; stops: [number, string][]}> = ({c, r, stops}) => {
  const o = useMemo(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), new THREE.MeshBasicMaterial({map: paintDome(stops), side: THREE.BackSide, fog: false})); m.position.set(...c); return m; },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [c.join(','), r]);
  return <primitive object={o} />;
};

// ---------------- text cards (pop on their words) ----------------
type Style = {bg: string; fg: string; edge?: string};
const RED: Style = {bg: '#b2271f', fg: '#fbf3e0'}, CREAM: Style = {bg: '#fbf3e0', fg: INK}, NAVY: Style = {bg: '#1f2f52', fg: '#fbf3e0'}, BROWN: Style = {bg: '#5a2e12', fg: '#f6d79a'};
const cardTex = (lines: string[], st: Style, w: number, h: number) => card(`t:${lines.join('|')}:${st.bg}:${w}x${h}`, w, h, (g) => {
  g.fillStyle = st.bg; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 34); g.fill(); g.lineWidth = 12; g.strokeStyle = st.edge ?? INK; g.stroke();
  g.fillStyle = st.fg; const n = lines.length, lh = (h - 40) / n;
  lines.forEach((l, i) => { fit(g, l, w - 90, Math.min(lh * 0.8, 190)); g.fillText(l, w / 2, 20 + lh * (i + 0.5)); });
});
/** a card standing in the world (backing board + painted face), scaled by pop; faces +z rotated by ry / rx */
const Card: React.FC<{p: V3; s: [number, number]; k: number; lines: string[]; st: Style; ry?: number; rx?: number}> = ({p, s, k, lines, st, ry = 0, rx = 0}) => {
  if (k <= 0) return null; const sc = pop(k), px = Math.round(512 * s[0] / s[1]);
  return <group position={p} rotation={[rx, ry, 0, 'YXZ']} scale={[sc, sc, 1]}>
    <mesh geometry={BOX} material={cm('#2a2026')} position={[0, 0, -0.04]} scale={[s[0] + 0.08, s[1] + 0.08, 0.04]} />
    <Q m={tm(cardTex(lines, st, Math.min(1400, px), 512), `t:${lines.join('|')}:${st.bg}`)} p={[0, 0, 0.01]} s={s} />
  </group>;
};
const FACE_W = -Math.PI / 2;   // street cards face -x (toward the cameras at the west end)

// ================= TANK =================
const SEAM_Y = [2.3, 4.6, 6.9, 9.2, 11.5, 13.7];
const STEEL = '#c9ced8', SEAMC = '#8f97a6', RIVC = '#6c7484';
const pt = (a: number, r: number, y: number): V3 => [TANK[0] + r * Math.cos(a), y, TANK[2] + r * Math.sin(a)];
/** one piece of the tank wall between angles a0..a1 (rad, a0 < a1) and heights y0..y1, with its plate seams and rivets */
function wallPiece(b: Build, a0: number, a1: number, y0: number, y1: number, skip: V3[] = []) {
  const n = Math.max(2, Math.round((a1 - a0) / (4 * D2R))), H = y1 - y0;
  b.add('steel', new THREE.CylinderGeometry(TANK_R, TANK_R, H, n, 1, true, Math.PI / 2 - a1, a1 - a0), STEEL, [TANK[0], y0 + H / 2, TANK[2]], [1, 1, 1]);
  for (const y of SEAM_Y) if (y > y0 + 0.06 && y < y1 - 0.06) {
    b.add('col', new THREE.CylinderGeometry(TANK_R + 0.035, TANK_R + 0.035, 0.1, n, 1, true, Math.PI / 2 - a1, a1 - a0), SEAMC, [TANK[0], y, TANK[2]], [1, 1, 1]);
    for (let a = Math.ceil((a0 + 1e-6) / (6 * D2R)) * 6 * D2R; a <= a1 - 1e-6; a += 6 * D2R) b.add('col', RIV, RIVC, pt(a, TANK_R + 0.07, y), [0.05, 0.05, 0.05]);
  }
  for (let a = Math.ceil((a0 + 1e-6) / (30 * D2R)) * 30 * D2R; a <= a1 + 1e-6; a += 30 * D2R) {
    b.box('col', SEAMC, pt(a, TANK_R + 0.02, y0 + H / 2), [0.09, H, 0.035], [0, -(a + Math.PI / 2), 0]);
    for (let y = Math.ceil((y0 + 0.2) / 0.5) * 0.5; y < y1 - 0.15; y += 0.5) { const q = pt(a, TANK_R + 0.06, y);
      if (!skip.some((s) => Math.abs(s[1] - y) < 0.12 && Math.abs(s[0] - q[0]) < 0.3 && Math.abs(s[2] - q[2]) < 0.3)) b.add('col', RIV, RIVC, q, [0.05, 0.05, 0.05]); }
  }
}
const hingeOf = (a: number): V3 => pt(a, TANK_R, 0);
/** rotate children about a vertical hinge line at point h by angle ry */
const Hinge: React.FC<{h: V3; ry: number; children: React.ReactNode}> = ({h, ry, children}) =>
  <group position={[h[0], 0, h[2]]} rotation={[0, ry, 0]}><group position={[-h[0], 0, -h[2]]}>{children}</group></group>;
const TankStatic: React.FC = () => {
  const objs = useMeshes((b) => {
    wallPiece(b, DOOR_A1, DOOR_A0 + Math.PI * 2, 0, TANK_H);                 // the back of the tank
    wallPiece(b, DOOR_A0, DOOR_A1, DOOR_Y, TANK_H);                          // the lintel over the opening
    b.add('col', CYL, '#9a968c', [TANK[0], 0.07, TANK[2]], [TANK_R + 0.3, 0.14, TANK_R + 0.3]);   // concrete plinth
    b.add('col', new THREE.ConeGeometry(TANK_R + 0.12, ROOF_H, 48, 1, true), '#aeb4c0', [TANK[0], TANK_H + ROOF_H / 2, TANK[2]], [1, 1, 1]);
    b.add('col', CYL, '#8f97a6', [TANK[0], TANK_H + 0.03, TANK[2]], [TANK_R + 0.14, 0.12, TANK_R + 0.14]);   // roof edge band
    b.add('col', CYL, '#7a8292', [TANK[0], TANK_H + ROOF_H + 0.1, TANK[2]], [0.5, 0.3, 0.5]);               // roof hatch
    // the ladder on the near-sidewalk face (a = 270 deg) + a hand rail round the roof
    const la = 270 * D2R, t: V3 = [-Math.sin(la), 0, Math.cos(la)];
    for (const s of [-0.28, 0.28]) { const q = pt(la, TANK_R + 0.32, (TANK_H + 0.9) / 2); b.box('col', '#5a6270', [q[0] + t[0] * s, q[1], q[2] + t[2] * s], [0.07, TANK_H + 0.9, 0.07]); }
    for (let y = 0.5; y < TANK_H + 0.6; y += 0.42) { const q = pt(la, TANK_R + 0.32, y); b.box('col', '#5a6270', q, [0.6, 0.05, 0.05], [0, -(la + Math.PI / 2), 0]); }
    for (let a = 0; a < Math.PI * 2; a += 15 * D2R) b.box('col', '#5a6270', pt(a, TANK_R + 0.05, TANK_H + 0.5), [0.05, 0.9, 0.05]);
    b.add('col', new THREE.TorusGeometry(TANK_R + 0.05, 0.035, 6, 72), '#5a6270', [TANK[0], TANK_H + 0.95, TANK[2]], [1, 1, 1], [Math.PI / 2, 0, 0]);
  }, 'tank-static');
  return <Group objs={objs} />;
};
/** door pieces: L = 130..180 (hinge 130), R = 180..230 (hinge 230); each holds a cutaway panel hinged at 160 / 200 */
const useDoor = (left: boolean) => useMeshes((b) => {
  const [a0, a1] = left ? [DOOR_A0, Math.PI] : [Math.PI, DOOR_A1], [c0, c1] = left ? [CUT_A0, Math.PI] : [Math.PI, CUT_A1];
  if (left) wallPiece(b, a0, c0, 0.14, DOOR_Y); else wallPiece(b, c1, a1, 0.14, DOOR_Y);
  wallPiece(b, c0, c1, 0.14, CUT_Y0, RIVETS); wallPiece(b, c0, c1, CUT_Y1, DOOR_Y, RIVETS);
}, left ? 'door-L' : 'door-R');
const usePanel = (left: boolean) => useMeshes((b) => { const [c0, c1] = left ? [CUT_A0, Math.PI] : [Math.PI, CUT_A1]; wallPiece(b, c0, c1, CUT_Y0, CUT_Y1, RIVETS); }, left ? 'panel-L' : 'panel-R');
const Tank: React.FC<{fx: Stage['fx']; f: number}> = ({fx, f}) => {
  const dL = useDoor(true), dR = useDoor(false), pL = usePanel(true), pR = usePanel(false);
  const fillM = useMemo(() => new THREE.CylinderGeometry(TANK_R - 0.34, TANK_R - 0.34, 1, 48), []);
  if (!fx.tank) return null;
  const psi = 65 * D2R * fx.door, phi = 66 * D2R * fx.panel, lvl = Math.max(0.02, TANK_FILL * fx.fill), t = f / 30;
  const flying = [fx.rv0, fx.rv1, fx.rv2];
  return <group>
    <TankStatic />
    <Hinge h={hingeOf(DOOR_A0)} ry={psi}><Group objs={dL} /><Hinge h={hingeOf(CUT_A0)} ry={phi}><Group objs={pL} /></Hinge></Hinge>
    <Hinge h={hingeOf(DOOR_A1)} ry={-psi}><Group objs={dR} /><Hinge h={hingeOf(CUT_A1)} ry={-phi}><Group objs={pR} /></Hinge></Hinge>
    <mesh geometry={fillM} material={cm('#421b06', 1.5)} position={[TANK[0], lvl / 2, TANK[2]]} scale={[1, lvl, 1]} />
    {/* the three hero rivets (hidden while the cutaway panels are open in [tank]): in place, then flying off with a puff; a dark hole stays */}
    {fx.panel < 0.01 && RIVETS.map((p, i) => { const u = flying[i];
      const hole = u > 0 && <mesh key={'h' + i} geometry={CIRC} material={cm('#1e1210')} position={[p[0] + 0.035, p[1], p[2]]} rotation={[0, -Math.PI / 2, 0]} scale={0.07} />;
      if (u <= 0) return <mesh key={i} geometry={RIV} material={cm(RIVC, 1)} position={p} scale={0.075} />;
      if (u >= 1) return hole;
      const q: V3 = [p[0] - 2.2 * u, p[1] + (i - 1) * 0.65 * u + 1.4 * u * (1 - u), p[2] + (i - 1) * 0.9 * u], s = PUFF(Math.min(1, u * 1.4));
      return <group key={i}>{hole}<mesh geometry={RIV} material={cm(RIVC, 1)} position={q} rotation={[t * 9, t * 7, 0]} scale={[0.095, 0.095, 0.04]} />
        <mesh geometry={SPH} material={cm('#efe9dd')} position={[p[0] - 0.35 - 0.45 * u, p[1], p[2] + (i - 1) * 0.25 * u]} scale={s * 0.44} /></group>; })}
    {/* molasses spurting outward and trickling from the popped rivet holes */}
    {fx.leak > 0 && fx.door < 0.5 && RIVETS.map((p, i) => { const k = cl(fx.leak * 1.5 - i * 0.25), L = (p[1] - 0.1) * k; if (L <= 0.02) return null;
      return <group key={'l' + i}>
        <Seg a={[p[0] - 0.01, p[1], p[2]]} b={[p[0] - 0.45 * k, p[1] - 0.45 * k, p[2] + (i - 1) * 0.12 * k]} r={0.035} m={SYR()} />
        <mesh geometry={CYL} material={SYR()} position={[p[0] - 0.02, p[1] - L / 2, p[2] + (i - 1) * 0.05]} scale={[0.032, L, 0.032]} />
      </group>; })}
  </group>;
};

// ================= ELEVATED RAILWAY =================
const elSag = (x: number, bend: number) => (x > EL_BEND[0] && x < EL_BEND[1] ? -EL_SAG * bend * Math.sin(Math.PI * (x - EL_BEND[0]) / (EL_BEND[1] - EL_BEND[0])) : 0);
const ELC = '#3f4652', ELD = '#2c313b';
const elSpan = (b: Build, x0: number, x1: number) => {
  const L = x1 - x0, cx = (x0 + x1) / 2, zc = (EL.z0 + EL.z1) / 2;
  b.box('col', ELC, [cx, (EL.y0 + EL.y1) / 2, zc], [L, EL.y1 - EL.y0, EL.z1 - EL.z0 - 0.3]);                       // deck
  for (const z of [EL.z0 + 0.075, EL.z1 - 0.075]) b.box('col', ELD, [cx, EL.y0 + 0.2, z], [L, 1.0, 0.15]);   // side girders
  for (const z of [zc - 0.55, zc + 0.55]) b.box('col', '#6a6e78', [cx, EL.y1 + 0.05, z], [L, 0.12, 0.1]);   // rails
  for (let x = x0 + 0.4; x < x1; x += 0.8) b.box('col', '#5a4232', [x, EL.y1 - 0.02, zc], [0.22, 0.08, 1.9]); // sleepers
  for (let x = x0 + 0.75; x < x1; x += 1.5) for (const z of [EL.z0 + 0.075, EL.z1 - 0.075]) b.box('col', '#555c68', [x, EL.y0 + 0.2, z + (z < zc ? -0.09 : 0.09)], [0.08, 0.9, 0.03], [0, 0, 0.6]);   // lattice
};
const ElStatic: React.FC = () => {
  const objs = useMeshes((b) => {
    for (let x = EL.x0; x < EL.x1 - 1e-6; x += 3) { let x0 = x, x1 = Math.min(EL.x1, x + 3);
      if (x0 >= EL_BEND[0] && x1 <= EL_BEND[1]) continue;                    // inside the bending span
      if (x0 < EL_BEND[0] && x1 > EL_BEND[0]) x1 = EL_BEND[0];               // clip at the bend ends (no hole in the deck)
      if (x0 < EL_BEND[1] && x1 > EL_BEND[1]) x0 = EL_BEND[1];
      elSpan(b, x0, x1); }
    for (const x of EL_POSTS) { if (x > EL_BEND[0] && x < EL_BEND[1]) continue;
      b.box('col', ELC, [x, EL.y0 / 2, EL.postZ], [0.34, EL.y0, 0.34]); b.box('col', ELD, [x, EL.y0 - 0.25, (EL.z0 + EL.z1) / 2], [0.4, 0.45, EL.z1 - EL.z0 + 0.2]);
      b.box('col', ELD, [x, 0.1, EL.postZ], [0.6, 0.2, 0.6]); }
  }, 'el-static');
  return <Group objs={objs} />;
};
/** the bending span: 3 m segments that follow the sag curve (rotated to its slope) */
/** odd segments sit 1 cm further along z, so the overlapping ends of neighbouring tilted segments never share a plane (COPLANAR) */
const EL_SEG_N = 5, EL_SEG_L = (EL_BEND[1] - EL_BEND[0]) / EL_SEG_N, EL_SEG_DZ = 0.01, EL_PIV = (EL.y0 + EL.y1) / 2;
const ElBend: React.FC<{bend: number}> = ({bend}) => {
  const seg = useMeshes((b) => elSpan(b, -EL_SEG_L / 2, EL_SEG_L / 2), 'el-seg'), post = useMeshes((b) => { b.box('col', ELC, [0, EL.y0 / 2, 0], [0.34, EL.y0, 0.34]); b.box('col', ELD, [0, 0.1, 0], [0.6, 0.2, 0.6]); }, 'el-post');
  const xs = useMemo(() => Array.from({length: EL_SEG_N}, (_, j) => EL_BEND[0] + EL_SEG_L * (j + 0.5)), []);
  const px = useMemo(() => EL_POSTS.filter((x) => x > EL_BEND[0] && x < EL_BEND[1]), []);
  const segC = useMemo(() => xs.map(() => seg.map((o) => o.clone())), [xs, seg]), postC = useMemo(() => px.map(() => post.map((o) => o.clone())), [px, post]);
  return <group>
    {xs.map((x, j) => { const y = elSag(x, bend), sl = (elSag(x + 0.05, bend) - elSag(x - 0.05, bend)) / 0.1;
      // tilt each segment about its own deck centre (not y = 0), so neighbours meet at the joints instead of sliding over each other
      return <group key={x} position={[x, y + EL_PIV, (j % 2) * EL_SEG_DZ]} rotation={[0, 0, Math.atan(sl)]}><group position={[0, -EL_PIV, 0]}>{segC[j].map((o, i) => <primitive key={i} object={o} />)}</group></group>; })}
    {px.map((x, j) => { const s = elSag(x, bend);
      return <group key={'p' + x} position={[x, 0, EL.postZ]} rotation={[0, 0, -0.22 * bend]} scale={[1, (EL.y0 + s) / EL.y0, 1]}>{postC[j].map((o, i) => <primitive key={i} object={o} />)}</group>; })}
  </group>;
};

// ================= THE WOODEN HOUSE =================
const HouseMesh: React.FC = () => {
  const objs = useMeshes((b) => {
    const W = HOUSE_W, D = HOUSE_D, H = HOUSE_H;
    b.box('boards', '#b88a5a', [0, H / 2, 0], [W, H, D], undefined, [1.2, 1.2]);
    for (const s of [-1, 1]) b.box('col', '#7a3b22', [s * W * 0.27, H + 0.62, 0], [W * 0.62, 0.1, D + 0.4], [0, 0, -s * 0.72]);   // gable roof
    b.add('col', new THREE.CylinderGeometry(0.01, 1, 1, 3), '#a8784a', [0, H + 0.45, D / 2 - 0.02], [W * 0.5, 0.9, 0.02], [Math.PI / 2, 0, Math.PI]);
    b.box('col', '#5a3420', [-W / 2 - 0.015, 1.0, 0.3], [0.03, 2.0, 0.9]);              // door (on the west side)
    for (const z of [-0.8, 0.95]) { b.box('col', '#f2e6c8', [-W / 2 - 0.02, 1.7, z], [0.03, 0.75, 0.6]); b.box('col', '#7aa0c0', [-W / 2 - 0.035, 1.7, z], [0.03, 0.6, 0.45]); }
    b.box('col', '#f2e6c8', [0.4, 1.7, -D / 2 - 0.02], [0.75, 0.75, 0.03]); b.box('col', '#7aa0c0', [0.4, 1.7, -D / 2 - 0.035], [0.6, 0.6, 0.03]);
    b.box('col', '#4a3020', [0, 0.055, 0], [W + 0.2, 0.13, D + 0.2]);   // base: its bottom 1 cm under the walls' (COPLANAR when tipped)
  }, 'house');
  return <Group objs={objs} />;
};
const House: React.FC<{k: number}> = ({k}) => {
  return <group position={[HOUSE[0], -0.25 * k, HOUSE[2] + HOUSE_D / 2]} rotation={[68 * D2R * k, 0, 12 * D2R * k]}><group position={[0, 0, -HOUSE_D / 2]}><HouseMesh /></group></group>;
};

// ================= THE WAVE + THE FLOOD =================
// profile (s forward toward -x, y up), unit height; extruded across the street (z)
const PROFILE: [number, number][] = [[0, -0.06], [0, 0], [0.06, 0.2], [0.12, 0.44], [0.24, 0.68], [0.42, 0.86], [0.58, 0.94], [0.54, 0.99], [0.36, 1.0], [0.14, 0.99],
  [-0.2, 0.93], [-0.7, 0.7], [-1.4, 0.38], [-2.2, 0.16], [-2.8, 0.06], [-2.8, -0.06]];
const waveGeo = (() => { if (typeof document === 'undefined') return null as any;
  const sh = new THREE.Shape(); sh.moveTo(-PROFILE[0][0], PROFILE[0][1]); for (const [s, y] of PROFILE.slice(1)) sh.lineTo(-s, y); sh.closePath();
  const g = new THREE.ExtrudeGeometry(sh, {depth: WAVE_Z1 - WAVE_Z0, bevelEnabled: false, curveSegments: 4, steps: 8});
  const P = g.attributes.position, uv = g.attributes.uv as THREE.BufferAttribute, A = new Float32Array(P.count * 3), lo = lookColor('#240d03'), hi = lookColor('#6e3410'), c = new THREE.Color();
  for (let i = 0; i < P.count; i++) { const y = cl(P.getY(i)); c.copy(lo).lerp(hi, Math.pow(y, 1.4)); A.set([c.r, c.g, c.b], i * 3); uv.setXY(i, P.getZ(i) / 4.5, y * 1.4); }
  g.setAttribute('color', new THREE.BufferAttribute(A, 3)); return g; })();
const Wave: React.FC<{x: number; h: number; t: number}> = ({x, h, t}) => {
  const n = 12, lipX = x - 0.56 * h, lipY = 0.94 * h;
  return <group>
    <mesh geometry={waveGeo} material={MATS().syrup} position={[x, 0, WAVE_Z0]} scale={[h, h, 1]} castShadow receiveShadow />
    {Array.from({length: n}, (_, i) => { const u = ((t * 0.8 + i * 0.37) % 1 + 1) % 1, z = WAVE_Z0 + 0.8 + (i + 0.5) * (WAVE_Z1 - WAVE_Z0 - 1.6) / n;
      const s = CREST(u) * Math.max(1, h / 8);
      return <mesh key={i} geometry={SPH} material={SYR()} position={[lipX + 0.05, lipY - 0.12 * h * u * u, z]} scale={[s, s * 1.5, s]} />; })}
  </group>;
};
const FloodSurf: React.FC<{x0: number; x1: number; z0: number; z1: number; y: number; f: number}> = ({x0, x1, z0, z1, y, f}) => {
  const m = useMemo(() => { const t = paintRipples('#220c04', '#8f4c1e', 77); return lookToon({map: t, color: '#5a280c'}, 1.5); }, []);
  if (x1 - x0 < 0.05) return null;
  const t = m.map as THREE.Texture; t.repeat.set((x1 - x0) / 6, (z1 - z0) / 6); t.offset.set(f / 30 * 0.015, f / 30 * 0.006);
  return <mesh geometry={PLANE_G} material={m} position={[(x0 + x1) / 2, y, (z0 + z1) / 2]} rotation={[-Math.PI / 2, 0, 0]} scale={[x1 - x0, z1 - z0, 1]} receiveShadow />;
};
const Flood: React.FC<{fx: Stage['fx']; f: number}> = ({fx, f}) => {
  if (fx.flood <= 0) return null;
  const x0 = fx.wave ? fx.wx + 0.5 * fx.wh : -46;
  return <group>
    <FloodSurf x0={Math.max(-46, x0)} x1={FLOOD_X1} z0={4.15} z1={21.95} y={fx.flood} f={f} />
    <FloodSurf x0={42.2} x1={53} z0={-12} z1={4.1} y={fx.flood + 0.01} f={f} />
    <FloodSurf x0={42.2} x1={53} z0={22.05} z1={40} y={fx.flood + 0.01} f={f} />
  </group>;
};

// ================= small street props =================
const Boot: React.FC<{fx: Stage['fx']}> = ({fx}) => {
  if (!fx.boot) return null;
  const fl = fx.flood, sole = fl - 0.18 + 0.62 * fx.bootY, x = BOOT[0], z = BOOT[2];
  const dark = cm('#2a1d1a'), syr = SYR();
  const strands: V3[] = [[-0.09, 0, -0.04], [0.05, 0, 0.05], [0.12, 0, -0.03], [-0.02, 0, 0.06], [0.0, 0, -0.06]];
  return <group>
    <M m={dark} p={[x + 0.05, sole + 0.06, z]} s={[0.34, 0.12, 0.15]} />
    <M g={CYL} m={dark} p={[x - 0.03, sole + 0.27, z]} s={[0.09, 0.34, 0.09]} />
    <M g={CYL} m={cm('#384a6b')} p={[x - 0.03, sole + 1.45, z]} s={[0.115, 2.1, 0.115]} />
    {[[0.12, 0.02], [-0.05, 0.12], [0.02, 0.2]].map(([dx, dy], i) => <M key={i} g={SPH} m={syr} p={[x + dx, sole + dy + 0.05, z + 0.03]} s={[0.07, 0.05, 0.07]} />)}
    {fx.strand > 0.02 && sole > fl + 0.02 && strands.map((d, i) => <Seg key={i} a={[x + d[0], sole, z + d[2]]} b={[x + d[0] * 1.6, fl + 0.005, z + d[2] * 1.6]} r={0.022 * (1 - 0.55 * fx.strand) + 0.006} m={syr} />)}
  </group>;
};
const Stretcher: React.FC = () => {
  const [x, , z] = STRETCHER;
  return <group position={[x, 0, z]} rotation={[0, 0.25, 0]}>
    {[-0.3, 0.3].map((dz) => <M key={dz} g={CYL} m={cm('#6a4a32')} p={[0, 0.22, dz]} s={[0.03, 2.2, 0.03]} r={[0, 0, Math.PI / 2]} />)}
    <M m={cm('#e8e2d2')} p={[0, 0.23, 0]} s={[1.8, 0.03, 0.56]} />
    {[-0.75, 0.75].map((dx) => [-0.3, 0.3].map((dz) => <M key={dx + '_' + dz} m={cm('#4a3424')} p={[dx, 0.1, dz]} s={[0.05, 0.2, 0.05]} />))}
    <M m={cm('#b2271f')} p={[0.55, 0.26, 0]} s={[0.28, 0.02, 0.28]} />
  </group>;
};
const smellTex = () => card('smell', 128, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(214,160,72,0.95)'; g.lineWidth = 14;
  g.beginPath(); for (let y = h - 10; y > 10; y -= 4) { const x = w / 2 + Math.sin(y / 26) * 30; if (y === h - 10) g.moveTo(x, y); else g.lineTo(x, y); } g.stroke(); });
/** soft see-through wisps: they write no depth, so two wisps that line up never fight (COPLANAR) */
const smellMat = () => { let m = MAT.get('smell'); if (!m) { m = lookToon({map: smellTex(), transparent: true, depthWrite: false, side: THREE.DoubleSide}, 0); MAT.set('smell', m); } return m; };
const Smell: React.FC<{k: number; t: number; cam: THREE.Vector3}> = ({k, t, cam}) => {
  if (k <= 0) return null;
  return <group>{Array.from({length: 7}, (_, i) => { const u = ((t * 0.42 + i * 0.29) % 1 + 1) % 1, a = i * 2.1;
    const p: V3 = [SNIFF1[0] + Math.cos(a) * (0.55 + 0.25 * (i % 3)), 0.25 + 1.9 * u, SNIFF1[2] + Math.sin(a) * (0.45 + 0.2 * (i % 2))], s = SMELL(u) * k;
    return <mesh key={i} geometry={PLANE_G} material={smellMat()} position={p} rotation={[0, Math.atan2(cam.x - p[0], cam.z - p[2]), 0]} scale={[0.35 * s, 0.7 * s, 1]} />; })}</group>;
};
const Drip: React.FC<{t: number}> = ({t}) => {
  const u = ((t / 1.7) % 1 + 1) % 1, s = DROP(u), fall = u < 0.55 ? 0 : Math.pow((u - 0.55) / 0.45, 2) * 1.6, stretch = u < 0.55 ? 1 + 0.6 * u / 0.55 : 1.3;
  return <group>
    <mesh geometry={SPH} material={SYR()} position={[DRIP[0], DRIP[1] - 0.08 * s * stretch - fall, DRIP[2]]} scale={[0.07 * s, 0.09 * s * stretch, 0.07 * s]} />
    <mesh geometry={SPH} material={SYR()} position={[DRIP[0] + 0.02, DRIP[1] + 0.04, DRIP[2]]} scale={[0.09, 0.05, 0.16]} />
  </group>;
};

// ================= STUDIO =================
const STUDIO_DOME: [number, string][] = [[0, '#f3d9a8'], [0.45, '#f0c890'], [0.55, '#e2b47c'], [1, '#c8925a']];
const StudioStatic: React.FC = () => {
  const objs = useMeshes((b) => {
    b.box('col', '#e8c493', [X_S, -0.05, 0], [60, 0.1, 60]);                                     // floor
    // the barrel: staves, iron hoops, a dark rim
    const [bx, , bz] = BARREL;
    b.add('cold', new THREE.CylinderGeometry(BARREL_R * 0.92, BARREL_R * 0.92, BARREL_TOP, 24, 1, true), '#8a5a32', [bx, BARREL_TOP / 2, bz], [1, 1, 1]);
    b.add('cold', new THREE.CylinderGeometry(BARREL_R, BARREL_R * 0.92, BARREL_TOP / 2, 24, 1, true), '#9a6a3a', [bx, BARREL_TOP * 0.75, bz], [1, 1, 1]);
    b.add('cold', new THREE.CylinderGeometry(BARREL_R * 0.92, BARREL_R, BARREL_TOP / 2, 24, 1, true), '#9a6a3a', [bx, BARREL_TOP * 0.25, bz], [1, 1, 1]);
    for (const y of [0.12, 0.42, 0.62, 0.9]) b.add('col', new THREE.CylinderGeometry(1, 1, 1, 24, 1, true), '#3a3a40', [bx, y, bz], [BARREL_R * (y > 0.3 && y < 0.7 ? 1.025 : 0.97), 0.05, BARREL_R * (y > 0.3 && y < 0.7 ? 1.025 : 0.97)]);
    b.add('col', new THREE.TorusGeometry(BARREL_R * 0.93, 0.03, 6, 32), '#5a3a22', [bx, BARREL_TOP, bz], [1, 1, 1], [Math.PI / 2, 0, 0]);
    // the table for the glasses, two stands with arms holding the glasses, two bowls
    const [tx, , tz] = TABLE;
    b.box('col', '#a8743a', [tx, TABLE_TOP - 0.03, tz], [2.4, 0.06, 1.0]);
    for (const [dx, dz] of [[-1.1, -0.42], [1.1, -0.42], [-1.1, 0.42], [1.1, 0.42]]) b.box('col', '#7a5030', [tx + dx, (TABLE_TOP - 0.06) / 2, tz + dz], [0.07, TABLE_TOP - 0.06, 0.07]);
    for (const g of [GLASS_W, GLASS_M]) { b.add('col', CYL, '#4a4a52', [g[0] + 0.28, (TABLE_TOP + g[1] + 0.12) / 2, g[2] - 0.22], [0.02, g[1] + 0.12 - TABLE_TOP, 0.02]);
      b.add('col', CYL, '#4a4a52', [g[0] + 0.28, TABLE_TOP + 0.015, g[2] - 0.22], [0.09, 0.03, 0.09]);
      b.box('col', '#4a4a52', [g[0] + 0.14, g[1] + 0.12, g[2] - 0.11], [0.04, 0.04, 0.38], [0, Math.atan2(0.28, 0.22) - Math.PI / 2, 0]); }
    for (const w of [BOWL_W, BOWL_M]) { b.add('cold', new THREE.CylinderGeometry(0.2, 0.13, 0.12, 24, 1, true), '#f2ece0', [w[0], TABLE_TOP + 0.06, w[2]], [1, 1, 1]);
      b.add('col', CYL, '#e2dccf', [w[0], TABLE_TOP + 0.005, w[2]], [0.13, 0.01, 0.13]); }
  }, 'studio');
  return <Group objs={objs} />;
};
const Studio: React.FC<{fx: Stage['fx']; t: number}> = ({fx, t}) => {
  const syr = SYR(), [bx, , bz] = BARREL;
  // the ladle: bowl lifted out of the barrel, its handle up and to the right; a thick stream back down + recycled drips
  const ly = SYRUP_Y - 0.05 + 0.75 * fx.ladle, lx = bx + 0.05, stream = ly - 0.1 - SYRUP_Y;
  // the glasses: tipped (mouth down-left) over the bowls
  const tip = 125 * D2R, mouth = (g: V3): V3 => [g[0] - Math.sin(tip) * 0.14, g[1] + Math.cos(tip) * 0.14, g[2]];
  const mW = mouth(GLASS_W), mM = mouth(GLASS_M), ooze = 0.05 + 0.17 * fx.pour;
  return <group>
    <Dome c={[X_S, 0, 0]} r={30} stops={STUDIO_DOME} />
    <StudioStatic />
    <M g={CIRC} m={syr} p={[bx, SYRUP_Y, bz]} s={[BARREL_R * 0.91, BARREL_R * 0.91, 1]} r={[-Math.PI / 2, 0, 0]} />
    <group position={[lx, ly, bz]}>
      <mesh geometry={G().bowl} material={cm('#b8bcc4', 1)} castShadow />
      <M g={CIRC} m={syr} p={[0, -0.012, 0]} s={[0.125, 0.125, 1]} r={[-Math.PI / 2, 0, 0]} />
      <Seg a={[0.12, 0.0, 0]} b={[0.75, 0.62, -0.05]} r={0.018} m={cm('#8a8e96', 1)} />
    </group>
    {fx.ladle > 0.05 && stream > 0.02 && <mesh geometry={CYL} material={syr} position={[lx, SYRUP_Y + stream / 2, bz]} scale={[0.03 - 0.01 * fx.ladle, stream, 0.03 - 0.01 * fx.ladle]} />}
    {fx.ladle > 0.3 && Array.from({length: 4}, (_, i) => { const u = ((t * 0.55 + i * 0.25) % 1 + 1) % 1, s = LADLE(u);
      return <mesh key={i} geometry={SPH} material={syr} position={[lx + 0.06 * Math.sin(i * 2.4), ly - 0.12 - stream * u, bz + 0.06 * Math.cos(i * 2.4)]} scale={[s * 0.8, s * 1.4, s * 0.8]} />; })}
    <Card p={[bx, 0.56, bz + BARREL_R + 0.06]} s={[0.78, 0.26]} k={fx.label} lines={['MOLASSES']} st={BROWN} />
    {/* glasses */}
    {[GLASS_W, GLASS_M].map((g, i) => <group key={i} position={g} rotation={[0, 0, tip]}>
      <mesh geometry={G().glass} material={glassMat()} />
      <mesh geometry={CIRC} material={glassMat()} position={[0, -0.14, 0]} rotation={[Math.PI / 2, 0, 0]} scale={0.085} />
      {i === 1 && <mesh geometry={G().glassFill} material={syr} position={[0, 0.06, 0]} />}
    </group>)}
    {/* water: one fast stream into the bowl + splashes */}
    {fx.pour > 0 && <mesh geometry={CYL} material={cm('#7ab8e0', 1)} position={[mW[0], (mW[1] + TABLE_TOP + 0.1) / 2, mW[2]]} scale={[0.028, mW[1] - TABLE_TOP - 0.1, 0.028]} />}
    {fx.pour > 0 && <M g={CIRC} m={cm('#8ac4e8', 1)} p={[BOWL_W[0], TABLE_TOP + 0.09, BOWL_W[2]]} s={[0.17, 0.17, 1]} r={[-Math.PI / 2, 0, 0]} />}
    {fx.pour > 0 && Array.from({length: 6}, (_, i) => { const u = ((t * 1.6 + i / 6) % 1 + 1) % 1, a = i * 1.05, s = SPLASH(u);
      return <mesh key={'s' + i} geometry={SPH} material={cm('#a8d4f0', 1)} position={[mW[0] + Math.cos(a) * 0.22 * u, TABLE_TOP + 0.12 + 0.18 * u * (1 - u) * 4, mW[2] + Math.sin(a) * 0.18 * u]} scale={s} />; })}
    {/* molasses: one thick blob barely oozing out of the glass */}
    <mesh geometry={SPH} material={syr} position={[mM[0], mM[1] - ooze / 2, mM[2]]} scale={[0.05, ooze / 2 + 0.02, 0.05]} />
    <Card p={[BOWL_W[0] + 0.12, TABLE_TOP - 0.22, TABLE[2] + 0.52]} s={[0.7, 0.22]} k={fx.lblW} lines={['WATER']} st={NAVY} />
    <Card p={[BOWL_M[0] + 0.12, TABLE_TOP - 0.22, TABLE[2] + 0.52]} s={[0.86, 0.22]} k={fx.lblM} lines={['MOLASSES']} st={BROWN} />
  </group>;
};

// ================= OFFICE =================
const ROOM_DOME: [number, string][] = [[0, '#3a2a20'], [1, '#2a1e18']];
const OfficeStatic: React.FC = () => {
  const objs = useMeshes((b) => {
    const {x0, x1, z1, h} = ROOM_O, cx = (x0 + x1) / 2;
    b.box('col', '#c8d0c0', [cx, h / 2, -0.15], [x1 - x0 + 0.4, h + 0.2, 0.3]);                 // back wall (face z = 0)
    b.box('col', '#5a6a5a', [cx, 0.45, 0.03], [x1 - x0, 0.9, 0.06]); b.box('col', '#3e2c1e', [cx, 0.92, 0.065], [x1 - x0, 0.05, 0.05]);
    for (const e of [x0 - 0.1, x1 + 0.1]) b.box('col', '#c8d0c0', [e, h / 2, z1 / 2], [0.2, h + 0.2, z1]);
    b.box('boards', '#8a6a48', [cx, -0.01, z1 / 2], [x1 - x0 + 0.4, 0.02, z1], undefined, [1, 1]);
    b.box('col', '#ece4d0', [cx, h + 0.1, z1 / 2], [x1 - x0 + 0.4, 0.2, z1]);
    b.box('col', '#3a3a40', [cx, -0.04, z1 / 2], [x1 - x0 + 30, 0.03, z1 + 30]);
    // desk, chair, papers, the lamp
    const [dx, , dz] = DESK;
    b.box('col', '#5a3e28', [dx, 0.73, dz], [1.9, 0.06, 0.9]); b.box('col', '#4a3220', [dx, 0.36, dz - 0.41], [1.8, 0.62, 0.04]);
    for (const e of [-1, 1]) b.box('col', '#4a3220', [dx + e * 0.88, 0.35, dz], [0.08, 0.7, 0.82]);
    b.box('col', '#6a5030', [dx, 0.47, dz - 0.8], [0.55, 0.06, 0.5]); b.box('col', '#6a5030', [dx, 0.85, dz - 1.04], [0.55, 0.7, 0.06]);
    for (const [a, c] of [[-0.24, -1.02], [0.24, -1.02], [-0.24, -0.58], [0.24, -0.58]]) b.box('col', '#4a3420', [dx + a, 0.22, dz + c], [0.05, 0.44, 0.05]);
    for (let k = 0; k < 3; k++) b.box('col', ['#f0e4c8', '#e8d8b0', '#f6eed8'][k], [dx - 0.45, 0.77 + k * 0.012, dz - 0.05], [0.42, 0.01, 0.3], [0, (k - 1) * 0.18, 0]);
    b.add('col', CYL, '#2a2a30', [dx - 0.75, 0.82, dz - 0.25], [0.09, 0.03, 0.09]); b.add('col', CYL, '#2a2a30', [dx - 0.75, 1.03, dz - 0.25], [0.015, 0.42, 0.015]);
    b.add('col', CONE, '#2f6a4a', [dx - 0.62, 1.22, dz - 0.18], [0.15, 0.16, 0.15], [0.5, 0, -0.6]);
    // a filing cabinet, a coat stand, a window, the drawing board frame
    b.box('col', '#5a6a5a', [x1 - 0.8, 0.9, 0.45], [1.2, 1.8, 0.8]); for (let k = 0; k < 3; k++) b.box('col', '#3a4a3a', [x1 - 0.8, 0.4 + k * 0.55, 0.86], [1.0, 0.04, 0.02]);
    b.add('col', CYL, '#4a3420', [x0 + 0.7, 0.95, 1.0], [0.03, 1.9, 0.03]); for (const a of [0, 2.1, 4.2]) b.add('col', CYL, '#4a3420', [x0 + 0.7 + Math.cos(a) * 0.15, 1.8, 1.0 + Math.sin(a) * 0.15], [0.015, 0.3, 0.015], [Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6]);
    b.box('col', '#a8c8e0', [x0 + 1.2, 1.9, 0.02], [1.2, 1.1, 0.02]); b.box('col', '#5a3e28', [x0 + 1.2, 1.9, 0.05], [1.3, 0.06, 0.04]); b.box('col', '#5a3e28', [x0 + 1.2, 1.9, 0.055], [0.05, 1.2, 0.03]);
    b.box('col', '#4a3220', [DRAWING[0], DRAWING[1], 0.015], [1.9, 1.35, 0.03]);
    // the clipboard
    b.box('col', '#8a5a32', [CLIP[0], CLIP[1] - 0.005, CLIP[2]], [0.34, 0.012, 0.46]); b.box('col', '#9a9ea8', [CLIP[0], CLIP[1] + 0.012, CLIP[2] - 0.2], [0.14, 0.02, 0.05]);
  }, 'office');
  return <Group objs={objs} />;
};
const drawTex = (v: number) => card('draw' + v, 768, 544, (g, w, h) => {
  g.fillStyle = '#ddd4be'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(40,70,120,.18)'; g.lineWidth = 2;
  for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  const x0 = 220, x1 = 548, y0 = 110, y1 = 470; g.strokeStyle = '#1a325c'; g.lineWidth = v ? 3 : 8; g.strokeRect(x0, y0, x1 - x0, y1 - y0);
  g.beginPath(); g.moveTo(x0 - 8, y0); g.lineTo((x0 + x1) / 2, y0 - 60); g.lineTo(x1 + 8, y0); g.stroke();
  g.lineWidth = v ? 2 : 4; for (let y = y0 + 60; y < y1; y += 60) { g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); }
  g.fillStyle = '#1a325c'; for (let y = y0 + 60; y < y1; y += 60) for (let x = x0 + 14; x < x1; x += 24) { g.beginPath(); g.arc(x, y + 8, 3, 0, 7); g.fill(); }
  g.font = `900 42px ${FONT}`; g.fillText('TANK', w / 2, 42);
  if (v) { g.strokeStyle = '#c8202a'; g.lineWidth = 11; g.beginPath(); g.moveTo(330, 470); g.lineTo(352, 410); g.lineTo(338, 372); g.lineTo(366, 318); g.lineTo(350, 268); g.lineTo(378, 214); g.stroke();
    g.lineWidth = 7; for (const [ax, ay] of [[150, 290], [618, 290]] as [number, number][]) { g.beginPath(); g.moveTo(ax, ay); g.lineTo(ax < w / 2 ? x0 - 6 : x1 + 6, ay); g.stroke(); }
    g.fillStyle = '#c8202a'; g.font = `900 36px ${FONT}`; g.fillText('THIN', 110, 245); g.fillText('THIN', 660, 245); }
});
const lensTex = (v: number) => card('lens' + v, 256, 256, (g, w, h) => { g.fillStyle = '#e4dcc6'; g.beginPath(); g.arc(w / 2, h / 2, w / 2, 0, 7); g.fill();
  g.strokeStyle = '#1a325c'; g.lineWidth = v ? 6 : 14; g.beginPath(); g.moveTo(0, 150); g.lineTo(w, 150); g.stroke(); g.fillStyle = '#1a325c'; for (let x = 20; x < w; x += 56) { g.beginPath(); g.arc(x, 172, 9, 0, 7); g.fill(); }
  if (v) { g.strokeStyle = '#c8202a'; g.lineWidth = 16; g.beginPath(); g.moveTo(96, h); g.lineTo(130, 190); g.lineTo(110, 140); g.lineTo(150, 80); g.lineTo(132, 20); g.stroke(); } });
const clipTex = () => card('clip', 384, 512, (g, w, h) => { g.fillStyle = '#cec4ac'; g.fillRect(0, 0, w, h); g.fillStyle = '#120b16'; g.font = `900 44px ${FONT}`; g.fillText('CHECK', w / 2, 52); g.fillRect(30, 82, w - 60, 7);
  ['WALLS', 'RIVETS', 'TEST'].forEach((l, i) => { const y = 154 + i * 110; g.textAlign = 'left'; g.fillStyle = '#120b16'; g.font = `900 48px ${FONT}`; g.fillText(l, 36, y); g.lineWidth = 8; g.strokeStyle = '#120b16'; g.strokeRect(w - 110, y - 32, 64, 64);
    if (i < 2) { g.strokeStyle = '#1e642a'; g.lineWidth = 12; g.beginPath(); g.moveTo(w - 102, y); g.lineTo(w - 82, y + 22); g.lineTo(w - 40, y - 36); g.stroke(); } });
  g.textAlign = 'center'; });
const stampTex = () => card('stamp', 512, 192, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#c8202a'; g.lineWidth = 14; g.strokeRect(12, 12, w - 24, h - 24); g.fillStyle = '#c8202a'; fit(g, 'NOT TESTED', w - 70, 96); g.fillText('NOT TESTED', w / 2, h / 2 + 4); });
const Office: React.FC<{fx: Stage['fx']}> = ({fx}) => {
  const sway = 0.06 * Math.sin(fx.lens * 1.4), [lx, ly, lz] = LENS;
  return <group>
    <Dome c={[X_O, 0, 0]} r={30} stops={ROOM_DOME} />
    <OfficeStatic />
    <Q m={tm(drawTex(fx.draw), 'draw' + fx.draw)} p={[DRAWING[0], DRAWING[1], 0.042]} s={[1.8, 1.26]} />
    <group position={[lx + sway, ly + 0.03 * Math.sin(fx.lens * 0.9), lz]}>
      <mesh geometry={G().ring} material={cm('#2a2a30', 1)} castShadow />
      <Q m={tm(lensTex(fx.draw), 'lens' + fx.draw)} p={[0, 0, 0]} s={[0.38, 0.38]} />
      <Seg a={[0.13, -0.15, 0]} b={[0.32, -0.42, 0.05]} r={0.03} m={cm('#6a3a22')} />
    </group>
    <Q m={tm(clipTex(), 'clip', {basic: true})} p={[CLIP[0], CLIP[1] + 0.014, CLIP[2] + 0.02]} s={[0.3, 0.4]} r={[-Math.PI / 2, 0, 0]} />
    {fx.stamp > 0 && <Q m={tm(stampTex(), 'stamp', {alpha: true, basic: true})} p={[CLIP[0], CLIP[1] + 0.026, CLIP[2] + 0.09]} s={[0.32, 0.12]} r={[-Math.PI / 2, 0, 0.25]} sc={pop(fx.stamp) * (1 + 0.6 * (1 - cl(fx.stamp)))} />}
  </group>;
};

// ================= the set =================
/** the grocery kit's shop front, with its two stone window sills (front face z 4.24 + 0.08 = 4.32) pulled 15 mm back so they
 *  no longer share the corner pilasters' front plane (4.23 + 0.09 = 4.32) where they run into them at x +-4 (COPLANAR, [speed] f1066).
 *  Re-applied after every render because the kit passes its scale / position arrays anew each time. */
const ShopFront: React.FC<{d: Mats; f: number}> = ({d, f}) => {
  const ref = useRef<THREE.Group>(null);
  useLayoutEffect(() => {
    ref.current?.traverse((o) => { const s = o.scale, p = o.position;
      if ((o as THREE.Mesh).isMesh && Math.abs(s.x - 2.88) < 1e-3 && Math.abs(s.y - 0.06) < 1e-3 && Math.abs(p.y - 0.63) < 1e-3 && Math.abs(Math.abs(p.x) - 2.65) < 1e-3) {
        s.z = 0.15; p.z = 4.23; o.updateMatrix(); }   // front 4.305, back 4.155 (inside the facade wall, 4.06..4.18)
    });
  });
  return <group ref={ref}><Set m={d} f={f} /></group>;
};
type P ={d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, cam, tod}) => {
  const fx = st.fx, t = f / 30, ry50 = 48 * D2R;
  return (<>
    {/* STREET */}
    <ShopFront d={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
    <Card p={[12.0, 3.62, 4.30]} s={[3.6, 0.74]} k={1} lines={['THE BOSTON POST']} st={{bg: '#241726', fg: '#f2e3c0', edge: '#e8d8b0'}} />
    <ThingsView t={st.things} f={f} cam={cam} />
    <Tank fx={fx} f={f} />
    <ElStatic /><ElBend bend={fx.tank ? fx.bend : 0} />
    <House k={fx.tank ? fx.house : 0} />
    {fx.wave > 0 && fx.wh > 0.05 && <Wave x={fx.wx} h={fx.wh} t={t} />}
    <Flood fx={fx} f={f} />
    <Boot fx={fx} />
    {fx.stretcher > 0 && <Stretcher />}
    <Smell k={fx.smell} t={t} cam={cam} />
    {fx.drip > 0 && <Drip t={t} />}
    <Card p={C_1919[0]} s={C_1919[1]} k={fx.c1919} lines={['1919']} st={RED} ry={FACE_W} />
    <Card p={C_JAN[0]} s={C_JAN[1]} k={fx.cJan} lines={['15 JANUARY']} st={CREAM} ry={FACE_W} />
    <Card p={C_BOS[0]} s={C_BOS[1]} k={fx.cBos} lines={['BOSTON, AMERICA']} st={NAVY} ry={FACE_W} />
    <Card p={[fx.c50x - 0.5, 2.35, RUN0[2] - 0.2]} s={[1.3, 0.52]} k={fx.c50} lines={['50 km/h']} st={RED} ry={FACE_W + ry50} />
    <Card p={C_21[0]} s={C_21[1]} k={fx.c21} lines={['21']} st={RED} ry={FACE_W} />
    <Card p={C_150[0]} s={C_150[1]} k={fx.c150} lines={['150']} st={NAVY} ry={FACE_W} />
    {/* STUDIO + OFFICE */}
    <Studio fx={fx} t={t} />
    <Office fx={fx} />
  </>);
};
export const SetAfter: React.FC<P> = () => null;
