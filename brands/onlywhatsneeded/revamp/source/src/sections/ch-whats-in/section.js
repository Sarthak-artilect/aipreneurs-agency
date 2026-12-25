// Platform port: MEDIA_SLIDER / CALL_TO_ACTION → custom rich-text label panel. Shopify-style: sections/label-panel.liquid.
// Chapter 01 What's in (DESIGN-DIRECTION §5 home row 5; V2: the Unfold's landed label panels, white boxes with 2 px
// rules, the percentages at display size; W3 r1: the 02–05 mini-grid is gone, the docked index carries those links). Headline lines read from brand/home-image-16.webp; the ingredient
// rows verbatim from content/product__whey-protein-2.md; the printed percentages (93.0 / 6.8 / 0.2 %) are image-only, so
// they are live text with a footnote mark (Sources block at the page foot) and never animate (§3.1 Facts). Image: the four
// powders from products/whey-protein-2-6 (V2 crop, headings cut away; the captioned pie is retired).
import { wheyInside } from '../../lib/brand.js';
import { escapeHtml } from '../../lib/data.js';
import { chapterHead, srcNote, srcMark, frame } from '../../lib/chapter.js';


export function render() {
  const { rows } = wheyInside;
  return `
<section class="chap chin" id="ch-01" aria-labelledby="ch-01-h">
  <div class="container">
    ${chapterHead(0, ['Minimal', 'ingredients in.'], { sub: 'Everything else left out. The full label sits on the front of pack.', source: 'image: brand/home-image-16.webp' })}
    ${srcNote('image: brand/home-image-16.webp')}
    <div class="chin__grid">
      ${frame('whey-protein-2-6-powders', [480, 828, 1600], { w: 1600, h: 600, alt: 'The four powders inside the cocoa whey: whey protein concentrate, cocoa powder, lecithin and stevia, from the pack photo', sizes: '(max-width: 767px) 92vw, 40vw', frameCls: 'chin__img' })}
      <div class="chin__panel">
        <p class="chin__for t-eyebrow">24g Whey Protein Concentrate · Cocoa</p>
        <div class="chin__bar" aria-hidden="true">${rows.map((r) => `<i style="--v:${parseFloat(r.pct)}"></i>`).join('')}</div>
        <ol class="chin__rows" role="list" data-reveal-group="140">
          ${rows.map((r) => `<li class="chin__row" data-reveal>
            <span class="chin__pct t-num">${escapeHtml(r.pct)}${srcMark(wheyInside.pctSource)}</span>
            <span class="chin__name">${escapeHtml(r.name)}</span>
            <span class="chin__notes">${r.notes.map((n) => `<span>${escapeHtml(n)}</span>`).join('')}</span>
          </li>`).join('')}
        </ol>
        ${srcNote(wheyInside.pctSource)}
      </div>
    </div>
  </div>
</section>`;
}
