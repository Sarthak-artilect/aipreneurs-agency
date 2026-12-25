// Build-time prerender entry, loaded in Node by the vite plugin in ../vite.config.js (ssrLoadModule).
// It renders every section of a page to HTML so the LCP element and all text exist without JS; main.js then only
// mount()s behaviour onto that markup. Nothing here may touch the DOM.
// files(): extra assets emitted next to the pages: the search index (fetched on the first search tap) and image-list.txt,
// the photos the browser builds at runtime (search thumbs), so scripts/images-plugin.mjs generates and keeps them.
import { setRoot } from './lib/data.js';
import { searchIndex, searchSold, searchThumbs } from './lib/catalog.js';
import { renderPage } from './lib/sections.js';

const pages = import.meta.glob('./pages/*.js', { eager: true });
const shell = import.meta.glob('./sections/{header,footer}/section.js', { eager: true });

/** @param {string} page key of client.json "pages"  @param {string} root the page's <html data-root> ("./", "../../") */
export function prerender(page, root = './') {
  setRoot(root); // img() and route() build paths for this page's depth
  return renderPage({
    page,
    pageModule: pages[`./pages/${page}.js`],
    header: shell['./sections/header/section.js'],
    footer: shell['./sections/footer/section.js'],
  });
}

export function files() {
  return {
    'search-index.json': JSON.stringify(searchIndex()),
    'search-sold.json': JSON.stringify(searchSold()),
    'image-list.txt': searchThumbs().join('\n'),
  };
}
