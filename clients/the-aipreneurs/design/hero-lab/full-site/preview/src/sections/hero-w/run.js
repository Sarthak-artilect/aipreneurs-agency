// hero-w, the moving part: the entry of the words, then the live mark (logo3d.js, loaded after the page is in, so the
// first paint never waits on three.js). One loop, one owner: start()/stop() through the scene's own API, driven by the
// section's visibility and the tab's. Reduced motion: no entry, the mark drawn once, no loop.
import { gsap, prefersReduced, afterLoad, lineRise } from '../../lib/motion.js';

export function run(el) {
  const logo = el.querySelector('.hw__logo'), canvas = el.querySelector('.hw__gl');
  const reduced = prefersReduced();

  // the entry: object first, then the line, then the rest, all once
  if (reduced) el.classList.remove('is-arriving');
  else {
    const title = el.querySelector('.hw__title'), rest = [el.querySelector('.hw__sub'), el.querySelector('.hw__cta'), el.querySelector('.hw__micro')];
    const rise = lineRise(title, { trigger: false, stagger: .09, duration: 1.05 });
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, onStart: () => el.classList.remove('is-arriving') });
    tl.fromTo(logo, { opacity: 0, y: 22, scale: .94 }, { opacity: 1, y: 0, scale: 1, duration: 1.2 }, 0)
      .fromTo(title, { opacity: 0 }, { opacity: 1, duration: .01 }, .18)
      .add(() => rise?.tween?.play(), .18)
      .fromTo(rest, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .9, stagger: .09 }, .5);
    if (!rise) tl.fromTo(title, { y: 18 }, { y: 0, duration: 1 }, .18);
  }

  // the live mark
  const gl = canvas.getContext ? (canvas.getContext('webgl2') || canvas.getContext('webgl')) : null;
  if (!gl) return; // no WebGL: the still stays
  const boot = async () => {
    try {
      const { createLogo } = await import('./logo3d.js');
      const scene = createLogo(canvas, { reduced, still: /[?&]still\b/.test(location.search) });
      await scene.ready; // first frame drawn
      logo.classList.add('is-live');
      if (reduced) return;
      // pointer: the object turns a little toward it (fine pointers only); it drifts back when the pointer leaves
      if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
        el.addEventListener('pointermove', (e) => { const r = logo.getBoundingClientRect(); scene.setPointer((e.clientX - (r.left + r.width / 2)) / innerWidth, (e.clientY - (r.top + r.height / 2)) / innerHeight); });
        el.addEventListener('pointerleave', () => scene.setPointer(0, 0));
      }
      let inView = false;
      new IntersectionObserver((es) => { inView = es[es.length - 1].isIntersecting; if (inView && !document.hidden) scene.start(); else scene.stop(); }).observe(el);
      document.addEventListener('visibilitychange', () => { if (document.hidden) scene.stop(); else if (inView) scene.start(); });
      addEventListener('pageshow', (e) => { if (e.persisted && inView && !document.hidden) scene.start(); });
      window.__hwLogo = scene; // tools: logo-still.mjs reads a frame from here
    } catch (err) { console.warn('[hero-w] live mark skipped', err); }
  };
  if (/[?&]still\b/.test(location.search)) boot(); else afterLoad(boot, 1500);
}
