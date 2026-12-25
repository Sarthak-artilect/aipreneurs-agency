// Build-time render of a page (run in Node by the aip-prerender plugin in vite.config.js, never shipped).
// Uses the same render() functions as the browser, so the HTML and the hydrated page are one markup.
import * as header from './sections/header/section.js';
import * as footer from './sections/footer/section.js';
import { headFor } from './lib/seo.js';
import { gsap } from './lib/motion.js';

const pages = import.meta.glob('./pages/*.js');

export async function renderPage(page) {
  const load = pages[`./pages/${page}.js`];
  const mod = load ? await load() : {};
  const ctx = { page };
  const one = (entry) => { const m = entry.section || entry; return m.render({ ...ctx, ...(entry.data || {}) }).trim(); };
  gsap.ticker.sleep(); // GSAP's ticker would keep Node alive after the build
  return {
    head: headFor(page),
    preloader: mod.preloader ? one(mod.preloader) : '',
    header: one(header),
    app: (mod.sections || []).map(one).join('\n'),
    footer: one(footer),
  };
}
