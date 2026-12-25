// Product card used by the home rails (and available to other pages). Every field comes from curation.cardData():
// short name, price via formatPrice(), verbatim rating, colour swatches and size range from options, compression
// meter only where tagged, Airflow+ tag only where tagged. No badges, stock or review text.
// Shopify port: snippets/card-product.liquid.
import { cardData, ratingHtml, swatchColour } from './curation.js';
import { compressionMeter } from './compression.js';
import { productImages, imgTag, linkAttrs, escapeHtml, lqipStyle } from './data.js';
import { initSizeSheet } from './sheet.js';

initSizeSheet();

/* Image loading: when a card photo has loaded (or decoded), mark its media box so the LQIP background is dropped.
   This keys off the img itself, never the scroll reveal. */
const markLoaded = (img) => img.closest('.pcard__media')?.classList.add('is-loaded');
if (typeof document !== 'undefined') {
  document.addEventListener('load', (e) => { if (e.target?.classList?.contains('pcard__img') && !e.target.classList.contains('pcard__img--alt')) markLoaded(e.target); }, true);
}

/** Start lazy card photos well before they scroll in (1500 px ahead) and mark already-loaded ones. Safe to call per section. */
export function primeCardImages(root = document) {
  const imgs = [...root.querySelectorAll('.pcard__img:not(.pcard__img--alt)')];
  imgs.forEach((img) => { if (img.complete && img.naturalWidth) markLoaded(img); });
  const lazy = imgs.filter((img) => img.loading === 'lazy' && !img.complete);
  if (!lazy.length) return;
  const go = (img) => { img.loading = 'eager'; img.decode?.().then(() => markLoaded(img)).catch(() => {}); };
  if (!('IntersectionObserver' in window)) { lazy.forEach(go); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { io.unobserve(en.target); go(en.target); }
  }), { rootMargin: '1500px 0px' });
  lazy.forEach((img) => io.observe(img));
}

/** Image record for a product by its photo index (1-based, as in the file name). */
export function productPhoto(p, index = 1) {
  const all = productImages(p);
  return all.find((m) => m.file.endsWith(`-${index}.webp`)) || all[0] || null;
}

/** Alt text: product name + colour options stated in products.json (no claim about what the photo shows). */
export const cardAlt = (c) => `${c.name}${c.colours.length ? `; available in ${c.colours.join(', ')}` : ''}`;

/** Card markup. opts.photo = photo index; opts.hover = second photo index shown on desktop hover (optional);
 *  opts.sizes = sizes attribute; opts.eager = load the first photo eagerly; opts.priority = its fetchpriority (eager only).
 *  One link (the name, stretched over the card with ::after) plus two buttons above it that open the size sheet
 *  (lib/sheet.js): "Choose size" on the photo (hover on desktop, always on touch) and "Size guide" by the size range. */
export function productCard(handle, { photo = 1, hover = 0, sizes = '(min-width: 1100px) 22vw, (min-width: 768px) 38vw, 72vw', reveal = true, eager = false, priority = 'high' } = {}) {
  const c = cardData(handle);
  if (!c) return '';
  const image = productPhoto(c.product, photo);
  const alt = hover ? productPhoto(c.product, hover) : null;
  const sheetBtn = (cls, text, mode) =>
    `<button class="${cls}" type="button" data-size-sheet="${escapeHtml(c.handle)}" data-mode="${mode}" aria-haspopup="dialog">${text}<span class="visually-hidden">, ${escapeHtml(c.name)}</span></button>`;
  return `
<article class="pcard"${reveal ? ' data-reveal' : ''}>
  <div class="pcard__media${alt && alt !== image ? ' has-alt' : ''}"${image ? lqipStyle(image.file) : ''}>
    ${image ? imgTag(image, { sizes, alt: cardAlt(c), cls: 'pcard__img', eager, priority }) : ''}
    ${alt && alt !== image ? imgTag(alt, { sizes, alt: '', cls: 'pcard__img pcard__img--alt' }) : ''}
    ${c.airflow ? '<span class="tag pcard__tag">Airflow+</span>' : ''}
    ${c.sizes ? sheetBtn('pcard__choose', 'Choose size', 'choose') : ''}
  </div>
  <div class="pcard__body">
    <h3 class="pcard__name"><a class="pcard__link" ${linkAttrs(c.live)}>${escapeHtml(c.name)}</a></h3>
    <p class="pcard__row"><span class="t-price">${c.price}</span>${ratingHtml(c.handle)}</p>
    <div class="pcard__meta">
      ${c.colours.length ? `<ul class="swatches" role="list" aria-label="Colours: ${escapeHtml(c.colours.join(', '))}">${c.colours.map((n) =>
        `<li class="swatch" style="--sw:${swatchColour(n)}" title="${escapeHtml(n)}"></li>`).join('')}</ul>` : ''}
      ${c.sizes ? `<span class="pcard__sizes"><span class="t-count pcard__range"><span class="visually-hidden">Sizes </span>${escapeHtml(c.sizes)}</span>${sheetBtn('pcard__guide', 'Size guide', 'guide')}</span>` : '<span class="pcard__sizes pcard__sizes--none" aria-hidden="true"></span>'}
    </div>
    ${c.compression ? compressionMeter(c.compression) : '<span class="pcard__nocm" aria-hidden="true"></span>'}
  </div>
</article>`;
}
