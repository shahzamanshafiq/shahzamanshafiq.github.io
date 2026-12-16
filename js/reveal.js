/* Scroll reveals (blur-in headings, highlighter sweeps, underline draws)
   and number counters that climb when they come into view. */

export function initReveal(reduce) {
  const items = document.querySelectorAll('[data-reveal]');
  const counters = document.querySelectorAll('[data-count]');

  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
  );
  items.forEach((el) => io.observe(el));

  const co = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        countUp(e.target);
        co.unobserve(e.target);
      }
    },
    { threshold: 0.6 },
  );
  counters.forEach((el) => {
    el.textContent = format(el, Number(el.dataset.from || 0));
    co.observe(el);
  });
}

function format(el, v) {
  const dec = Number(el.dataset.decimals || 0);
  const n = v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  return `${el.dataset.prefix || ''}${n}${el.dataset.suffix || ''}`;
}

function countUp(el) {
  const from = Number(el.dataset.from || 0);
  const to = Number(el.dataset.count);
  const dur = 1600;
  const t0 = performance.now();
  const step = (now) => {
    const p = Math.min(1, (now - t0) / dur);
    const e = 1 - Math.pow(1 - p, 4);
    el.textContent = format(el, from + (to - from) * e);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
