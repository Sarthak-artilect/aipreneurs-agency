// Entry point. Routes by <body data-page> (a key of client.json "pages").
// The HTML already holds every section (build-time prerender: src/prerender.js via the plugin in vite.config.js),
// so this file only HYDRATES: it finds each section's root by data-s="<key>" and runs its mount(). If a section is
// missing from the HTML and its render() is available, it falls back to rendering it here (dev only, in practice).
// Page builders only edit src/pages/<page>.js and src/sections/.
//
// Two phases (fix round 2, CRO item 15: LCP ≤ 2.5 s, main ≤ 25 KB gz; fix round 3: sooner, and never a dead tap):
//   1. Now (this bundle, no GSAP): styles, the header and footer, the bag / search / link delegation, tracking, the
//      CSS reveals and the phone sticky bars ([data-sbar-after], lib/sticky-bar.js; sections refine them later).
//      Everything a first screen needs is already in the HTML: the H1, prices, + Add, the trust lines, frame 0 of every
//      scene (scene geometry is CSS at first paint, html.js), deep-link filters (an inline script).
//   2. Later: the page's sections and the motion chunk (GSAP, ScrollTrigger, lib/motion.js; Lenis on desktop), plus
//      what the page module's ready() asks for (Flip on the collection), start two frames after the first
//      largest-contentful-paint entry (the LCP photo's, where the head preloads one: lib/motion-base.js afterFirstPaint),
//      or at once on the first scroll, pointerdown, touchstart or keydown. Their files are fetched then, not
//      preloaded from the head (a head modulepreload pushed Lighthouse's simulated LCP 2.27 → 2.57 s; see
//      vite.config.js). Scenes then start from the current scroll position (motion.js settle(); the
//      home lane catches up to it, lib/lane.js). A tap on a section's button before then is held and replayed once the
//      section is mounted, so no tap is lost; a toggle chip shows its pressed state from the tap on.
import './styles/tokens.css';
import './styles/type.css';
import './styles/base.css';
import './styles/components.css';
import './styles/lane.css';
import './styles/sections.js'; // every sections/*/section.css, after the global styles
import { initReveals, afterFirstPaint, earlyImages } from './lib/motion-base.js';
import { mountBar } from './lib/sticky-bar.js';
import { initUnbuiltLinks, initAddButtons } from './lib/ui.js';
import { initTrack } from './lib/track.js';
import { sectionModule, sectionData, renderEntry } from './lib/sections.js';

const pages = import.meta.glob('./pages/*.js');
const shell = import.meta.glob('./sections/{header,footer}/section.js', { eager: true });

// Save-Data: motion stays (it is cheap); the lane street reuses the Pick-a-lane photos and the kinetic font is skipped
// (DESIGN-DIRECTION §3 "Save-Data"). CSS and lib/lane.js read this class.
if (navigator.connection?.saveData) document.documentElement.classList.add('save-data');

/** Find (or, as a fallback, render) a section's root in `slot` and run its mount(). */
function hydrate(slot, entry, ctx, key) {
  const mod = sectionModule(entry);
  const data = sectionData(entry, ctx);
  let el = slot.querySelector(`:scope > [data-s="${key}"]`);
  if (!el && !mod.render) { console.warn(`[section] ${key}: not in the prerendered HTML`); return null; }
  if (!el) {
    const tpl = document.createElement('template');
    tpl.innerHTML = renderEntry(entry, ctx, key);
    el = tpl.content.firstElementChild;
    slot.append(tpl.content);
  }
  try { el && mod.mount?.(el, data); }
  catch (err) { console.error(`[section mount] ${key}`, err); }
  return el;
}

/* ---------- Phase 2: the page's sections + the motion chunk ---------- */
const ctx = { page: document.body.dataset.page };
let mounted = false;
const held = [];
// Buttons the shell handles itself (lib/ui.js delegation) never wait for phase 2.
const SHELL = '[data-add], [data-bag-open], [data-buy-now], [data-account], [data-search-open]';
function holdTap(e) {
  if (mounted) return;
  const b = e.target.closest?.('#app button, #app [role="button"]');
  if (!b || b.disabled || b.closest(SHELL)) return;
  e.preventDefault();
  e.stopImmediatePropagation(); // tracking sees the replayed click once, not this one
  if (held.length >= 4) return;
  held.push(b);
  // A toggle (a filter chip) shows its pressed state now, not when the section lands. The section's mount re-syncs it
  // from its own state and the replayed click toggles it again, in the same task (no paint in between).
  if (b.hasAttribute('aria-pressed')) b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
  start();
}
document.addEventListener('click', holdTap, true);

async function mountPage() {
  const load = pages[`./pages/${ctx.page}.js`];
  const app = document.getElementById('app');
  try {
    const [mod, motion] = await Promise.all([load ? load() : null, import('./lib/motion.js')]);
    await mod?.ready?.(motion); // e.g. the collection's Flip, so the first chip tap finds it (fetched with the page)
    if (mod) {
      (mod.sections || []).forEach((entry, i) => hydrate(app, entry, ctx, i));
      mod.mount?.(app, ctx);
    } else {
      console.warn(`No page module for data-page="${ctx.page}"`);
    }
    initReveals(document); // sections may mark more [data-reveal] (below the screen only)
    motion.initLenis(); // desktop only, its own lazy chunk
    motion.settle(); // measure once, every scrub at the current scroll position
  } catch (err) {
    console.error('[page mount]', err);
  }
  mounted = true;
  document.documentElement.classList.add('is-mounted');
  document.removeEventListener('click', holdTap, true);
  held.splice(0).forEach((b) => b.isConnected && b.click());
}

const WAKE = ['scroll', 'pointerdown', 'touchstart', 'keydown'];
let started = null;
function start() {
  if (started) return started;
  WAKE.forEach((t) => removeEventListener(t, start, true));
  started = mountPage();
  return started;
}
WAKE.forEach((t) => addEventListener(t, start, { capture: true, passive: true }));

/* ---------- Phase 1: the shell, now ---------- */
const header = shell['./sections/header/section.js'];
if (header) hydrate(document.getElementById('header-root'), header, ctx, 'header');
initUnbuiltLinks();
initAddButtons(); // [data-add] adds to the mock bag and opens the drawer (lib/bag.js, lazy); [data-bag-open] opens it
initTrack(); // every [data-track] click pushes to window.dataLayer (design/MEASUREMENT.md)
const footer = shell['./sections/footer/section.js'];
if (footer) hydrate(document.getElementById('footer-root'), footer, ctx, 'footer');
initReveals(document);
// Phone sticky bars from the first paint, on their plain rule (the element named by data-sbar-after has left the top of
// the screen); a section's mount() may refine the rule later (mountBar on the same bar updates it, CRO-SPEC S7).
document.querySelectorAll('#app [data-sbar][data-sbar-after]').forEach((bar) => {
  const after = document.querySelector(bar.dataset.sbarAfter);
  if (after) mountBar(bar, after);
});
earlyImages(); // a pinned scene's photos ([data-early-img], product §4.7): on the first scroll or touch, after the LCP paint
afterFirstPaint(start);
