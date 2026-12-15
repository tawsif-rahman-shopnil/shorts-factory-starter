import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import type {V3} from '../../engine/core/clock';
import {along, angle, pivot} from './layout';
import {Model, rand, Solid, texture} from './model';

// Continuous rails follow the same arc as the coach centres. The track extends
// beyond the fog even after the final tracking move.
const first = -176, last = 272, step = 0.8;
type Section = [number, number][]; // [offset, height] across the track
function ribbon(curved: boolean, profile: Section) {
  const vertices: number[] = [], indices: number[] = [], uv: number[] = [];
  const n = profile.length, rows = curved ? (last - first) / step : 1;
  for (let i = 0; i <= rows; i++) {
    const x = first + i * (last - first) / rows;
    profile.forEach(([z, y], j) => {
      const p = curved ? along(x - pivot, y, z) : [x, y, z];
      vertices.push(...p);
      uv.push(x / 4, j / (n - 1));
      if (i && j) {
        const a = (i - 1) * n + j - 1;
        indices.push(a, a + 1, a + n, a + n, a + 1, a + n + 1);
      }
    });
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(indices); g.computeVertexNormals();
  return g;
}

function track(m: Model, curved: boolean) {
  for (let i = 0; i < (last - first) / step; i++) {
    const x = first + i * step, s = x - pivot;
    const p: V3 = curved ? along(s, 0.119, 0) : [x, 0.119, 0];
    m.block(i % 3 ? '#73584a' : '#674f46', p, [0.235, 0.082, 2.44], [0, curved ? -angle(s) : 0, 0]);
  }
  for (const z of [-0.816, 0.816]) {
    for (const side of [-1, 1]) {
      const web: Section = [[z+side*0.076, 0.161], [z+side*0.031, 0.181], [z+side*0.031, 0.216],
        [z+side*0.053, 0.219], [z+side*0.053, 0.246]];
      m.part(ribbon(curved, side < 0 ? web : web.reverse()), '#565362', [0, 0, 0], [1, 1, 1]);
    }
    m.part(ribbon(curved, [[z-0.053, 0.246], [z-0.035, 0.25], [z+0.041, 0.25], [z+0.053, 0.246]]),
      '#b8c2c8', [0, 0, 0], [1, 1, 1]);
  }
}
function gravel() {
  const t = texture('gravel', 512, 512, (g, w, h) => {
    const rng = rand(41);
    g.fillStyle = '#997e6d'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 4500; i++) {
      g.beginPath();
      g.ellipse(rng() * w, rng() * h, 1 + 6 * rng(), 1.5 + 2.8 * rng(), rng() * 3, 0, 7);
      g.fillStyle = ['#56474c88', '#816d6688', '#e4cfab77', '#b79e8b99'][i % 4]; g.fill();
    }
  });
  t.wrapS = THREE.RepeatWrapping;
  return t;
}
export function Track({curved}: {curved: boolean}) {
  const bed = React.useMemo(() =>
    ribbon(curved, [[-1.86, -0.014], [-1.44, 0.079], [1.44, 0.079], [1.86, -0.014]]), [curved]);
  const material = React.useMemo(() => lookToon({map: gravel()}), []);
  return <>
    <mesh name="ballast" geometry={bed} material={material} receiveShadow/>
    <Solid id={curved ? 'curve' : 'station rails'} build={m => track(m, curved)}/>
  </>;
}
