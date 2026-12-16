/* Tracks which section sits in the middle of the screen: updates the
   menu underline, the "03 / 07" counter and the swarm's current section. */

export function initNav(state) {
  const sections = [...document.querySelectorAll('[data-section]')];
  const links = [...document.querySelectorAll('[data-nav]')];
  const counter = document.getElementById('counter');
  const total = String(sections.filter((s) => s.dataset.num !== '00').length).padStart(2, '0');

  const setActive = (sec) => {
    state.section = sec.dataset.section;
    const key = sec.dataset.navkey;
    links.forEach((l) => {
      const on = l.dataset.nav === key;
      l.classList.toggle('is-active', on);
      if (on) l.setAttribute('aria-current', 'true');
      else l.removeAttribute('aria-current');
    });
    counter.textContent = `${sec.dataset.num} / ${total}`;
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(e.target);
    },
    { rootMargin: '-50% 0px -50% 0px' },
  );
  sections.forEach((s) => io.observe(s));
}
