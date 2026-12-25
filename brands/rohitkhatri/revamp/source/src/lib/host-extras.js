// Host extras (DESIGN-DIRECTION §4.9), import()ed after the first pointerdown / keydown / scroll or idle time, never
// under reduced motion. Eyes follow the pointer (desktop) or look toward the last touch and drift back (phone);
// idle blink every 3–6 s while a host is in view and awake; tap / click the hero host → glasses push-up + glint.
// Everything pauses off-screen and on hidden tabs. Astro port: src/lib/host-extras.ts.
import { gsap } from './motion.js';
import { setArmR } from './rig.js';

export function initHostExtras(root = document) {
  const rigs = [...root.querySelectorAll('svg.rk')];
  const visible = new Set();
  const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target))));
  rigs.forEach((r) => io.observe(r));
  const awake = (svg) => { const lid = svg.querySelector('.lid'); return lid && getComputedStyle(lid).getPropertyValue('--lid').trim() !== '1' && !svg.closest('.beyond'); };
  // Eye positions + awake state cached in JS: re-read at most every 200 ms while the page scrolls (else every 1 s,
  // so the hero's time-based wake-up beat is picked up), never per pointer frame.
  const cache = new Map();
  let readAt = -1e9, scrolled = true;
  addEventListener('scroll', () => { scrolled = true; }, { passive: true });
  const state = (svg) => {
    const now = performance.now();
    if (now - readAt > (scrolled ? 200 : 1000)) { cache.clear(); readAt = now; scrolled = false; }
    let c = cache.get(svg);
    if (!c) {
      const eye = svg.querySelector('.pupil')?.getBoundingClientRect();
      c = { awake: awake(svg), x: eye?.left, y: eye?.top, ok: !!eye };
      cache.set(svg, c);
    }
    return c;
  };

  // Eyes follow: max 6 / 4 viewBox units, scaled by distance, 0.45 s power3.out.
  const movers = new Map(rigs.map((svg) => [svg, [...svg.querySelectorAll('.pupil')].map((p) => ({
    x: gsap.quickTo(p, 'x', { duration: 0.45, ease: 'power3.out' }), y: gsap.quickTo(p, 'y', { duration: 0.45, ease: 'power3.out' }) }))]));
  const look = (cx, cy) => visible.forEach((svg) => {
    const c = state(svg);
    if (!c.awake || !c.ok) return;
    const dx = cx - c.x, dy = cy - c.y, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 220);
    movers.get(svg).forEach((m) => { m.x((dx / d) * 6 * k); m.y((dy / d) * 4 * k); });
  });
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  let raf = 0, back = 0;
  if (fine) addEventListener('pointermove', (e) => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => look(e.clientX, e.clientY)); }, { passive: true });
  else addEventListener('pointerdown', (e) => {
    look(e.clientX, e.clientY); clearTimeout(back);
    back = setTimeout(() => visible.forEach((svg) => movers.get(svg).forEach((m) => { m.x(0); m.y(0); })), 1200);
  }, { passive: true });

  // Idle blink.
  const blink = () => {
    if (!document.hidden) visible.forEach((svg) => { if (awake(svg)) gsap.timeline().to(svg.querySelectorAll('.lid'), { '--lid': 1, duration: 0.06, ease: 'power4.in' }).to(svg.querySelectorAll('.lid'), { '--lid': 0, duration: 0.06, ease: 'expo.out' }); });
    setTimeout(blink, 3000 + Math.random() * 3000);
  };
  setTimeout(blink, 2500);

  // Glasses push-up on the hero host.
  root.querySelectorAll('[data-host]').forEach((host) => {
    const svg = host.querySelector('svg.rk'); if (!svg) return;
    const id = svg.dataset.rig;
    let busy = false;
    host.addEventListener('click', () => {
      if (busy || !awake(svg)) return; busy = true;
      setArmR(svg, 'tap');
      gsap.timeline({ onComplete: () => { setArmR(svg, 'down'); busy = false; } })
        .fromTo([svg.querySelector(`#${id}-glasses`), svg.querySelector(`#${id}-tap-hand`)], { y: 0 }, { y: -6, duration: 0.25, ease: 'power3.inOut', yoyo: true, repeat: 1 }, 0.05)
        .fromTo(svg.querySelector('.glint'), { x: -14, y: 18 }, { x: 10, y: -14, duration: 0.5, ease: 'expo.out' }, 0.1)
        .set({}, {}, 0.8);
    });
  });
}
