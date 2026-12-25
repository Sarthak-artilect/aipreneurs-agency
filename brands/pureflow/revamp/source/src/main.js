// Entry point. Routes by <body data-page> (a key of client.json "pages"), renders the shared shell
// (header + footer sections, once built) and mounts each page's sections in order.
// Page builders only edit src/pages/<page>.js and src/sections/.
import './styles/fonts.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/type.css';
import './styles/components.css';
import { initLenis, initReveals, settle, preloadNear } from './lib/motion.js';
import { initUnbuiltLinks, initAddButtons } from './lib/ui.js';
import { initTrack } from './lib/track.js';
import { initCards } from './lib/card.js';

const pages = import.meta.glob('./pages/*.js');
const shell = import.meta.glob('./sections/{header,footer}/section.js', { eager: true });
import.meta.glob('./sections/{header,footer}/section.css', { eager: true });

/** Render a section into a slot and run its mount(). Section entries: module, or { section, data }. */
function mountSection(slot, entry, ctx) {
  const mod = entry.section || entry;
  const data = { ...ctx, ...(entry.data || {}) };
  const tpl = document.createElement('template');
  tpl.innerHTML = mod.render(data).trim();
  const els = [...tpl.content.children];
  // Prerendered at build time (vite.config.js prerenderHero): keep that element, mount motion on it, render nothing new.
  const pre = slot.querySelector(':scope > [data-pre]');
  if (pre && els[0] && pre.dataset.section === els[0].dataset.section) {
    pre.removeAttribute('data-pre');
    try { mod.mount?.(pre, data); } catch (err) { console.error(`[section mount] ${mod.name || ''}`, err); }
    return pre;
  }
  slot.append(tpl.content);
  try { els[0] && mod.mount?.(els[0], data); }
  catch (err) { console.error(`[section mount] ${mod.name || ''}`, err); }
  return els[0];
}

async function boot() {
  const page = document.body.dataset.page;
  const ctx = { page };
  const header = shell['./sections/header/section.js'];
  if (header) mountSection(document.getElementById('header-root'), header, ctx);
  initUnbuiltLinks();
  initAddButtons(); // every [data-add] button adds to the mock bag and opens the drawer (lib/bag.js, lazy)
  initTrack(); // every [data-track] click pushes to window.dataLayer (design/MEASUREMENT.md)
  initCards(); // store cards: hover image on fine pointers, "+" opens the pack sheet (lib/quick-add.js, lazy)
  initLenis();

  const app = document.getElementById('app');
  const load = pages[`./pages/${page}.js`];
  if (load) {
    const mod = await load();
    for (const entry of mod.sections || []) mountSection(app, entry, ctx);
    mod.mount?.(app, ctx);
  } else {
    console.warn(`No page module for data-page="${page}"`);
  }

  const footer = shell['./sections/footer/section.js'];
  if (footer) mountSection(document.getElementById('footer-root'), footer, ctx);
  initReveals(document);
  preloadNear(document);
  settle();
}

// app:ready tells the collection entry (src/entry-collection.js) that every listener is mounted, so it can replay a tap
// it caught before the app ran. Fired even if a section failed, so a caught tap is never left dead.
boot().catch((err) => console.error('[boot]', err)).finally(() => {
  window.__appReady = true;
  window.dispatchEvent(new Event('app:ready'));
});
