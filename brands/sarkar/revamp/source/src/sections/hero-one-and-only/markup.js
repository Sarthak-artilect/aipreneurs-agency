// Shopify port: sections/hero-one-and-only.liquid (heading + eyebrow settings; 4 blocks, each = product picker +
// persona image + bottle-box settings bx/by/bw/bh; sign-off text). This file is the server-rendered END STATE
// (DESIGN-DIRECTION §4.1 "Structure (end state first)"): it is prerendered into index.html at build time
// (vite.config.js) and has no browser-only imports. section.js adds the animated layers on top.
//
// Facts: eyebrow "SARKAR parfums · by Bhuvan Bam" (category noun in live text; byline from content/collections__shop-all.md); H1 "Power isn't inherited. It’s built." (content/home.md, owner decision 1, client to confirm);
// landing line "The One & Only." + "- BHUVAN BAM" (content/pages__know-sarkar.md, THE IDENTITY sign-off);
// triplets, occasions, review lines: lib/pieces.js; prices: products.json via priceBlock() (live mirror, §5 table).
// Persona photos {piece}-3.webp: Bhuvan Bam, cropped only. Client to confirm the use of his likeness.
import { brand } from '../../lib/brand.js';
import { escapeHtml, img, linkAttrs, priceBlock } from '../../lib/data.js';
import { PIECES, PIECE_ORDER, reviewLine } from '../../lib/pieces.js';
import boxes from '../../lib/persona-boxes.json';

export const ssrId = 'hero-one-and-only';
/** Board squares: a 2 × 2 board at every width (a1 · b1 top row, a2 · b2 bottom row). */
export const SQUARES = { phone: ['a1', 'b1', 'a2', 'b2'], desktop: ['a1', 'b1', 'a2', 'b2'] };

/** Persona data for the animated frames (section.js) and the static strip. */
export const persona = (key) => {
  const b = boxes[key];
  return {
    alt: PIECES[key].persona.alt,
    s780: img(`personas/${key}-3-780.webp`), lg: img(`personas/${key}-3-lg.webp`), s480: img(`personas/${key}-3-480.webp`),
    lgWidth: b.lg, box: b,
  };
};

const tileAlt = (p) => `${p.title} bottle, shaped like a chess king`;

function tile(key, i) {
  const p = PIECES[key];
  return `<li class="tile" data-piece="${key}" data-square="${i === 1 || i === 2 ? 'stone' : 'light'}">
    <span class="tile__bg" aria-hidden="true"></span>
    <a class="tile__link" ${linkAttrs(`/products/${p.handle}`)} data-carry>
      <span class="tile__piece piece"><img class="tile__img" data-carry-img src="${p.cutout.src}" width="288" height="736" alt="${escapeHtml(tileAlt(p))}" decoding="async"></span>
      <span class="tile__name" data-rise><span class="tile__nm">${escapeHtml(p.name)}</span> <span class="tile__ml">100ml</span></span>
    </a>
    <p class="tile__trip" data-rise aria-hidden="true">${p.triplet.join(' ')}</p>
    <p class="review-line tile__rev" data-rise>${reviewLine(p)}</p>
    <div class="tile__price" data-rise>${priceBlock(p.product)}</div>
    <button class="btn btn--piece tile__atc" type="button" data-rise data-atc="${escapeHtml(p.title)}">Add to Cart<span class="visually-hidden">: ${escapeHtml(p.title)}</span></button>
  </li>`;
}

export function render() {
  const sign = brand.identity.signature;
  return `<section class="hero-oo" data-ssr="${ssrId}" data-square="light" aria-labelledby="oo-title">
  <div class="oo-stage">
    <header class="oo-head">
      <p class="oo-eyebrow t-eyebrow"><span>SARKAR parfums</span><span>by Bhuvan Bam</span></p>
      <h1 class="oo-h1" id="oo-title">${escapeHtml(brand.lines.built)}</h1>
    </header>
    <div class="oo-four">
      <h2 class="visually-hidden" id="the-four-title">The Four</h2>
      <button class="oo-cue" type="button" data-track="hero_play"><span class="oo-cue__face" aria-hidden="true"><img src="${persona('throne').s480}" width="480" height="600" alt="" decoding="async"></span><span class="oo-cue__tx"><span aria-hidden="true">▶</span> The One &amp; Only · Tap to play</span></button>
      <ul class="the-four" id="the-four" role="list" aria-labelledby="the-four-title" tabindex="-1">${PIECE_ORDER.map(tile).join('')}</ul>
    </div>
    <div class="oo-end">
      <p class="oo-line"><span class="oo-line__words">The One &amp; <span class="oo-line__last">Only.</span></span> <span class="oo-line__sig">${escapeHtml(sign)}</span></p>
    </div>
  </div>
</section>`;
}
