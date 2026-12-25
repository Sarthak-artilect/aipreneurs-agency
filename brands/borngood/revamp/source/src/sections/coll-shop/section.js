// Shopify port: sections/main-collection-product-grid.liquid (+ snippets/job-chips.liquid, snippets/facets.liquid,
// snippets/product-card.liquid). Job chips map to product tags (detergent, conditioner, stain-wrinkle, tablets);
// the filter sheet maps to Storefront filtering on variant options (pack size, fragrance) and price; sort maps to
// collection sort_by, with "₹ per litre" as a metafield sort (computed from the variant title and price).
// Collection §5 rows 2–4 (CRO-SPEC C2, C3, C4, C5; DESIGN-DIRECTION §4.6 "Wave sort").
// - Job chips from the product titles: all · detergents (5) · fabric conditioner (1) · stain & wrinkle (2) · tablets (2).
//   A tap swaps the chip's reason line (verbatim, source per line; two lines with "more") and sends one label-blue
//   wave with a paper crest across the screen under the chip row: desktop left → right (body 70 % of the grid width,
//   950 ms), phones bottom → top (already entering at frame 0, 72 px crest on its top edge, 600 ms). It is a wipe:
//   ahead of it a snapshot of the old state, behind it the cards already re-ordered (matches first with their ring,
//   then a quiet "other clothing care" divider), so the only thing seen moving is the band (see wave()).
// - Row 2 is the resting-page signature (feature(): the Fragrance Liquid Laundry Detergent, the kinetic word cut by
//   the bottle). Hidden while a chip or a filter is on.
// - Filter & sort sheet: pack size and fragrance (in-stock variant options), price; sort featured / price / ₹ per load /
//   ₹ per litre (both computed). Options that would leave nothing are greyed BEFORE the tap; a card shows the first
//   pack that meets the active filters (its own photo, price and unit), and its add then adds that pack at once.
// - Trust line under the chips (brand.trustShort; shorter forms on phones). 10 store cards, 2-col phone / 3 / 5-col
//   desktop; the first row is inside the first phone screen (also at 375 × 667) and never animates in.
// - Sticky phone bar after the header: one solid pill "shop all 43 products" (CRO-SPEC S7).
import { escapeHtml, formatPrice, img, srcset, linkAttrs } from '../../lib/data.js';
import { roomProducts, cardItem, packsOf, litresOf, SHOP_ALL, shopAllAttrs } from '../../lib/curation.js';
import { storeCard, addPayload, cardLabel } from '../../lib/components/store-card.js';
import { brand } from '../../lib/brand.js';
import { stickyBar } from '../../lib/components/sticky-bar.js';
import { mountBar } from '../../lib/sticky-bar.js';
import { waveSvg, WAVE_W, WAVE_H } from '../../lib/wave.js';
import { gsap, ScrollTrigger, mm, flipReflow, loadFlip, afterFirstPaint, prefersReduced, isPhone, stopScroll, startScroll, playInView, maskWipe, EASE_WAVE, EASE_OUT } from '../../lib/motion.js';
import { readIndex } from '../../lib/ui.js';

const HANDLE = 'clothing-care-laundry-products';
const TRACK = 'collection_card_add';

/** Jobs from the product titles. Reason lines verbatim, each with its source. */
const JOBS = [
  { key: 'all', label: 'all',
    why: 'Our laundry detergents, fabric conditioners and stain removers are lab tested and proven for their cleaning and stain removal efficacy.' }, // collections__clothing-care-laundry-products.md
  { key: 'detergents', label: 'detergents', handles: ['fragrance-detergents', 'born-good-fragrance-free-laundry-detergent', 'anti-microbial-detergent', 'colour-protect-detergent', 'plant-based-concentrated-liquid-laundry-detergent'],
    why: 'All our products are detergents formulated to clean clothes and remove stains. However, they are not additives and are meant to be used independently.', more: true }, // pages__faqs.md
  { key: 'conditioner', label: 'fabric conditioner', handles: ['fabric-conditioner-born-good'],
    why: 'Add it to the last rinse cycle of your wash for optimum benefits.' }, // products.json fabric-conditioner-born-good description
  { key: 'stain', label: 'stain & wrinkle', handles: ['eco-friendly-stain-remover-for-all-clothes', 'eco-friendly-fabric-wrinkle-remover-liquid'],
    why: 'For best results, use the fabric stain remover immediately after a stain is made.' }, // collections__clothing-care-laundry-products.md
  { key: 'tablets', label: 'tablets', handles: ['plant-based-fabric-whitener-tablets', 'plant-based-laundry-detergent-tablets'],
    why: 'The convenience of our innovative tablet form eliminates the hassle of having to measure your detergents and all the spills that leave your laundry room in a mess.', by: 'Laundry Detergent Tablets' }, // products.json plant-based-laundry-detergent-tablets
];
const jobOf = (h) => JOBS.find((j) => j.handles?.includes(h))?.key || 'all';

