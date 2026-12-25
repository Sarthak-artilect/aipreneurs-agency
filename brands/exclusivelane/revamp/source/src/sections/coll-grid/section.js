// Shopify port: sections/main-collection-product-grid.liquid (snippets/product-card.liquid = lib/components/stall-card.js;
// each card cell carries its filter values as data attributes, from metafields in the port).
// Collection #6 (DESIGN-DIRECTION §5; CRO-SPEC C3, C4): the 20 in-stock spice boxes in the collection's own order, one
// stall card each (photo + hover photo, stall tag, short name, spec line, ₹ price, the verbatim review count on the 7
// boxes that show one, "+ Add" → the bag). No MRP, no % off, no badge (owner decision 3a). EL-005-058 links to its
// built product page; every other card is marked "↗" on its photo corner (it opens the live site) before the tap.
// Two columns on phones, three from 768, four from 1100, with the lane's dashed line down the middle gutter (static).
// Store proof after row 2 (CSS order from the visible index, so it stays after row 2 at 2, 3 and 4 columns and after a
// filter): "Let customers speak for us · from 1342 reviews ↗" (the live reviews page's own heading and count,
// pages__reviews.md; the count links there), then one verbatim review about a box in this grid and the box it is about
// (its product page), so the count reads as the store's, not that box's (fix round 3, facts advisory; lib/curation.js
// COLL_REVIEW). In the DOM it follows the fourth card (box-chooser mutate() keeps it there), so keyboard users reach
// card 1 first; at 3–4 columns CSS order still places it after row 2.
// Deep links: the inline script right after the list hides, orders and indexes the cells for ?spices= / material= /
// budget= / art= / sort= before first paint, so a visitor from the home teaser never sees all 20 flash (no CLS). It
// drops values no box has ("gold") exactly as box-chooser does and says so in the count line ("No match for gold"), and
// it lights the chips, the "× All 20" chip, the matches' tags and the count line, so the first screen is right before
// the page's scripts mount (they load on idle, main.js). box-chooser then runs every later change.
// Motion §4.6 quiet layer: rows 3 and on stand up once as they enter (rotateX 10° + 24 px → flat, origin bottom, the
// shared in-view reveal) on the card inside each cell; rows 1–2 never animate (data-vi, the visible index, decides).
// The cell itself is left to the chooser's step-back and Flip. (Planned as a CSS view() timeline; changed because a
// position-linked timeline left every lower row at its first frame in the full-page review captures.)
// Weight: the first 8 cards (rows 1–2 at every width) serve AVIF with the WebP as fallback, so a 3× phone's first
// screen stays within the 350 KB budget (DESIGN-DIRECTION §4.12); the LCP card is preloaded as AVIF (pages/collection.js).
// Card → product: the card photo gets view-transition-name pdp-photo on the tap (the PDP gallery's first image).
import { escapeHtml, productsIn, getCollection, getProduct, cardItem, chooserFacets, linkAttrs, productPath } from '../../lib/data.js';
import { CHOOSER, STORE_REVIEWS, COLL_REVIEW } from '../../lib/curation.js';
import { stallCard } from '../../lib/components/stall-card.js';
import { preloadNear } from '../../lib/motion-base.js';

// Runs during parsing, right after the list (≈ 1.7 KB): the same match rule as box-chooser (fromUrl), no catalogue.
// Values no box has are dropped one by one; a choice that matches nothing shows all 20. Then the chooser's state is
// painted: pressed chips, "× All 20", .is-filtered (the phone rail sticks), lit tags, the count line and its note, the
// store-proof row after the fourth match (DOM order), and the rail (or the material row) scrolled so the first lit chip
// sits beside "× All 20" by box-chooser's showPressed() rule (fix round 3), so a deep link paints with it in view (again
// once the fonts have loaded, if the chooser has not mounted by then: the chips' widths change with Mukta 600).
const PREPAINT = `(function(){try{if(!location.search)return;var q=new URLSearchParams(location.search),g=document.currentScript.previousElementSibling,A={spices:'spices',material:'mat',budget:'budget',art:'art'},c=[].slice.call(g.querySelectorAll(':scope>[data-feat]')),f=function(e,a){return(e.getAttribute('data-'+a)||'').split(' ')},w={},drop=[],n=0,k,$=function(s){return[].slice.call(document.querySelectorAll(s))};for(k in A)(q.get(k)||'').toLowerCase().split(/[\\s,|]+/).filter(Boolean).forEach(function(x){if(c.some(function(e){return f(e,A[k]).indexOf(x)>-1})){(w[k]=w[k]||[]).push(x);n++}else drop.push(x)});var ok=function(e){for(var a in w)if(!w[a].some(function(x){return f(e,A[a]).indexOf(x)>-1}))return false;return true},none=n>0&&!c.some(ok);if(none){w={};n=0}var s=q.get('sort'),K={best:'best','price-asc':'price','price-desc':'price'}[s],d=s==='price-desc'?-1:1;if(K)c.sort(function(a,b){return d*(a.getAttribute('data-'+K)-b.getAttribute('data-'+K))||a.getAttribute('data-feat')-b.getAttribute('data-feat')});var on=c.filter(ok);c.forEach(function(e){var m=on.indexOf(e)>-1;e.hidden=!m;e.removeAttribute('data-vi');if(n&&m)e.classList.add('is-match')});on.concat(c.filter(function(e){return on.indexOf(e)<0})).forEach(function(e){g.appendChild(e)});on.forEach(function(e,i){e.setAttribute('data-vi',i)});var P=g.querySelector(':scope>.cg__proof'),a=on[3]||on[on.length-1];if(P&&a)a.after(P);if(n){g.classList.add('is-filtered');$('.bx').forEach(function(x){x.classList.add('is-filtered')});$('.bx [data-f][data-v]').forEach(function(b){var v=w[b.getAttribute('data-f')];if(v&&v.indexOf(b.getAttribute('data-v'))>-1&&!b.closest('[data-sheet]'))b.setAttribute('aria-pressed','true')});$('.bx [data-clear]').forEach(function(b){b.hidden=false});var R=document.querySelector('.bx [data-rail]'),h=R&&R.querySelector('[data-f][aria-pressed="true"]'),S=function(){if(R.scrollWidth>R.clientWidth+1){var X=R.querySelector(':scope>.bx__clear');R.scrollLeft=Math.max(0,h.offsetLeft-(parseFloat(getComputedStyle(R).paddingLeft)||0)-(X&&!X.hidden?X.offsetWidth+8:0))}else{var W=h.closest('.bx__chips');if(W&&W.scrollWidth>W.clientWidth+1)W.scrollLeft=Math.max(0,h.offsetLeft-W.firstElementChild.offsetLeft)}};if(h){S();document.fonts&&document.fonts.ready.then(function(){if(!document.documentElement.classList.contains('is-mounted'))S()})}var p=on.map(function(e){return+e.getAttribute('data-price')}),lo=Math.min.apply(0,p),hi=Math.max.apply(0,p),r=function(x){return'₹'+x.toLocaleString('en-IN')};$('[data-coll-n]').forEach(function(x){x.textContent=on.length+' of '+c.length});$('[data-coll-range]').forEach(function(x){x.textContent=lo===hi?r(lo):r(lo)+'–'+r(hi)})}var L=document.querySelector('.ch__count');if(L&&(drop.length||none)){var m=document.createElement('span');m.className='ch__miss';m.textContent=(drop.length?'No match for '+drop.join(', '):'No match')+(n?' · ':': showing all '+c.length);L.insertBefore(m,L.firstChild);if(!n)L.classList.add('is-miss')}}catch(e){}})();`;

