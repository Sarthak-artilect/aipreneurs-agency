// home page: sections in order (DESIGN-DIRECTION §5 Home). Each entry is a section module or { section, data },
// mirroring a Shopify template JSON (templates/index.json). #1 service-bar + #2 header and #12 footer mount from main.js.
import * as hero from '../sections/hero-one-and-only/section.js';
import * as fullBoard from '../sections/full-board/section.js';
import * as chapter from '../sections/piece-chapter/section.js';
import * as moves from '../sections/make-a-move-teaser/section.js';
import * as finder from '../sections/piece-finder/section.js';
import * as identity from '../sections/identity/section.js';
import * as reviews from '../sections/review-board/section.js';
import * as gifts from '../sections/gift-strip/section.js';
import * as promise from '../sections/promise-band/section.js';
import { PIECE_ORDER } from '../lib/pieces.js';
import { preloadNear } from '../lib/motion.js';
import { addToBag } from '../lib/ui.js';

export const sections = [
  hero,                                                        // 3  The One & Only (prerendered finished state; a tap plays it)
  fullBoard,                                                   // 4  The Legacy Set
  finder,                                                      // 7  Which piece are you?
  moves,                                                       // 6  the five moves
  ...PIECE_ORDER.map((piece) => ({ section: chapter, data: { piece } })), // 5  Four Pieces
  reviews,                                                     // 9  review board
  gifts,                                                       // 10 gift strip
  identity,                                                    // 8  THE IDENTITY
  promise,                                                     // 11 promise band
];

/** Page-level wiring: one delegated Add to Cart (preview bag) and early loading of lazy images. */
export function mount(app) {
  app.addEventListener('click', (e) => {
    const b = e.target.closest('[data-atc]');
    if (b) addToBag(b.dataset.atc);
  });
  preloadNear(app);
}
