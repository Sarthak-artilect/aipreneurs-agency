// Shopify port: sections/closing-passage.liquid (heading lines, product CTA, proof line). Home 14 (CRO-SPEC H11).
// "Every breath counts" is the classic pack's own line (products/pureflow-nasal-strips-classic-1.webp). A short passage
// that opens slightly (§4.2 band: surface .8 → 1, sized so the three lines stay inside it, each line widening on wdth), then the one primary CTA with its proof
// and the policy line. The CTA itself never moves.
import { escapeHtml, formatPrice, linkAttrs } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { cardData } from '../../lib/catalogue.js';
import { policyLine } from '../../lib/shell.js';
import { band, bandMotion } from '../chapter-band/section.js';

export function render() {
  const pro = cardData('pureflow-nasal-strips');
  const add = escapeHtml(JSON.stringify({ handle: pro.handle, title: pro.title, price: pro.price, size: 'Black / 10 Strips', img: pro.img?.small || null, qty: 1 }));
  return `
<section class="close" data-section="closing" aria-labelledby="close-h">
  ${band({ id: 'close-h', words: ['Every', 'breath', 'counts'], cls: 'band--close' })}
  <div class="close__cta container">
    <button class="btn btn--solid close__btn" type="button" data-add="${add}" data-track="home_closing_add">Add to bag · <span class="t-mono">${formatPrice(pro.price)}</span></button>
    <a class="link-arrow close__shop" ${linkAttrs(pro.live)} data-track="home_closing_shop">Shop Pro Nasal Strips</a>
    <p class="close__proof"><span class="t-readout">${pro.reviews} reviews</span> · ${escapeHtml(brand.sharkTank.replace(' · Season 5', ''))}</p>
    ${policyLine('close__policy')}
  </div>
</section>`;
}

export function mount(el) { bandMotion(el, { from: 0.8 }); }
