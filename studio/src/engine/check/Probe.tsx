// BROWSER PROBE (shorts-factory): checks that need the real three.js scene of a rendered still.
// Mounted by render/Video.tsx when the still is rendered with --props='{"exp":"probe+void+..."}' (tools/probe_stills.mjs).
//   COPLANAR  two visible, camera-facing triangles of different surfaces lie in parallel planes closer than 5 mm and overlap
//             (z-fighting: the calendar on the curtain shimmered)
//   PROPVIS   a hero prop (a `prop:` subject of the current take key) is less than 80 % visible: grid points on its face
//             toward the camera, raycast against the set (characters ignored), and inside the frame
//   VOID      (in tools/probe_stills.mjs) the clear colour is magenta in probe+void renders: any magenta pixel = a hole in the set
// Results are printed to the browser console as one line: SFPROBE {json}
import React, {useEffect, useState} from 'react';
import {useThree} from '@react-three/fiber';
import {delayRender, continueRender, getInputProps} from 'remotion';
import * as THREE from 'three';
import {setupAt, propBox} from '../camera/camera';

export const COPLANAR_MM = 5, PROPVIS_MIN = 0.8, MIN_PX = 25;
const isChar = (o: THREE.Object3D | null): boolean => { for (let q = o; q; q = q.parent) if (q.name?.startsWith('char:')) return true; return false; };
const shown = (o: THREE.Object3D) => { for (let q: THREE.Object3D | null = o; q; q = q.parent) if (!q.visible) return false; return true; };
const mats = (m: THREE.Material | THREE.Material[]) => (Array.isArray(m) ? m : [m]);
const solidMat = (m: THREE.Material) => !(m.transparent && !m.depthWrite) && m.depthTest !== false && !m.polygonOffset && m.side !== THREE.BackSide && m.visible !== false && m.colorWrite !== false;
const nameOf = (o: THREE.Object3D) => { const n: string[] = []; for (let q: THREE.Object3D | null = o; q && n.length < 3; q = q.parent) if (q.name) n.push(q.name); return n.join('<') || o.type; };

type Tri = {a: THREE.Vector3; b: THREE.Vector3; c: THREE.Vector3; n: THREE.Vector3; d: number; sid: string; obj: string; two: boolean};

