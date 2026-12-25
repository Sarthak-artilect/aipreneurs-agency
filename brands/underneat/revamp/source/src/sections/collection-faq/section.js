// Shopify port: sections/collection-faq.liquid (blocks: question + answer; outputs FAQPage JSON-LD).
// Collection §5 row 9. The six questions and answers of source/content/collections__shapewear.md, verbatim.
// Keeps the FAQPage structured data the live page relies on. Motion: native <details> accordion.
import { escapeHtml } from '../../lib/data.js';

const FAQ = [
  ['Which shapewear pieces are best for wearing with a saree or bodycon outfits?',
    'Shapewear isn\'t about fixing your body, it\'s about helping your outfit sit better. For sarees, Saree Shapewear keeps pleats neat and drapes polished, while the Strapless Butt Lifting Bodysuit works underneath for smooth, all-over support with no visible lines. For bodycon dresses, the Strapless Butt Lifting Bodysuit and Brief Bodysuit sculpt the silhouette and stay in place through the day, and the Open Bust Butt Lifting Bodysuit is ideal for deep necklines and backless cuts.'],
  ['Which shapewear is best for daily wear?',
    'High-Waist Briefs, High-Waist Tummy Tucker Shorts, and Brief Bodysuits are ideal for everyday comfort.'],
  ['Can I wear shapewear under sarees, lehengas, or bodycon dresses?',
    'Yes, saree shapewear works for ethnic wear, while bodysuits and tummy tuckers are great under dresses.'],
  ['What’s the difference between tummy tucker shorts and bodysuit shapewear?',
    'Tummy tucker shorts focus on the midsection and thighs, while bodysuits offer full-body shaping, including overall support.'],
  ['How do I choose the right size in shapewear for women?',
    'Always follow the size chart and choose based on your waist and hip measurements, not clothing size.'],
  ['Which shapewear works best for tummy and thigh control?',
    'High-Waist Tummy Tucker Shorts and Mid-Thigh Bodysuits offer the best tummy and thigh smoothing, especially if you’re looking for a full body shaper for women.'],
];

const jsonLd = () => JSON.stringify({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
}).replace(/</g, '\\u003c');

export function render() {
  return `
<section class="cfaq section" aria-labelledby="cfaq-h">
  <div class="container cfaq__inner">
    <header class="cfaq__head" data-reveal>
      <p class="t-eyebrow">FAQs</p>
      <h2 class="t-h2" id="cfaq-h">Questions, answered</h2>
    </header>
    <div class="cfaq__list" data-reveal>
      ${FAQ.map(([q, a]) => `
      <details class="acc">
        <summary class="acc__sum"><span>${escapeHtml(q)}</span><span class="acc__icon" aria-hidden="true"></span></summary>
        <div class="acc__body"><p>${escapeHtml(a)}</p></div>
      </details>`).join('')}
    </div>
    <script type="application/ld+json">${jsonLd()}</script>
  </div>
</section>`;
}
