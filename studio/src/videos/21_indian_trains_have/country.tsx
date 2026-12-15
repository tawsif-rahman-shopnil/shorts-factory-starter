import React from 'react';
import * as THREE from 'three';
import {FIELD, HUT, SHOPS, TREES} from '../../engine/kits/india/indiaData';
import {LOOK_SKY, lookToon} from '../../engine/look/look';
import type {V3} from '../../engine/core/clock';
import {angle, along, pivot, radius, type Railway} from './layout';
import {treeAt} from './stage';
import {circle, crown, flat, Model, post, rand, rect, slab, Solid, stroke, texture} from './model';

const dome = new THREE.SphereGeometry(277, 48, 28);
export function Sky({night, cam}: {night: boolean; cam: THREE.Vector3}) {
  const map = texture('horizon-' + night, 3072, 1536, (g, w, h) => {
    const sky = LOOK_SKY.day, rng = rand(491);
    const gradient = g.createLinearGradient(0, 420, 0, 795);
    if (night) {
      gradient.addColorStop(0, '#071236'); gradient.addColorStop(0.65, '#172e62');
      gradient.addColorStop(1, '#495486');
    } else sky.stops.forEach(([t, c]) => gradient.addColorStop(t, c));
    g.fillStyle = gradient; g.fillRect(0, 0, w, h);
    if (night) {
      for (let i = 0; i < 860; i++) circle(g, rng() * w, 201 + rng() * 536, 0.45 + rng() * 1.16, '#fff8e1bc');
      circle(g, 1558, 677, 24, '#f8ebc8');
      circle(g, 1549, 669, 22, '#1e3262');
    } else {
      for (let i = 0; i < 30; i++) {
        const x = 48 + (w - 192) * rng(), y = 542 + 189 * rng(), k = 0.45 + rng() * 0.79;
        for (let j = 0; j < 6; j++) {
          g.beginPath();
          g.ellipse(x + j * 18 * k, y - Math.sin(j * Math.PI / 5) * 12 * k, 28 * k, (10 + 11 * rng()) * k, 0, 0, 7);
          g.fillStyle = sky.cloud; g.fill();
        }
        rect(g, x - 23 * k, y + 6 * k, 135 * k, 6 * k, 3, sky.cloudShade);
      }
    }
    for (let i = 0; i < 2; i++) {
      for (let x = -5; x < w + 40; x += 16) {
        circle(g, x, 786 + 12 * i, 20 + 18 * rng(), night ? '#242b55' : sky.skyline[i]);
      }
    }
  });
  return <mesh geometry={dome} position={[cam.x, 0, cam.z]} name="sky">
    <meshBasicMaterial map={map} side={THREE.BackSide} fog={false} depthWrite={false}/>
  </mesh>;
}

