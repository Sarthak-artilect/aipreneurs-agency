// Shopify port: sections/series-chooser.liquid (two collection blocks: title, line, closure, colour count from
// collection.products_count, price from the collection's first product, image picker = the series' pair photo) + a
// "coming soon" richtext line + a featured-collection block (collection = all-shoes, limit 5,
// snippets/card-product.liquid with quick add).
// Home 3 + 4 · Choose your pair (CRO H3, H4, S10; PATTERNS §2 rules 5 and 7), one chapter under one header:
// Two tiles, each on its own series ground (Active sage, Ease ember) with the assembled pair as the brand shot it on
// that ground (<handle>-1; the exploded stacks stay in the Teardown). Lines verbatim from content/home.md; closures
// from the product pages; counts from collections.json; prices from products.json. The whole tile is one link into the
// filtered catalogue; its label is the outline capsule (cream on the series ground), so the sticky bar's lime pair
// stays the only filled one on screen (CRO ★2). Everyday, Arrive and the women's range are a marked "Coming soon" line
// with a Notify me toast, never a shop link. Then "All five styles": the one card component (lib/card.js) in a snap rail
// (phones: two cards and ≥ 24 px of the third, 480w images at 2×), five across from 1024 px. The rail is [data-cta-pair]
// (fix round 3): its cards carry their own names, prices and quick adds, so the sticky phone bar steps aside while any
// of it is on screen and never covers a name or a price (lib/sticky-bar.js), as the grid does on the collection.
// Motion: the tile's photo rises 6 px once when it comes into view (every device) and on hover (desktop); the cards'
// in-view rise: the whole rail rises once on phones (data-reveal-rail, lib/motion-core.js), the five cards with a
// 90 ms stagger on desktop; the card's hover image on desktop.
import { escapeHtml, formatPrice, img, srcset, linkAttrs } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { SERIES, ORDER } from '../../lib/catalogue.js';
import { cards } from '../../lib/card.js';
import { prefersReduced } from '../../lib/motion.js';

// The series' pair photo on its own ground (products/<handle>-1), exported 480w / 720w by scripts/images.mjs.
const PAIR = {
  active: { base: 'silwer-active-ink-blue-1', alt: 'A pair of Silwer Active in Ink Blue on a sage ground' },
  ease: { base: 'silwer-ease-castle-grey-1', alt: 'A pair of Silwer Ease in Castle Grey, with the hook-and-loop strap, on an orange ground' },
};

const tile = (key) => {
  const s = SERIES[key], p = PAIR[key];
  return `<li class="ch__i">
    <a class="ch__tile" ${linkAttrs(`/collections/all?series=${key}`)} data-series="${key}" data-track="home_tile_shop" data-track-value="${key}">
      <span class="ch__art" data-ch-art><img src="${img(`${p.base}-480.webp`)}" srcset="${srcset(p.base, [480, 720])}" sizes="(min-width: 1024px) 330px, (min-width: 768px) 45vw, 46vw" width="480" height="600" alt="${escapeHtml(p.alt)}" loading="lazy" decoding="async"></span>
      <span class="ch__body">
        <span class="ch__name">${s.name}</span>
        <span class="ch__line">${escapeHtml(s.line)}</span>
        <span class="ch__meta"><span class="num">${s.count}</span> colours · <span class="num">${formatPrice(s.price)}</span></span>
        <span class="ch__closure">${escapeHtml(s.closure)}</span>
        <span class="ch__cta btn btn--ghost">Shop ${s.name} <span class="num">(${s.count})</span></span>
      </span>
    </a>
  </li>`;
};

export function render() {
  return `<section class="ch section" id="choose" aria-labelledby="ch-h">
  <div class="container">
    <p class="t-eyebrow"><span class="num">01</span> · The pair</p>
    <h2 class="t-h2 ch__h" id="ch-h">Choose your pair</h2>
    <ul class="ch__list" role="list">
      ${tile('active')}
      ${tile('ease')}
    </ul>
    <p class="ch__soon">Coming soon: ${brand.comingSoon.map(escapeHtml).join(' · ')} <button class="ch__notify" type="button" data-toast="Notify me is not part of this concept preview" data-track="home_notify">Notify me</button></p>
    <div class="ch__rhead">
      <h3 class="ch__rh" id="rg-h">All five styles</h3>
      <a class="link link--block ch__all" ${linkAttrs('/collections/all')} data-track="home_range_all"><span class="link__t">Shop all <span class="num">5</span></span> <span class="arrow" aria-hidden="true">→</span></a>
    </div>
  </div>
  <div class="ch__rail" data-reveal-group="90" data-reveal-rail data-cta-pair>
    ${cards(ORDER, { track: 'home', h: 'h4', sizes: '(min-width: 1024px) 18vw, (min-width: 768px) 30vw, 42vw' })}
  </div>
</section>`;
}

export function mount(el) {
  if (prefersReduced() || !('IntersectionObserver' in window)) return;
  const arts = [...el.querySelectorAll('[data-ch-art]')];
  arts.forEach((a) => a.classList.add('is-low'));
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    e.target.classList.remove('is-low');
  }), { threshold: 0.5 });
  arts.forEach((a) => io.observe(a));
}
