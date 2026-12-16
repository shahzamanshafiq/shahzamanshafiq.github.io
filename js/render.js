/* Builds the page markup from content.js. */

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const UL_PATH = 'M2 6.8 C 32 3.2, 70 9.6, 108 5.8 S 172 3.4, 198 6.2';

/* {blue:words} -> highlighter mark, {ul-pink:words} -> hand-drawn underline */
export function rich(s) {
  return esc(s).replace(/\{([a-z]+)(?:-([a-z]+))?:([^}]+)\}/g, (_, kind, color, text) => {
    if (kind === 'ul') {
      return `<span class="ul" style="--ul:var(--c-${color})">${text}<svg class="ul__svg" viewBox="0 0 200 10" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="${UL_PATH}" pathLength="1"/></svg></span>`;
    }
    return `<mark class="hl hl--${kind}">${text}</mark>`;
  });
}

const plain = (s) => String(s).replace(/\{[a-z-]+:([^}]+)\}/g, '$1');
const arrow = '<span class="arr" aria-hidden="true">↗</span>';
const pad2 = (n) => String(n).padStart(2, '0');

/* Dashed "selected in a design tool" frame with handles and an agent tag */
export function selDecor(label, color = 'indigo') {
  const handles = ['tl', 'tm', 'tr', 'ml', 'mr', 'bl', 'bm', 'br'].map((h) => `<i class="h ${h}"></i>`).join('');
  const tag = label ? `<span class="selbox__tag"><b></b>${esc(label)}</span>` : '';
  return `<span class="selbox__frame" aria-hidden="true" style="--sel:var(--c-${color})">${handles}${tag}</span>`;
}

const secRule = (num, label) =>
  `<div class="sec-rule"><span class="mono">${pad2(num)}</span><span class="mono">${esc(label)}</span></div>`;

const countAttrs = (s) =>
  `data-count="${s.to}" data-from="${s.from ?? 0}" data-decimals="${s.decimals ?? 0}" data-prefix="${esc(s.prefix ?? '')}" data-suffix="${esc(s.suffix ?? '')}"`;

const fmt = (v, s) =>
  `${s.prefix ?? ''}${Number(v).toLocaleString('en-US', { minimumFractionDigits: s.decimals ?? 0, maximumFractionDigits: s.decimals ?? 0 })}${s.suffix ?? ''}`;

/* A stat either counts up (to/from) or shows fixed text (value) */
const statEl = (tag, s) =>
  s.value != null
    ? `<${tag} class="stat">${esc(s.value)}</${tag}>`
    : `<${tag} class="stat" ${countAttrs(s)}>${fmt(s.to, s)}</${tag}>`;

const linkList = (links) =>
  links
    .map((l) => {
      const ext = /^https?:/.test(l.href) ? ' target="_blank" rel="noopener"' : '';
      return `<a class="tlink" href="${esc(l.href)}"${ext}>${esc(l.label)} ${arrow}</a>`;
    })
    .join('');

/* ---------------- Sections ---------------- */

function nav(C) {
  return `
<header class="nav" id="nav">
  <a class="nav__logo" href="#top" aria-label="${esc(C.person.name)}, back to top">${esc(C.person.initials)}</a>
  <div class="nav__right">
    <nav class="nav__links" aria-label="Sections">
      ${C.nav.map((n) => `<a href="#${n.id}" data-nav="${n.id}">${esc(n.label)}</a>`).join('')}
    </nav>
    <span class="nav__status mono"><i aria-hidden="true"></i><span>Collective online</span></span>
  </div>
</header>
<div class="counter mono" id="counter" aria-hidden="true">00 / 07</div>`;
}

function loader(C) {
  return `
<div class="loader" id="loader">
  <div class="loader__inner">
    <p class="loader__line">${esc(C.loader.line)}</p>
    <p class="loader__count"><span id="loader-count">000</span> ${esc(C.loader.unit)}</p>
  </div>
  <button class="loader__skip mono" id="skip" type="button">${esc(C.loader.skip)}</button>
</div>`;
}