/* Filter facets from in-stock variants only (products.json). Size bucket: total litres where the pack is in litres,
   "ml" for 100–500 ml sprays, "tablets" for the 22-load boxes. */
const sizeOf = (title) => {
  const l = litresOf(title);
  if (l) return `${l}L`;
  if (/\d\s*ml\b/i.test(title)) return 'ml';
  if (/loads/i.test(title)) return 'tab';
  return 'other';
};
const SIZE_LABEL = { ml: '100–500 ml', '1L': '1 L', '2L': '2 L', '3L': '3 L', '4L': '4 L', '5L': '5 L', tab: 'tablets (22 loads)' };
const PRICE = [
  { key: 'u200', label: 'under ₹200', test: (p) => p < 200 },
  { key: '200', label: '₹200 – ₹499', test: (p) => p >= 200 && p < 500 },
  { key: '500', label: '₹500 and up', test: (p) => p >= 500 },
];
const SORTS = [
  { key: 'featured', label: 'featured' },
  { key: 'price-asc', label: 'price: low to high' },
  { key: 'price-desc', label: 'price: high to low' },
  { key: 'perload', label: '₹ per load (computed)' },
  { key: 'perl', label: '₹ per litre: low to high (computed)' },
];

function facets(products) {
  return products.map((p) => ({
    h: p.handle,
    packs: packsOf(p).map((k) => ({ t: k.title, s: sizeOf(k.title), f: k.title.includes(' / ') ? k.title.split(' / ')[0] : '', p: k.price, l: k.perL, d: k.perLoad })),
  }));
}

/* Trust line under the chips: the brand's short forms (lib/brand.js trustShort), and on phones a shorter set of the same
   three facts so it holds one or two rows (policies__shipping-policy.md, pages__faqs.md, as brand.trustShort). */
const TRUST_PHONE = ['Free over Rs. 299', 'ships in 1-2 business days', 'replacement if damaged'];
const trust = () => `<p class="trust-line wsort__trust">${brand.trustShort.map((t, i) => `<span><span class="wsort__tl">${escapeHtml(t)}</span><span class="wsort__ts" aria-hidden="true">${escapeHtml(TRUST_PHONE[i])}</span></span>`).join('<span class="trust-line__dot" aria-hidden="true">·</span>')}</p>`;

/* ---- The resting-page signature (§4.1 echo): one editorial break in row 2 (after row 1 on desktop, after card 2 on
   phones; CSS grid-row: 2, so it never moves while the grid re-orders). The Fragrance Liquid Laundry Detergent in its
   Brazilian Rosewood 1 L Bottle (the pack its photo shows), large on its own sampled ground; the kinetic "laundry" huge
   behind it, cut by the bottle's silhouette (the home hero's mask, public/img/masks); the label wave rises at its foot
   and the word stretches wdth 75 → 100 as it scrolls into view (desktop ScrollTrigger once at 75 %; phones playInView
   at 40 %, the same frames). Reduced motion: the end frame. Facts: cardItem() (price, MRP, pack, 4.8 and 438 verbatim,
   per load computed at the stated 40 ml); the "for" line verbatim from pages__faqs.md. Tonal add (one solid button per
   screen); the pack chip opens the pack sheet (13 in-stock packs). Hidden while a chip or filter is on. ---- */
