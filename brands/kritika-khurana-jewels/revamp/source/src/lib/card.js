// Product card snippet. Shopify port: snippets/card-product.liquid.
// Name and price are verbatim from products.json; second image swaps in on hover (desktop).
// Media paints a 24 px blurred LQIP of the same photo while the real image loads.
// `actions: true` adds the "Add to bag / View piece →" row (outside the link, so the button is valid HTML).
// The button states its outcome: "Add to bag" (aria: name + price), or "Choose <option>" for pieces sold in
// several options (opens the option picker, then the bag). Pieces on the live store only carry a small "↗".
import { productImages, priceLabel, escapeHtml, linkAttrs, skyOf, skyName, lqipStyle, srcsetFor, materialLine, variantsOf, isBuilt, liveMark } from './data.js';
import { lightSweep } from './motion.js';
import { addToBag } from './ui.js';

/**
 * images: optional [primary, hover] override (same shape as productImages()), for pages that art-direct
 * which gallery shot leads (Luna collection grid). Defaults to the product's own gallery order.
 * loading: 'lazy' (default) | 'eager' (above or just below the fold) | 'high' (LCP image).
 * `eager: true` is kept as an alias of loading 'high' for older callers.
 */
export function productCard(p, { eager = false, loading = eager ? 'high' : 'lazy', sizes = '(min-width: 1024px) 30vw, 46vw', alt2 = true, sky = true, reveal = true, tag = 'h3', actions = false, images } = {}) {
  const [a, b] = images || productImages(p);
  const s = skyOf(p);
  return `<article class="card${actions ? ' card--actions' : ''}"${reveal ? ' data-reveal' : ''}>
  <a class="card__link" ${linkAttrs(`/products/${p.handle}`)}>
    <div class="card__media" data-sweep${a ? lqipStyle(a.file) : ''}>
      ${a ? imgEl(a, { loading, sizes, cls: 'card__img' }) : ''}
      ${alt2 && b ? imgEl(b, { loading: 'lazy', sizes, cls: 'card__img card__img--alt', alt: '' }) : ''}
    </div>
    <div class="card__meta">
      <${tag} class="card__name">${escapeHtml(p.title)}${isBuilt(`/products/${p.handle}`) ? '' : liveMark('live-mark card__live')}</${tag}>
      <p class="card__price price">${priceLabel(p)}</p>
    </div>
    ${sky && s ? `<p class="card__sky mono"><span class="card__dot card__dot--${s}" aria-hidden="true"></span>${skyName(s)} · ${escapeHtml(p.category || '')}</p>` : ''}
    ${materialLine(p) ? `<p class="card__mat">${escapeHtml(materialLine(p))}</p>` : ''}
  </a>
  ${actions ? `<div class="card__actions mono">
    ${p.available ? addButton(p) : ''}
    <a class="card__view" ${linkAttrs(`/products/${p.handle}`)} aria-label="View ${escapeHtml(p.title)}${isBuilt(`/products/${p.handle}`) ? '' : ' on the live store'}">View piece <span aria-hidden="true">→</span></a>
  </div>` : ''}
</article>`;
}

/** Quick-add button: outcome wording, price in the accessible name. */
export function addButton(p, cls = 'card__add') {
  const vs = variantsOf(p);
  const name = escapeHtml(p.title);
  if (vs.length > 1) {
    const opt = optionWord(vs[0].option);
    return `<button class="${cls}" type="button" data-add="${escapeHtml(p.handle)}" aria-haspopup="dialog" aria-label="Choose ${opt} for ${name}, ${priceLabel(p)}, then add to bag"><span aria-hidden="true">+</span> Choose ${opt}</button>`;
  }
  return `<button class="${cls}" type="button" data-add="${escapeHtml(p.handle)}" aria-label="Add ${name} to bag, ${priceLabel(p)}"><span aria-hidden="true">+</span> Add to bag</button>`;
}
/** "Alphabets" -> "letter", "Colour" -> "colour", "" -> "option". */
export function optionWord(name = '') {
  const n = name.toLowerCase();
  if (/alphabet|letter/.test(n)) return 'letter';
  if (/colou?r|tone/.test(n)) return 'tone';
  return n ? n.replace(/s$/, '') : 'option';
}

function imgEl(i, { loading, sizes, cls, alt }) {
  const load = loading === 'high' ? 'fetchpriority="high"' : loading === 'eager' ? 'loading="eager"' : 'loading="lazy"';
  const set = srcsetFor(i.file);
  return `<img src="${i.src}"${set ? ` srcset="${set}"` : ''} width="${i.width}" height="${i.height}" alt="${escapeHtml(alt ?? i.alt)}" class="${cls}" sizes="${sizes}" ${load} decoding="async">`;
}

/** Wire light sweep and add-to-bag on every card inside root. */
export function mountCards(root) {
  root.querySelectorAll('[data-sweep]').forEach((el) => lightSweep(el));
  root.querySelectorAll('[data-add]').forEach((b) => b.addEventListener('click', () => addToBag(b.dataset.add)));
}
