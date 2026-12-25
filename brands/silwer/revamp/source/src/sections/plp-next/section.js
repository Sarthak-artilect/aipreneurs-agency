// Shopify port: sections/collection-next-step.liquid (heading, fit richtext from the product's size-guide metafield,
// a size-guide drawer snippet, the WhatsApp link from settings, a page link, two collection CTAs with their series
// price, the promise line) + snippets/size-guide.liquid.
// Collection 7 · Next step (CRO C8; PATTERNS "never a dead end"): a sage band that answers the last doubt before the
// footer. Size help first: the fit line verbatim (product pages "Size Guide"), a Size guide sheet (sizes as one plain
// labelled line "UK / India: 6 · 7 · 8 · 9 · 10 · 11", not capsules that look tappable; the fit line, the FAQ's tip,
// and ONE placeholder line for the chart in cm and the toe-box width, client question 1)
// and WhatsApp with the prefilled sizing message. Then "How a Silwer is engineered" (the live catalogue's own heading)
// → Body Science on silwer.in, marked ↗ before the tap. Then the two priced buttons (they filter the grid in place;
// [data-cta-pair], so the sticky bar hides while they are on screen) and the promise line beside them.
// One filled button on screen: "Shop Active · ₹5,499" (lime); everything else is a cream capsule or a link.
// Motion: none (quiet); the band's content rises in view with the page reveals.
import { escapeHtml, formatPrice, linkAttrs, liveAttrs, liveMark, needsInput } from '../../lib/data.js';
import { brand, livePages } from '../../lib/brand.js';
import { SERIES } from '../../lib/catalogue.js';
import { PLP_NEXT } from '../../lib/curation.js';
import { icon } from '../../lib/icons.js';
import { makeDialog } from '../../lib/dialog.js';

const shop = (key, cls) => `<a class="btn ${cls} btn--lg" ${linkAttrs(`/collections/all?series=${key}#shop`)} data-track="collection_next_shop" data-track-value="${key}">Shop ${SERIES[key].name} · <span class="num">${formatPrice(SERIES[key].price)}</span></a>`;

export function render() {
  const sizes = [6, 7, 8, 9, 10, 11];
  return `<section class="pln" id="next-step" aria-labelledby="pln-h">
  <div class="container">
    <div class="pln__band" data-series="active" data-reveal>
      <div class="pln__help">
        <p class="t-eyebrow pln__eyebrow">Next step</p>
        <h2 class="t-h2 pln__h" id="pln-h">${escapeHtml(PLP_NEXT.h2)}</h2>
        <p class="pln__fit">${escapeHtml(brand.fitLine)}</p>
        <div class="pln__acts">
          <button class="btn btn--ghost" type="button" data-pln-size aria-haspopup="dialog" aria-controls="pln-size" data-track="collection_size_guide">${icon.ruler()} Size guide</button>
          <a class="btn btn--ghost" href="${brand.whatsapp.href}" target="_blank" rel="noopener" data-track="collection_whatsapp">${icon.whatsapp()} WhatsApp us</a>
        </div>
        <a class="link link--block pln__eng" ${liveAttrs(livePages.bodyScience.path)} data-track="collection_bodyscience"><span class="link__t">${escapeHtml(PLP_NEXT.engineered)}: ${escapeHtml(livePages.bodyScience.label)}${liveMark()}</span></a>
      </div>
      <div class="pln__buy">
        <p class="pln__ready">Two series, <span class="num">5</span> styles, sizes UK / India <span class="num">6–11</span>.</p>
        <div class="pln__ctas" data-cta-pair>
          ${shop('active', 'btn--solid')}
          ${shop('ease', 'btn--ghost')}
        </div>
        <p class="pln__promise">${escapeHtml(brand.policyLine)}</p>
      </div>
    </div>
  </div>

  <div class="sheet plp-size" id="pln-size" role="dialog" aria-modal="true" aria-labelledby="pln-size-h" hidden>
    <div class="sheet__scrim" data-dialog-close></div>
    <div class="sheet__panel">
      <div class="sheet__top">
        <p class="sheet__h" id="pln-size-h">Size guide</p>
        <button class="icon-btn" type="button" data-dialog-close>${icon.close()}<span class="visually-hidden">Close the size guide</span></button>
      </div>
      <div class="plp-size__in">
        <p class="plp-size__row"><span class="plp-size__k">Sizes</span> ${escapeHtml(brand.sizeSystem)}: <span class="num">${sizes.join(' · ')}</span></p>
        <p class="plp-size__fit">${escapeHtml(brand.fitLine)}</p>
        <p class="plp-size__tip"><span class="plp-size__k">From our FAQ</span> ${escapeHtml(brand.sizeTip)}</p>
        <p class="plp-size__ph">${needsInput('Foot length in cm per size, and toe-box width')}</p>
        <a class="btn btn--ghost btn--block" href="${brand.whatsapp.href}" target="_blank" rel="noopener" data-track="collection_whatsapp">${icon.whatsapp()} Ask us on WhatsApp</a>
      </div>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const dlg = makeDialog(el.querySelector('#pln-size'));
  el.querySelector('[data-pln-size]').addEventListener('click', (e) => dlg.open(e.currentTarget));
}
