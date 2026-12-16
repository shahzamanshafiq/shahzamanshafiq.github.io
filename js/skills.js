/* "Everything connects": hover or focus a skill to light it up,
   draw lines to related skills, frame its group and show a detail card. */

export function initSkills(state) {
  const graph = document.getElementById('graph');
  if (!graph) return;
  const svg = graph.querySelector('.graph__lines');
  const card = document.getElementById('graph-card');
  const byId = new Map([...graph.querySelectorAll('.skill')].map((c) => [c.dataset.skill, c]));
  let current = null;

  const centre = (el, gr) => {
    const r = el.getBoundingClientRect();
    return { x: r.left - gr.left + r.width / 2, y: r.top - gr.top + r.height / 2 };
  };

  function clear() {
    if (!current) return;
    current = null;
    state.hover = null;
    graph.classList.remove('has-active');
    graph.querySelectorAll('.is-active, .is-linked').forEach((el) => el.classList.remove('is-active', 'is-linked'));
    svg.innerHTML = '';
    card.classList.remove('is-on');
  }

  function activate(chip) {
    if (current === chip) return;
    clear();
    current = chip;
    const group = chip.closest('.graph__group');
    const links = (chip.dataset.links || '').split(',').filter(Boolean).map((id) => byId.get(id)).filter(Boolean);

    graph.classList.add('has-active');
    chip.classList.add('is-active');
    group.classList.add('is-active');
    links.forEach((l) => l.classList.add('is-linked'));

    const gr = graph.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${gr.width} ${gr.height}`);
    const a = centre(chip, gr);
    svg.innerHTML = links
      .map((l) => {
        const b = centre(l, gr);
        const len = Math.hypot(b.x - a.x, b.y - a.y).toFixed(1);
        return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" style="--len:${len}"/><circle cx="${b.x}" cy="${b.y}" r="2.5"/>`;
      })
      .join('');

    card.style.setProperty('--c', getComputedStyle(group).getPropertyValue('--c'));
    card.querySelector('.graph__card-cat').textContent = group.dataset.label;
    card.querySelector('.graph__card-name').textContent = chip.dataset.name;
    card.querySelector('.graph__card-note').textContent = chip.dataset.note;
    card.querySelector('.graph__card-links').textContent = chip.dataset.linkNames ? `Connects to ${chip.dataset.linkNames}` : '';

    const g = group.getBoundingClientRect();
    const cw = card.offsetWidth;
    let left = g.left - gr.left + 16;
    left = Math.max(0, Math.min(left, gr.width - cw));
    let top = g.bottom - gr.top + 22;
    if (top + card.offsetHeight > gr.height + 40) top = g.top - gr.top - card.offsetHeight - 22;
    card.style.left = `${left}px`;
    card.style.top = `${top}px`;
    card.classList.add('is-on');

    state.hover = { group, chip };
  }

  graph.addEventListener('pointerover', (e) => {
    const c = e.target.closest('.skill');
    if (c) activate(c);
  });
  graph.addEventListener('pointerleave', clear);
  graph.addEventListener('focusin', (e) => {
    const c = e.target.closest('.skill');
    if (c) activate(c);
  });
  graph.addEventListener('focusout', (e) => {
    if (!graph.contains(e.relatedTarget)) clear();
  });
  addEventListener('resize', clear, { passive: true });
}
