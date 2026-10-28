// Entry point. Routes by <body data-page> (a key of client.json "pages"), renders the shared shell
// (header + footer sections, once built) and mounts each page's sections in order.
// Page builders only edit src/pages/<page>.js and src/sections/.
import './styles/tokens.css';
import './styles/base.css';
import './styles/type.css';
import './styles/lanes.css';
import { initLenis, initReveals, settle } from './lib/motion.js';
import { initUnbuiltLinks } from './lib/ui.js';
import { initTracking } from './lib/track.js';
import { initForms } from './lib/forms.js';
import { watchPrimaryCtas } from './lib/cta-handover.js';
import { bindAllPicksCtas } from './lib/plan-picks.js';

// Tell the index.html load check that the module ran (otherwise it drops html.js and the static poster shows).
document.documentElement.classList.add('booted');

const pages = import.meta.glob('./pages/*.js');
const shell = import.meta.glob('./sections/{header,footer}/section.js', { eager: true });
// Every section's CSS ships in the entry stylesheet (render-blocking but small), so the prerendered hero and
// Three Lanes poster are styled at first paint instead of after the page chunk loads.
import.meta.glob('./sections/*/section.css', { eager: true });

/** Render a section into a slot and run its mount(). Section entries: module, or { section, data }.
 *  A module with `prerendered` (a selector) is already in the page HTML (vite.config.js): it is only mounted. */
function mountSection(slot, entry, ctx) {
  const mod = entry.section || entry;
  const data = { ...ctx, ...(entry.data || {}) };
  if (mod.prerendered) {
    const el = slot.querySelector(mod.prerendered);
    try { el && mod.mount?.(el, data); }
    catch (err) {
      // a prerendered section's motion layout depends on its mount: fall back to the complete static poster
      console.error(`[section mount] ${mod.prerendered}`, err);
      document.documentElement.classList.remove('js');
    }
    return el;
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
  initTracking();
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
  initForms(document);
  bindAllPicksCtas(document); // "add to your plan" picks reach every primary CTA (prefill C)
  watchPrimaryCtas(document);
  initReveals(document);
  settle();
}

boot().catch((err) => { console.error('[boot]', err); document.documentElement.classList.remove('js'); });