const FEATURE = { handle: 'fragrance-detergents', for: 'everyday clothes, inner wear, bedroom linen and towels' }; // pages__faqs.md
function feature() {
  const c = cardItem(FEATURE.handle);
  const ph = c.img;
  const mask = `url(${img(`masks/${ph.file.replace(/\.webp$/, '.png')}`)})`;
  const [frag, size] = c.pack.split(' · ');
  const r = c.reviews;
  return `<li class="wfeat" data-ground="laundry" data-feature style="--ground:${ph.ground}">
  <div class="wfeat__stage" aria-hidden="true">
    <img class="wfeat__img${ph.badge ? ' wfeat__img--badge' : ''}" src="${img(ph.file.replace(/\.webp$/, '-960.webp'))}" srcset="${srcset(ph.file, ph.w)}" sizes="(max-width: 767px) 80vw, 40vw" width="${ph.w}" height="${ph.h}" alt="" loading="lazy" decoding="async">
    <p class="wfeat__word" style="-webkit-mask-image:linear-gradient(#000 0 0),${mask};mask-image:linear-gradient(#000 0 0),${mask}"><span class="wfeat__word-t" data-feat-word>laundry</span></p>
  </div>
  <div class="wfeat__wave wipe" aria-hidden="true" data-feat-wave><div class="wipe__in">${waveSvg({ cls: 'wfeat__wave-svg', fill: 'var(--metal)', band: 'var(--paper)', strokeWidth: 3 })}<span class="wfeat__wave-fill"></span></div></div>
  <div class="wfeat__copy">
    <h3 class="wfeat__name"><a class="wfeat__link" ${linkAttrs(c.live)}>${escapeHtml(c.title)}</a></h3>
    <p class="wfeat__rev"><span aria-hidden="true">★</span> ${escapeHtml(r.star)}<span class="visually-hidden"> out of 5</span> · ${r.count} reviews<a class="card__fn" href="#pooled-note" aria-label="About this review count">*</a></p>
    <p class="wfeat__price"><span class="t-price">${formatPrice(c.price)}</span> <span class="t-mrp">MRP <s>${formatPrice(c.mrp)}</s></span> <span class="wfeat__unit t-mono" title="computed: listed price ÷ ${c.loads} loads at the stated ${c.doseMl} ml dose">${formatPrice(c.perLoad)}/load at ${c.doseMl} ml*</span></p>
    <p class="wfeat__acts">
      <button class="wfeat__pack" type="button" data-sheet="${escapeHtml(c.handle)}" data-sheet-track="collection_feature_add" data-track="collection_feature_pack_open" data-track-value="${escapeHtml(c.handle)}" aria-haspopup="dialog"><span class="wfeat__pack-k">pack</span> ${escapeHtml(frag)} · ${escapeHtml(size)} <span class="wfeat__pack-n">${c.packs.length} packs</span></button>
      <button class="btn btn--tonal wfeat__add" type="button" data-add="${addPayload(c)}" data-track="collection_feature_add" aria-label="Add to bag: ${escapeHtml(cardLabel(c))}">Add to bag · ${formatPrice(c.price)}</button>
    </p>
  </div>
  <p class="wfeat__for"><span class="wfeat__for-k">for</span> “${escapeHtml(FEATURE.for)}”</p>
</li>`;
}

const chip = (j, n, on) => `<button class="wsort__chip" type="button" data-job="${j.key}" aria-pressed="${on}" data-track="collection_filter" data-track-value="job:${j.key}">${escapeHtml(j.label)} <span class="wsort__n">${n}</span></button>`;
const opt = (group, key, label) => `<button class="fs__opt" type="button" data-f="${group}" data-v="${escapeHtml(key)}" aria-pressed="false" data-track="collection_filter" data-track-value="${group}:${escapeHtml(key)}"><span>${escapeHtml(label)}</span> <span class="fs__n" data-n></span></button>`;

