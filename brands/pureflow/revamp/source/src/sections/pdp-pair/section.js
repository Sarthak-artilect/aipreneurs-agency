// Shopify port: sections/product-pairing.liquid (blocks: combo of two products, product card; richtext cautions) +
// the page's closing links. Product 11 (DESIGN-DIRECTION §5 Product row 11; CRO-SPEC P17; the page's next step).
// The Holy Combo (collections__the-holy-combo.md has no bundle price): Pro 10 strips (Black) + Mouth Tape 10 tapes at the
// sum of their listed prices, ₹1,448, no saving claimed, nothing pre-ticked: one outlined "Add both" (the page's solid ask
// stays the sticky Add to bag). Mouth Tape also as a mini card whose ringed "+" opens its pack sheet. Because mouth tape is
// offered here, its cautions are shown in full, verbatim (content/products__pureflow-mouth-tape.md: "Do not use it if you
// are below 10 years of age."; content/pages__faq.md "Who should not use Mouth Tape?"). Then the next step: Shop all and
// the 5-question finder (live site, marked). Quiet reveal.
import { escapeHtml, formatPrice, img, linkAttrs, getProduct, countOf } from '../../lib/data.js';
import { cardData } from '../../lib/catalogue.js';
import { miniCard } from '../../lib/card.js';
import { liveLink } from '../../lib/shell.js';
import { addToBag } from '../../lib/ui.js';

const TAPE_NOT = [
  'Do not use it if you are below 10 years of age.',
  'Do not use it if you have difficulty breathing through your nose. Avoid use if you are obese (BMI over 35) and not using a CPAP, or if you have very low blood pressure.',
  'Do not use mouth tape if you have severe heart or respiratory issues, a cold, sinus infection, or ear infection.',
  'Additionally, refrain from use if you have severely chapped lips, broken skin around the nose or mouth, or after consuming alcohol or sedatives.',
];

export function render() {
  const pro = cardData('pureflow-nasal-strips'), tape = cardData('pureflow-mouth-tape');
  const vp = getProduct(pro.handle).variants[0], vt = getProduct(tape.handle).variants[0];
  const combo = [
    { handle: pro.handle, title: pro.title, price: vp.price, size: vp.title, img: pro.img?.small || null, qty: 1 },
    { handle: tape.handle, title: tape.title, price: vt.price, size: vt.title, img: tape.img?.small || null, qty: 1 },
  ];
  return `
<section class="ppair" data-section="pdp-pair" aria-labelledby="ppair-h">
  <div class="container">
    <p class="t-eyebrow">Pairs with</p>
    <h2 class="t-h2" id="ppair-h">The Holy Combo</h2>
    <div class="ppair__grid" data-reveal-group="90">
      <div class="ppair__combo" data-reveal>
        <div class="ppair__media"><img src="${img('holy-combo-card-w640.webp')}" srcset="${img('holy-combo-card-w640.webp')} 640w, ${img('holy-combo-card.webp')} 1280w" sizes="(min-width: 900px) 40vw, 100vw" width="1280" height="640" alt="The Holy Combo: the PureFlow Pro Nasal Strips pack, black, and the PureFlow Mouth Tape pack" loading="lazy" decoding="async"></div>
        <p class="ppair__p">${escapeHtml(pro.title)} (Black, 10 strips) + ${escapeHtml(tape.title)} (10 tapes)</p>
        <p class="ppair__sum readout"><span class="t-mono">${formatPrice(vp.price)} + ${formatPrice(vt.price)}</span>, smallest packs</p>
        <button class="btn btn--ghost ppair__btn" type="button" data-add-set="${escapeHtml(JSON.stringify(combo))}" data-track="pdp_combo_add">Add both to bag · <span class="t-mono">${formatPrice(vp.price + vt.price)}</span></button>
      </div>
      <div class="ppair__tape" data-reveal>
        <ul class="mcards" role="list">${miniCard(tape, { track: 'pdp_pairs_add' })}</ul>
        <p class="ppair__line">PureFlow Mouth Tape is made with a micro-porous breathable fabric.</p>
        <div class="ppair__not">
          <h3 class="ppair__nh">Who should not use Mouth Tape?</h3>
          <ul role="list">${TAPE_NOT.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>
        </div>
      </div>
    </div>
    <div class="ppair__next">
      <a class="link-arrow" ${linkAttrs('/collections/frontpage')} data-track="pdp_next_shop">Shop all ${countOf('frontpage')} products</a>
      ${liveLink('/pages/fix-your-breathing-quiz', 'Not sure? Find yours in 5 questions', 'link-arrow').replace('<a ', '<a data-track="pdp_next_quiz" ')}
    </div>
  </div>
</section>`;
}

export function mount(el) {
  el.querySelector('[data-add-set]')?.addEventListener('click', (e) => {
    let items = [];
    try { items = JSON.parse(e.currentTarget.dataset.addSet); } catch {}
    items.forEach((it, i) => addToBag(it, { open: i === items.length - 1 }));
  });
}
