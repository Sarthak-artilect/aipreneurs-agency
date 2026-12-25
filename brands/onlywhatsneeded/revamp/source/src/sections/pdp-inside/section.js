// Platform port: MEDIA_WITH_PILLS_SLIDER "What's in it" → custom label panel. Shopify-style: sections/pdp-ingredients.liquid.
// What's in it (DESIGN-DIRECTION §5 product row 5; audit P-4, P-11). Title verbatim (pages.json). Ingredient rows
// verbatim from content/product__whey-protein-2.md (lib/brand.js wheyInside); the printed percentages are image-only
// (footnote, never animated). The nutrition table (products/whey-protein-2-7.webp) and amino acid profile (-8) exist
// only as label images: shown as zoomable images, values NEVER transcribed. Nutrition per scoop as text, scoop size,
// servings and allergens: needs client input (footer needs list and ?sources only; no box above the footer). Image: the four powders from -6 (V2 crop; the captioned pie -5 is retired).
import { wheyInside } from '../../lib/brand.js';
import { escapeHtml, img } from '../../lib/data.js';
import { srcMark, pic, frame } from '../../lib/chapter.js';
import { titles } from '../../lib/pdp.js';
import { pdpHead, zoomPic, titleLines } from '../../lib/pdp-ui.js';
import { mountZoom } from '../../lib/lightbox.js';

const label = (n, alt, cap) => `<figure class="pin__label">
  ${zoomPic(pic(`whey-protein-2-${n}`, [480, 828, 1600], { w: 1600, h: 1600, alt, sizes: '(max-width: 767px) 92vw, 30vw' }), img(`whey-protein-2-${n}-1600.webp`), alt)}
  <figcaption class="t-mono">${escapeHtml(cap)}</figcaption>
</figure>`;

export function render() {
  const { rows } = wheyInside;
  return `
<section class="psec pin" id="inside" aria-labelledby="inside-h">
  <div class="container">
    ${pdpHead('inside-h', 'Ingredients', titleLines(titles.inside))}
    <div class="chin__grid pin__grid">
      <div class="pin__media">
        ${frame('whey-protein-2-6-powders', [480, 828, 1600], { w: 1600, h: 600, alt: 'The four powders inside: whey protein concentrate, cocoa powder, lecithin and stevia, from the pack photo', sizes: '(max-width: 767px) 92vw, 40vw', frameCls: 'chin__img' })}
      </div>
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
      </div>
    </div>
    <div class="pin__labels">
      <div class="pin__lhead">
        <h3 class="pin__h t-mono">From the label</h3>
        <p class="pin__note">The nutrition table and amino acid profile are printed on the pack. They are shown here as the brand's own label images; tap to zoom.</p>
      </div>
      ${label(7, 'Nutritional Table label from the 1 kg cocoa whey pack', 'Nutritional Table')}
      ${label(8, 'Amino Acid Profile (per serve) label from the 1 kg cocoa whey pack', 'Amino Acid Profile (per serve)')}
    </div>
  </div>
</section>`;
}

export function mount(el) { mountZoom(el); }