export function render() {
  const products = roomProducts(HANDLE);
  const data = facets(products);
  const sizes = [...new Set(data.flatMap((d) => d.packs.map((k) => k.s)))].filter((s) => SIZE_LABEL[s])
    .sort((a, b) => Object.keys(SIZE_LABEL).indexOf(a) - Object.keys(SIZE_LABEL).indexOf(b));
  const frags = [...new Set(data.flatMap((d) => d.packs.map((k) => k.f)).filter(Boolean))];
  const cards = products.map((p, i) => storeCard(cardItem(p), {
    track: TRACK, eager: i < 2, reveal: i >= 4, bar: true, unitFoot: true,
    attrs: `data-flip-id="${p.handle}" data-job="${jobOf(p.handle)}" data-i="${i}"`,
  }) + (i === 1 ? feature() : '')).join('');
  return `<section class="wsort" aria-labelledby="wsort-h" data-wsort>
  <div class="container">
    <div class="wsort__tools">
      <div class="wsort__chips" role="group" aria-label="Shop by job">
        <button class="wsort__chip wsort__chip--filter" type="button" data-fs-open aria-haspopup="dialog" aria-controls="fs" data-track="collection_filter_open">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>
          filter &amp; sort <span class="wsort__badge" data-fs-badge hidden></span>
        </button>
        <p class="wsort__status" data-status hidden><span data-status-t></span> <span aria-hidden="true">·</span> <button class="link-underline wsort__clear" type="button" data-fs-clear>clear filters</button></p>
        ${JOBS.map((j) => chip(j, j.key === 'all' ? products.length : products.filter((p) => jobOf(p.handle) === j.key).length, j.key === 'all')).join('')}
      </div>
    </div>
    <div class="wsort__slot">
      <div class="wsort__why" aria-live="polite" data-why hidden><p class="wsort__why-t" data-why-t></p><button class="wsort__more link-underline" type="button" data-why-more aria-expanded="false" hidden>more</button></div>
      ${trust()}
    </div>
    <h2 class="visually-hidden" id="wsort-h">Clothing care products</h2>
    <ul class="cards wsort__grid" role="list" data-grid data-reveal-group="80">${cards}</ul>
    <p class="wsort__note"><span aria-hidden="true">*</span> Per load and per litre are computed from the listed price: per load at the stated 40 ml dose, or the loads printed on the pack.</p>
    <p class="wsort__end"><a class="link-underline" href="#compare">Not sure which detergent? Compare them ↓</a></p>
  </div>
  <div class="wsort__clip" aria-hidden="true" data-clip><div class="wsort__ghost" data-ghost><div class="wsort__ghost-in"></div></div><div class="wsort__band" data-band>
    <span class="wsort__body"></span>
    <svg class="wsort__crest wsort__crest--x" viewBox="0 0 ${WAVE_H} ${WAVE_W}" preserveAspectRatio="none" focusable="false"><path d="M60 0 C14 200 14 400 60 600 S106 1000 60 1200 S14 1600 60 1800 S106 2200 60 2400 L0 2400 L0 0 Z" fill="var(--label-blue)"/><path d="M60 0 C14 200 14 400 60 600 S106 1000 60 1200 S14 1600 60 1800 S106 2200 60 2400" fill="none" stroke="var(--paper)" stroke-width="6" vector-effect="non-scaling-stroke"/></svg>
    <span class="wsort__crest wsort__crest--y">${waveSvg({ fill: 'var(--label-blue)', stroke: 'var(--paper)', strokeWidth: 5 })}</span>
  </div></div>
  <div class="fs" id="fs" role="dialog" aria-modal="true" aria-labelledby="fs-h" hidden data-fs>
    <div class="fs__scrim" data-fs-close></div>
    <div class="fs__panel" tabindex="-1">
      <div class="fs__top"><h2 class="fs__h" id="fs-h">filter &amp; sort</h2>
        <button class="icon-btn" type="button" data-fs-close><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg><span class="visually-hidden">Close</span></button></div>
      <fieldset class="fs__g"><legend>sort</legend><div class="fs__opts">${SORTS.map((s, i) => `<button class="fs__opt fs__opt--sort" type="button" data-sort="${s.key}" aria-pressed="${i === 0}" data-track="collection_sort" data-track-value="${s.key}">${escapeHtml(s.label)}</button>`).join('')}</div></fieldset>
      <fieldset class="fs__g"><legend>pack size</legend><div class="fs__opts">${sizes.map((s) => opt('s', s, SIZE_LABEL[s])).join('')}</div></fieldset>
      ${frags.length ? `<fieldset class="fs__g"><legend>fragrance</legend><div class="fs__opts">${frags.map((f) => opt('f', f, f)).join('')}</div></fieldset>` : ''}
      <fieldset class="fs__g"><legend>price</legend><div class="fs__opts">${PRICE.map((p) => opt('p', p.key, p.label)).join('')}</div></fieldset>
      <p class="fs__note">In-stock packs only. Options that would show nothing are greyed. ₹ per litre is computed from the listed price.</p>
      <div class="fs__foot">
        <button class="btn btn--ghost" type="button" data-fs-clear>clear</button>
        <button class="btn btn--solid" type="button" data-fs-close data-fs-show>show ${products.length} products</button>
      </div>
    </div>
  </div>
  <script type="application/json" data-facets>${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
  ${stickyBar({ shop: { label: `shop all ${SHOP_ALL.count} products`, attrs: shopAllAttrs(), track: 'collection_bar_shop' }, label: 'Shop Born Good' })}
</section>`;
}

