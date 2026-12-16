/* Target-point generators for the swarm. All coordinates are viewport pixels. */
import { BASE_DIR } from './swarm.js';

/* Pointers around a rectangle, every tip aimed inward at it. */
export function perimeter(r, n, pad = 16) {
  if (!r || n <= 0) return [];
  const x0 = r.left - pad;
  const y0 = r.top - pad;
  const w = r.width + pad * 2;
  const h = r.height + pad * 2;
  const P = 2 * (w + h);
  const pts = [];
  for (let i = 0; i < n; i++) {
    let d = ((i + 0.5) / n) * P;
    if (d < w) pts.push({ x: x0 + d, y: y0, dir: Math.PI / 2 });
    else if ((d -= w) < h) pts.push({ x: x0 + w, y: y0 + d, dir: Math.PI });
    else if ((d -= h) < w) pts.push({ x: x0 + w - d, y: y0 + h, dir: -Math.PI / 2 });
    else pts.push({ x: x0, y: y0 + h - (d - w), dir: 0 });
  }
  return pts;
}

/* A small crowd to one side of an anchor point, all pointing at it. */
export function fan(ax, ay, n, { r0 = 26, r1 = 84, spread = 1.5, side = 1 } = {}) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const f = n === 1 ? 0.5 : i / (n - 1);
    const ang = (f - 0.5) * spread + (side > 0 ? 0 : Math.PI);
    const r = r0 + (((i * 37) % n) / n) * (r1 - r0);
    const x = ax + Math.cos(ang) * r;
    const y = ay + Math.sin(ang) * r;
    pts.push({ x, y, dir: Math.atan2(ay - y, ax - x) });
  }
  return pts;
}

/* Pointers that fill the shape of some text (the intro monogram). */
const cache = new Map();
export function textPoints(text, cx, cy, size, n) {
  const key = `${text}|${Math.round(size)}|${n}`;
  let base = cache.get(key);
  if (!base) {
    const cv = document.createElement('canvas');
    const g = cv.getContext('2d', { willReadFrequently: true });
    const font = `700 ${size}px "Inter Tight", Arial, sans-serif`;
    g.font = font;
    const w = Math.ceil(g.measureText(text).width) + 20;
    const h = Math.ceil(size * 1.05);
    cv.width = w;
    cv.height = h;
    g.font = font;
    g.textBaseline = 'middle';
    g.textAlign = 'left';
    g.fillText(text, 10, h / 2);
    const data = g.getImageData(0, 0, w, h).data;
    const filled = (x, y) => data[(y * w + x) * 4 + 3] > 128;

    // Estimate the area, then pick a grid step that gives about n points.
    let area = 0;
    for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) if (filled(x, y)) area += 4;
    let stepPx = Math.max(3, Math.sqrt(area / n));
    let all = [];
    for (let tries = 0; tries < 6; tries++) {
      all = [];
      for (let y = stepPx / 2; y < h; y += stepPx) {
        for (let x = stepPx / 2; x < w; x += stepPx) {
          if (filled(Math.floor(x), Math.floor(y))) all.push({ x: x - w / 2, y: y - h / 2 });
        }
      }
      if (all.length >= n) break;
      stepPx *= 0.88;
    }
    base = [];
    for (let i = 0; i < n; i++) {
      const p = all[Math.floor((i * all.length) / n)] || all[i % Math.max(1, all.length)] || { x: 0, y: 0 };
      base.push({ x: p.x, y: p.y, dir: BASE_DIR });
    }
    cache.set(key, base);
  }
  return base.map((p) => ({ x: cx + p.x, y: cy + p.y, dir: p.dir }));
}
