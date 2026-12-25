// Shopify port: sections/product-how-it-works.liquid (blocks: label + richtext; image setting for the how-to-wear graphic).
// Product §5 row 6. Four points, each a verbatim excerpt from the FAQ answers in
// source/content/products__strapless-butt-lifting-bodysuit.md. The labels are short UI headings built from the
// same answers ("detachable straps", "crotch opening", "anti-slip silicone grip", "in-built bra shape").
// Graphic: the brand's own "Shape it right" how-to-wear image (strapless-butt-lifting-bodysuit-11.webp); its alt text
// carries the four steps printed on it, word for word.
// Phones (< 768 px): the graphic's printed text is too small to read, so the four steps are set as live text
// (transcribed verbatim from the image) beside a crop of each illustration circle. Tablet/desktop: the image itself,
// capped at 440 px on a soft panel.
// Airflow+ row (id="airflow", linked from the buy-panel tag): verbatim sentences from the FAQ answers
// "What fabric is it made of?" and "Is it suitable for summer?".
// Motion: quiet [data-reveal] fade-up, staggered.
import { escapeHtml, imgTag, lqipStyle, getProduct, productImages, img } from '../../lib/data.js';
import { HOW_TO_WEAR } from '../../lib/curation.js';
import { HANDLE } from '../pdp-main/section.js';

const POINTS = [
  ['Detachable straps', 'Switch between strapless, regular, criss-cross, or halter styles depending on your outfit.'],
  ['Crotch opening', 'Underneat’s bodysuit comes with a convenient crotch opening for easy restroom use.'],
  ['Anti-slip silicone grip', 'The upper edge features strong anti-slip silicone grip combined with structured compression around the bust and torso.'],
  ['In-built bra shape', 'It features an in-built bra shape for proper support, so you don’t need to wear a bra inside, just nipple covers.'],
];

// Text printed on the graphic (strapless-butt-lifting-bodysuit-11.webp), used as its alt text.
const GRAPHIC_ALT = 'Shape it right: how to wear shapewear like a pro. Step 1. Roll up the bodyshaper like stockings and pull it up gently to your thighs. Step 2. Ensure seams are on the inner thighs and slowly pull the shaper up, one leg at a time if needed. Step 3. Pull up the upper section and place the shoulder straps comfortably over both arms. Step 4. Style your bodysuit with your favourite outfit and enjoy a smooth fit.';

// The same four steps, verbatim from the graphic, with each illustration circle's centre in the 1500 x 2000 image.
const STEPS = [
  ['STEP 1.', 'Roll up the bodyshaper like stockings and pull it up gently to your thighs.', 385, 670],
  ['STEP 2.', 'Ensure seams are on the inner thighs and slowly pull the shaper up, one leg at a time if needed.', 1105, 670],
  ['STEP 3.', 'Pull up the upper section and place the shoulder straps comfortably over both arms.', 385, 1430],
  ['STEP 4.', 'Style your bodysuit with your favourite outfit and enjoy a smooth fit.', 1105, 1430],
];

// source/content/products__strapless-butt-lifting-bodysuit.md, FAQ answers (verbatim sentences).
const AIRFLOW = [
  'Premium fabric known for softness, breathability, and 4-way stretch.',
  'It feels smooth against skin, allows airflow to reduce sweat, and retains shape after multiple wears.',
];
const SUMMER = 'The breathable Airflow+ in this strapless shapewear allows airflow and manages moisture, making it suitable for Indian summers and humid conditions.';

export function render() {
  const p = getProduct(HANDLE);
  const g = productImages(p).find((m) => m.file === `${HANDLE}-${HOW_TO_WEAR[HANDLE]}.webp`);
  return `
<section class="phow section" aria-labelledby="phow-h">
  <div class="container phow__inner">
    <header class="phow__head" data-reveal>
      <p class="t-eyebrow">How it works</p>
      <h2 class="t-h2" id="phow-h">Four things to know before you wear it</h2>
    </header>
    <ol class="phow__list" role="list" data-reveal-group="100">
      ${POINTS.map(([h, t], i) => `
      <li class="phow__item" data-reveal>
        <span class="phow__n t-count" aria-hidden="true">0${i + 1}</span>
        <h3 class="phow__h">${escapeHtml(h)}</h3>
        <p class="phow__t">${escapeHtml(t)}</p>
      </li>`).join('')}
    </ol>
    <div class="phow__air" id="airflow" data-reveal>
      <p class="phow__airlabel"><span class="tag">Airflow+</span><span class="t-count">The fabric</span></p>
      <div class="phow__airbody">
        ${AIRFLOW.map((x) => `<p>${escapeHtml(x)}</p>`).join('')}
        <p class="phow__summer"><strong>Is it suitable for summer?</strong> ${escapeHtml(SUMMER)}</p>
      </div>
    </div>
    ${g ? `<div class="phow__wear" data-reveal>
      <h3 class="phow__wearh"><span class="t-count">Shape it right</span> How to wear shapewear like a pro</h3>
      <ol class="phow__steps" role="list">
        ${STEPS.map(([n, t, cx, cy]) => `
        <li class="phow__step">
          <span class="phow__crop" style="--cx:${cx};--cy:${cy}" aria-hidden="true"><img src="${img(`480/${g.file}`)}" width="480" height="640" alt="" loading="lazy" decoding="async"></span>
          <p><strong>${escapeHtml(n)}</strong> ${escapeHtml(t)}</p>
        </li>`).join('')}
      </ol>
    </div>` : ''}
    ${g ? `<figure class="phow__fig" data-reveal${lqipStyle(g.file)}>
      ${imgTag(g, { sizes: '440px', alt: GRAPHIC_ALT, cls: 'phow__img' })}
    </figure>` : ''}
  </div>
</section>`;
}