// Expand the Azamgarh plot into irrigated fields. Field boundaries, furrows
// and clay footpaths are in the ground texture so the aerial shot mipmaps cleanly.
const plotW = FIELD.x1 - FIELD.x0, plotD = FIELD.z1 - FIELD.z0;
function fields() {
  const t = texture('wheat-mustard', 2048, 2048, (g, w, h) => {
    const r = rand(92);
    const fields = ['#7fae4a', '#a8bb58', '#80aa52', '#b0c661', '#659d50', '#c9b353', '#79ab52'];
    g.fillStyle = '#af955c'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 256) {
      for (let x = -Math.floor(y / 256) % 2 * 128; x < w; x += 256) {
        g.save(); g.translate(x + 128, y + 128); g.rotate(r() < 0.5 ? 0 : Math.PI / 2);
        rect(g, -124, -124, 248, 248, 5, fields[Math.floor(r() * fields.length)]);
        for (let b = -118; b < 122; b += 12) {
          stroke(g, [[-121, b], [0, b + 1], [120, b]], '#42682943', 4);
          stroke(g, [[-121, b - 4], [0, b - 3], [120, b - 4]], '#ffec8b38', 2);
          for (let i = -118; i < 121; i += 6) {
            stroke(g, [[i, b], [i + r() * 3, b - 4 - r() * 4]], r() < 0.2 ? '#f7da4688' : '#34653055', 2);
          }
        }
        g.restore();
      }
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 6);
  return t;
}
function tree(m: Model, [x, y, z]: V3, k: number, seed: number) {
  const r = rand(seed);
  m.part(post, '#6a4a32', [x, y + 1.61 * k, z], [0.235 * k, 3.28 * k, 0.235 * k]);
  for (const side of [-1, 1]) m.part(post, '#614129', [x + side * 0.4 * k, y + 2.57 * k, z],
    [0.14 * k, 1.65 * k, 0.135 * k], [0, 0, -side * 0.58]);
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4, d = (i ? 0.65 + r() * 0.55 : 0) * k;
    m.part(crown, ['#4f8a3e', '#5f9a44', '#3f7a38'][i % 3],
      [x + Math.cos(a) * d, y + (i ? 3.2 + r() * 1.23 : 4.67) * k, z + Math.sin(a) * d * 0.81],
      [1.31 * k, 1.04 * k, 1.18 * k]);
  }
}
const thatch = new THREE.ConeGeometry(1, 1, 10);
function farm(m: Model, [x, y, z]: V3, i: number) {
  m.block(i % 2 ? '#d8a878' : SHOPS[1].wall, [x, y + 1.1, z], [3.2, 2.2, 2.8]);
  m.part(thatch, '#daa952', [x, y + 2.862, z], [2.63, 1.68, 2.42], [0, Math.PI / 4, 0]);
  m.block('#5a3a2a', [x + 0.4, y + 0.85, z + 1.42], [0.8, 1.7, 0.06]);
  m.block('#384553', [x - 0.8, y + 1.26, z + 1.42], [0.61, 0.73, 0.056]);
}
function landscape(m: Model, curved: boolean) {
  const r = rand(455);
  const spot = (s: number, z: number) => curved ? along(s - pivot, 0, z) : [s, 0, z] as V3;
  if (curved) tree(m, spot(treeAt, -4.55), 1.34, 51);
  for (let i = 0; i < 10; i++) {
    const x = -113 + i * 32, z = -18 - 6 * r();
    farm(m, spot(HUT[0] - FIELD.x0 + x, z + HUT[2]), i);
    TREES.slice(0, 3).forEach(([dx, , dz], j) =>
      tree(m, spot(x + dx - FIELD.x0, z + dz), 0.73 + 0.53 * r(), 391 + i * 10 + j));
    tree(m, spot(x + 22, -8.5 - 4 * r()), 0.74 + 0.4 * r(), 564 + i);
    if (curved) {
      tree(m, spot(x, 31 + 8 * r()), 0.84 + 0.34 * r(), 582 + i);
      farm(m, spot(x + 9, 37), i);
    }
  }
  for (let i = 0; i < 79; i++) {
    const s = -119 + i * 4.35, [x, , z] = spot(s, -47 - r() * 10);
    m.part(crown, i % 2 ? '#629462' : '#4b8262', [x, 0.21, z], [4.7, 3.2 + r() * 5.3, 4.6]);
  }
}
export function Country({curved}: {curved: boolean}) {
  const mat = React.useMemo(() => lookToon({map: fields()}), []);
  return <>
    <mesh name="fields" geometry={slab} rotation={flat} position={[0, -0.016, 0]}
      scale={[plotW * 48, plotD * 48, 1]} material={mat} receiveShadow dispose={null}/>
    <Solid id={curved ? 'bend farms' : 'plain farms'} build={m => landscape(m, curved)}/>
  </>;
}
export function MovingWorld({fx, children}: {fx: Railway; children: React.ReactNode}) {
  // Apply the inverse of the tracking car's rigid motion to the entire landscape.
  if (fx.room !== 'line') return <group position={[-fx.travel, 0, 0]}>{children}</group>;
  return <group position={[pivot, 0, radius]} rotation={[0, angle(fx.travel), 0]}>
    <group position={[-pivot, 0, -radius]}>{children}</group>
  </group>;
}
