// Shopify port: sections/collection-fabric-note.liquid (collapsible blocks: title + richtext).
// Collection §5 row 8. Both fabric texts verbatim from source/content/collections__shapewear.md ("Fabrics Used in Our
// Shapewear": "Airflow +" and "Nylon Spandex Mix"), collapsed. Fibre composition is not in source/: visible placeholder.
// Motion: native <details>, no animation.
import { needsInput, linkAttrs, escapeHtml } from '../../lib/data.js';
import { styleCount } from '../../lib/curation.js';

const FABRICS = [
  { name: 'Airflow +', paras: [
    'Airflow+ keeps you cool, fresh, and comfortable from morning to evening. It\'s the fabric behind our best-loved bodysuits, like the Strapless Butt Lifting Bodysuit, Mid Thigh Bodysuit and more, giving you all-day breathability without losing shape or support. Whether you\'re wearing it under a bodycon dress or your long workday outfit, Airflow+ moves with you and never feels stifling.',
  ], extra: () => `<p>${needsInput('Airflow+ composition')}</p><p><a class="link-underline fnote__link" ${linkAttrs('/collections/airflow')}>Shop Airflow+ <span class="t-count">${styleCount('airflow')} styles</span></a></p>` },
  { name: 'Nylon Spandex Mix', paras: [
    'Our Nylon Spandex Mix pairs strength with stretch. Nylon holds the shape, wear after wear, wash after wash. Spandex adds the stretch, so the fabric moves with you instead of against you. Together, they smooth and sculpt without digging in or rolling down, whether you\'re at a long meeting or dancing through a wedding.',
  ], extra: () => `<p>${needsInput('Which pieces use Nylon Spandex Mix')}</p>` },
];

export function render() {
  return `
<section class="fnote section" aria-labelledby="fnote-h">
  <div class="container fnote__inner">
    <header class="fnote__head" data-reveal>
      <p class="t-eyebrow">Fabric</p>
      <h2 class="t-h2" id="fnote-h">Fabrics used in our shapewear</h2>
    </header>
    <div class="fnote__list" data-reveal>
      ${FABRICS.map((f) => `
      <details class="acc">
        <summary class="acc__sum"><span>${escapeHtml(f.name)}</span><span class="acc__icon" aria-hidden="true"></span></summary>
        <div class="acc__body">${f.paras.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}${f.extra()}</div>
      </details>`).join('')}
    </div>
  </div>
</section>`;
}
