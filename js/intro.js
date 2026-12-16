/* ------------------------------------------------------------------
   The opening sequence:
   1. "Initializing the collective…" while the counter climbs and
      pointers fly in from the edges
   2. the pointers gather into your initials
   3. they move to frame the headline, which slides up line by line
   4. the last line is selected, deleted and retyped ("live edit")
   5. everything else fades in and scrolling unlocks
   Skip button or Esc jumps straight to the end.
------------------------------------------------------------------- */

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function runIntro({ swarm, state, C, reduce }) {
  const loader = document.getElementById('loader');
  const countEl = document.getElementById('loader-count');
  const skip = document.getElementById('skip');
  const hero = document.getElementById('top');
  const edit = document.getElementById('hero-edit');
  const finalText = C.hero.lines[C.hero.lines.length - 1];
  let done = false;

  const finish = () => {
    if (done) return;
    done = true;
    state.phase = 'live';
    edit.textContent = finalText;
    edit.classList.remove('is-selected', 'is-typing');
    hero.classList.add('is-title-in', 'is-ready');
    loader.classList.add('is-out');
    setTimeout(() => loader.remove(), 800);
    document.body.classList.remove('is-loading');
    document.dispatchEvent(new CustomEvent('intro:done'));
  };

  if (reduce || !swarm) {
    finish();
    return;
  }

  try {
    history.scrollRestoration = 'manual';
  } catch {
    /* not supported: fine */
  }
  if (!location.hash) scrollTo(0, 0);
  skip.addEventListener('click', finish);
  addEventListener('keydown', (e) => e.key === 'Escape' && finish());

  edit.textContent = C.hero.draft;
  state.phase = 'loader';
  swarm.start();

  // 1. counter
  const total = swarm.agents.length;
  const t0 = performance.now();
  const tick = (now) => {
    const p = Math.min(1, (now - t0) / 1500);
    countEl.textContent = String(Math.round(total * (1 - Math.pow(1 - p, 3)))).padStart(3, '0');
    if (p < 1 && !done) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  await sleep(1800);
  if (done) return;

  // 2. monogram
  loader.classList.add('is-fading');
  state.phase = 'monogram';
  await sleep(1500);
  if (done) return;

  // 3. headline + frame
  hero.classList.add('is-title-in');
  state.phase = 'frame';
  await sleep(1150);
  if (done) return;

  // 4. select, delete, retype
  edit.classList.add('is-selected');
  await sleep(750);
  if (done) return;
  edit.classList.remove('is-selected');
  edit.classList.add('is-typing');
  edit.textContent = '';
  await sleep(220);
  for (const ch of finalText) {
    if (done) return;
    edit.textContent += ch;
    await sleep(62);
  }
  await sleep(650);

  // 5. release
  finish();
}
