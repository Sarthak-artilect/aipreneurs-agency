// Shopify port: sections/shade-family.liquid (blocks: one product per shade, each with a colour setting).
// Home §5 row 7. The eight True Stay Lipstick shades (₹449, MRP ₹499) as ONE card with eight dots (audit C-4: the live
// store lists them as eight near-identical cards). Each dot picks that shade: its photo swaps in (crossfade, §4.8),
// the name, the Add button and the "View" link (the shade's own product URL) follow.
// Dot colours: sampled from each shade's swatch photo (median of the smear in photo 1); the shade names are verbatim.
// Phone and desktop: the same tap/click swap. Reduced motion: instant swap (crossfade helper).
import './section.css';
import { getProduct, productImages, formatPrice, escapeHtml, linkAttrs } from '../../lib/data.js';
import { lqipStyle } from '../../lib/lqip.js';
import { crossfade } from '../../lib/motion.js';
import { addAttr } from '../../lib/card.js';
import { chapter } from '../../lib/chapter.js';

const SHADES = [
  ['01-cherry-rush', '#9b1e2a'], ['02-rosewood-nude', '#744336'], ['03-spiced-scarlet', '#9b3e34'], ['04-blush-bloom', '#b55e71'],
  ['05-berry-crush', '#9b273d'], ['06-peach-cinnamon', '#b44e43'], ['07-mauve-muse', '#81303a'], ['08-pink-punch', '#b93e57'],
];

function shades() {
  return SHADES.map(([slug, color]) => {
    const p = getProduct(`recode-true-stay-lipstick-3-5g-${slug}`);
    const shade = p.title.split('- ').pop(); // "Recode True Stay Lipstick 3.5G- 01 Cherry Rush" → "01 Cherry Rush"
    const [im, im2] = productImages(p);
    return { p, shade, color, im, im2 };
  });
}

const payload = (s) => ({ handle: s.p.handle, title: 'True Stay Lipstick 3.5G', price: s.p.price_min, size: s.shade, img: s.im.file, shade: s.color });

export function render() {
  const list = shades();
  const s0 = list[0];
  return `<section class="ts section" aria-labelledby="ts-h" style="--dot:${s0.color}">
  ${chapter('05', 'True Stay')}
  <div class="container ts__in">
    <div class="ts__media"${lqipStyle(s0.im.file)} data-ts-media>
      <img data-ts-img src="${s0.im.src}" width="${s0.im.width}" height="${s0.im.height}" alt="${escapeHtml(s0.p.title)}" loading="lazy" decoding="async">
    </div>
    <div class="ts__body">
      <p class="t-label">${list.length} shades · 3.5G</p>
      <h2 class="t-h2" id="ts-h">True Stay Lipstick</h2>
      <p class="ts__shade"><span class="ts__dot" aria-hidden="true"></span><span data-ts-name>${escapeHtml(s0.shade)}</span></p>
      <div class="ts__dots" role="radiogroup" aria-label="True Stay Lipstick shades">
        ${list.map((s, i) => `<button class="dot" type="button" role="radio" aria-checked="${i === 0}" data-ts="${i}" style="--dot:${s.color}" aria-label="${escapeHtml(s.shade)}"></button>`).join('')}
      </div>
      <p class="price price--lg"><span class="visually-hidden">Price </span>${formatPrice(s0.p.price_min)}<s class="price__mrp"><span class="visually-hidden">MRP </span>${formatPrice(s0.p.compare_at_max)}</s></p>
      <div class="ts__ctas">
        <button class="btn btn--solid" type="button" data-ts-add ${addAttr(payload(s0))} data-track="home_truestay_add"><span class="btn__dot" aria-hidden="true"></span><span data-ts-label>Add ${escapeHtml(s0.shade)} · ${formatPrice(s0.p.price_min)}</span></button>
        <a class="link" data-ts-link ${linkAttrs(`/products/${s0.p.handle}`)}>View <span data-ts-name2>${escapeHtml(s0.shade)}</span></a>
      </div>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const list = shades();
  const media = el.querySelector('[data-ts-media]');
  const im = el.querySelector('[data-ts-img]');
  const dots = [...el.querySelectorAll('[data-ts]')];
  const add = el.querySelector('[data-ts-add]');
  const link = el.querySelector('[data-ts-link]');
  let cur = 0;
  const preload = (i) => { const x = new Image(); x.src = list[i].im.src; };
  const pick = (i) => {
    if (i === cur) return;
    cur = i;
    const s = list[i];
    dots.forEach((d, j) => d.setAttribute('aria-checked', String(j === i)));
    el.style.setProperty('--dot', s.color);
    el.querySelectorAll('[data-ts-name], [data-ts-name2]').forEach((n) => (n.textContent = s.shade));
    el.querySelector('[data-ts-label]').textContent = `Add ${s.shade} · ${formatPrice(s.p.price_min)}`;
    add.dataset.add = JSON.stringify(payload(s));
    if (link.dataset.unbuilt) link.dataset.unbuilt = `/products/${s.p.handle}`;
    crossfade(media, () => { im.src = s.im.src; im.alt = s.p.title; });
  };
  dots.forEach((d, i) => {
    d.addEventListener('click', () => pick(i));
    d.addEventListener('pointerenter', () => preload(i), { once: true });
    d.addEventListener('pointerdown', () => preload(i), { once: true });
  });
  el.querySelector('.ts__dots').addEventListener('keydown', (e) => {
    const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    const n = (cur + dir + list.length) % list.length;
    pick(n); dots[n].focus();
  });
}
