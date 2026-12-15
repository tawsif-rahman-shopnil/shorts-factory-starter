// Shared ink, paper and mineral pigments. The drawings use page millimetres.
export type G = CanvasRenderingContext2D;
export type Point = [number, number];
export const INK = '#342230', RUSSET = '#a53725', OCHRE = '#f19a4b';
export const NAVY = '#244659', AQUA = '#30b6cf', PAPER = '#ffedc8', ICE = '#b7f5f4';
export const TAU = Math.PI * 2;

export function random(seed: number) {
  let n = seed;
  return () => ((n = Math.imul(n, 1664525) + 1013904223 >>> 0) / 4294967296);
}
export function line(g: G, path: string | Path2D, c: string, w: number) {
  g.strokeStyle = c; g.lineWidth = w;
  g.stroke(typeof path === 'string' ? new Path2D(path) : path);
}
export function fill(g: G, path: string | Path2D, c: string, edge?: string, w = 6) {
  const p = typeof path === 'string' ? new Path2D(path) : path;
  g.fillStyle = c; g.fill(p);
  if (edge) line(g, p, edge, w);
}
export function oval(x: number, y: number, rx: number, ry = rx, angle = 0) {
  const p = new Path2D();
  p.ellipse(x, y, rx, ry, angle, 0, TAU);
  return p;
}
export function box(x: number, y: number, w: number, h: number, r: number) {
  const p = new Path2D(); p.roundRect(x, y, w, h, r); return p;
}
export function label(g: G, text: string, x: number, y: number, size: number, color: string, maxWidth: number) {
  g.save(); g.font = size + 'px "Archivo Black", sans-serif';
  g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, x, y, maxWidth); g.restore();
}
export function trace(g: G, points: Point[], k: number, color: string, width: number, dash?: number[]) {
  if (k <= 0) return;
  const n = points.length - 1, stop = Math.min(k, 1) * n, j = Math.floor(stop);
  const p = new Path2D(); p.moveTo(...points[0]);
  for (let i = 1; i <= j; i++) p.lineTo(...points[i]);
  if (j < n) {
    const [x, y] = points[j], [x1, y1] = points[j + 1];
    p.lineTo(x + (x1 - x) * (stop - j), y + (y1 - y) * (stop - j));
  }
  g.save(); if (dash) g.setLineDash(dash); line(g, p, color, width); g.restore();
}
export function curve(a: Point, b: Point, c: Point): Point[] {
  return Array.from({length: 51}, (_, i) => {
    const t = i / 50, u = 1 - t;
    return [u*u*a[0] + 2*u*t*b[0] + t*t*c[0], u*u*a[1] + 2*u*t*b[1] + t*t*c[1]];
  });
}

// A soft graphite edge, the warm stock and a few fibres are common to all the plates.
export function stock(g: G, w: number, h: number, spine = 0) {
  const r = random(192);
  const wash = g.createLinearGradient(-w/2, -h/2, w/2, h/2);
  wash.addColorStop(0, '#eed5ad'); wash.addColorStop(0.42, '#ffedca'); wash.addColorStop(1, '#ebcfa1');
  g.fillStyle = wash; g.fillRect(-w/2, -h/2, w, h);
  for (let i = 0; i < 1700; i++) {
    g.fillStyle = i % 2 ? '#aa632414' : '#fff9d266';
    g.fillRect((r() - 0.5)*w, (r() - 0.5)*h, 1.5 + r()*5, 1 + r()*1.6);
  }
  if (spine) {
    g.save(); g.scale(spine, 1);
    const fold = g.createLinearGradient(-w/2, 0, -w/2 + 110, 0);
    fold.addColorStop(0, '#482128ba'); fold.addColorStop(0.24, '#8d462645');
    fold.addColorStop(0.68, '#fffcdf55'); fold.addColorStop(1, '#fffde100');
    g.fillStyle = fold; g.fillRect(-w/2, -h/2, 110, h); g.restore();
  }
  line(g, box(-w/2+4, -h/2+4, w-8, h-8, 7), '#7c533a', 5);
}

export function question(g: G, x: number, y: number, size: number, color = NAVY) {
  g.save(); g.translate(x, y); g.scale(size/200, size/200); g.rotate(0.113);
  const p = 'M-58 -44 C-56 -112 61 -108 55 -46 C52 -5 -8 -9 -5 36';
  line(g, p, color, 23);
  fill(g, oval(-6, 83, 14, 16, 0.27), color);
  line(g, 'M-72 -50 Q-67 -99 -6 -103 M64 -64 Q78 -28 32 1 M-23 12 L-19 39', color, 3);
  g.restore();
}
export function sparkle(g: G, x: number, y: number, size: number, c = '#fffbe1') {
  if (size <= 0) return;
  g.save(); g.translate(x, y); g.scale(size, size);
  fill(g, 'M0 -1 Q.1 -.12 .74 0 Q.08 .09 0 1 Q-.12 .12 -.74 0 Q-.1 -.1 0 -1', c);
  g.restore();
}

export function crumbs(g: G, x: number, y: number, rx: number, ry: number, count: number, seed = 85, size = 1) {
  const r = random(seed);
  for (let i = 0; i < count; i++) {
    const a = TAU*r(), d = Math.sqrt(r());
    g.save(); g.translate(x + Math.cos(a)*d*rx, y + Math.sin(a)*d*ry); g.rotate(r()*TAU);
    const k = (0.28 + r()*0.93)*size; g.scale(k,k);
    fill(g, 'M-7 -1 L-2 -6 L6 -3 L5 4 L-3 5Z', ['#802c21','#d6532d','#ffb14d','#a5311c'][i%4]);
    g.restore();
  }
}
