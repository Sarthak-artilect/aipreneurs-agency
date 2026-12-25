// Entry point. The sections are prerendered into index.html at build time (src/prerender.js), so this file adopts those
// nodes and runs each section's mount(). Page builders only edit src/pages/<page>.js and src/sections/.
import './styles/tokens.css';
import './styles/base.css';
import { initLenis, initReveals, settle } from './lib/motion.js';

const shell = import.meta.glob('./sections/{header,footer}/section.js', { eager: true });
const pages = import.meta.glob('./pages/*.js', { eager: true }); // eager, so section CSS is in the first paint

const mountOne = (mod, el, data) => {
  try { el && mod.mount?.(el, data); } catch (err) { console.error('[section mount]', err); }
};

function boot() {
  const page = document.body.dataset.page;
  const ctx = { page };
  mountOne(shell['./sections/header/section.js'], document.querySelector('#header-root > *'), ctx);
  initLenis();
  const app = document.getElementById('app');
  const mod = pages[`./pages/${page}.js`];
  [...app.children].forEach((el, i) => {
    const entry = mod.sections[i];
    if (entry) mountOne(entry.section || entry, el, { ...ctx, ...(entry.data || {}) });
  });
  mod.mount?.(app, ctx);
  mountOne(shell['./sections/footer/section.js'], document.querySelector('#footer-root > *'), ctx);
  initReveals(document);
  settle();
}

boot();
