// Entry point. Routes by <body data-page> (a key of client.json "pages"), renders the shared shell
// (header, footer, the waitlist sheet and the phone sticky bar) and mounts each page's sections in order.
// Prerendered sections (vite.config.js `preview-prerender`, marked [data-ssr]) are hydrated: mount() runs on the
// markup already in the HTML. Page modules load eagerly so all section CSS ships in the head <link> (no FOUC on the
// prerendered hero).
// Global styles are imported by src/boot.js (the entry) so they precede section CSS.
import { initReveals, settle } from './lib/motion.js';
import { initUnbuiltLinks } from './lib/ui.js';
import { initTrack } from './lib/track.js';

const pages = import.meta.glob('./pages/*.js', { eager: true });
const shell = import.meta.glob('./sections/{header,footer,join-sheet,sticky-join}/section.js', { eager: true });
import.meta.glob('./sections/{header,footer,join-sheet,sticky-join}/section.css', { eager: true });

/** Render a section into a slot (or adopt its prerendered markup) and run its mount(). */
function mountSection(slot, entry, ctx) {
  const mod = entry.section || entry;
  const data = { ...ctx, ...(entry.data || {}) };
  let el = slot.querySelector(':scope > [data-ssr]:not([data-hydrated])');
  if (el) {
    el.dataset.hydrated = '1';
  } else {
    const tpl = document.createElement('template');
    tpl.innerHTML = mod.render(data).trim();
    el = tpl.content.firstElementChild;
    slot.append(tpl.content);
  }
  try { el && mod.mount?.(el, data); }
  catch (err) { console.error(`[section mount] ${mod.name || ''}`, err); }
  return el;
}

/** Lets the browser paint and handle input between section mounts (no long task at load). */
const yieldTask = () => new Promise((r) => (globalThis.scheduler?.yield ? globalThis.scheduler.yield().then(r) : setTimeout(r, 0)));

// 6b: the first screen hydrates at once (header, hero, the waitlist sheet the hero CTA opens, click tracking); every
// later section is prerendered markup already on the page, so it hydrates one per task after that.
async function boot() {
  const page = document.body.dataset.page;
  const ctx = { page };
  const header = shell['./sections/header/section.js'];
  if (header) mountSection(document.getElementById('header-root'), header, ctx);
  initUnbuiltLinks();
  initTrack();

  const app = document.getElementById('app');
  const mod = pages[`./pages/${page}.js`];
  const entries = mod?.sections || [];
  if (!mod) console.warn(`No page module for data-page="${page}"`);
  if (entries[0]) mountSection(app, entries[0], ctx);
  const sheet = shell['./sections/join-sheet/section.js'];
  if (sheet) mountSection(document.getElementById('sheet-root'), sheet, ctx);

  for (const entry of entries.slice(1)) { await yieldTask(); mountSection(app, entry, ctx); }
  mod?.mount?.(app, ctx);
  await yieldTask();
  const footer = shell['./sections/footer/section.js'];
  if (footer) mountSection(document.getElementById('footer-root'), footer, ctx);
  const bar = shell['./sections/sticky-join/section.js'];
  if (bar) mountSection(document.getElementById('sheet-root'), bar, ctx);
  initReveals(document);
  settle();
}

boot();
