// Port: static HTML partial + a small theme script; on Shopify, sections/human-node.liquid. Default target: static
// HTML on Vercel (BRIEF A8 still open).
// The Human Node (DD §5 row 9, M5; COPY.md Home row 9). Objection: "will this replace my people?". The Plan Line
// enters the band and stops at the same marigold ring as M1. An Approve control (outline ring, never "Book", never a
// filled pill): tap → the ring fills, one soft light crosses it once, the line draws on through and out of the band.
// If never tapped, the ring outline draws once at 50 % in view (playInView); nothing below depends on it.
// Reduced motion: line already through, ring filled, button pressed.
import { gsap, playInView, prefersReduced, dashTo } from '../../lib/motion.js';

export function render() {
  return `<section class="hnode" data-section="human-node" aria-labelledby="hnode-title">
  <span class="hnode__line hnode__line--in" aria-hidden="true"></span>
  <span class="hnode__line hnode__line--out" aria-hidden="true"></span>
  <div class="container hnode__inner">
    <header class="hnode__head" data-reveal>
      <h2 class="t-h2" id="hnode-title">Take manual work off your team.</h2>
      <p class="t-lead hnode__sub">A person approves what matters.</p>
    </header>
    <div class="hnode__row">
      <p class="hnode__side hnode__side--l">Automation does the repeat work.</p>
      <button class="hnode__btn" type="button" aria-pressed="false" aria-label="Approve this step">
        <span class="hnode__ring" aria-hidden="true">
          <svg viewBox="0 0 64 64" focusable="false"><circle class="hnode__fill" cx="32" cy="32" r="30"/><circle class="hnode__stroke" cx="32" cy="32" r="30" pathLength="1"/></svg>
          <span class="hnode__sweep"></span>
        </span>
        <span class="hnode__label">Approve</span>
      </button>
      <p class="hnode__side hnode__side--r">You decide what goes live.</p>
    </div>
    <p class="hnode__caption t-small" aria-live="polite"></p>
  </div>
</section>`;
}

export function mount(el) {
  const btn = el.querySelector('.hnode__btn');
  const label = el.querySelector('.hnode__label');
  const caption = el.querySelector('.hnode__caption');
  const out = el.querySelector('.hnode__line--out');
  const stroke = el.querySelector('.hnode__stroke');
  const sweep = el.querySelector('.hnode__sweep');
  const set = (on) => {
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', on ? 'Approved' : 'Approve this step');
    label.textContent = on ? 'Approved' : 'Approve';
    caption.textContent = on ? 'A person approves this.' : '';
    el.classList.toggle('is-approved', on);
  };
  // The line enters to the ring's centre and leaves from it (measured, so it follows the stacked phone layout).
  const ring = el.querySelector('.hnode__ring');
  const measure = () => {
    const y = ring.getBoundingClientRect().top - el.getBoundingClientRect().top + ring.offsetHeight / 2;
    el.style.setProperty('--hnode-ring-y', `${Math.round(y)}px`);
  };
  measure();
  addEventListener('resize', measure, { passive: true });
  document.fonts?.ready.then(measure);
  if (prefersReduced()) {
    set(true);
    return;
  }
  // Idle cue: the ring outline draws once at 50 % in view.
  playInView(btn, () => dashTo(stroke, 1, 0, { duration: 0.6, ease: 'expo.out' }), { threshold: 0.5 });
  btn.addEventListener('click', () => {
    const on = btn.getAttribute('aria-pressed') !== 'true';
    set(on);
    if (on) {
      gsap.fromTo(sweep, { xPercent: -120, opacity: 1 }, { xPercent: 120, opacity: 0, duration: 0.6, ease: 'power3.inOut' });
      gsap.fromTo(out, { scaleY: 0 }, { scaleY: 1, duration: 0.6, ease: 'power3.inOut', delay: 0.12 });
    } else {
      gsap.to(out, { scaleY: 0, duration: 0.24, ease: 'power1.out' });
    }
  });
}
