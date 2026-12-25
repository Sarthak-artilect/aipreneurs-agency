// cursorLabels (DESIGN-DIRECTION §4.3): one frosted disc, centred on the pointer, with a label taken from the zone
// under it: <section data-cursor="Scroll">, data-cursor="Play", "View", "Contact us" (data-cursor-size="136" for a
// long label). Desktop only (lazy chunk
// loaded by main.js under DESKTOP_MQ). Phones get visible labels and pills instead, built by each section.
// Follow uses a time-corrected lerp, 1 − .9^(dt × 60), so 120 Hz screens feel the same as 60 Hz.
// The disc steps aside (shrinks) over links and buttons inside a zone. Reduced motion: never created.
import { gsap, prefersReduced } from './motion.js';

export function cursorLabels(root = document, { size = 86, lerp = 0.1 } = {}) {
  if (prefersReduced()) return () => {};
  const disc = document.createElement('div');
  disc.className = 'cursor-disc';
  disc.setAttribute('aria-hidden', 'true');
  disc.innerHTML = '<span class="cursor-disc__label"></span>';
  document.body.append(disc);
  document.documentElement.classList.add('has-cursor');
  const label = disc.firstElementChild;
  gsap.set(disc, { width: size, height: size, xPercent: -50, yPercent: -50, scale: 0.1, autoAlpha: 0 });

  const pos = { x: innerWidth / 2, y: innerHeight / 2 }, target = { ...pos };
  let zone = null, last = performance.now(), live = false;
  const setX = gsap.quickSetter(disc, 'x', 'px'), setY = gsap.quickSetter(disc, 'y', 'px');

  const tick = () => {
    const now = performance.now(), dt = Math.min(64, now - last) / 1000; last = now;
    const k = 1 - Math.pow(1 - lerp, dt * 60);
    pos.x += (target.x - pos.x) * k; pos.y += (target.y - pos.y) * k;
    setX(pos.x); setY(pos.y);
  };
  const run = (on) => { if (on === live) return; live = on; on ? (last = performance.now(), gsap.ticker.add(tick)) : gsap.ticker.remove(tick); };

  const show = (text, s = size) => {
    gsap.set(disc, { width: s, height: s }); // a zone may ask for a larger disc (data-cursor-size) when its label is long
    if (label.textContent !== text) {
      gsap.to(label, { autoAlpha: 0, duration: 0.12, onComplete: () => { label.textContent = text; gsap.to(label, { autoAlpha: 1, duration: 0.12 }); } });
    }
    gsap.to(disc, { scale: 1, autoAlpha: 1, duration: 0.4, ease: 'expo.out', overwrite: 'auto' });
  };
  const hide = () => gsap.to(disc, { scale: 0.1, autoAlpha: 0, duration: 0.4, ease: 'expo.out', overwrite: 'auto', onComplete: () => !zone && run(false) });

  const onMove = (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    target.x = e.clientX; target.y = e.clientY;
    const z = e.target.closest?.('[data-cursor]');
    if (z !== zone) {
      zone = z;
      if (z) { if (!live) { pos.x = target.x; pos.y = target.y; } run(true); show(z.dataset.cursor, +z.dataset.cursorSize || size); } else hide();
    }
    if (z) {
      const overControl = !!e.target.closest('a, button, input, select, textarea, summary, label');
      const isZoneLink = z.matches('a') && e.target.closest('a') === z; // the zone itself is the link (matrix)
      disc.classList.toggle('is-aside', overControl && !isZoneLink);
      // Ink follows the surface under the pointer.
      disc.dataset.scheme = z.closest('[data-scheme]')?.dataset.scheme || 'night';
    }
  };
  const onLeave = () => { zone = null; hide(); };
  root.addEventListener('pointermove', onMove, { passive: true });
  document.documentElement.addEventListener('pointerleave', onLeave);
  addEventListener('blur', onLeave);
  return () => {
    run(false); disc.remove(); document.documentElement.classList.remove('has-cursor');
    root.removeEventListener('pointermove', onMove); document.documentElement.removeEventListener('pointerleave', onLeave);
    removeEventListener('blur', onLeave);
  };
}
