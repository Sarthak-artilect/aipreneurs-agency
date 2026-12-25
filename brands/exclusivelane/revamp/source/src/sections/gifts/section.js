// Shopify port: sections/lane-gifts.liquid (signboard block + four tile blocks: label, link, image + three fact blocks).
// Home #10 (DESIGN-DIRECTION §5, §4.3; CRO-SPEC H7): the GIFTS lane on patta, offers that exist and nothing else.
//   Tiles: Gifting (in-stock count of the `gifting` collection) · Wedding gifts · Housewarming gifts · Corporate gifting
//   (the store's own pages). Each photo is an in-stock product from a category that page itself lists (lib/curation.js).
//   Facts: gift wrapping ₹30 in the bag (the live cart drawer, home.md); "For gift cards please email us at
//   care@exclusivelane.com" (pages__gift-cards.md); bulk orders: minimum cart value ₹25,000 for the wholesale discount
//   and a GST invoice (pages__b2borders.md). The discount percentage is not quoted: two pages disagree (client Q21).
//   No coupon codes, no sale banners.
// Motion: the signboard (§4.3); tiles and facts fade up (§4.9).
import { escapeHtml, linkAttrs, picture, getProduct, imageAt, shortName, inStockCount, formatPrice, fmtCount } from '../../lib/data.js';
import { brand, gifting } from '../../lib/brand.js';
import { GIFT_TILES } from '../../lib/curation.js';
import { signboard } from '../../lib/components/signboard.js';
import { axisScrub, preloadNear } from '../../lib/motion.js';

export function render() {
  const tiles = GIFT_TILES.map((t) => {
    const p = getProduct(t.piece[0]);
    const m = imageAt(p, t.piece[1]);
    return `<li data-reveal>
      <a class="gf__tile" ${linkAttrs(t.live)} data-track="home_gift_open" data-track-value="${escapeHtml(t.live)}">
        <span class="gf__pic">${picture({ file: m.file, width: m.width, height: m.height, alt: shortName(p) }, { sizes: '(min-width: 768px) 22vw, 45vw', widths: [360, 480, 720] })}</span>
        <span class="gf__label live-mark">${escapeHtml(t.label)}${t.count ? ` <span class="gf__n">${fmtCount(inStockCount(t.count))}</span>` : ''}</span>
      </a>
    </li>`;
  }).join('');
  const mail = brand.contact.email;
  const cards = escapeHtml(gifting.cards).replace(escapeHtml(mail), `<a class="t-link" href="mailto:${escapeHtml(mail)}" data-track="home_gift_cards_email">${escapeHtml(mail)}</a>`);
  return `<section class="chapter chapter--patta chapter--wash gf" data-section="gifts" aria-labelledby="gf-h">
  <div class="container">
    ${signboard({ word: 'Gifts', tint: 'patta', id: 'gf-h' })}
    <ul class="gf__tiles" role="list" data-reveal-group="80">${tiles}</ul>
    <ul class="gf__facts" role="list" data-reveal-group="80">
      <li class="gf__fact" data-reveal><p class="gf__k">Gift wrapping · ${formatPrice(brand.giftWrap.price)}</p><p class="gf__v">${escapeHtml(gifting.wrap)}</p></li>
      <li class="gf__fact" data-reveal><p class="gf__k">Gift cards</p><p class="gf__v">${cards}</p></li>
      <li class="gf__fact" data-reveal><p class="gf__k">Bulk orders</p><p class="gf__v">${escapeHtml(gifting.bulk)} ${escapeHtml(gifting.gst)} <a class="t-link" ${linkAttrs('/pages/b2borders')} data-track="home_gift_bulk">Bulk Orders</a></p></li>
    </ul>
  </div>
</section>`;
}

export function mount(el) {
  preloadNear(el);
  axisScrub(el.querySelector('.board__word'), { axes: { wdth: [75, 125] }, peak: true });
}
