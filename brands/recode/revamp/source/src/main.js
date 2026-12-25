// Entry point. Routes by <body data-page> (a key of client.json "pages"), renders the shared shell
// (header + footer sections) and mounts each page's sections in order.
// Page builders only edit src/pages/<page>.js and src/sections/.
// Load order (DESIGN-DIRECTION §3): this file ships no GSAP. A page module that needs GSAP (home) exports
// `export const gsap = true`; main then loads lib/motion.js (GSAP + ScrollTrigger, Lenis on desktop) for it.
import './styles/tokens.css';
import './styles/type.css';
import './styles/base.css';
import { initReveals, preloadNear } from './lib/motion-lite.js';
import { initUnbuiltLinks, initAddButtons } from './lib/ui.js';
import { initTrack } from './lib/track.js';

const pages = import.meta.glob('./pages/*.js');
const shell = import.meta.glob('./sections/{header,footer}/section.js', { eager: true });
import.meta.glob('./sections/{header,footer}/section.css', { eager: true });

/** Render a section into a slot and run its mount(). Section entries: module, or { section, data }. */
function mountSection(slot, entry, ctx) {
  const mod = entry.section || entry;
  const data = { ...ctx, ...(entry.data || {}) };
  // Prerendered at build time (vite.config.js ssrSections, `<!--ssr:name-->` in the page HTML): adopt, don't re-render.
  const pre = mod.ssr && slot.querySelector(`:scope > [data-ssr="${mod.ssr}"]`);
  if (pre) {
    slot.append(pre); // keeps document order when later sections append
    try { mod.mount?.(pre, data); } catch (err) { console.error(`[section mount] ${mod.ssr}`, err); }
    return pre;
  }
  const tpl = document.createElement('template');
  tpl.innerHTML = mod.render(data).trim();
  const els = [...tpl.content.children];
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

  const app = document.getElementById('app');
  const load = pages[`./pages/${page}.js`];
  let mod = null;
  if (load) {
    mod = await load();
    const motion = mod.gsap ? await import('./lib/motion.js') : null;
    for (const entry of mod.sections || []) mountSection(app, entry, ctx);
    mod.mount?.(app, ctx);
    if (motion) { motion.initLenis(); motion.settle(); }
  } else {
    console.warn(`No page module for data-page="${page}"`);
  }

  const footer = shell['./sections/footer/section.js'];
  if (footer) mountSection(document.getElementById('footer-root'), footer, ctx);
  initReveals(document);
  preloadNear(document);
}

boot();
