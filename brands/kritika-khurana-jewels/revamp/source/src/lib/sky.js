// Sky engine: Solaris (sol) <-> Luna (luna) on <html data-sky>. Components read only --bg/--ink/--metal/--haze.
// setSky() plays The Eclipse (moon slides over sun, new sky spills out from the disc).
// Reduced motion: 200 ms crossfade, no eclipse (DESIGN-DIRECTION §3).
import { gsap, prefersReduced } from './motion.js';

const html = document.documentElement;
const KEY = 'kk-sky';
const SKIES = ['sol', 'luna'];
const THEME = { sol: '#f1ebe1', luna: '#07080c' };
let busy = null;

export const getSky = () => (html.dataset.sky === 'luna' ? 'luna' : 'sol');
/** Pages like the Luna collection lock the sky; the toggle is then informational only. */
export const lockedSky = () => html.dataset.skyLock || null;
export const otherSky = (s = getSky()) => (s === 'luna' ? 'sol' : 'luna');

/**
 * The visitor's chosen sky: only the nav toggle (or a page lock) sets it, never scrolling.
 * Sections marked [data-sky-follow] render in it, so a screenshot and a live scroll always agree.
 */
export function chosenSky() {
  if (lockedSky()) return lockedSky();
  try { const s = sessionStorage.getItem(KEY); if (SKIES.includes(s)) return s; } catch {}
  return 'sol';
}
/** Paint every [data-sky-follow] section in the chosen sky. Call after sections mount. */
export function syncFollowers(sky = chosenSky()) {
  document.querySelectorAll('[data-sky-follow]').forEach((el) => { el.dataset.sky = sky; });
}

/**
 * Instantly apply a sky to <html> (nav, page chrome). `persist: true` records it as the chosen sky
 * (toggle); scroll-driven effects pass `persist: false` so the chosen sky never depends on scroll path.
 */
export function applySky(sky, { persist = true } = {}) {
  if (!SKIES.includes(sky)) return;
  const changed = sky !== getSky();
  html.dataset.sky = sky;
  document.getElementById('theme-color')?.setAttribute('content', THEME[sky]);
  if (persist && !lockedSky()) { try { sessionStorage.setItem(KEY, sky); } catch {} syncFollowers(sky); }
  if (changed) window.dispatchEvent(new CustomEvent('sky:change', { detail: { sky } }));
}

function buildOverlay() {
  const el = document.createElement('div');
  el.className = 'eclipse';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<div class="eclipse__veil"></div><div class="eclipse__stage"><div class="eclipse__sun"></div><div class="eclipse__moon"></div></div><div class="eclipse__cover"></div>';
  document.body.append(el);
  return el;
}

/**
 * Play the eclipse up to the moment the new sky covers the screen, then call onCovered().
 * Resolves when the whole sequence (including reveal, unless `hold`) is done.
 */
function playEclipse(to, onCovered, { hold = false } = {}) {
  const el = buildOverlay();
  const q = (s) => el.querySelector(s);
  const [veil, sun, moon, cover] = ['.eclipse__veil', '.eclipse__sun', '.eclipse__moon', '.eclipse__cover'].map(q);
  cover.style.background = THEME[to];
  const toLuna = to === 'luna';
  return new Promise((resolve) => {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, onComplete: () => { if (!hold) el.remove(); resolve(); } });
    tl.set(cover, { clipPath: 'circle(0% at 50% 50%)' })
      .fromTo(veil, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power1.out' }, 0)
      .fromTo(sun, { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5 }, 0.02);
    if (toLuna) {
      tl.fromTo(moon, { xPercent: -135, opacity: 1 }, { xPercent: 0, duration: 0.6, ease: 'power3.inOut' }, 0.12)
        .to(sun, { '--corona': 1, duration: 0.3, ease: 'power2.out' }, 0.6);
    } else {
      tl.set(moon, { xPercent: 0, opacity: 1 }, 0)
        .to(moon, { xPercent: 135, duration: 0.6, ease: 'power3.inOut' }, 0.15)
        .fromTo(sun, { '--corona': 0.4 }, { '--corona': 1, duration: 0.35 }, 0.5);
    }
    tl.to(cover, { clipPath: 'circle(150% at 50% 50%)', duration: 0.55, ease: 'power3.in' }, 0.62)
      .add(() => onCovered?.())
      .add(() => gsap.set([veil, q('.eclipse__stage')], { opacity: 0 }));
    if (!hold) tl.to(el, { opacity: 0, duration: 0.35, ease: 'power1.out' }, '+=0.02');
  });
}

function crossfade(to, onCovered, { hold = false } = {}) {
  const el = buildOverlay();
  const cover = el.querySelector('.eclipse__cover');
  cover.style.cssText = `background:${THEME[to]};clip-path:none;opacity:0;transition:opacity 100ms linear`;
  return new Promise((resolve) => {
    requestAnimationFrame(() => {
      cover.style.opacity = '1';
      setTimeout(() => {
        onCovered?.();
        if (hold) return resolve();
        el.style.transition = 'opacity 100ms linear';
        el.style.opacity = '0';
        setTimeout(() => { el.remove(); resolve(); }, 110);
      }, 100);
    });
  });
}

/** Change sky with The Eclipse (or a 200 ms crossfade under reduced motion). */
export function setSky(sky, { animate = true } = {}) {
  if (!SKIES.includes(sky) || sky === getSky()) return Promise.resolve(getSky());
  if (busy) return busy;
  if (!animate) { applySky(sky); return Promise.resolve(sky); }
  const run = prefersReduced() ? crossfade : playEclipse;
  busy = run(sky, () => applySky(sky)).then(() => { busy = null; return sky; });
  return busy;
}
export const toggleSky = (opts) => setSky(otherSky(), opts);

/** Play the eclipse into another page (e.g. "Cross into Solaris →"). The new page boots in `sky`. */
export function eclipseNavigate(url, sky) {
  try { sessionStorage.setItem(KEY, sky); } catch {}
  const run = prefersReduced() ? crossfade : playEclipse;
  return run(sky, () => { window.location.href = url; }, { hold: true });
}
