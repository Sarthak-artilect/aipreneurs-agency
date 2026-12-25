// Build-time prerender entry, loaded in Node by the vite plugin in ../vite.config.js (ssrLoadModule).
// It renders every section of a page to HTML so the LCP element and all text exist without JS; main.js then only
// mount()s behaviour onto that markup. Nothing here may touch the DOM.
import { setRoot } from './lib/data.js';
import { renderPage } from './lib/sections.js';
import { HEAD_SCRIPT } from './lib/world.js';

const pages = import.meta.glob('./pages/*.js', { eager: true });
const shell = import.meta.glob('./sections/{header,footer}/section.js', { eager: true });

/** @param {string} page key of client.json "pages"  @param {string} root the page's <html data-root> ("./", "../../") */
export function prerender(page, root = './') {
  setRoot(root); // img() and route() build paths for this page's depth
  const out = renderPage({
    page,
    pageModule: pages[`./pages/${page}.js`],
    header: shell['./sections/header/section.js'],
    footer: shell['./sections/footer/section.js'],
  });
  out.headScript = HEAD_SCRIPT;
  return out;
}
