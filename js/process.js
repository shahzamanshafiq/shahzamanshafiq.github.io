/* "One idea, passed between many minds": a pinned list where each step
   lights up in its own colour as you scroll, like a baton being passed. */

export function initProcess(state) {
  const sec = document.getElementById('process');
  if (!sec) return;
  const steps = [...sec.querySelectorAll('.step')];
  let last = -2;

  function update() {
    const r = sec.getBoundingClientRect();
    const total = Math.max(1, r.height - innerHeight);
    const p = Math.min(1, Math.max(0, -r.top / total));
    const idx = Math.min(steps.length - 1, Math.floor(p * steps.length * 1.04));
    const inView = r.top < innerHeight && r.bottom > 0;
    state.processStep = inView ? steps[idx].querySelector('.step__name > span') : null;
    if (idx === last) return;
    last = idx;
    steps.forEach((s, i) => {
      s.classList.toggle('is-done', i < idx);
      s.classList.toggle('is-active', i === idx);
    });
  }

  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update, { passive: true });
  update();
}
