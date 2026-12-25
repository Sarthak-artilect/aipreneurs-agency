// Zoom view for product images (DESIGN-DIRECTION §3.2 "PDP gallery to lightbox": same-document View Transition).
// Markup: <button data-zoom="<large src>" data-zoom-alt="<alt>"> wrapping an <img>. Buttons inside one [data-gal]
// (the gallery) form a set: prev / next, swipe on touch and an "n / N" counter; any other zoom button is a set of one.
// Phones: the dialog fills 100vw x 100dvh, the image is centred and pinch-zoomable (touch-action: pinch-zoom); a
// horizontal swipe changes image only while not pinch-zoomed. One shared <dialog>, created on first use. Reduced
// motion or no View Transitions: the dialog opens instantly. Imported by product sections only. Platform port:
// assets/lightbox.js.
import { prefersReduced } from './motion.js';

let dlg, pic, countEl, prevB, nextB, set = [], at = 0, opener = null;
const altOf = (b) => b.dataset.zoomAlt || b.querySelector('img')?.alt || '';

function show(i) {
  at = (i + set.length) % set.length;
  const b = set[at];
  pic.src = b.dataset.zoom; pic.alt = altOf(b);
  countEl.textContent = `${at + 1} / ${set.length}`;
}

function ensure() {
  if (dlg) return;
  dlg = document.createElement('dialog');
  dlg.className = 'lbox';
  dlg.setAttribute('aria-label', 'Image zoom');
  dlg.innerHTML = `<div class="lbox__bar">
    <p class="lbox__n t-num" aria-live="polite"></p>
    <button class="btn btn--ghost lbox__nav" type="button" data-lb="-1" aria-label="Previous image"><span aria-hidden="true">←</span></button>
    <button class="btn btn--ghost lbox__nav" type="button" data-lb="1" aria-label="Next image"><span aria-hidden="true">→</span></button>
    <form method="dialog"><button class="btn btn--solid lbox__x" type="submit">Close</button></form>
  </div>
  <div class="lbox__stage"><img class="lbox__img" alt="" decoding="async"><p class="lbox__hint t-mono" aria-hidden="true">Pinch to zoom</p></div>`;
  pic = dlg.querySelector('img');
  countEl = dlg.querySelector('.lbox__n');
  [prevB, nextB] = dlg.querySelectorAll('[data-lb]');
  dlg.addEventListener('click', (e) => {
    const nav = e.target.closest('[data-lb]');
    if (nav) show(at + Number(nav.dataset.lb));
    else if (e.target === dlg || e.target.classList.contains('lbox__stage')) dlg.close();
  });
  dlg.addEventListener('keydown', (e) => {
    if (set.length < 2) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); show(at + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(at - 1); }
  });
  // Swipe: one finger, mostly horizontal, at least 48 px; ignored while the page is pinch-zoomed.
  let x0 = null, y0 = 0;
  const stage = dlg.querySelector('.lbox__stage');
  stage.addEventListener('touchstart', (e) => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0]?.clientY || 0; }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    if (x0 === null || set.length < 2 || (window.visualViewport?.scale || 1) > 1.01) return;
    const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) show(at + (dx < 0 ? 1 : -1));
  }, { passive: true });
  dlg.addEventListener('close', () => { pic.style.viewTransitionName = ''; opener?.focus(); });
  document.body.append(dlg);
}
const vt = (fn) => (document.startViewTransition && !prefersReduced() ? document.startViewTransition(fn) : fn());

export function mountZoom(root) {
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-zoom]');
    if (!b || !root.contains(b)) return;
    ensure();
    const group = b.closest('[data-gal]');
    set = group ? [...group.querySelectorAll('[data-zoom]')] : [b];
    opener = b;
    show(set.indexOf(b));
    const many = set.length > 1;
    countEl.hidden = !many; prevB.hidden = !many; nextB.hidden = !many;
    const thumb = b.querySelector('img');
    if (thumb) thumb.style.viewTransitionName = 'zoom';
    vt(() => { if (thumb) thumb.style.viewTransitionName = ''; pic.style.viewTransitionName = 'zoom'; dlg.showModal(); });
  });
}
