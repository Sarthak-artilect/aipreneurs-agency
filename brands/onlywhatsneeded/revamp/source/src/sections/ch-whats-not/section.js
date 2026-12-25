// Platform port: MEDIA_SLIDER → custom rich-text panel. Shopify-style: sections/strike-list.liquid (text blocks).
// Chapter 02 What's not (DESIGN-DIRECTION §5 home row 6, §4.4 Strike-out). The products.json highlight for the 1 kg cocoa
// whey, verbatim as the caption, split into its four items; a 2 px ink rule draws through each line in turn. The rule is
// decorative (CSS ::after), so the list is not <del>; it sits under a "What's not inside" heading.
import { wheyInside } from '../../lib/brand.js';
import { escapeHtml } from '../../lib/data.js';
import { chapterHead } from '../../lib/chapter.js';

export function render() {
  return `
<section class="chap chnot" id="ch-02" aria-labelledby="ch-02-h">
  <div class="container">
    ${chapterHead(1, ["What's", 'not inside.'])}
    <p class="chnot__src t-mono">“${escapeHtml(wheyInside.notInside)}” <span class="chnot__who">24g Whey Protein Concentrate | 1Kg Pack | Cocoa</span></p>
    <ul class="chnot__list" role="list" data-reveal-group="160">
      ${wheyInside.notItems.map((t) => `<li class="chnot__item" style="--chars:${t.length}"><span class="strike" data-reveal>${escapeHtml(t)}</span></li>`).join('')}
    </ul>
  </div>
</section>`;
}
