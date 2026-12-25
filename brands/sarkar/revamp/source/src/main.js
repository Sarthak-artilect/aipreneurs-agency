// Entry point. Routes by <body data-page> (a key of client.json "pages"), renders the shared shell
// (header + footer sections, once built) and mounts each page's sections in order.
// Page builders only edit src/pages/<page>.js and src/sections/.
import './styles/tokens.css';
import './styles/base.css';
import './styles/type.css';
import { initLenis, initReveals, settle, carryOnNavigate, disarm, isArmed } from './lib/motion.js';
import { initUnbuiltLinks, initPitchNotes } from './lib/ui.js';

const pages = import.meta.glob('./pages/*.js');
const shell = import.meta.glob('./sections/{header,footer}/section.js', { eager: true });
import.meta.glob('./sections/{header,footer}/section.css', { eager: true });

/** Render a section into a slot and run its mount(). Section entries: module, or { section, data }. */
function mountSection(slot, entry, ctx) {
  const mod = entry.section || entry;
  const data = { ...ctx, ...(entry.data || {}) };
  // Prerendered at build time (vite.config.js <!--ssr:--> marker): adopt the server HTML, don't render twice.
  const pre = mod.ssrId && slot.querySelector(`[data-ssr="${mod.ssrId}"]`);
  let els;
  if (pre) els = [pre];
  else {
    const tpl = document.createElement('template');
    tpl.innerHTML = mod.render(data).trim();
    els = [...tpl.content.children];
    slot.append(tpl.content);
  }
  try { els[0] && mod.mount?.(els[0], data); }
  catch (err) {
    console.error(`[section mount] ${mod.name || ''}`, err);
    if (isArmed()) disarm(); // an armed hero that fails to start falls back to its static end state (§4.1)
  }
  return els[0];
}

/** Dynamic page-module import with one retry; resolves to null if both attempts fail. */
async function loadPage(load) {
  try { return await load(); }
  catch (err) {
    console.warn('[page import] retrying', err);
    try { return await load(); }
    catch (err2) { console.error('[page import] failed', err2); return null; }
  }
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
    const mod = await loadPage(load);
    if (mod) {
      for (const entry of mod.sections || []) mountSection(app, entry, ctx);
      mod.mount?.(app, ctx);
    } else {
      // Second failure (network blip, stale chunk): a plain way on instead of a blank page.
      const p = document.createElement('p');
      p.className = 'page-fallback container';
      const a = document.createElement('a');
      a.href = `${document.documentElement.dataset.root || './'}collections/shop-all/`;
      a.textContent = 'Shop All';
      p.style.paddingBlock = 'var(--s-9)';
      p.append(a);
      app.append(p);
    }
  } else {
    console.warn(`No page module for data-page="${page}"`);
  }

  const footer = shell['./sections/footer/section.js'];
  if (footer) mountSection(document.getElementById('footer-root'), footer, ctx);
  initPitchNotes();
  initReveals(document);
  carryOnNavigate(document);
  settle();
}

boot();
