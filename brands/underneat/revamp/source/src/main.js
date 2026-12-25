// Entry point. Routes by <body data-page> (a key of client.json "pages"), renders the shared shell
// (header + footer sections, once built) and mounts each page's sections in order.
// Page builders only edit src/pages/<page>.js and src/sections/.
import './styles/tokens.css';
import './styles/base.css';
import './styles/type.css';
import './styles/components.css';
import { initLenis, initReveals, meterFill, settle } from './lib/motion.js';
import { setScheme } from './lib/scheme.js';
import { initUnbuiltLinks } from './lib/ui.js';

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
  slot.append(tpl.content);
  try { els[0] && mod.mount?.(els[0], data); }
  catch (err) { console.error(`[section mount] ${mod.name || ''}`, err); }
  return els[0];
}

async function boot() {
  const page = document.body.dataset.page;
  const ctx = { page };
  setScheme(document.documentElement.dataset.scheme || 'day'); // Nine to Nine: every page opens in the day scheme
  const header = shell['./sections/header/section.js'];
  if (header) mountSection(document.getElementById('header-root'), header, ctx);
  initUnbuiltLinks();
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
  meterFill(document);
  settle();
}

boot();
