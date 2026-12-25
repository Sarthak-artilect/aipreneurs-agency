// Shopify port: none (Port: static). Would be snippets/preloader.liquid in layout/theme.liquid, home template only.
// The Fill (DESIGN-DIRECTION §4.1). Black cover, grey ghost of the real mark. Each chevron fills on a real signal:
// 1 = HTML parsed, 2 = Clash Display loaded, 3 = the F1 hero still decoded. Min 1.2 s (phone 1.05 s), fill cap 1.9 s
// (phone 1.4 s). Exit: the mark grows .45 s, the black splits along a static chevron edge (two panels moved by
// transform only) .8 s, overlap .2 s; an ember blade rides the right panel's edge. The page lands through the logo
// (hero listens for "preloader:exit"). The mark fills white (§2.2: never ember); a 2 px ember line leads each fill.
// Input is never locked: any wheel, touch or key after chevron 1 jumps to the exit.
// Skip: inline <head> script adds html.no-pre (seen in 30 days, hash, reduced motion, Save-Data, ?nopre).
// Failsafe: CSS hides the cover at 4 s even if JS dies; <noscript> hides it. Phone: same sequence, mark 30vw,
// blade 9.5vw, faster timings (gsap.matchMedia picks the set).
import './section.css';
import { markSvg } from '../../lib/logo.js';
import { gsap, mm, PHONE_Q, DESK_Q } from '../../lib/motion.js';

export function render() {
  return `
<div class="pre" data-section="preloader" aria-hidden="true">
  <div class="pre__panel pre__panel--l"></div>
  <div class="pre__panel pre__panel--r"><span class="pre__blade"></span></div>
  <div class="pre__mark">
    ${markSvg({ cls: 'pre__svg pre__svg--ghost' })}
    ${markSvg({ cls: 'pre__svg pre__svg--lead' })}
    ${markSvg({ cls: 'pre__svg pre__svg--fill' })}
  </div>
</div>`;
}

export function mount(el) {
  const html = document.documentElement;
  if (html.classList.contains('no-pre')) { el.remove(); document.dispatchEvent(new CustomEvent('preloader:exit', { detail: { skipped: true } })); return; }
  html.classList.add('pre-on');
  const t0 = performance.now();
  let filled = 0, exiting = false;
  // Timings per §4.1 (desktop) and the phone row (gsap.matchMedia picks the set; both live here).
  const T = { min: 1200, cap: 1900, grow: 0.45, part: 0.8 };
  mm.add({ phone: PHONE_Q, desk: DESK_Q }, (c) => {
    if (c.conditions.phone) Object.assign(T, { min: 1050, cap: 1400, grow: 0.36, part: 0.64 });
  });

  const fill = (n) => {
    if (n <= filled) return;
    filled = n;
    el.dataset.fill = String(n);
    if (n >= 3) setTimeout(exit, Math.max(0, T.min - (performance.now() - t0)) + 420);
  };

  function exit() {
    if (exiting) return;
    exiting = true;
    off();
    if (filled < 3) { filled = 3; el.dataset.fill = '3'; }
    try { localStorage.setItem('ap_seen', String(Date.now())); } catch {}
    const mark = el.querySelector('.pre__mark');
    const l = el.querySelector('.pre__panel--l'), r = el.querySelector('.pre__panel--r');
    // Grow so the middle chevron reaches the full screen height, then part the black along the same edge.
    const scale = (innerHeight * 1.08) / mark.getBoundingClientRect().height;
    const tl = gsap.timeline({ onComplete: () => { el.remove(); html.classList.remove('pre-on'); } });
    tl.to(mark, { scale, opacity: 0, duration: T.grow, ease: 'power3.inOut' }, 0.05)
      .add(() => document.dispatchEvent(new CustomEvent('preloader:exit', { detail: { skipped: false } })), T.grow - 0.2)
      .to(l, { xPercent: -100, duration: T.part, ease: 'power3.inOut' }, T.grow - 0.2)
      .to(r, { xPercent: 100, duration: T.part, ease: 'power3.inOut' }, T.grow - 0.2);
  }

  // Signals. 1: the HTML is parsed (this module runs after parsing).
  requestAnimationFrame(() => fill(1));
  // 2: the display face.
  (document.fonts?.load('600 96px "Clash Display"') || Promise.resolve()).catch(() => {}).then(() => fill(Math.max(filled, 2)));
  // 3: the LCP still is decoded.
  const f1 = document.querySelector('.hero__img--f1');
  const decoded = f1 ? (f1.decode ? f1.decode() : Promise.resolve()) : Promise.resolve();
  Promise.all([decoded.catch(() => {}), document.fonts?.ready]).then(() => { fill(2); fill(3); });
  // Cap: never wait longer than the cap for the fills.
  setTimeout(() => { fill(2); fill(3); }, T.cap);

  // Input is never locked: wheel, touch or key after chevron 1 jumps straight to the exit.
  const skip = () => { if (filled >= 1) exit(); };
  const opts = { passive: true };
  const evs = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
  evs.forEach((e) => addEventListener(e, skip, opts));
  function off() { evs.forEach((e) => removeEventListener(e, skip, opts)); }
}