function hero(C) {
  const H = C.hero;
  const last = H.lines.length - 1;
  const lines = H.lines
    .map((l, i) =>
      i === last
        ? `<span class="hero__line" style="--i:${i}"><span><span class="hero__edit" id="hero-edit">${esc(l)}</span></span></span>`
        : `<span class="hero__line" style="--i:${i}"><span>${esc(l)}</span></span>`,
    )
    .join('');
  return `
<section class="hero" id="top" data-section="hero" data-num="00" aria-label="Introduction">
  <p class="hero__eyebrow mono" data-late style="--d:0">${esc(C.person.fullName)}</p>
  <h1 class="hero__title" id="hero-title" aria-label="${esc(H.lines.join(' '))}"><span aria-hidden="true">${lines}</span></h1>
  <div class="hero__meta">
    <p class="hero__roles" data-late style="--d:1">${C.person.roles.map(esc).join(' <span>|</span> ')}</p>
    <p class="hero__bio" data-late style="--d:2">${rich(H.bio)}</p>
    <div class="hero__ctas" data-late style="--d:3">
      <a class="btn btn--dark" href="${esc(H.primary.href)}">${esc(H.primary.label)} ${arrow}</a>
      <a class="btn btn--ghost" href="${esc(H.secondary.href)}">${esc(H.secondary.label)}</a>
      <a class="btn btn--link" href="${esc(H.resume.href)}" download><span aria-hidden="true">⤓</span> ${esc(H.resume.label)}</a>
    </div>
    <p class="hero__hint mono" data-late style="--d:4"><span aria-hidden="true">↓</span> ${esc(H.hint)}</p>
  </div>
  <figure class="hero__portrait" data-late style="--d:1">
    <img src="${esc(C.images.hero)}" alt="${esc(C.images.heroAlt)}" width="1000" height="941" fetchpriority="high">
  </figure>
</section>`;
}

function about(C) {
  const A = C.about;
  const media = C.images.aboutVideo
    ? `<video src="${esc(C.images.aboutVideo)}" poster="${esc(C.images.about)}" autoplay muted loop playsinline aria-label="${esc(C.images.aboutAlt)}"></video>`
    : `<img src="${esc(C.images.about)}" alt="${esc(C.images.aboutAlt)}" width="800" height="1000" loading="lazy">`;
  return `
<section class="section about" id="about" data-section="about" data-num="01" data-navkey="about" aria-labelledby="about-h">
  ${secRule(1, A.label)}
  <h2 class="sr-only" id="about-h">About</h2>
  <div class="about__grid">
    <figure class="about__photo selbox" id="about-photo" data-reveal="plain">
      <div class="about__media">${media}</div>
      <figcaption class="mono">${esc(C.person.name)} · ${esc(C.person.location)}</figcaption>
      ${selDecor(C.swarm.agents[1], 'indigo')}
    </figure>
    <div class="about__textbox selbox" data-reveal>
      <p class="about__lead">${rich(A.lead)}</p>
      ${selDecor(C.swarm.agents[4], 'green')}
    </div>
  </div>
  <dl class="about__facts" data-reveal>
    ${A.facts.map((f) => `<div><dt class="mono">${esc(f.label)}</dt>${f.lines.map((l) => `<dd>${esc(l)}</dd>`).join('')}</div>`).join('')}
  </dl>
</section>`;
}

function expertise(C) {
  const E = C.expertise;
  // name -> id, and make every link two-way
  const ids = new Map();
  E.groups.forEach((g) => g.skills.forEach((s) => ids.set(s.name, slug(s.name))));
  const links = new Map([...ids.keys()].map((n) => [n, new Set()]));
  E.groups.forEach((g) =>
    g.skills.forEach((s) =>
      s.links.forEach((l) => {
        if (!ids.has(l)) return;
        links.get(s.name).add(l);
        links.get(l).add(s.name);
      }),
    ),
  );
  const groups = E.groups
    .map(
      (g) => `
    <div class="graph__group${g.span ? ' graph__group--span' : ''}" data-group="${g.id}" data-label="${esc(g.label)}" style="--c:var(--c-${g.color})">
      <p class="graph__label mono">${esc(g.label)}</p>
      <ul>
        ${g.skills
          .map((s) => {
            const ls = [...links.get(s.name)];
            return `<li><button class="skill" type="button" data-skill="${ids.get(s.name)}" data-name="${esc(s.name)}" data-note="${esc(s.note)}" data-links="${ls.map((n) => ids.get(n)).join(',')}" data-link-names="${esc(ls.join(', '))}"><i aria-hidden="true"></i>${esc(s.name)}</button></li>`;
          })
          .join('')}
      </ul>
      ${selDecor(C.swarm.agents[0], g.color)}
    </div>`,
    )
    .join('');
  return `
<section class="section expertise" id="expertise" data-section="expertise" data-num="02" data-navkey="expertise" aria-labelledby="exp-h">
  ${secRule(2, E.label)}
  <div class="sec-head">
    <h2 class="h2" id="exp-h" data-reveal>${rich(E.title)}</h2>
    <p class="sec-head__note" data-reveal>${esc(E.note)}</p>
  </div>
  <div class="graph" id="graph">
    <svg class="graph__lines" aria-hidden="true"></svg>
    ${groups}
    <div class="graph__card" id="graph-card" aria-live="polite">
      <p class="mono graph__card-cat"></p>
      <p class="graph__card-name"></p>
      <p class="graph__card-note"></p>
      <p class="mono graph__card-links"></p>
    </div>
  </div>
</section>`;
}

