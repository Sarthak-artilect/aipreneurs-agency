// Entry point. Routes by <body data-page> (a key of client.json "pages").
// The HTML already holds every section (build-time prerender: src/prerender.js via the plugin in vite.config.js),
// so this file only HYDRATES: it finds each section's root by data-s="<key>" and runs its mount(). If a section is
// missing from the HTML and its render() is available (not a sections/* file), it falls back to rendering it here.
// Page builders only edit src/pages/<page>.js and src/sections/.
import './styles/tokens.css';
import './styles/type.css';
import './styles/base.css';
import './styles/components.css';
import { initLenis, initReveals, settle } from './lib/motion.js';
import { initUnbuiltLinks, initAddButtons } from './lib/ui.js';
import { initTrack } from './lib/track.js';
import { sectionModule, sectionData, renderEntry } from './lib/sections.js';

const pages = import.meta.glob('./pages/*.js');
const shell = import.meta.glob('./sections/{header,footer}/section.js', { eager: true });
// Every section stylesheet ships in the entry CSS (one render-blocking file), so prerendered markup is styled at
// first paint. CSS imported from a page module would arrive with its lazy JS chunk, after first paint.
import.meta.glob('./sections/*/section.css', { eager: true });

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
  const header = shell['./sections/header/section.js'];
  if (header) hydrate(document.getElementById('header-root'), header, ctx, 'header');
  initUnbuiltLinks();
  initAddButtons(); // [data-add] adds to the mock bag and opens the drawer; [data-sheet] opens the pack sheet
  initTrack(); // every [data-track] click pushes to window.dataLayer (design/MEASUREMENT.md)
  initLenis(); // desktop only, dynamic import

  const app = document.getElementById('app');
  const load = pages[`./pages/${page}.js`];
  if (load) {
    const mod = await load();
    (mod.sections || []).forEach((entry, i) => hydrate(app, entry, ctx, i));
    mod.mount?.(app, ctx);
  } else {
    console.warn(`No page module for data-page="${page}"`);
  }

  const footer = shell['./sections/footer/section.js'];
  if (footer) hydrate(document.getElementById('footer-root'), footer, ctx, 'footer');
  initReveals(document);
  settle();
}

boot();
