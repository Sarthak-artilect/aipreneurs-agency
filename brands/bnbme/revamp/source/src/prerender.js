// Build-time prerender entry, loaded in Node by the vite plugin in ../vite.config.js (ssrLoadModule).
// It renders every section of a page to HTML so the LCP element, the H1, every price and the buy button exist without JS;
// main.js then only hydrates behaviour. Nothing here may touch the DOM.
// files(): extra assets emitted next to the pages: homes-index.json, the compact rows of all 109 homes that the search sheet
// and the collection's "show more" fetch on demand (so products.json never enters a page's JS). Page sections may add the
// photos they build at runtime through lib/catalog.js (image-list.txt) in the same way as the ExclusiveLane preview.
import { setRoot } from './lib/data.js';
import { homesIndex, dubaiIndex, dubaiHandles, runtimeImages } from './lib/catalog.js';
import { viewFiles } from './lib/views.js';
import { renderPage } from './lib/sections.js';
import { pageData } from './lib/page-data.js';

const pages = import.meta.glob('./pages/*.js', { eager: true });
const shell = import.meta.glob('./sections/{header,footer}/section.js', { eager: true });

/** @param {string} page key of client.json "pages"  @param {string} root the page's <html data-root> ("./", "../../")  @param {string} [handle] the home of an extra product page (<body data-handle>) */
export function prerender(page, root = './', handle) {
  setRoot(root); // img() and route() build paths for this page's depth
  return renderPage({
    page,
    data: pageData(page, handle),
    pageModule: pages[`./pages/${page}.js`],
    header: shell['./sections/header/section.js'],
    footer: shell['./sections/footer/section.js'],
  });
}

/** The home hero's other views (Palm Jumeirah, Dubai Marina, Business Bay) are put in the page by the browser when Where changes: make their files at build. */
function heroViewImages() {
  return pageData('home').home.views.slice(1).flatMap((v) => [
    ...['avif', 'webp'].flatMap((e) => [480, 960].map((w) => `${v.file}-c${w}.${e}`)),
    ...['avif', 'webp'].flatMap((e) => [720, 960, 1280].map((w) => `${v.file}-${w}.${e}`)),
  ]).join('\n');
}

export function files() {
  return {
    'homes-index.json': JSON.stringify(homesIndex()),
    'dubai-index.json': JSON.stringify(dubaiIndex()), // the collection: filters, sort, "show more" (73 rows)
    'image-list.txt': runtimeImages(dubaiHandles()) + '\n' + heroViewImages() + '\n' + viewFiles().join('\n'), // card photos the collection builds in the browser, and the hero's other views
  };
}