function triangles(scene: THREE.Scene, cam: THREE.PerspectiveCamera): Tri[] {
  const fr = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
  const out: Tri[] = [], cp = cam.position, box = new THREE.Box3(), M = new THREE.Matrix4(), IM = new THREE.Matrix4();
  scene.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!(mesh as any).isMesh || !shown(o) || isChar(o)) return;
    const ms = mats(mesh.material); if (!ms.every(solidMat)) return;
    const g = mesh.geometry as THREE.BufferGeometry, pos = g.getAttribute('position'); if (!pos) return;
    const idx = g.getIndex(), nT = (idx ? idx.count : pos.count) / 3, two = ms.some((m) => m.side === THREE.DoubleSide);
    const inst = (mesh as any).isInstancedMesh ? (mesh as THREE.InstancedMesh) : null, nI = inst ? inst.count : 1;
    if (!g.boundingBox) g.computeBoundingBox();
    for (let k = 0; k < nI; k++) {
      M.copy(mesh.matrixWorld); if (inst) { inst.getMatrixAt(k, IM); M.multiply(IM); }
      box.copy(g.boundingBox!).applyMatrix4(M); if (!fr.intersectsBox(box) || box.distanceToPoint(cp) > 90) continue;
      const sid = mesh.uuid + ':' + k;
      for (let t = 0; t < nT; t++) {
        const i0 = idx ? idx.getX(3 * t) : 3 * t, i1 = idx ? idx.getX(3 * t + 1) : 3 * t + 1, i2 = idx ? idx.getX(3 * t + 2) : 3 * t + 2;
        const a = new THREE.Vector3().fromBufferAttribute(pos, i0).applyMatrix4(M), b = new THREE.Vector3().fromBufferAttribute(pos, i1).applyMatrix4(M), c = new THREE.Vector3().fromBufferAttribute(pos, i2).applyMatrix4(M);
        const n = b.clone().sub(a).cross(c.clone().sub(a)); const ar = n.length() / 2; if (ar < 2e-5) continue; n.normalize();
        if (!two && n.dot(cp.clone().sub(a)) <= 0) continue;   // facing away: culled, cannot fight
        const tb = new THREE.Box3().setFromPoints([a, b, c]); if (!fr.intersectsBox(tb)) continue;
        out.push({a, b, c, n, d: n.dot(a), sid, obj: `${nameOf(mesh)}${(ms[0] as any).color ? '#' + (ms[0] as any).color.getHexString() : ''} n(${n.toArray().map((x) => x.toFixed(2)).join(',')})`, two});
      }
    }
  });
  return out;
}
// polygon clip (Sutherland-Hodgman) of a convex polygon by a triangle, in 2D -> overlap area
function clipArea(P: [number, number][], T: [number, number][]) {
  const sg = Math.sign((T[1][0] - T[0][0]) * (T[2][1] - T[0][1]) - (T[1][1] - T[0][1]) * (T[2][0] - T[0][0])) || 1;
  let poly = P;
  for (let e = 0; e < 3 && poly.length; e++) {
    const A = T[e], B = T[(e + 1) % 3], inside = (p: [number, number]) => sg * ((B[0] - A[0]) * (p[1] - A[1]) - (B[1] - A[1]) * (p[0] - A[0])) >= -1e-9;
    const o: [number, number][] = [];
    for (let i = 0; i < poly.length; i++) { const p = poly[i], q = poly[(i + 1) % poly.length], ip = inside(p), iq = inside(q);
      if (ip) o.push(p);
      if (ip !== iq) { const d1 = (B[0] - A[0]) * (p[1] - A[1]) - (B[1] - A[1]) * (p[0] - A[0]), d2 = (B[0] - A[0]) * (q[1] - A[1]) - (B[1] - A[1]) * (q[0] - A[0]), u = d1 / (d1 - d2);
        o.push([p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u]); } }
    poly = o;
  }
  let s = 0; for (let i = 0; i < poly.length; i++) { const p = poly[i], q = poly[(i + 1) % poly.length]; s += p[0] * q[1] - q[0] * p[1]; }
  return Math.abs(s) / 2;
}
function coplanar(scene: THREE.Scene, cam: THREE.PerspectiveCamera) {
  const T = triangles(scene, cam), tol = COPLANAR_MM / 1000, buckets = new Map<string, Tri[]>();
  for (const t of T) { const s = t.n.x + t.n.y * 3 + t.n.z * 9 < 0 && t.two ? -1 : 1, nx = Math.round(t.n.x * s * 40), ny = Math.round(t.n.y * s * 40), nz = Math.round(t.n.z * s * 40);
    const k = `${nx},${ny},${nz}`; if (!buckets.has(k)) buckets.set(k, []); buckets.get(k)!.push(t); }
  const hits: {a: string; b: string; gapMm: number; areaCm2: number; at: number[]; scr: number[]; triA?: number[][]; triB?: number[][]}[] = [], seen = new Set<string>();
  const ray = new THREE.Raycaster();
  for (const L of buckets.values()) {
    if (L.length < 2) continue;
    const n0 = L[0].n, u = new THREE.Vector3(1, 0, 0); if (Math.abs(n0.x) > 0.9) u.set(0, 1, 0); u.sub(n0.clone().multiplyScalar(u.dot(n0))).normalize(); const v = n0.clone().cross(u);
    const P = L.map((t) => { const q = [t.a, t.b, t.c].map((p) => [p.dot(u), p.dot(v)] as [number, number]); return {t, q, u0: Math.min(...q.map((x) => x[0])), u1: Math.max(...q.map((x) => x[0])), v0: Math.min(...q.map((x) => x[1])), v1: Math.max(...q.map((x) => x[1]))}; });
    P.sort((x, y) => x.u0 - y.u0);
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length && P[j].u0 < P[i].u1; j++) {
      const A = P[i], B = P[j]; if (A.t.sid === B.t.sid || B.v0 >= A.v1 || A.v0 >= B.v1) continue;
      if (Math.abs(A.t.n.dot(B.t.n)) < 0.9995) continue;
      const gap = Math.max(...[B.t.a, B.t.b, B.t.c].map((p) => Math.abs(A.t.n.dot(p) - A.t.d)));   // B's distance from A's plane
      if (gap >= tol * 0.999) continue;
      if (!A.t.two && !B.t.two && A.t.n.dot(B.t.n) < 0) continue;
      const area = clipArea(A.q, B.q); if (area < 1e-4) continue;   // >= 1 cm2 of overlap
      { const c0 = A.t.a.clone().add(A.t.b).add(A.t.c).multiplyScalar(1 / 3), dd = c0.distanceTo(cam.position), fpx = 960 / Math.tan(cam.fov * Math.PI / 360);
        if (area * (fpx / dd) ** 2 * Math.abs(A.t.n.dot(cam.position.clone().sub(c0).normalize())) < MIN_PX) continue; }   // smaller than MIN_PX on screen at 1080x1920
      const key = A.t.sid < B.t.sid ? A.t.sid + B.t.sid : B.t.sid + A.t.sid; if (seen.has(key)) continue;
      // visible? the overlap centre must be the first thing the camera ray meets
      const ctr = A.t.a.clone().add(A.t.b).add(A.t.c).multiplyScalar(1 / 3), dist = ctr.distanceTo(cam.position);
      ray.set(cam.position, ctr.clone().sub(cam.position).normalize()); ray.far = dist + 0.05;
      const h = ray.intersectObjects(scene.children, true).find((x) => shown(x.object) && !isChar(x.object) && mats((x.object as THREE.Mesh).material).every(solidMat));
      if (h && h.distance < dist - 0.02 - 0.004 * dist) continue;
      const sc = ctr.clone().project(cam);
      seen.add(key); hits.push({a: A.t.obj, b: B.t.obj, gapMm: +(gap * 1000).toFixed(2), areaCm2: +(area * 1e4).toFixed(1), at: ctr.toArray().map((x) => +x.toFixed(2)), scr: [+((sc.x + 1) / 2).toFixed(3), +((1 - sc.y) / 2).toFixed(3)], triA: [A.t.a, A.t.b, A.t.c].map((p) => p.toArray().map((x) => +x.toFixed(2))), triB: [B.t.a, B.t.b, B.t.c].map((p) => p.toArray().map((x) => +x.toFixed(2)))});
      if (hits.length > 40) return {tris: T.length, hits};
    }
  }
  return {tris: T.length, hits};
}
function propvis(scene: THREE.Scene, cam: THREE.PerspectiveCamera, rt: number) {
  const s = setupAt(rt), out: {prop: string; vis: number; inFrame: number; occluders: string[]; moving: boolean; split: string}[] = [], ray = new THREE.Raycaster();
  for (const sub of s.s.sub) {
    if (!sub.startsWith('prop:')) continue;
    const [p, h] = propBox('prop', sub.slice(5)), C = new THREE.Vector3(...p), d = cam.position.clone().sub(C);
    // the box face that faces the camera most (by projected area)
    const A = [h[1] * h[2] * Math.abs(d.x), h[0] * h[2] * Math.abs(d.y), h[0] * h[1] * Math.abs(d.z)], ax = A.indexOf(Math.max(...A));
    const o = [0, 1, 2].filter((k) => k !== ax), N = 10;
    let vis = 0, inF = 0, tot = 0; const occ = new Map<string, number>(), G: number[][] = [...Array(N)].map(() => Array(N).fill(0));   // 1 seen, 2 hidden, 0 out of frame
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const q = C.clone(); q.setComponent(ax, p[ax] + Math.sign(d.getComponent(ax)) * h[ax]);
      q.setComponent(o[0], p[o[0]] + h[o[0]] * (-0.85 + 1.7 * i / (N - 1))); q.setComponent(o[1], p[o[1]] + h[o[1]] * (-0.85 + 1.7 * j / (N - 1)));
      tot++; const n = q.clone().project(cam); if (n.z > 1 || Math.abs(n.x) > 1 || Math.abs(n.y) > 1) continue; inF++; G[i][j] = 1;
      const dist = q.distanceTo(cam.position); ray.set(cam.position, q.clone().sub(cam.position).normalize()); ray.far = dist;
      const hit = ray.intersectObjects(scene.children, true).find((x) => shown(x.object) && !isChar(x.object) && mats((x.object as THREE.Mesh).material).every(solidMat) && x.distance < dist - 0.06 - 0.01 * dist);
      if (hit) { const k = nameOf(hit.object); occ.set(k, (occ.get(k) ?? 0) + 1); G[i][j] = 2; } else vis++;
    }
    // split: something in front cuts across the prop - seen, hidden, seen again along a row or a column
    const cuts = (l: number[]) => /1+2+1/.test(l.join(''));
    const split = G.some(cuts) ? 'across ' + o[1] : [...Array(N)].some((_, j) => cuts(G.map((r) => r[j]))) ? 'across ' + o[0] : '';
    out.push({prop: sub.slice(5), vis: +(vis / tot).toFixed(3), inFrame: +(inF / tot).toFixed(3), occluders: [...occ.entries()].sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} x${n}`).slice(0, 3), moving: !!s.moving, split});
  }
  return out;
}

/** LIMBPOP flick candidates: is this world point (a hand of an off-camera character) in frame and seen, not hidden by the set or by others? */
function pointvis(scene: THREE.Scene, cam: THREE.PerspectiveCamera, pts: [string, number, number, number, number, number, number, number][]) {
  const ray = new THREE.Raycaster(), charOf = (o: THREE.Object3D | null) => { for (let q = o; q; q = q.parent) if (q.name?.startsWith('char:')) return q.name.slice(5); return ''; };
  return pts.map(([who, x, y, z, hx, hy, hz, hr]) => { const q = new THREE.Vector3(x, y, z), n = q.clone().project(cam);
    if (n.z > 1 || Math.abs(n.x) > 1 || Math.abs(n.y) > 1) return {who, seen: false, why: 'out of frame'};
    // any of the head shows in the frame: the arm has its body, no flick
    const H = new THREE.Vector3(hx, hy, hz), hn = H.clone().project(cam), ry = hr / (H.distanceTo(cam.position) * Math.tan(cam.fov * Math.PI / 360)), rx = ry / cam.aspect;
    if (hn.z < 1 && Math.abs(hn.x) < 1 + rx && Math.abs(hn.y) < 1 + ry) return {who, seen: false, why: 'head in frame', head: [+hn.x.toFixed(2), +hn.y.toFixed(2), +rx.toFixed(2)]};
    const dist = q.distanceTo(cam.position); ray.set(cam.position, q.clone().sub(cam.position).normalize()); ray.far = dist;
    const hit = ray.intersectObjects(scene.children, true).find((h) => shown(h.object) && charOf(h.object) !== who && mats((h.object as THREE.Mesh).material).every(solidMat) && h.distance < dist - 0.08);
    return {who, seen: !hit, why: hit ? 'hidden by ' + nameOf(hit.object) : 'seen', scr: [+n.x.toFixed(2), +n.y.toFixed(2)]}; });
}

export const Probe: React.FC<{rt: number}> = ({rt}) => {
  const {scene, camera} = useThree();
  const [h] = useState(() => delayRender('sf-probe'));
  useEffect(() => {
    const go = () => {
      const fr = Math.round(rt * 30);
      try {
        scene.updateMatrixWorld(true); camera.updateMatrixWorld(true);
        const cam = camera as THREE.PerspectiveCamera, t0 = performance.now();
        const cp = coplanar(scene, cam), pv = propvis(scene, cam, rt), pts = ((getInputProps() as any).pts?.[fr] ?? []) as [string, number, number, number, number, number, number, number][];
        console.log('SFPROBE ' + JSON.stringify({f: fr, coplanar: cp.hits, tris: cp.tris, propvis: pv, points: pointvis(scene, cam, pts), ms: Math.round(performance.now() - t0)}));
      } catch (e) { console.log('SFPROBE ' + JSON.stringify({f: fr, error: String(e)})); }
      continueRender(h);
    };
    requestAnimationFrame(() => requestAnimationFrame(go));
  }, [h, rt, scene, camera]);
  return null;
};