/* ---- Project illustrations (pure HTML/CSS, no images needed) ---- */

const vline = (w, cls = '') => `<span class="vline${cls}" style="width:${w}%"></span>`;

function visReview(v = {}) {
  const lines = [92, 78, 86, 58, 90, 70, 84, 52, 76, 66].map((w, i) => vline(w, [2, 6].includes(i) ? ' is-hit' : '')).join('');
  return `
<div class="vis vis--review" aria-hidden="true">
  <div class="vis__block vis__block--a"></div>
  <div class="vis__block vis__block--b"></div>
  <div class="vis__win">
    <div class="vis__chrome"><i></i><i></i><i></i><span>${esc(v.file ?? 'document.pdf')}</span></div>
    <div class="vis__cols">
      <div class="vis__doc">${lines}</div>
      <div class="vis__qa">
        <p class="vis__mini">${esc(v.ask ?? 'Ask the document')}</p>
        <p class="vis__q">${esc(v.question ?? 'What does this say?')}</p>
        ${vline(84)}${vline(70)}${vline(46)}
      </div>
    </div>
    <div class="vis__tip"><p>● ${esc(v.answer ?? 'Answer')}</p>${vline(90)}${vline(72)}${vline(56)}</div>
  </div>
</div>`;
}

function visCheckout(v = {}) {
  const tabs = v.tabs ?? ['Card', 'Wallet'];
  const states = v.states ?? ['Created', 'Pending', 'Paid'];
  return `
<div class="vis vis--checkout" aria-hidden="true">
  <div class="vis__block vis__block--a"></div>
  <div class="vis__win">
    <div class="vis__chrome"><i></i><i></i><i></i><span>${esc(v.url ?? 'checkout')}</span></div>
    <div class="pay">
      <p class="pay__t">${esc(v.title ?? 'Complete payment')}</p>
      <p class="pay__amt">${esc(v.amount ?? '$ 49.00')}</p>
      <div class="pay__tabs">${tabs.map((t, i) => `<span${i === 0 ? ' class="is-on"' : ''}>${esc(t)}</span>`).join('')}</div>
      <span class="pay__label"></span><span class="pay__field"></span>
      <span class="pay__label"></span><span class="pay__field pay__field--s"></span>
      <span class="pay__btn">${esc(v.button ?? 'Pay securely')}</span>
    </div>
  </div>
  <div class="vis__card">
    <span class="ok">✓</span>
    <p>${esc(v.success ?? 'Payment successful')}</p>
    ${vline(76)}${vline(52)}
  </div>
  <div class="vis__states">${states.map((s, i) => `<span${i === states.length - 1 ? ' class="is-on"' : ''}>${esc(s)}</span>`).join('')}</div>
</div>`;
}

function visDiagram(v = {}) {
  /* each entry: ['node', colour, label] for a box, or ['edge', '', label] for a connector label */
  const flow = v.flow ?? [
    ['node', 'blue', 'Web app'],
    ['edge', '', 'REST API'],
    ['node', 'green', 'API'],
    ['node', 'yellow', 'Tenant isolation'],
    ['edge', '', 'SQL'],
    ['node', 'sky', 'Database'],
  ];
  const back = Array.from({ length: 9 }, (_, i) => `<span class="pnote" style="--w:${50 + ((i * 37) % 40)}%"></span>`).join('');
  return `
<div class="vis vis--diagram" aria-hidden="true">
  <div class="paper paper--back">${back}</div>
  <div class="paper paper--front">
    <div class="flow">
      ${flow.map(([k, c, t]) => (k === 'node' ? `<span class="node node--${esc(c)}">${esc(t)}</span>` : `<span class="edge">${esc(t)}</span>`)).join('')}
    </div>
  </div>
  <code class="vis__code">${esc(v.code ?? 'WHERE tenant_id = :tenant')}</code>
</div>`;
}

