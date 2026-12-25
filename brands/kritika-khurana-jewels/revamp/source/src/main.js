// Entry point. Routes by <body data-page>, renders the shared shell (nav pill + footer)
// and mounts each page's sections in order. Page builders only edit src/pages/<page>.js.
import './styles/tokens.css';
import './styles/base.css';
import './styles/type.css';
import './styles/sky.css';
import './sections/nav-pill/section.css';
import './sections/footer/section.css';
import './sections/announcement-bar/section.css';
import './sections/capture/section.css';
import './sections/bag-drawer/section.css';
import './sections/search-overlay/section.css';
import './sections/trust-strip/section.css';
import './sections/whatsapp-float/section.css';
import './sections/option-picker/section.css';
import './sections/proof-line/section.css';

import * as nav from './sections/nav-pill/section.js';
import * as footer from './sections/footer/section.js';
import * as ann from './sections/announcement-bar/section.js';
import * as bagDrawer from './sections/bag-drawer/section.js';
import * as search from './sections/search-overlay/section.js';
import * as picker from './sections/option-picker/section.js';
import * as wa from './sections/whatsapp-float/section.js';
import { initLenis, initReveals, settle, lenis, smoothScrollTo } from './lib/motion.js';
import { applySrcset } from './lib/data.js';
import { initUnbuiltLinks } from './lib/ui.js';
import { syncFollowers, applySky, getSky } from './lib/sky.js';

const pages = {
  home: () => import('./pages/home.js'),
  collection: () => import('./pages/collection.js'), // Luna, Solaris (<body data-collection>)
  product: () => import('./pages/product.js'), // every piece (<body data-handle>)
};

/** Render a section into a slot and run its mount(). Section entries: module, or { section, data }. */
function mountSection(slot, entry, ctx) {
  const mod = entry.section || entry;
  const data = { ...ctx, ...(entry.data || {}) };
  const tpl = document.createElement('template');
  tpl.innerHTML = mod.render(data).trim();
  applySrcset(tpl.content); // template content is inert: srcset is in place before any image request
  const els = [...tpl.content.children];
  slot.append(tpl.content);
  try { els[0] && mod.mount?.(els[0], data); }
  catch (err) { console.error(`[section mount] ${mod.name || ''}`, err); }
  return els[0];
}

async function boot() {
  const page = document.body.dataset.page;
  const ctx = { page };
  applySky(getSky(), { persist: false }); // the head script restores the sky; this syncs the theme-color meta to it
  const navRoot = document.getElementById('nav-root');
  mountSection(navRoot, ann, ctx);
  mountSection(navRoot, nav, ctx);
  initUnbuiltLinks();
  initLenis();

  const app = document.getElementById('app');
  const load = pages[page];
  if (load) {
    const mod = await load();
    for (const entry of mod.sections || []) mountSection(app, entry, ctx);
    mod.mount?.(app, ctx);
  } else {
    console.warn(`No page module for data-page="${page}"`);
  }

  mountSection(document.getElementById('footer-root'), footer, ctx);
  // Shared overlays: mock bag drawer and search (native <dialog>s, top layer).
  const overlays = document.body.appendChild(Object.assign(document.createElement('div'), { id: 'overlays' }));
  mountSection(overlays, bagDrawer, ctx);
  mountSection(overlays, search, ctx);
  mountSection(overlays, picker, ctx); // quick add for pieces with several options
  mountSection(overlays, wa, ctx); // floating WhatsApp, every page (as on the live store)
  // In-page jumps requested by overlays (e.g. the empty bag's "Shop Solaris" on home).
  window.addEventListener('kk:jump', (e) => { const t = document.querySelector(e.detail); if (t) smoothScrollTo(t.closest('section') || t); });
  syncFollowers();
  initReveals(document);
  settle();
  jumpToHash();
}

/** Sections render after load, so the browser's own jump to a #hash (e.g. "Cross into Solaris" -> #chapter-solaris) misses. */
function jumpToHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  const el = id && document.getElementById(id);
  const target = el && (el.closest('section') || el);
  if (!target) return;
  requestAnimationFrame(() => {
    const y = target.getBoundingClientRect().top + scrollY;
    // Lenis measured the page before the sections existed; re-measure so the target is not clamped to 0.
    if (lenis) { lenis.resize(); lenis.scrollTo(y, { immediate: true, force: true }); } else window.scrollTo(0, y);
  });
}

boot();