export function render() {
  const list = productsIn('spice-boxes');
  const best = getCollection(CHOOSER.bestCollection)?.product_handles || [];
  const rank = (h) => { const i = best.indexOf(h); return i < 0 ? 9999 : i; };
  const cells = list.map((p, i) => {
    const f = chooserFacets(p);
    const attrs = `data-feat="${i}" data-best="${rank(p.handle)}" data-price="${p.price_min}" data-spices="${f.spices.join(' ')}" data-mat="${f.material.join(' ')}" data-budget="${f.budget.join(' ')}" data-art="${f.art.join(' ')}" data-vi="${i}"`;
    return `<li class="cg__cell" data-handle="${escapeHtml(p.handle)}" ${attrs}>${stallCard(cardItem(p), { tag: 'div', track: 'collection_card_add', eager: i < 2, priority: i === 0, low: i === 1, mark: true, avif: i < 8 })}</li>`;
  });
  // Store proof after row 2 (CSS order by the visible index, at every column count; in the DOM after the fourth card):
  // the store's own heading with its count (the live reviews page, marked ↗), and one verbatim review about a box in
  // this grid with that box named (its product page).
  const rev = getProduct(COLL_REVIEW.handle);
  const revName = rev ? cardItem(rev).name : '';
  const proof = `<li class="cg__proof"><figure class="cg__quote">
    <p class="cg__proof-tag">Let customers speak for us · <a class="cg__proof-n" ${linkAttrs('/pages/reviews')} data-track="collection_proof" data-track-value="reviews">from ${STORE_REVIEWS} reviews</a></p>
    <blockquote class="cg__q"><p>“${escapeHtml(COLL_REVIEW.text)}”</p></blockquote>
    <figcaption class="cg__by"><span>${escapeHtml(COLL_REVIEW.name)}${revName ? `, on <a class="cg__by-a" ${linkAttrs(productPath(COLL_REVIEW.handle))} data-track="collection_proof" data-track-value="product">${escapeHtml(revName)}</a>` : ''}</span></figcaption>
  </figure></li>`;
  return `<section class="cg" data-section="coll-grid" aria-label="${list.length} spice boxes">
  <div class="container">
    <p class="visually-hidden" aria-live="polite" data-coll-live></p>
    <ul class="cards cg__grid" role="list" data-grid>${cells.slice(0, 4).join('')}${proof}${cells.slice(4).join('')}</ul><script>${PREPAINT}</script>
  </div>
</section>`;
}

export function mount(el) {
  preloadNear(el); // starts after load + idle (lib/motion-base.js)
  const grid = el.querySelector('[data-grid]');
  // Rows 3+ (by visible index, at the current column count) stand up once in view: main.js runs initReveals after the
  // mounts. The sections mount after first paint, maybe mid-scroll: only cards still below the screen are marked, so
  // a card the visitor can already see never snaps back to the pose.
  const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length || 2;
  grid.querySelectorAll('.cg__cell').forEach((c) => {
    if (c.hidden || +c.dataset.vi < cols * 2 || c.getBoundingClientRect().top < innerHeight) return;
    c.firstElementChild.setAttribute('data-reveal', '');
  });
  // Card → product page: the tapped card's photo morphs into the gallery's first image (cross-document View Transition).
  grid.addEventListener('click', (e) => {
    const a = e.target.closest('a.card__link[href]');
    if (!a || a.hasAttribute('data-unbuilt')) return;
    const photo = a.closest('.card')?.querySelector('.card__img:not(.card__img--alt)');
    if (photo) photo.style.viewTransitionName = 'pdp-photo';
  });
}
