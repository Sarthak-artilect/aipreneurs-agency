// collection page (shop-all): sections in order (DESIGN-DIRECTION §5 Collection), mirroring a Shopify template JSON
// (templates/collection.json). #1 service-bar + header and #10 footer mount from main.js. No persona photos here:
// the board is the shopper's. board-header is prerendered into collections/shop-all/index.html (LCP = H1 + count).
import * as boardHeader from '../sections/board-header/section.js';
import * as filterBar from '../sections/filter-bar/section.js';
import * as theFour from '../sections/the-four-grid/section.js';
import * as makeAMove from '../sections/make-a-move/section.js';
import * as theMoves from '../sections/the-moves-grid/section.js';
import * as fullBoard from '../sections/full-board-grid/section.js';
import * as returnsNote from '../sections/returns-note/section.js';
import * as copy from '../sections/collection-copy/section.js';
import { preloadNear } from '../lib/motion.js';
import { addToBag } from '../lib/ui.js';

// Sell-plan pass: the first parfum card is on the first phone screen. Header strip, sticky filters, The Four, refunds,
// The Moves, The Full Board, then Make a Move (opens on The King's Move), then the collapsed copy.
export const sections = [
  boardHeader, // 2  compact header strip (prerendered)
  filterBar,   // 3  sticky filter chips
  theFour,     // 4  the four parfums
  returnsNote, // 8  refunds & claims
  theMoves,    // 6  the five duos
  fullBoard,   // 7  Legacy Set + gift sets
  makeAMove,   // 5  Make a Move ★ (below the shelf)
  copy,        // 9  collection copy (collapsed)
];

/** Page wiring: the shelf (filter bar → full board) shares one wrapper so the sticky bar ends with the products;
 *  one delegated Add to Cart (preview bag); early loading of lazy images. */
export function mount(app) {
  const bar = app.querySelector('.fbar');
  const last = app.querySelector('#the-full-board');
  // The shelf wrapper is prerendered around the filter bar and The Four (moving an LCP picture in the DOM would
  // repaint it late); the sections drawn by JS are appended after it and pulled in here.
  let shelf = app.querySelector('.shelf');
  if (!shelf && bar) {
    shelf = document.createElement('div');
    shelf.className = 'shelf';
    bar.before(shelf);
    shelf.append(bar);
  }
  if (shelf && last) {
    let n = shelf.nextElementSibling;
    while (n) { const next = n.nextElementSibling; shelf.append(n); if (n === last) break; n = next; }
  }
  app.addEventListener('click', (e) => {
    const b = e.target.closest('[data-atc]');
    if (b) addToBag(b.dataset.atc);
  });
  preloadNear(app);
  // Deep links to a part of the board (#the-moves …) land clear of the sticky header and bar.
  const move = new URL(location.href).searchParams.get('move');
  const t = move ? document.getElementById('make-a-move') : location.hash && document.querySelector(location.hash);
  if (t) requestAnimationFrame(() => t.scrollIntoView());
}
