// Shared boot. Each page has an entry (entry-<page>.js) that imports its page module and calls boot(page).
// Sections are prerendered into the HTML at build time (vite.config.js aip-prerender); boot() then mounts motion onto
// that markup in order. If a slot is empty (no prerender), it renders the section first, as before.
// Page builders only edit src/pages/<page>.js and src/sections/.
import './styles/tokens.css';
import './styles/base.css';
import './styles/type.css';
// Shell CSS after the base styles (an eager import.meta.glob would be hoisted above them and lose the cascade).
import './sections/header/section.css';
import './sections/footer/section.css';
import { initLenis, initReveals, settle, isDesktop, prefersReduced, afterLoad } from './lib/motion.js';
import { watchSchemes } from './lib/scheme.js';
import { initUnbuiltLinks } from './lib/ui.js';

const shell = import.meta.glob('./sections/{header,footer}/section.js', { eager: true });

/** Mount a section: use the prerendered element if there is one, else render it into the slot. */
function mountSection(slot, entry, ctx, existing = null) {
  const mod = entry.section || entry;
  const data = { ...ctx, ...(entry.data || {}) };
  let el = existing;
  if (!el) {
    const tpl = document.createElement('template');
    tpl.innerHTML = mod.render(data).trim();
    el = tpl.content.firstElementChild;
    slot.append(tpl.content);
  }
  try { el && mod.mount?.(el, data); }
  catch (err) { console.error(`[section mount] ${mod.name || ''}`, err); }
  return el;
}

export async function boot(mod = {}) {
  const page = document.body.dataset.page;
  const ctx = { page };
  // Preloader first: it owns the first paint (home only).
  if (mod.preloader) {
    const pre = document.querySelector('[data-section="preloader"]');
    if (pre) mountSection(document.body, mod.preloader, ctx, pre);
  }
  const headerRoot = document.getElementById('header-root');
  const header = shell['./sections/header/section.js'];
  if (header) mountSection(headerRoot, header, ctx, headerRoot.firstElementChild);
  initUnbuiltLinks();
  initLenis();

  const app = document.getElementById('app');
  const pre = [...app.children];
  const prerendered = pre.length >= (mod.sections || []).length && pre.length > 0;
  (mod.sections || []).forEach((entry, i) => mountSection(app, entry, ctx, prerendered ? pre[i] : null));
  mod.mount?.(app, ctx);

  const footerRoot = document.getElementById('footer-root');
  const footer = shell['./sections/footer/section.js'];
  if (footer) mountSection(footerRoot, footer, ctx, footerRoot.firstElementChild);
  initReveals(document);
  watchSchemes(app);
  settle();

  // Scroll cursor (§4.3): desktop only, lazy chunk, only when the page has cursor zones.
  if (isDesktop() && !prefersReduced() && document.querySelector('[data-cursor]')) {
    afterLoad(async () => {
      const [{ cursorLabels }] = await Promise.all([import('./lib/cursor.js'), import('./styles/cursor.css')]);
      cursorLabels(document);
    });
  }
}

