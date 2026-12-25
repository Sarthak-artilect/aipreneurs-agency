// Shopify port: sections/fabric-feature.liquid (settings: heading, text, image, collection link, placeholder note).
// Home §5 row 7 "Built for here". Line verbatim: source/content/collections__shapewear.md (Airflow+ line); only that
// sentence sits under the Airflow+ heading. Count: curation.styleCount('airflow') = collections.json product_handles minus
// the colour-split duplicates and ₹0 items (DESIGN-DIRECTION §6 count rule, client question 9). Port: a
// products_count minus a 'hide-from-counts' tag, or the raw collection.products_count once Q9 is answered.
// Fibre composition is not in source/: the question stays in source/missing.md and the pitch's client questions;
// it is not rendered on the home page (critic: the placeholder row read as broken). Port: a metafield row.
import { brand } from '../../lib/brand.js';
import { getProduct, linkAttrs, imgTag, lqipStyle, escapeHtml } from '../../lib/data.js';
import { styleCount } from '../../lib/curation.js';
import { productPhoto } from '../../lib/card.js';

export function render() {
  const photo = productPhoto(getProduct('mid-thigh-bodysuit'), 14);
  return `
<section class="airflow section" aria-labelledby="airflow-title">
  <div class="airflow__inner container">
    <div class="airflow__media" data-reveal${lqipStyle(photo.file)}>
      ${imgTag(photo, { sizes: '(min-width: 900px) 45vw, 100vw', alt: 'Three women outdoors in daylight, one wearing the Mid Thigh Bodysuit in Beige' })}
    </div>
    <div class="airflow__copy" data-reveal-group="100">
      <p class="t-eyebrow" data-reveal>Airflow+</p>
      <h2 class="t-h2 airflow__title" id="airflow-title" data-reveal>${escapeHtml(brand.airflow)}</h2>
      <dl class="airflow__facts" data-reveal>
        <div><dt class="t-count">Airflow+ styles</dt><dd><span class="t-mono">${styleCount('airflow')}</span></dd></div>
      </dl>
      <p data-reveal><a class="btn btn--solid" ${linkAttrs('/collections/airflow')}>Shop Airflow+</a></p>
    </div>
  </div>
</section>`;
}