const VIS = { review: visReview, checkout: visCheckout, diagram: visDiagram };

function projects(C) {
  const P = C.projects;
  return `
<section class="section projects" id="projects" data-section="projects" data-num="03" data-navkey="projects" aria-labelledby="proj-h">
  ${secRule(3, P.label)}
  <h2 class="h2" id="proj-h" data-reveal>${rich(P.title)}</h2>
  ${P.items
    .map(
      (p, i) => `
  <article class="project project--${p.visual}${i % 2 ? ' project--flip' : ''}" style="--accent:var(--p-${p.accent});--accent-ink:var(--p-${p.accent}-ink)" data-project>
    <header class="project__head">
      <p class="mono project__num">Project ${pad2(i + 1)}</p>
      <h3 class="h3" data-reveal>${esc(p.title)}</h3>
      <p class="project__summary" data-reveal>${esc(p.summary)}</p>
    </header>
    <div class="project__body">
      <div class="project__visual" data-reveal="plain">
        ${VIS[p.visual](p.vis)}
        <p class="mono project__caption">${esc(P.caption)}</p>
      </div>
      <div class="project__info" data-reveal>
        <div class="project__ps">
          <div><p class="mono">Problem</p><p>${rich(p.problem)}</p></div>
          <div><p class="mono">Solution</p><p>${rich(p.solution)}</p></div>
        </div>
        <dl class="project__stats">
          ${p.stats.map((s) => `<div>${statEl('dt', s)}<dd>${esc(s.label)}</dd></div>`).join('')}
        </dl>
        <p class="mono project__stack">${p.stack.map(esc).join(' · ')}</p>
        <p class="project__links">${p.links?.length ? linkList(p.links) : `<span class="mono">${esc(p.note ?? '')}</span>`}</p>
      </div>
    </div>
  </article>`,
    )
    .join('')}
</section>`;
}

function labViz() {
  let s = 11;
  const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  let out = '';
  for (let i = 0; i < 84; i++) {
    const x = (r() * 92 + 4).toFixed(1);
    const y = (r() * 86 + 7).toFixed(1);
    const sq = r() > 0.5;
    const on = r() > 0.84;
    out += `<i class="${sq ? 'sq' : 'dt'}${on ? ' on' : ''}" style="left:${x}%;top:${y}%;--d:${(r() * 3).toFixed(2)}s"></i>`;
  }
  return out;
}

function lab(C) {
  const L = C.lab;
  return `
<section class="section lab" id="lab" data-section="lab" data-num="04" data-navkey="projects" aria-labelledby="lab-h">
  ${secRule(4, L.label)}
  <div class="lab__grid">
    <div class="lab__left">
      <div class="lab__titlebox selbox" id="lab-title" data-reveal>
        <h2 class="h2 lab__title" id="lab-h">${esc(L.titleTop)}<br>${L.titleBottom.map((t) => `<mark class="hl hl--lime">${esc(t)}</mark>`).join('<br>')}</h2>
        ${selDecor(C.swarm.agents[5], 'pink')}
      </div>
      <div class="lab__viz selbox" data-reveal="plain">
        <div class="lab__dots">${labViz()}</div>
        ${selDecor(C.swarm.agents[1], 'indigo')}
      </div>
      <p class="mono lab__caption">${esc(L.vizCaption)}</p>
    </div>
    <ol class="lab__list">
      ${L.items
        .map(
          (it, i) => `
      <li class="lab__item" data-reveal style="--d:${i}">
        <p class="mono">${pad2(i + 1)} · ${esc(it.tag)}</p>
        <h3>${esc(it.title)}</h3>
        <p>${esc(it.text)}</p>
        ${it.stack?.length ? `<p class="mono lab__stack">${it.stack.map(esc).join(' · ')}</p>` : ''}
        ${it.links?.length ? `<p class="project__links">${linkList(it.links)}</p>` : ''}
      </li>`,
        )
        .join('')}
    </ol>
  </div>
</section>`;
}

