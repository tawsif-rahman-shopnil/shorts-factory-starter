import React from 'react';
import * as THREE from 'three';
import {PORT} from './layout';
import {cream, deep, ink, silver, Solid} from './model';

function loop(r: number, oval: boolean, round: number) {
  const pts: THREE.Vector2[] = [], h = r + (oval ? 0.08 : 0);
  for (let i = 0; i < 4; i++) {
    const sx = i === 0 || i === 3 ? 1 : -1, sy = i < 2 ? 1 : -1;
    for (let j = 0; j <= 20; j++) {
      if (oval && j === 20) continue;
      const a = (i + j / 20) * Math.PI / 2;
      pts.push(new THREE.Vector2(sx * (oval ? 0 : r - round) + Math.cos(a) * (oval ? r : round),
        sy * (oval ? 0 : h - round) + Math.sin(a) * (oval ? h : round)));
    }
  }
  return pts;
}
type Edge = [number, number, number]; // radius, depth, corner radius
function reveal(oval: boolean, a: Edge, b: Edge) {
  const inside = loop(a[0], oval, a[2]), outside = loop(b[0], oval, b[2]);
  const positions: number[] = [], indices: number[] = [];
  inside.forEach((p, i) => {
    const q = outside[i], j = 2 * i, k = 2 * ((i + 1) % inside.length);
    positions.push(p.x, p.y, a[1], q.x, q.y, b[1]);
    indices.push(j, j + 1, k + 1, j, k + 1, k);
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}
const profiles = {
  // Thick, sculpted cabin lining, with a recessed dark seal at the glass.
  cabin: [
    [PORT - 0.024, -0.145, 0.016, ink], [PORT, -0.128, 0.023, deep],
    [0.566, -0.086, 0.04, silver], [0.59, 0.064, 0.063, '#fbefda'],
    [0.608, 0.104, 0.076, cream], [0.675, 0.098, 0.126, '#abb9b1'],
    [0.697, 0.022, 0.144, ink], [0.71, 0, 0.15, ''],
  ],
  metal: [
    [0.467, -0.092, 0.012, '#14283c'], [0.486, -0.03, 0.012, deep],
    [0.504, 0.02, 0.012, silver], [0.526, 0.042, 0.012, ink], [PORT, 0, 0.006, ''],
  ],
} as const;
function build(oval: boolean, type: keyof typeof profiles, sample = false) {
  const edges = profiles[type], end = edges[edges.length - 1];
  const wall = new THREE.Shape();
  const x = sample ? 0.969 : 6, y = sample ? 1.04 : 6, r = 0.085;
  wall.moveTo(-x + r, -y);
  wall.quadraticCurveTo(-x, -y, -x, -y + r); wall.lineTo(-x, y - r);
  wall.quadraticCurveTo(-x, y, -x + r, y); wall.lineTo(x - r, y);
  wall.quadraticCurveTo(x, y, x, y - r); wall.lineTo(x, -y + r);
  wall.quadraticCurveTo(x, -y, x - r, -y); wall.closePath();
  const hole = new THREE.Path(loop(end[0], oval, end[2]));
  hole.closePath();
  wall.holes.push(hole);
  const edge = (i: number): Edge => [edges[i][0], edges[i][1], edges[i][2]];
  return {wall: new THREE.ShapeGeometry(wall), rim: edges.slice(0, -1).map((s, i) => ({
    geo: reveal(oval, edge(i), edge(i + 1)), colour: s[3],
  }))};
}
const windows = {
  cabin: [build(false, 'cabin'), build(true, 'cabin')],
  metal: [build(false, 'metal'), build(true, 'metal')],
  sample: [build(false, 'metal', true), build(true, 'metal', true)],
};

export function Window({oval, type, colour}: {oval: boolean; type: keyof typeof windows; colour: string}) {
  const {wall, rim} = windows[type][Number(oval)];
  return <group name={oval ? 'oval surround' : 'square surround'}>
    <Solid geo={wall} c={colour} cast={false}/>
    {rim.map(({geo, colour}, i) => <Solid key={i} geo={geo} c={colour} cast={false}/>)}
  </group>;
}
