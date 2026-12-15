import React from 'react';
import {cl} from '../../engine/core/clock';
import {PORT, tear} from './layout';
import {Art, fill, ink, line, useDrawing} from './model';

// Reveal by arc segments, never by stretching the crack. The origin and
// each bend stay fixed when the view changes from rupture to origin.
export function Fracture({length, fine = false}: {length: number; fine?: boolean}) {
  const w = 1.28, h = 0.64;
  const map = useDrawing(1536, 768, g => {
    if (length <= 0) return;
    g.translate(36, 712);
    g.scale(1200, -1200);
    const n = (tear.length - 1) * length;
    const top: number[][] = [], bottom: number[][] = [];
    for (let i = 1; i <= Math.ceil(n); i++) {
      if (i === 1) { top.push([0, 0]); bottom.push([0, 0]); }
      const u = cl(n - i + 1), a = tear[i - 1], b = tear[i];
      const x = a[0] + u * (b[0] - a[0]), y = a[1] + u * (b[1] - a[1]);
      const dy = (fine ? 0.018 : 0.046) * Math.sin(Math.PI * (i - 1 + u) / n) *
        (0.64 + 0.36 * Math.sin(i * 4) ** 2) * Math.min(1, 2 * length);
      top.push([x - dy * 0.35, y + dy * 0.88]);
      bottom.push([x + dy * 0.25, y - dy]);
    }
    line(g, bottom.map(([x, y]) => [x, y - 0.008]), '#fff3cf', fine ? 0.008 : 0.016);
    fill(g, [...top, ...bottom.reverse()], ink);
    line(g, top, '#16172a', fine ? 0.008 : 0.013);
    for (const i of [3, 7, 9]) {
      const t = cl((n - i) / 2);
      if (t <= 0) continue;
      const [x, y] = tear[i], d = i === 7 ? -1 : 1;
      fill(g, [[x - 0.009, y], [x + 0.013, y], [x + 0.037 * t, y + 0.08 * d * t],
        [x, y + 0.144 * d * t], [x + 0.019 * t, y + 0.077 * d * t]], ink);
    }
  });
  return <Art name="fracture" map={map} p={[PORT + w / 2 - 0.03, PORT + h / 2 - 56 / 1200, 0.076]} w={w} h={h}/>;
}
