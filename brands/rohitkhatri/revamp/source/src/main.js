// Entry point. Routes by <body data-page> (a key of client.json "pages"), renders the shared shell
// (header + footer sections, once built) and mounts each page's sections in order.
// Page builders only edit src/pages/<page>.js and src/sections/.
import './styles/tokens.css';
import './styles/base.css';
import './styles/rig.css';
import { initLenis, initReveals, settle } from './lib/motion.js';
import { initUnbuiltLinks } from './lib/ui.js';

const pages = import.meta.glob('./pages/*.js');
const shell = import.meta.glob('./sections/{header,footer}/section.js', { eager: true });
import.meta.glob('./sections/{header,footer}/section.css', { eager: true });
// Prerendered sections (static in the page HTML, see vite.config.js) need their CSS in the first stylesheet, not
// in the lazily loaded page chunk, or the static markup paints unstyled first.
import.meta.glob('./sections/hero-inking/section.css', { eager: true });

/**
 * Render a section into a slot and run its mount(). Section entries: module, or { section, data }.
 * If the page HTML already holds the section (build-time prerender, `data-prerendered="<id>"`, see vite.config.js),
 * it is hydrated in place: no second render, so the LCP element painted from HTML stays the same node.
 * `after` keeps page order when prerendered sections sit between client-rendered ones.
 */
function mountSection(slot, entry, ctx, after = undefined) {
  const mod = entry.section || entry;
  const data = { ...ctx, ...(entry.data || {}) };
  let el = mod.id ? slot.querySelector(`:scope > [data-prerendered="${mod.id}"]`) : null;
  if (!el) {
    const tpl = document.createElement('template');
    tpl.innerHTML = mod.render(data).trim();
    el = tpl.content.firstElementChild;
    if (after === undefined) slot.append(tpl.content);
    else slot.insertBefore(tpl.content, after ? after.nextSibling : slot.firstChild);
  }
  try { el && mod.mount?.(el, data); }
  catch (err) { console.error(`[section mount] ${mod.id || mod.name || ''}`, err); }
  return el;
}

async function boot() {
  const page = document.body.dataset.page;
  const ctx = { page };
  const header = shell['./sections/header/section.js'];
  if (header) mountSection(document.getElementById('header-root'), header, ctx);
  initUnbuiltLinks();
  initLenis();

  const app = document.getElementById('app');
  const load = pages[`./pages/${page}.js`];
  if (load) {
    const mod = await load();
    let last = null;
    for (const entry of mod.sections || []) last = mountSection(app, entry, ctx, last) || last;
    mod.mount?.(app, ctx);
  } else {
    console.warn(`No page module for data-page="${page}"`);
  }

  const footer = shell['./sections/footer/section.js'];
  if (footer) mountSection(document.getElementById('footer-root'), footer, ctx);
  initReveals(document);
  settle();
}

boot();
