// Shopify port: snippets/product-rail.liquid (setting: collection "best-sellers-women-nightwear", 8 products, heading "Best sellers").
// Home §2 (PM pass 2026-11-26): products on the first screens. Eight store cards in the shared rail, directly under the hero.
// Reveal is OFF: every card photo is painted when it reaches the screen. Markup mirrors lib/home-rail.js railHtml().
import { escapeHtml, linkAttrs, countOf } from '../../lib/data.js';
import { storeCard } from '../../lib/card.js';
import { railArrows } from '../../lib/rail.js';
import { mountRail } from '../../lib/home-rail.js';

const COLLECTION = '/collections/best-sellers-women-nightwear';
const HANDLES = [
  'butterfly-nightwear',
  'black-velvet-butterfly-nightwear',
  'navy-blue-butterfly-velvet-nightwear-women',
  'teal-velvet-pyjama-set',
  'black-frill-velvet-nightwear',
  'mehroon-lace-velvet-nightwear',
  'mehroon-frill-velvet-nightwear',
  'butterfly-satin-nightwear', // flat-lay only: last
];

export function render() {
  const n = countOf('best-sellers-women-nightwear');
  const label = 'Best sellers';
  const end = `<li class="hrail__end"><a class="hrail__endlink" ${linkAttrs(COLLECTION)} data-track="home_bestsellers_all"><span class="hrail__endn t-num">${n}</span><span>All ${n} best sellers <span aria-hidden="true">→</span></span></a></li>`;
  const cards = HANDLES.map((h) => storeCard(h, { track: 'home_card_add', tag: 'li', cls: 'hrail__card', reveal: false })).join('');
  return `
<section class="bests" data-section="bestsellers" aria-labelledby="bests-h">
  <div class="container">
    <div class="bests__head">
      <h2 class="t-h2 bests__h" id="bests-h">${label}</h2>
      <a class="bests__all link-underline" ${linkAttrs(COLLECTION)} data-track="home_bestsellers_all">All ${n} <span aria-hidden="true">→</span></a>
    </div>
    <div class="hrail-wrap">
      ${railArrows(escapeHtml(label), 'bests-rail')}
      <ul class="hrail" id="bests-rail" role="list" data-rail aria-label="${label}">${cards}${end}</ul>
    </div>
  </div>
</section>`;
}

export function mount(el) { mountRail(el); }
