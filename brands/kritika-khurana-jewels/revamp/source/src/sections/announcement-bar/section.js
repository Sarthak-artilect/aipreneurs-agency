// Shopify port: sections/announcement-bar.liquid (text blocks, autorotate setting).
// Rotates four verified lines (lib/data.js announcements). Pauses on hover / focus and with the pause
// button; under reduced motion it does not rotate, and the arrows step through the lines instead.
import { announcements, escapeHtml } from '../../lib/data.js';
import { prefersReduced } from '../../lib/motion.js';

const EVERY = 4500;

export function render() {
  return `
<div class="ann" data-ann role="region" aria-label="Store announcements" aria-roledescription="carousel">
  <button class="ann__btn" type="button" data-ann-step="-1" aria-label="Previous announcement"><span aria-hidden="true">‹</span></button>
  <ul class="ann__list mono" role="list" aria-live="off">
    ${announcements.map((t, i) => `<li class="ann__item${i === 0 ? ' is-on' : ''}"${i === 0 ? '' : ' aria-hidden="true"'}>${escapeHtml(t)}</li>`).join('')}
  </ul>
  <button class="ann__btn" type="button" data-ann-step="1" aria-label="Next announcement"><span aria-hidden="true">›</span></button>
  <button class="ann__btn ann__pause" type="button" data-ann-pause aria-pressed="false" aria-label="Pause announcements"><span aria-hidden="true"></span></button>
</div>`;
}

export function mount(el) {
  const items = [...el.querySelectorAll('.ann__item')];
  const pauseBtn = el.querySelector('[data-ann-pause]');
  let i = 0, timer = 0, paused = prefersReduced(), hover = false;
  const show = (n) => {
    items[i].classList.remove('is-on'); items[i].setAttribute('aria-hidden', 'true');
    i = (n + items.length) % items.length;
    items[i].classList.add('is-on'); items[i].removeAttribute('aria-hidden');
  };
  const tick = () => { clearTimeout(timer); if (!paused && !hover && !document.hidden) timer = setTimeout(() => { show(i + 1); tick(); }, EVERY); };
  const setPaused = (p) => {
    paused = p;
    pauseBtn.setAttribute('aria-pressed', String(p));
    pauseBtn.setAttribute('aria-label', p ? 'Play announcements' : 'Pause announcements');
    el.classList.toggle('is-paused', p);
    tick();
  };
  el.querySelectorAll('[data-ann-step]').forEach((b) => b.addEventListener('click', () => { show(i + Number(b.dataset.annStep)); tick(); }));
  pauseBtn.addEventListener('click', () => setPaused(!paused));
  el.addEventListener('pointerenter', () => { hover = true; tick(); });
  el.addEventListener('pointerleave', () => { hover = false; tick(); });
  el.addEventListener('focusin', () => { hover = true; tick(); });
  el.addEventListener('focusout', () => { hover = false; tick(); });
  document.addEventListener('visibilitychange', tick);
  setPaused(paused);
}
