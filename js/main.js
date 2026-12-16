import { content as C } from './content.js';
import { renderPage } from './render.js';
import { Swarm } from './swarm.js';
import { perimeter, fan, textPoints } from './formations.js';
import { runIntro } from './intro.js';
import { initReveal } from './reveal.js';
import { initSkills } from './skills.js';
import { initProcess } from './process.js';
import { initNav } from './nav.js';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = innerWidth < 760;

/* 1. Build the page */
document.getElementById('app').innerHTML = renderPage(C);
document.title = C.meta.title;
document.querySelector('meta[name="description"]')?.setAttribute('content', C.meta.description);

/* 2. Shared state the modules read and write */
const state = { phase: 'loader', section: 'hero', hover: null, processStep: null };

/* 3. The swarm */
const css = getComputedStyle(document.documentElement);
const palette = ['indigo', 'pink', 'teal', 'yellow', 'orange', 'green', 'blue', 'purple', 'red', 'sky'].map((n) =>
  css.getPropertyValue(`--c-${n}`).trim(),
);
const canvas = document.getElementById('swarm');
const swarm = reduce
  ? null
  : new Swarm(canvas, {
      count: small ? Math.round(C.swarm.pointers * 0.55) : C.swarm.pointers,
      palette,
      labels: small ? C.swarm.agents.slice(0, 4) : C.swarm.agents,
      size: C.swarm.size ?? 1,
    });
if (!swarm) canvas.remove();

const el = (id) => document.getElementById(id);
const els = {
  heroTitle: el('hero-title'),
  aboutPhoto: el('about-photo'),
  expTitle: el('exp-h'),
  labTitle: el('lab-title'),
  contactTitle: el('con-h'),
  contactBtn: el('contact-btn'),
  projects: [...document.querySelectorAll('[data-project] .vis')],
};

const S = small ? 0.55 : 1;
const n = (x) => Math.max(0, Math.round(x * S));

/* A rect only if the element is actually on screen */
function onScreen(node, margin = 40) {
  if (!node) return null;
  const r = node.getBoundingClientRect();
  if (r.width === 0 || r.bottom < -margin || r.top > innerHeight + margin) return null;
  return r;
}

/* 4. Choreography: where the pointers go, frame by frame */
function layout() {
  const vw = innerWidth;
  const vh = innerHeight;
  const total = swarm.agents.length;
  const view = { x: 24, y: 76, w: vw - 48, h: vh - 110 };
  const groups = [];

  switch (state.phase) {
    case 'loader':
      return { groups, wander: total, bounds: { x: 0, y: 0, w: vw, h: vh }, speed: 1.15 };
    case 'monogram': {
      const size = Math.min(vw * 0.34, vh * 0.46, 400);
      groups.push({ points: textPoints(C.person.initials, vw / 2, vh / 2, size, total) });
      return { groups, wander: 0 };
    }
    case 'frame': {
      groups.push({ points: perimeter(onScreen(els.heroTitle), n(84), 22) });
      return { groups, wander: n(12), bounds: view };
    }
    default:
      break;
  }

  switch (state.section) {
    case 'hero': {
      return { groups, wander: n(30), bounds: { x: vw * 0.35, y: 80, w: vw * 0.62, h: vh - 120 } };
    }
    case 'about': {
      groups.push({ points: perimeter(onScreen(els.aboutPhoto), n(20), 16) });
      return { groups, wander: n(16), bounds: view };
    }
    case 'expertise': {
      if (state.hover) {
        const g = onScreen(state.hover.group);
        const c = onScreen(state.hover.chip);
        groups.push({ points: perimeter(g, n(26), 14) });
        if (c) groups.push({ points: fan(c.right + 6, c.top + c.height / 2, n(8), { r0: 22, r1: 70, spread: 1.6 }) });
      } else {
        groups.push({ points: perimeter(onScreen(els.expTitle), n(28), 20) });
      }
      return { groups, wander: n(12), bounds: view };
    }
    case 'projects': {
      const vis = els.projects.map((v) => onScreen(v, -120)).find(Boolean);
      if (vis) groups.push({ points: perimeter(vis, n(16), 26) });
      return { groups, wander: n(16), bounds: view };
    }
    case 'lab': {
      groups.push({ points: perimeter(onScreen(els.labTitle), n(24), 14) });
      return { groups, wander: n(12), bounds: view };
    }
    case 'experience':
      return { groups, wander: n(18), bounds: view };
    case 'process': {
      const s = state.processStep && onScreen(state.processStep);
      if (s) groups.push({ points: fan(s.right + 10, s.top + s.height / 2, n(11), { r0: 26, r1: 96, spread: 1.7 }) });
      return { groups, wander: n(8), bounds: view };
    }
    case 'contact': {
      groups.push({ points: perimeter(onScreen(els.contactTitle), n(58), 22) });
      groups.push({ points: perimeter(onScreen(els.contactBtn), n(34), 7) });
      return { groups, wander: n(8), bounds: view };
    }
    default:
      return { groups, wander: n(16), bounds: view };
  }
}
if (swarm) swarm.provider = layout;

/* 5. Wire everything up */
initNav(state);
initReveal(reduce);
initSkills(state);
initProcess(state);

/* Wait for fonts so the monogram and headline measure correctly (max 1.5 s) */
const fontsReady = document.fonts ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]) : Promise.resolve();
fontsReady.then(() => runIntro({ swarm, state, C, reduce }));
