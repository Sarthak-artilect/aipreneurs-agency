// Shop the look: brand-shoot portraits with tagged real products. Shopify port: sections/shop-the-look.liquid
// (image + product blocks with x/y hotspot settings). Tags only where the worn piece is identifiable.
import { getProduct, priceLabel, linkAttrs, img, escapeHtml } from '../../lib/data.js';

// Brand-shoot portraits only. home-image-5 is left out: it is the same Medusa shoot as the hero sun.
const LOOKS = [
  { file: 'home-image-6.webp', tags: [{ handle: 'cleo', x: 51, y: 68 }] },
  { file: 'home-image-8.webp', tags: [{ handle: 'aliz', x: 62, y: 50 }] },
];
export const HANDLES = LOOKS.flatMap((l) => l.tags.map((t) => t.handle));

export function render() {
  return `
<section class="look section" data-sky-follow aria-labelledby="look-title">
  <div class="container look__head">
    <p class="eyebrow">From the shoot</p>
    <h2 class="h2" id="look-title">Shop the <span class="italic metal">look</span></h2>
  </div>
  <ul class="look__rail" role="list" data-reveal-group="140">
    ${LOOKS.map((l, i) => {
      const ps = l.tags.map((t) => ({ ...t, p: getProduct(t.handle) })).filter((t) => t.p);
      const names = ps.map((t) => t.p.title).join(', ');
      return `<li class="look__item" data-reveal>
      <figure class="look__fig">
        <div class="look__media">
          <img src="${img(l.file)}" width="1333" height="2000" alt="Model wearing the ${escapeHtml(names)} ${escapeHtml((ps[0]?.p.category || '').toLowerCase())}" loading="lazy" decoding="async" sizes="(min-width: 900px) 30vw, 80vw">
          ${ps.map((t, j) => `
          <button class="hotspot" type="button" style="--x:${t.x}%;--y:${t.y}%;--d:${j * 120 + 500}ms" aria-expanded="false" aria-controls="tag-${i}-${j}" aria-label="Show ${escapeHtml(t.p.title)}"><span aria-hidden="true"></span></button>
          <div class="look__tag" id="tag-${i}-${j}" style="--x:${t.x}%;--y:${t.y}%" hidden>
            <p class="look__tag-name">${escapeHtml(t.p.title)}</p>
            <p class="price">${priceLabel(t.p)}</p>
            <a class="look__tag-link mono" ${linkAttrs(`/products/${t.p.handle}`)}>View piece →</a>
          </div>`).join('')}
        </div>
        <figcaption class="look__cap mono">${ps.map((t) => `<a class="look__cap-link" ${linkAttrs(`/products/${t.p.handle}`)}><span class="look__cap-idx">Look 0${i + 1}</span> <span class="look__cap-name">${escapeHtml(t.p.title)}</span> <span class="look__cap-price">${priceLabel(t.p)}</span> <span aria-hidden="true">→</span></a>`).join('')}</figcaption>
      </figure>
    </li>`;
    }).join('')}
  </ul>
</section>`;
}

export function mount(el) {
  const close = (except) => el.querySelectorAll('.hotspot[aria-expanded="true"]').forEach((b) => {
    if (b === except) return;
    b.setAttribute('aria-expanded', 'false');
    document.getElementById(b.getAttribute('aria-controls')).hidden = true;
  });
  el.querySelectorAll('.hotspot').forEach((b) => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') !== 'true';
    close(b);
    b.setAttribute('aria-expanded', String(open));
    document.getElementById(b.getAttribute('aria-controls')).hidden = !open;
  }));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && close());
  document.addEventListener('click', (e) => { if (!e.target.closest('.hotspot, .look__tag')) close(); });
}
