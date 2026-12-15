import React from 'react';
import * as THREE from 'three';
import {SHOPS} from '../../engine/kits/india/indiaData';
import {CANOPY_Y, PLAT, TRACK_Y, TRACK_Z} from '../../engine/kits/japan/japanData';
import {edge, postZ} from './layout';
import {cream, flat, ink, Model, Panel, post, rand, rect, Solid, texture, wheel} from './model';

const deck = -TRACK_Y, roof = CANOPY_Y + deck;
export const back = PLAT.z1 - TRACK_Z, colZ = back - 0.66;
const chai = SHOPS.find(shop => shop.sign === 'CHAI')!;
const teal = '#255b61', gold = '#ffbe22';
const width = PLAT.x1 - PLAT.x0 + 62;

function platform(m: Model) {
  // Japan kit platform section, extended in both directions and shaded
  // by a cream canopy on the landward row of columns.
  m.block('#b68264', [13, deck / 2 - 0.013, (back + edge) / 2], [width, deck, back - edge]);
  m.block('#f4dbad', [13, deck - 0.105, edge - 0.016], [width - 0.024, 0.152, 0.078]);
  m.block('#f5bb1d', [13, deck + 0.002, edge + 0.223], [width - 0.08, 0.017, 0.135]);
  for (let i = -5; i <= 9; i++) {
    const x = 7 * i + 0.05;
    m.part(post, teal, [x, (roof + deck) / 2, colZ], [0.141, CANOPY_Y, 0.141]);
    m.block(chai.trim, [x, deck + 0.213, colZ], [0.352, 0.43, 0.353]);
    m.block(teal, [x, roof - 0.227, 5.52], [0.137, 0.187, 5.163]);
    m.block(teal, [x, roof - 0.74, 6.572], [0.12, 0.077, 1.748], [0.52, 0, 0]);
  }
  m.block('#efd9b2', [13, roof + 0.044, 5.411], [width - 6, 0.174, 5.908], [-0.041, 0, 0]);
  m.block(chai.awn!, [13, roof - 0.119, 2.45], [width - 5.91, 0.193, 0.12]);
  m.block(cream, [13, roof - 0.244, 2.477], [width - 5.85, 0.072, 0.137]);

  // One unmistakeable yellow post. Shifting the whole station past the
  // coach keeps it fixed to the paving during the matched passes.
  m.part(post, gold, [0, (deck + roof) / 2, postZ], [0.111, CANOPY_Y, 0.111]);
  m.part(wheel, ink, [0, deck + 0.15, postZ], [0.155, 0.3, 0.155]);
  for (const height of [0.49, 0.76, 2.58]) {
    m.part(wheel, ink, [0, deck + height, postZ], [0.119, 0.116, 0.119]);
  }
  m.part(wheel, teal, [0, roof - 0.296, postZ], [0.18, 0.119, 0.18]);

  for (const x of [-19.2, -6, 4.1, 20, 36, 51]) {
    m.block('#9f5838', [x, deck + 0.435, 6.22], [1.92, 0.105, 0.521]);
    m.block('#ad6842', [x, deck + 0.74, 6.478], [1.901, 0.335, 0.077], [0.1, 0, 0]);
    for (const s of [-1, 1]) m.block(teal, [x + 0.763 * s, deck + 0.205, 6.22], [0.12, 0.42, 0.423]);
  }
  for (const x of [10, 29]) {
    m.block(chai.wall, [x, deck + 1.48, 6.4], [4.12, 2.94, 2.573]);
    m.block('#463436', [x, deck + 1.509, 5.099], [3.617, 1.144, 0.096]);
    m.block(chai.trim, [x, deck + 0.896, 4.925], [3.97, 0.11, 0.561]);
    m.block(chai.awn!, [x, deck + 2.19, 4.758], [4.362, 0.085, 1.113], [-0.26, 0, 0]);
    m.block(chai.signBg!, [x, deck + 2.614, 5.052], [3.914, 0.562, 0.14]);
  }
  for (let i = -6; i < 11; i++) {
    const s = SHOPS[(i + 6) % SHOPS.length], x = 7.2 * i - 2.1, h = Math.min(4, s.h * 0.82);
    m.block(s.wall, [x, h / 2, -9.44], [5.73, h, 4.243]);
    m.block(s.trim, [x, h + 0.087, -9.409], [5.913, 0.225, 4.552]);
    m.block('#533731', [x + 0.68, 1.012, -7.261], [1.179, 2.026, 0.159]);
    m.block('#2a4650', [x - 1.432, 1.534, -7.267], [1.21, 1.048, 0.147]);
    m.block(s.awn ?? '#bb6034', [x - 1.432, 2.104, -7.132], [1.485, 0.113, 0.684], [0.31, 0, 0]);
  }
}
function paving() {
  const t = texture('platform stone', 512, 512, (g, w, h) => {
    const rng = rand(111);
    g.fillStyle = '#b7a085'; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 64) for (let y = 0; y < h; y += 64) {
      rect(g, x + 1, y + 1, 62, 62, 2, rng() < 0.4 ? '#dbc6ac' : '#d1bea2');
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(width / 5, 1.18);
  return t;
}
export function Platform() {
  const sign = texture('chai', 768, 96, (g, w, h) => {
    rect(g, 0, 0, w, h, 0, chai.signBg!);
    g.font = '900 80px "Archivo Black", sans-serif';
    g.fillStyle = chai.signFg!; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(chai.sign!, w / 2, h / 2 + 3);
  });
  return <>
    <Solid id="station" build={platform}/>
    <Panel name="platform paving" p={[13, deck, (edge + back) / 2]} w={width} h={back - edge} map={paving()} rot={flat}/>
    {[10, 29].map(x => <Panel key={x} name="tea stall" map={sign} p={[x, deck + 2.614, 4.97]}
      w={3.86} h={0.516} rot={[0, Math.PI, 0]}/>)}
  </>;
}
