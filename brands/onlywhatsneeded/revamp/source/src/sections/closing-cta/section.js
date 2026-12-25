// Platform port: BANNER (pages.json banner title). Shopify-style: sections/closing-cta.liquid (heading, 2 buttons, image).
// Closing CTA (DESIGN-DIRECTION §5 home row 13, audit H-13): "Ready to try the protein that has Only What's Needed?"
// verbatim from source/pages.json; Order Now → the 1 kg cocoa whey PDP, Shop all → the collection.
import { brand } from '../../lib/brand.js';
import { cutout, linkAttrs } from '../../lib/data.js';
import { lines } from '../../lib/chapter.js';

export function render() {
  // The 1 kg cocoa whey pouch at up to 520 px: the hero cut-out set (480/828/1200 w; the 320 w grid cut-out would blur).
  const c = cutout('hero');
  return `
<section class="closing section" data-pack="whey" aria-labelledby="closing-h">
  <div class="container closing__grid">
    <div>
      <h2 class="closing__h t-display" id="closing-h" data-reveal="widen">${lines(['Ready to try', 'the protein', "that has Only", "What's Needed?"])}</h2>
      <div class="btn-row">
        <a class="btn btn--solid" ${linkAttrs('/product/whey-protein-2')}>Order Now</a>
        <a class="btn btn--ghost" ${linkAttrs('/shop/all')}>Shop all</a>
      </div>
    </div>
    <img class="closing__img" src="${c.src}" srcset="${c.srcset}" sizes="(max-width: 767px) 60vw, 520px" width="${c.width}" height="${c.height}" alt="" loading="lazy" decoding="async">
  </div>
</section>`;
}
