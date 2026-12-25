// Entry point. Routes by <body data-page> (a key of client.json "pages").
// The HTML already holds every section (build-time prerender: src/prerender.js via scripts/prerender-plugin.mjs, which
// marks <html data-prerendered>), so this file only HYDRATES: it finds each section's root by data-s="<key>" and runs
// its mount(). If a section is missing from the HTML (dev, when the prerender failed) and its render() is available
// (dev keeps it; the build strips it, scripts/trim-source-plugin.mjs), it renders the section here instead.
// Page builders only edit src/pages/<page>.js and src/sections/.
// <body data-hydrate="idle"> (home: the Teardown): the page's sections, and with them GSAP, are fetched as a chunk once
// the hero image has painted (lib/motion-core.js heroReady; the hero's live layers are preloaded as soon as the chunk
// is in) and mount once the page is idle or at the first scroll / pointer / key (whenIdle), so the LCP paints with only
// HTML, CSS and fonts in front of it, and an early scroll does not wait for a download that starts only then. The
// entry chunk is GSAP-free.
import './styles/tokens.css';
import './styles/type.css';
import './styles/base.css';
import './styles/components.css';
import './styles/sections.js'; // section CSS, after the shared styles (see the file)
import { initLenis, initReveals, settle, preloadNear, whenIdle, heroReady, preloadEarly } from './lib/motion-core.js';
import { initUnbuiltLinks, initAddButtons, initToasts, initCardTransitions } from './lib/ui.js';
import { initTrack } from './lib/track.js';
import { sectionModule, sectionData, renderEntry } from './lib/sections.js';

const pages = import.meta.glob('./pages/*.js');
const shell = import.meta.glob('./sections/{header,footer}/section.js', { eager: true });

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

async function boot() {
  const page = document.body.dataset.page;
  const ctx = { page };
  if (!document.documentElement.hasAttribute('data-prerendered')) console.info('[preview] no prerendered HTML: rendering client-side (dev fallback)');
  const header = shell['./sections/header/section.js'];
  if (header) hydrate(document.getElementById('header-root'), header, ctx, 'header');
  initUnbuiltLinks();
  initToasts(); // [data-toast] preview-only actions (account, Buy now, Notify me)
  initAddButtons(); // [data-add] adds to the mock bag and opens the drawer; no size → the drawer's size step
  initTrack(); // every [data-track] click and valid form submit pushes to window.dataLayer (design/MEASUREMENT.md)
  initCardTransitions(); // card → product: the clicked card's photo becomes the gallery's first tile (View Transition)

  // The footer is in the first download (eager glob): hydrate it before waiting for idle, so its sign-up form never
  // falls back to a native submit (email in the URL) while the page chunk is still loading.
  const footer = shell['./sections/footer/section.js'];
  if (footer) hydrate(document.getElementById('footer-root'), footer, ctx, 'footer');

  const app = document.getElementById('app');
  const load = pages[`./pages/${page}.js`];
  if (load) {
    let chunk = null;
    if (document.body.dataset.hydrate === 'idle') {
      // Fetch the page chunk as soon as the hero has painted, or at the first input if that comes sooner; mount it only
      // at idle (or that input), so an early scroll mounts without waiting for a download. The hero's live layers are
      // preloaded the moment the chunk is in (not beside it: on a slow link they would share its bandwidth).
      const idle = whenIdle();
      chunk = Promise.race([heroReady(), idle]).then(load).then((m) => { preloadEarly(); return m; });
      await idle;
    }
    const mod = await (chunk || load());
    (mod.sections || []).forEach((entry, i) => hydrate(app, entry, ctx, i));
    mod.mount?.(app, ctx);
  } else {
    console.warn(`No page module for data-page="${page}"`);
  }

  initReveals(document);
  preloadNear(document);
  settle();
  initLenis(); // desktop only, dynamic import (phones never download Lenis)
}

boot();
