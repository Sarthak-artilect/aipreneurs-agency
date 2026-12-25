// Platform port: custom rich-text panel (strike list). Shopify-style: sections/strike-list.liquid.
// What's not inside (DESIGN-DIRECTION §5 product row 6, §4.4 Strike-out). The products.json highlight, verbatim, split
// into its four items; a 2 px ink rule draws through each (decorative ::after, so not <del>). Beside it: the full scoop
// from the product photos (products/whey-protein-2-9, V2 crop; the baked-text infographic -4 is retired).
// V2: a quiet strip (≤ 400 px on desktop: head | list | scoop in one row) that links the idea to home chapter 02.
import { wheyInside } from '../../lib/brand.js';
import { escapeHtml } from '../../lib/data.js';
import { frame } from '../../lib/chapter.js';
import { pdpHead, titleLines } from '../../lib/pdp-ui.js';

export function render() {
  return `
<section class="psec psec--quiet chnot pnot" id="not-inside" aria-labelledby="not-h">
  <div class="container pnot__grid">
    <div class="pnot__head">
      ${pdpHead('not-h', 'Left out', titleLines("What's not inside"))}
      <p class="chnot__src t-mono">“${escapeHtml(wheyInside.notInside)}”</p>
    </div>
    <div class="pnot__main">
      <ul class="chnot__list" role="list" data-reveal-group="160" style="--chars-max:${Math.max(...wheyInside.notItems.map((t) => t.length))}">
        ${wheyInside.notItems.map((t) => `<li class="chnot__item" style="--chars:${t.length}"><span class="strike" data-reveal>${escapeHtml(t)}</span></li>`).join('')}
      </ul>
    </div>
    ${frame('whey-protein-2-9-scoop', [480, 640], { w: 640, h: 896, alt: 'A full scoop of the cocoa whey protein concentrate powder, from the product photos', sizes: '(max-width: 767px) 92vw, 34vw', frameCls: 'pnot__img' })}
  </div>
</section>`;
}
