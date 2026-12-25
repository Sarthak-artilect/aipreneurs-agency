// product page (Orion): sections in order (DESIGN-DIRECTION §5 Product), mirroring a Shopify template JSON
// (templates/product.json). #1 service-bar + header and #10 footer mount from main.js. pdp-main is prerendered into
// products/orion/index.html (LCP = title + orion-1.webp; landing partner of The Piece Travels, §4.6).
import * as pdpMain from '../sections/pdp-main/section.js';
import * as rankByRank from '../sections/rank-by-rank/section.js';
import * as specSquares from '../sections/spec-squares/section.js';
import * as pdpDetails from '../sections/pdp-details/section.js';
import * as layerWith from '../sections/layer-with/section.js';
import * as pdpReviews from '../sections/pdp-reviews/section.js';
import * as fullBoard from '../sections/full-board/section.js';
import * as stickyBar from '../sections/sticky-move-bar/section.js';
import { preloadNear, setPiece } from '../lib/motion.js';
import { addToBag } from '../lib/ui.js';

const piece = 'orion';

export const sections = [
  pdpMain,                                                              // 2 gallery + buy box (prerendered)
  { section: rankByRank, data: { piece } },                             // 3 Rank by Rank ★
  specSquares,                                                          // 4 spec squares
  pdpDetails,                                                           // 5 details (accordions)
  { section: layerWith, data: { piece } },                              // 6 Layer Orion with
  { section: pdpReviews, data: { piece } },                             // 7 reviews
  { section: fullBoard, data: { label: 'Not sure yet? Try all four' } }, // 8 The Legacy Set
  { section: stickyBar, data: { piece } },                              // 9 sticky move bar (phones)
];

/** Page wiring: the accent is Orion's on this page; one delegated Add to Cart (preview bag); early lazy loading. */
export function mount(app) {
  setPiece(piece);
  app.addEventListener('click', (e) => {
    const b = e.target.closest('[data-atc]');
    if (b) addToBag(b.dataset.atc);
  });
  preloadNear(app);
}
