// Entry point. Routes by <body data-page> (a key of client.json "pages").
// The HTML already holds every section (build-time prerender: src/prerender.js via the plugin in vite.config.js),
// so this file only HYDRATES: it finds each section's root by data-s="<key>" and runs its mount(). If a section is
// missing from the HTML (prerender failed or disabled), it falls back to rendering it client-side.
// Page builders only edit src/pages/<page>.js and src/sections/.
import './styles/tokens.css';
import './styles/base.css';
import './styles/moments.css';
import './styles/chapters.css';
import './styles/pdp.css';
import './styles/components.css';
import { initLenis, initReveals, settle } from './lib/motion.js';
import { initUnbuiltLinks, initAddButtons } from './lib/ui.js';
import { initTrack } from './lib/track.js';
import { initWorld } from './lib/world.js';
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
  initWorld();
  const header = shell['./sections/header/section.js'];
  if (header) hydrate(document.getElementById('header-root'), header, ctx, 'header');
  initUnbuiltLinks();
  initAddButtons();
  initTrack();
  initLenis();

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