function record(C) {
  const R = C.record;
  return `
<section class="section record" id="experience" data-section="experience" data-num="05" data-navkey="experience" aria-labelledby="rec-h">
  ${secRule(5, R.label)}
  <h2 class="h2" id="rec-h" data-reveal>${rich(R.title)}</h2>
  <ol class="timeline">
    ${R.timeline
      .map(
        (t) => `
    <li class="tl" data-reveal>
      <p class="tl__when mono">${esc(t.when)}<br><span>${esc(t.kind)}</span></p>
      <div class="tl__what">
        <h3>${esc(t.title)}</h3>
        <p class="tl__sub">${esc(t.sub)}${t.score ? ` <mark class="score">${esc(t.score)}</mark>` : ''}</p>
        ${t.points ? `<ul>${t.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
      </div>
    </li>`,
      )
      .join('')}
  </ol>
  <div class="milestones">
    <p class="mono label">${esc(R.milestonesLabel)}</p>
    ${R.milestones
      .map(
        (m) => `
    <div class="ms" style="--c:var(--c-${m.color})" data-reveal>
      <p class="ms__name">${esc(m.name)}</p>
      <p class="ms__text">${rich(m.text)}</p>
      <p class="ms__num">${statEl('span', m)}<span class="mono">${esc(m.unit)}</span></p>
    </div>`,
      )
      .join('')}
  </div>
  <div class="certs" data-reveal>
    <p class="mono label">${esc(R.certsLabel)}</p>
    <div class="certs__grid">
      ${R.certs.map((c) => `<div><p class="certs__issuer">${esc(c.issuer)}</p><ul>${c.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}
    </div>
  </div>
</section>`;
}

function process(C) {
  const P = C.process;
  return `
<section class="process" id="process" data-section="process" data-num="06" data-navkey="experience" aria-labelledby="proc-h">
  <div class="process__sticky">
    ${secRule(6, P.label)}
    <h2 class="process__title" id="proc-h" data-reveal>${esc(P.title)}</h2>
    <p class="mono process__sub">${esc(P.sub)}</p>
    <ol class="steps">
      ${P.steps
        .map(
          (s, i) => `
      <li class="step" style="--i:${i};--c:var(--c-${s.color})">
        <span class="mono step__n">${pad2(i + 1)}</span>
        <span class="step__name"><span>${esc(s.name)}</span></span>
        <span class="step__text">${esc(s.text)}</span>
      </li>`,
        )
        .join('')}
    </ol>
  </div>
</section>`;
}

function contact(C) {
  const K = C.contact;
  return `
<section class="section contact" id="contact" data-section="contact" data-num="07" data-navkey="contact" aria-labelledby="con-h">
  ${secRule(7, K.label)}
  <h2 class="contact__title" id="con-h" data-reveal><span>${esc(K.titleTop)}</span><span>${rich(K.titleBottom)}</span></h2>
  <p class="contact__sub" data-reveal>${esc(K.sub)}</p>
  <a class="btn btn--dark contact__btn" id="contact-btn" href="${esc(K.cta.href)}">${esc(K.cta.label)} ${arrow}</a>
  <ul class="contact__list">
    ${K.rows
      .map((r) => {
        const ext = /^https?:/.test(r.href) ? ' target="_blank" rel="noopener"' : '';
        return `<li data-reveal><span class="mono">${esc(r.label)}</span><a href="${esc(r.href)}"${ext}>${esc(r.value)}</a><span class="contact__go" aria-hidden="true">↗</span></li>`;
      })
      .join('')}
  </ul>
  <footer class="footer">
    <p class="footer__big" data-reveal>${esc(K.footerBig)}</p>
    <p class="mono footer__note">${esc(K.footerNote)}</p>
    <p class="mono footer__name">${esc(C.person.fullName)} · © ${new Date().getFullYear()}</p>
  </footer>
</section>`;
}

export function renderPage(C) {
  return [
    loader(C),
    nav(C),
    '<main id="main">',
    hero(C),
    about(C),
    expertise(C),
    projects(C),
    lab(C),
    record(C),
    process(C),
    contact(C),
    '</main>',
  ].join('\n');
}

export { plain };