/* ================= behaviour ================= */
const REASONS = Object.fromEntries(JOBS.map((j) => [j.key, j]));

export function mount(el) {
  // the grid reflow's Flip chunk, fetched after the first paint (never competes with the first card photo)
  if (!prefersReduced()) afterFirstPaint(loadFlip);
  const grid = el.querySelector('[data-grid]');
  const data = JSON.parse(el.querySelector('[data-facets]').textContent);
  const byH = Object.fromEntries(data.map((d) => [d.h, d]));
  const why = el.querySelector('[data-why]');
  const whyT = el.querySelector('[data-why-t]');
  const whyMore = el.querySelector('[data-why-more]');
  const band = el.querySelector('[data-band]');
  const clip = el.querySelector('[data-clip]');
  const fs = el.querySelector('[data-fs]');
  const panel = fs.querySelector('.fs__panel');
  const badge = el.querySelector('[data-fs-badge]');
  const status = el.querySelector('[data-status]');
  const showBtn = fs.querySelector('[data-fs-show]');
  const feat = grid.querySelector('[data-feature]');
  const state = { job: 'all', sort: 'featured', s: new Set(), f: new Set(), p: new Set() };
  const total = data.length;
  const shownPack = Object.fromEntries(data.map((d) => [d.h, null])); // null = the card's own (prerendered) pack
  const own = Object.fromEntries([...grid.children].map((li) => [li.dataset.handle, li.outerHTML.replace(' data-reveal', '')]));
  // Once the grid re-orders, the in-view entrance is over (and flipReflow's transforms must not meet a CSS transition).
  const settleReveal = () => grid.querySelectorAll('[data-reveal]').forEach((li) => { li.removeAttribute('data-reveal'); li.classList.remove('is-in'); li.style.removeProperty('--reveal-delay'); });

  const packOk = (k, skip) => (skip === 's' || !state.s.size || state.s.has(k.s))
    && (skip === 'f' || !state.f.size || state.f.has(k.f))
    && (skip === 'p' || !state.p.size || PRICE.some((r) => state.p.has(r.key) && r.test(k.p)));
  const firstPack = (d) => d.packs.find((k) => packOk(k));
  const active = () => state.s.size + state.f.size + state.p.size;

  /** A card for a given pack, built from the header's JSON index (same component, so the look never drifts). */
  function cardFor(handle, title) {
    const c = readIndex().find((x) => x.handle === handle);
    const k = c?.packs?.find((x) => x.title === title);
    if (!c || !k) return null;
    const shown = { ...c, pack: k.label, packTitle: k.title, price: k.price, mrp: k.mrp, litres: k.litres, perL: k.perL, loads: k.loads, perLoad: k.perLoad, img: k.img || null };
    // The filter fixed this pack, so the add adds it at once ("+ add · ₹699"), never a sheet asking again (#18).
    return storeCard(shown, { track: TRACK, reveal: false, bar: true, direct: true, unitFoot: true, attrs: `data-flip-id="${handle}" data-job="${jobOf(handle)}" data-i="${data.findIndex((d) => d.h === handle)}"` });
  }

  /** Facet counts and grey-out (before the tap): an option is disabled when it would leave nothing. */
  function counts() {
    fs.querySelectorAll('[data-f]').forEach((b) => {
      const g = b.dataset.f, v = b.dataset.v;
      const n = data.filter((d) => d.packs.some((k) => packOk(k, g) && (g === 's' ? k.s === v : g === 'f' ? k.f === v : PRICE.find((r) => r.key === v).test(k.p)))).length;
      const on = state[g].has(v);
      b.querySelector('[data-n]').textContent = n;
      const dis = n === 0 && !on;
      if (b.disabled !== dis) b.disabled = dis;
      b.setAttribute('aria-pressed', String(on));
    });
    const n = data.filter((d) => firstPack(d)).length;
    showBtn.textContent = `show ${n} product${n === 1 ? '' : 's'}`;
    const a = active();
    badge.hidden = !a; badge.textContent = a || '';
    status.hidden = !a;
    status.querySelector('[data-status-t]').textContent = `Showing ${n} of ${total}`;
  }

  /** Order: chip matches first, then the sort; filtered-out cards are hidden. */
  function order() {
    const val = (d) => {
      const k = firstPack(d) || d.packs[0];
      if (state.sort === 'price-asc') return k.p;
      if (state.sort === 'price-desc') return -k.p;
      if (state.sort === 'perl') return k.l ?? 1e9; // no litre pack (sprays, tablets): last
      if (state.sort === 'perload') { // the lowest ₹ per load among the packs the filters allow; none stated: last
        const v = d.packs.filter((x) => packOk(x) && x.d).map((x) => x.d);
        return v.length ? Math.min(...v) : 1e9;
      }
      return 0;
    };
    const items = [...grid.children].filter((li) => li.dataset.handle);
    const featured = (li) => Number(li.dataset.i);
    return items.sort((a, b) => {
      const ma = state.job === 'all' || a.dataset.job === state.job, mb = state.job === 'all' || b.dataset.job === state.job;
      if (ma !== mb) return ma ? -1 : 1;
      return (val(byH[a.dataset.handle]) - val(byH[b.dataset.handle])) || featured(a) - featured(b);
    });
  }

  function mutate() {
    // swap a card to the first pack that meets the filters, or back to its own prerendered pack
    for (const d of data) {
      const c = readIndex().find((x) => x.handle === d.h);
      let want = active() ? firstPack(d)?.t || null : null;
      if (want && want === c?.packTitle) want = null;
      if (want === shownPack[d.h]) continue;
      const html = want ? cardFor(d.h, want) : own[d.h];
      if (!html) continue;
      const t = document.createElement('template'); t.innerHTML = html.trim();
      grid.querySelector(`[data-handle="${d.h}"]`).replaceWith(t.content.firstElementChild);
      shownPack[d.h] = want;
    }
    grid.querySelector('.wsort__div')?.remove();
    // the editorial break belongs to the resting page: hidden while a chip or a filter is on
    const featOff = state.job !== 'all' || active() > 0;
    if (feat && feat.hidden !== featOff) feat.hidden = featOff;
    for (const li of grid.querySelectorAll('[data-handle]')) {
      const d = byH[li.dataset.handle];
      li.hidden = !firstPack(d);
      li.classList.toggle('is-match', state.job !== 'all' && li.dataset.job === state.job);
    }
    const sorted = order();
    grid.append(...sorted);
    if (feat) { const v = sorted.filter((li) => !li.hidden); if (v[1]) v[1].after(feat); } // DOM (tab) order = row 2
    // A quiet divider after the chip's matches: "other clothing care" (full row, not a card, not a flip target).
    const firstOther = state.job !== 'all' && sorted.find((li) => !li.hidden && li.dataset.job !== state.job);
    if (firstOther && sorted.some((li) => !li.hidden && li.dataset.job === state.job)) {
      const div = document.createElement('li');
      div.className = 'wsort__div'; div.setAttribute('aria-hidden', 'true'); div.innerHTML = '<span>other clothing care</span>';
      firstOther.before(div);
    }
  }

  /* ---- the wave band (§4.6): a wipe between the two states of the page under the chips. A clip box is fixed over
     the on-screen area from the chip row's foot to the screen's foot; inside it a snapshot of the OLD state (a clone
     of this section's content, at its old place) stays visible AHEAD of the band, and the real, already re-ordered
     grid shows BEHIND it. The snapshot's edge rides inside the band body (counter transforms, compositor only), so the
     only thing seen moving is the label-blue band with its paper crest: the cards never fly, the reason line and the
     ring are simply there once the band has passed. The clip paints above the grid (z 20 over a z 0 grid).
     Desktop: left → right, body 70 % of the grid width + a 40 px crest, 0.95 s. Phones: bottom → top, the band is
     already entering at frame 0 (crest top at 85 % of the area), body 60 % of the area under a 72 px crest (the home
     crest) pinned to its top edge, 0.6 s, so the matched cards (first) are uncovered by ~420 ms. ---- */
  const ghost = el.querySelector('[data-ghost]');
  const ghostIn = ghost.firstElementChild;
  const tools = el.querySelector('.wsort__tools');
  const D = { band: 0.95, phone: 0.6, crest: 72 };
  let run = null;
  const endWave = () => { run?.kill(); run = null; ghostIn.replaceChildren(); gsap.set(clip, { autoAlpha: 0 }); };

  /** Snapshot of the current (old) state, placed at its on-screen position inside the clip box. */
  function snapshot(box) {
    const src = el.querySelector(':scope > .container');
    const r = src.getBoundingClientRect();
    const copy = src.cloneNode(true);
    copy.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
    copy.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; i.decoding = 'sync'; });
    copy.querySelectorAll('[data-reveal]').forEach((n) => n.classList.add('is-in'));
    copy.className = `${src.className} wsort__copy`;
    copy.setAttribute('inert', '');
    Object.assign(copy.style, { left: `${r.left - box.left}px`, top: `${r.top - box.top}px`, width: `${r.width}px`, height: `${r.height}px` });
    ghostIn.replaceChildren(copy);
  }

  /** Measures the area, snapshots the old state and returns a function that starts the band (call after mutate). */
  function wave() {
    const top = Math.max(tools.getBoundingClientRect().bottom + 2, 0), bottom = innerHeight;
    if (bottom - top < 120) return null;
    endWave();
    const phone = isPhone();
    const g = grid.getBoundingClientRect();
    const box = phone ? { left: 0, top, width: document.documentElement.clientWidth, height: bottom - top }
      : { left: g.left - 12, top, width: g.width + 24, height: bottom - top };
    snapshot(box);
    band.classList.toggle('is-y', phone);
    gsap.set(clip, { ...box, autoAlpha: 1 });
    gsap.set([ghost, ghostIn], { x: 0, y: 0 });
    return () => {
      const W = box.width, H = box.height;
      if (phone) {
        const body = Math.round(H * 0.6), h = D.crest + body;
        gsap.set(band, { left: 0, width: '100%', top: 0, height: h, x: 0 });
        const p = { y: H * 0.85 };
        // the snapshot's foot rides just under the crest, in the solid part of the body: below it is the new state,
        // seen through the body's receding tail (it fades out, so only the crest edge reads as an edge)
        const write = () => { const e = Math.min(H, Math.max(0, p.y + D.crest + body * 0.15)); gsap.set(band, { y: p.y }); gsap.set(ghost, { y: e - H }); gsap.set(ghostIn, { y: H - e }); };
        write();
        run = gsap.to(p, { y: -h - 4, duration: D.phone, ease: 'power2.inOut', onUpdate: write, onComplete: endWave });
        return;
      }
      const w = Math.round(W * 0.7) + 40;
      gsap.set(band, { top: 0, height: '100%', left: 0, width: w, y: 0 });
      const p = { x: -w };
      const write = () => { const e = Math.min(W, Math.max(0, p.x + (w - 40) * 0.85)); gsap.set(band, { x: p.x }); gsap.set(ghost, { x: e }); gsap.set(ghostIn, { x: -e }); };
      write();
      run = gsap.to(p, { x: W + 4, duration: D.band, ease: 'power1.inOut', onUpdate: write, onComplete: endWave });
    };
  }

  function apply({ withWave = false, before } = {}) {
    counts();
    const targets = () => grid.querySelectorAll('[data-flip-id]');
    settleReveal();
    if (prefersReduced()) { before?.(); mutate(); return; }
    if (!withWave) { endWave(); flipReflow(targets(), mutate); return; }
    const go = wave(); // snapshot first (the old state), then the new state behind it
    before?.();
    mutate();
    if (go) go(); else flipReflow(targets(), () => {});
  }

  /* ---- job chips ---- */
  el.querySelectorAll('[data-job]').forEach((b) => {
    if (!b.matches('.wsort__chip')) return;
    b.addEventListener('click', () => {
      const key = b.dataset.job;
      if (key === state.job) return;
      state.job = key;
      el.querySelectorAll('.wsort__chip[data-job]').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.job === key)));
      const j = REASONS[key];
      const swap = () => {
        why.hidden = key === 'all';
        why.classList.remove('is-open');
        whyT.innerHTML = key === 'all' ? '' : `“${escapeHtml(j.why)}”${j.by ? ` <span class="wsort__by">— ${escapeHtml(j.by)}</span>` : ''}${j.more ? ' <a class="link-underline" href="#compare">which detergent is mine?</a>' : ''}`;
        whyMore.setAttribute('aria-expanded', 'false'); whyMore.textContent = 'more';
        // clamped to one line (it shares a fixed slot with the trust line, so the grid never moves on a chip tap);
        // "more" only when the line is cut (a layout read right after the write, once per tap)
        const cut = !why.hidden && whyT.scrollHeight > whyT.clientHeight + 2;
        if (whyMore.hidden === cut) whyMore.hidden = !cut;
      };
      apply({ withWave: true, before: swap });
    });
  });

  whyMore.addEventListener('click', () => {
    const open = !why.classList.contains('is-open');
    why.classList.toggle('is-open', open);
    whyMore.setAttribute('aria-expanded', String(open));
    whyMore.textContent = open ? 'less' : 'more';
  });

  /* ---- filter & sort sheet ---- */
  let opener = null;
  const html = document.documentElement;
  const open = (from) => {
    opener = from; fs.hidden = false; html.classList.add('dialog-open'); dispatchEvent(new CustomEvent('dialog:change')); stopScroll();
    counts();
    requestAnimationFrame(() => { fs.classList.add('is-open'); panel.focus(); });
  };
  const close = () => {
    if (fs.hidden) return;
    fs.classList.remove('is-open'); html.classList.remove('dialog-open'); dispatchEvent(new CustomEvent('dialog:change')); startScroll();
    const done = () => { fs.hidden = true; };
    prefersReduced() ? done() : setTimeout(done, 260);
    opener?.focus?.();
  };
  el.querySelector('[data-fs-open]').addEventListener('click', (e) => open(e.currentTarget));
  fs.addEventListener('click', (e) => {
    const o = e.target.closest('[data-f]');
    if (o && !o.disabled) {
      const set = state[o.dataset.f];
      set.has(o.dataset.v) ? set.delete(o.dataset.v) : set.add(o.dataset.v);
      return apply();
    }
    const s = e.target.closest('[data-sort]');
    if (s) {
      state.sort = s.dataset.sort;
      fs.querySelectorAll('[data-sort]').forEach((x) => x.setAttribute('aria-pressed', String(x === s)));
      return apply();
    }
    if (e.target.closest('[data-fs-close]')) close();
  });
  fs.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') return close();
    if (e.key !== 'Tab') return;
    const f = [...fs.querySelectorAll('button:not([disabled])')];
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  el.querySelectorAll('[data-fs-clear]').forEach((b) => b.addEventListener('click', () => {
    state.s.clear(); state.f.clear(); state.p.clear();
    apply();
  }));

  /* ---- the feature's moment: the label wave rises at its foot and the word stretches (same frames on every size) ---- */
  if (feat) {
    const fw = feat.querySelector('[data-feat-wave]');
    const word = feat.querySelector('[data-feat-word]');
    const ax = { wdth: 75, wght: 300 };
    const write = () => { word.style.fontVariationSettings = `"wdth" ${ax.wdth.toFixed(1)}, "wght" ${Math.round(ax.wght)}, "opsz" 96`; };
    const scene = () => gsap.timeline()
      .add(maskWipe(fw, { from: 1, to: 0, duration: 1.1, ease: EASE_WAVE }), 0)
      .fromTo(fw.querySelector('svg'), { xPercent: 0 }, { xPercent: -8, duration: 1.1, ease: EASE_WAVE }, 0)
      .fromTo(ax, { wdth: 75, wght: 300 }, { wdth: 100, wght: 800, duration: 0.9, ease: EASE_OUT, onUpdate: write }, 0.2);
    if (prefersReduced()) maskWipe(fw, { from: 1, to: 0 }); // end frame (the word's end axes are its CSS)
    else {
      write(); maskWipe(fw, { from: 1, to: 1 });
      mm.add('(min-width: 768px)', () => {
        const st = ScrollTrigger.create({ trigger: feat, start: 'top 75%', once: true, onEnter: () => scene() });
        return () => st.kill();
      });
      mm.add('(max-width: 767px)', () => playInView(feat, scene, { threshold: 0.4, replay: false, tapToReplay: false }));
    }
  }

  /* ---- sticky phone bar: after the header block, hidden over the footer ---- */
  mountBar(el.querySelector('[data-sbar]'), document.querySelector('[data-ch]') || el);
}
