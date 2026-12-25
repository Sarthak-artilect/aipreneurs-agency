// Entry point. Routes by <body data-page> (a key of client.json "pages").
// The HTML already holds every section (build-time prerender: src/prerender.js via the plugin in vite.config.js), so this
// file only HYDRATES: it finds each section's root by data-s="<key>" and runs its mount(). If a section is missing from the
// HTML and its render() is available, it falls back to rendering it here (dev only, in practice).
// No GSAP, no Lenis, no smooth scroll (DESIGN-DIRECTION §3 "Stack"): the shell below is about 15 KB gz.
// Page builders only edit src/pages/<page>.js and src/sections/.
import './styles/tokens.css';
import './styles/type.css';
import './styles/base.css';
import './styles/components.css';
import './styles/sections.js'; // every sections/*/section.css, after the global styles
import './styles/collection.css'; // the collection's top and grid (round 4): after every section stylesheet
import { initReveals, preloadNear, cardWipes, rods } from './lib/motion-core.js';
import { releaseDeferred, loadHandFont } from './lib/defer.js';
import { morphOnNavigate } from './lib/vt.js';
import { initUnbuiltLinks, initAddButtons, initSearchButtons } from './lib/ui.js';
import { initTrack } from './lib/track.js';
import { sectionModule, sectionData, renderEntry } from './lib/sections.js';

const pages = import.meta.glob('./pages/*.js');
const shell = import.meta.glob('./sections/{header,footer}/section.js', { eager: true });
const ctx = { page: document.body.dataset.page };

/** Find (or, as a fallback, render) a section's root in `slot` and run its mount(). */
function hydrate(slot, entry, key) {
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

/** Resolves once the first largest-contentful-paint entry exists (or after maxMs): the page's own chunks (sections, stays, brand) are fetched after the
 *  hero view has painted, so they never sit in front of it. Prerendered HTML needs no JS to paint. */
const afterFirstPaint = (maxMs = 1000) => new Promise((done) => {
  const t = setTimeout(done, maxMs);
  try {
    new PerformanceObserver((list, o) => { if (list.getEntries().length) { o.disconnect(); clearTimeout(t); setTimeout(done, 0); } }).observe({ type: 'largest-contentful-paint', buffered: true });
  } catch { clearTimeout(t); done(); }
});

async function boot() {
  const header = shell['./sections/header/section.js'];
  const footer = shell['./sections/footer/section.js'];
  if (header) hydrate(document.getElementById('header-root'), header, 'header');
  initUnbuiltLinks();
  initAddButtons(); // [data-add] picks the stay and opens the booking drawer (lib/bag.js, lazy); [data-bag-open] opens it
  initSearchButtons(); // [data-search-open] opens the "Find a home" sheet (lib/search.js, lazy)
  initTrack(); // every [data-track] click pushes to window.dataLayer (design/MEASUREMENT.md)
  if (footer) hydrate(document.getElementById('footer-root'), footer, 'footer');

  const app = document.getElementById('app');
  const load = pages[`./pages/${ctx.page}.js`];
  await afterFirstPaint();
  const mod = load ? await load() : null;
  if (mod) {
    (mod.sections || []).forEach((entry, i) => hydrate(app, entry, i));
    mod.mount?.(app, ctx);
  } else console.warn(`No page module for data-page="${ctx.page}"`);
  initReveals(document); // below-the-fold headings only; cards, prices and buy blocks never get one
  rods(document); // section rods draw under the heads (motion +2)
  cardWipes(document); // card photos below the screen get the curtain wipe (motion +1); never the first screen
  loadHandFont();
  releaseDeferred(document); // pictures held back at build (home only) are released a screen before they arrive
  preloadNear(document); // lazy photos start 800 px before they scroll in
  morphOnNavigate();
  // The booking drawer and the sheet are lazy chunks: fetch them when the browser is idle so the first tap is instant.
  (window.requestIdleCallback || ((f) => setTimeout(f, 2500)))(() => { import('./lib/bag.js'); });
}

boot();
