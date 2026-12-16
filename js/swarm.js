/* ------------------------------------------------------------------
   The cursor swarm: ~100 coloured mouse pointers drawn on one canvas.
   Each frame a "provider" says where they should be:
     groups  -> lists of target points (formations), filled in order
     wander  -> how many more pointers drift freely inside `bounds`
     the rest fly off-screen and wait.
------------------------------------------------------------------- */

/* Classic arrow cursor, tip at (0,0). BASE_DIR is the way its tip points. */
const ARROW = 'M0 0 L0 17 L4.3 13 L7.3 19.8 L10.1 18.6 L7.2 12 L12.9 12 Z';
export const BASE_DIR = Math.atan2(-11, -4);

const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function angLerp(a, b, t) {
  const d = ((((b - a + Math.PI) % TAU) + TAU) % TAU) - Math.PI;
  return a + d * t;
}

export class Swarm {
  constructor(canvas, { count, palette, labels = [], size = 1 }) {
    this.size = size;
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.arrow = new Path2D(ARROW);
    this.provider = null;
    this.bounds = null;
    this.agents = [];
    this.t = 0;
    this.running = false;
    this.resize();
    addEventListener('resize', () => this.resize(), { passive: true });

    for (let i = 0; i < count; i++) {
      const a = {
        i,
        side: Math.floor(Math.random() * 4),
        u: Math.random(),
        x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0,
        dir: BASE_DIR, tdir: BASE_DIR,
        color: palette[i % palette.length],
        label: null,
        seed: Math.random() * 1000,
        wx: 0, wy: 0, wNext: 0,
        role: 'rest',
        scale: size * (0.92 + Math.random() * 0.16),
        alpha: 0,
      };
      const p = this.restPoint(a);
      a.x = a.tx = p.x;
      a.y = a.ty = p.y;
      this.agents.push(a);
    }
    // Spread the named agents through the crowd
    const step = Math.max(1, Math.floor(count / Math.max(1, labels.length)));
    labels.forEach((l, j) => {
      const a = this.agents[(j * step + 2) % count];
      if (a) a.label = l;
    });
  }

  restPoint(a) {
    const { w, h } = this;
    const m = 70;
    switch (a.side) {
      case 0: return { x: a.u * w, y: -m };
      case 1: return { x: w + m, y: a.u * h };
      case 2: return { x: a.u * w, y: h + m };
      default: return { x: -m, y: a.u * h };
    }
  }

  resize() {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = innerWidth;
    this.h = innerHeight;
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
  }

  start() {
    if (this.running) return;
    this.running = true;
    let last = performance.now();
    const loop = (now) => {
      if (!this.running) return;
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      this.t += dt;
      this.assign();
      this.step(dt);
      this.draw();
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  assign() {
    const L = this.provider ? this.provider() : null;
    const A = this.agents;
    let k = 0;
    if (L) {
      for (const g of L.groups || []) {
        for (const p of g.points) {
          if (k >= A.length) break;
          const a = A[k++];
          a.role = 'form';
          a.tx = p.x;
          a.ty = p.y;
          a.tdir = p.dir ?? BASE_DIR;
        }
      }
      this.bounds = L.bounds || { x: 0, y: 0, w: this.w, h: this.h };
      this.wanderSpeed = L.speed ?? 1;
      const end = Math.min(A.length, k + (L.wander || 0));
      for (; k < end; k++) {
        const a = A[k];
        if (a.role !== 'wander') {
          a.role = 'wander';
          a.wNext = 0;
        }
      }
    }
    for (; k < A.length; k++) {
      const a = A[k];
      a.role = 'rest';
      const p = this.restPoint(a);
      a.tx = p.x;
      a.ty = p.y;
    }
  }

  step(dt) {
    const t = this.t;
    const B = this.bounds || { x: 0, y: 0, w: this.w, h: this.h };
    const sp = this.wanderSpeed || 1;
    for (const a of this.agents) {
      let tx = a.tx;
      let ty = a.ty;
      let k, d, max;
      if (a.role === 'wander') {
        const out = a.wx < B.x - 4 || a.wx > B.x + B.w + 4 || a.wy < B.y - 4 || a.wy > B.y + B.h + 4;
        if (t > a.wNext || out || Math.hypot(a.wx - a.x, a.wy - a.y) < 24) {
          a.wx = B.x + Math.random() * B.w;
          a.wy = B.y + Math.random() * B.h;
          a.wNext = t + 2.2 + Math.random() * 3.6;
        }
        tx = a.wx;
        ty = a.wy;
        k = 2.4 * sp;
        d = 2.7 * Math.sqrt(sp);
        max = 620 * sp;
        a.tdir = BASE_DIR + clamp(a.vx * 0.0022, -0.45, 0.45);
      } else if (a.role === 'form') {
        tx += Math.sin(t * 1.7 + a.seed) * 1.6;
        ty += Math.cos(t * 1.3 + a.seed) * 1.6;
        k = 58;
        d = 12;
        max = 2800;
      } else {
        k = 5;
        d = 4.4;
        max = 900;
        a.tdir = BASE_DIR;
      }
      a.vx += ((tx - a.x) * k - a.vx * d) * dt;
      a.vy += ((ty - a.y) * k - a.vy * d) * dt;
      const s = Math.hypot(a.vx, a.vy);
      if (s > max) {
        a.vx *= max / s;
        a.vy *= max / s;
      }
      a.x += a.vx * dt;
      a.y += a.vy * dt;
      a.dir = angLerp(a.dir, a.tdir, Math.min(1, dt * 9));
      a.alpha = Math.min(1, a.alpha + dt * 2.5);
    }
  }

  draw() {
    const c = this.ctx;
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    c.clearRect(0, 0, this.w, this.h);
    c.lineJoin = 'round';
    const tagged = [];
    for (const a of this.agents) {
      if (a.x < -30 || a.y < -30 || a.x > this.w + 30 || a.y > this.h + 30) continue;
      c.save();
      c.globalAlpha = a.alpha;
      c.translate(a.x, a.y);
      c.rotate(a.dir - BASE_DIR);
      c.scale(a.scale, a.scale);
      c.strokeStyle = 'rgba(255,255,255,0.95)';
      c.lineWidth = 1.6;
      c.stroke(this.arrow);
      c.fillStyle = a.color;
      c.fill(this.arrow);
      c.restore();
      if (a.label && a.role !== 'rest') tagged.push(a);
    }
    if (!tagged.length) return;
    c.font = '500 11px "Inter Tight", system-ui, sans-serif';
    c.textBaseline = 'middle';
    for (const a of tagged) {
      const w = c.measureText(a.label).width + 24;
      const h = 20;
      const x = a.x + 13 * this.size;
      const y = a.y + 17 * this.size;
      c.globalAlpha = a.alpha;
      c.fillStyle = 'rgba(0,0,0,0.07)';
      this.round(x, y + 1.5, w, h, 4);
      c.fill();
      c.fillStyle = '#ffffff';
      this.round(x, y, w, h, 4);
      c.fill();
      c.fillStyle = a.color;
      c.beginPath();
      c.arc(x + 9.5, y + h / 2, 3, 0, TAU);
      c.fill();
      c.fillStyle = '#1b1b1b';
      c.fillText(a.label, x + 17, y + h / 2 + 0.5);
    }
    c.globalAlpha = 1;
  }

  round(x, y, w, h, r) {
    const c = this.ctx;
    c.beginPath();
    if (c.roundRect) c.roundRect(x, y, w, h, r);
    else c.rect(x, y, w, h);
  }
}
