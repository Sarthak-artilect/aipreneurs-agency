// Shopify port: sections/main-collection-product-grid.liquid (+ snippets/product-card.liquid, snippets/facets.liquid,
// snippets/trust-strip.liquid, snippets/match-pair.liquid; look tiles = section blocks "look" with product + x/y).
// Collection §2–6 (CRO C2–C7; first phone screen per CRO-SPEC §5):
//   2 The Wardrobe Switch: "wardrobe" chips, each with a 40 px round photo of its line, All · T-shirt PJs ·
//     Printed sets · Satin · Velvet with counts computed from the data (lib/wardrobe.js), sticky under the header. The
//     first-visit preview (col-head) moves the chip highlight with it (wardrobe 'preview'); the grid stays still. A tap morphs the H1 word (col-head), then a beat later
//     reflows the grid: the first 6 cards (phone 4, 480 ms) leave and enter, cards that stay glide (Flip 600 ms) or, when
//     already in place, re-deal (dip and settle, staggered); the rest swap at once. Tapped deep
//     in the grid, the page first scrolls to the grid top (400 ms), then reflows. Chips greyed when 0 sets would show.
//   3 Filters and sort: Size S–6XL with counts, price bands from real prices, 4 sorts. Phone: "Filter · Sort" opens a
//     bottom sheet (live results, "Show N sets" closes it); desktop: the same panel as a sticky left rail.
//     Options that would show 0 sets are greyed before the tap; AND across groups, OR inside a group.
//   4 Trust line under the filters: woven labels from brand.trust + the sale rule (refund policy, verbatim). Phones:
//     one swipeable row of short labels (the full line stays for screen readers).
//   5 Grid: one store card everywhere (lib/card.js: image, print-window second image, name, line · sizes, price, live
//     review count, "+" quick add → size sheet → bag). 24 then "Show more". After row 5 and row 10 a daylight look photo
//     with one hotspot (a 28 px pink ring with "+", on the trouser hem or the empty sky, never on a face or a print);
//     desktop: full width, photo half + copy half, copy centred. Look sets are ones not already in the first 24 cards. First two images eager (LCP); nothing in the first screen is revealed.
//   6 Make it a Match band after row 3: "Twin with your mini". Each pair shows both pieces at rest (her set ≈ 60 % + the
//     kids twin ≈ 40 % in one 4:5 frame) and both prices ("Her ₹1,799 · Mini ₹1,299–₹1,499"); "Just me / + Mini" sets
//     the sizes and what is added (lib/pairs.js, duo). Phone: 300 px slides so the next pair peeks in.
// Motion parity: print windows open on hover/focus (desktop) and in the screen's centre band (phone) via initCards.
import { escapeHtml, img, linkAttrs, formatPrice, lqipStyle, getProduct, productImages } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { cardData } from '../../lib/catalogue.js';
import { storeCard, initCards } from '../../lib/card.js';
import { makeDialog, closeIcon } from '../../lib/dialog.js';
import { Flip, gsap, mm, prefersReduced, smoothScrollTo, initReveals } from '../../lib/motion.js';
import { pairsFor, pairsHtml, mountPairs } from '../../lib/pairs.js';
import {
  LINES, lineOf, state, update, onChange, results, sizeCount, bandCount, SIZES, BANDS, SORTS, activeFilters, items,
} from '../../lib/wardrobe.js';

const PAGE = 24;
const TRACK = 'collection_card_add';
// Daylight look photos (DESIGN-DIRECTION §5 Collection 5): file, product, hotspot = the print point in % of the frame.
// Keep in step with scripts/collection-images.mjs.
// None of these sets is in the first 24 cards (Featured), so a look never repeats a card just above it.
const LOOKS = [
  { file: 'la-dolce-vita-nightwear-2.webp', index: 2, handle: 'la-dolce-vita-nightwear', spot: [80, 9] },
  { file: 'silly-sicily-polkas-nightwear-pink-1.webp', index: 1, handle: 'silly-sicily-polkas-nightwear-pink', spot: [56, 84] },
  { file: 'heart-velvet-nightwear-mehroon-1.webp', index: 1, handle: 'heart-velvet-nightwear-mehroon', spot: [46, 90] },
  { file: 'softie-pink-bow-string-nightwear-1.webp', index: 1, handle: 'softie-pink-bow-string-nightwear', spot: [84, 9] },
].filter((l) => cardData(l.handle));
const PAIRS = pairsFor([
  ['pretty-gangsta-tshirt-pjs-by-pc', 'pretty-gangsta-kids-tshirt-pjs-by-pc'],
  ['amalfi-tshirt-pjs-by-pc', 'amalfi-kids-tshirt-pjs-by-pc'],
  ['sardines-tshirt-pjs-by-pc', 'sardines-kids-tshirt-pjs-by-pc'],
  ['baddie-tshirt-pjs-by-pc', 'baddie-kids-tshirt-pjs-by-pc'],
  ['mon-cheri-tshirt-pjs-by-pc-copy', 'mon-cheri-kids-tshirt-pjs-by-pc'],
  ['soft-girl-era-tshirt-pjs-by-pc', 'soft-girl-era-kids-tshirt-pjs-by-pc'],
]);
// The trust line under the filters (C5): shipping, returns, the sale rule (this grid has Sale sets), delivery time and
// sale shipping. Owner decision 3: the returns and sale lines quote the written refund policy, no [confirm] tag.
// Phones: one swipeable row of short labels (DESIGN-DIRECTION §5 Collection row 4; collection fix round 3); the full
// verbatim line is always there for screen readers and desktop.
const TRUST = [
  { text: brand.trust[0].text, short: 'Free prepaid shipping in India' },
  { text: brand.trust[2].text, short: '15-day returns: store credit' },
  { text: brand.saleLine, short: brand.saleShort },
  { text: `${brand.trust[1].text} (about 12–15 during sales)`, short: 'Standard: 5–7 working days' }, // policies__shipping-policy.md
  { text: brand.saleShipLine, short: brand.saleShipLine },
];
const trustLine = () => `<ul class="trust trust--line trust--swipe" role="list" aria-label="Store promises">${TRUST.map((t) => `<li class="trust__i"><span class="trust__tag"><span class="trust__long">${escapeHtml(t.text)}</span><span class="trust__short" aria-hidden="true">${escapeHtml(t.short)}</span></span></li>`).join('')}</ul>`;

const lineCount = (key) => results({ ...state, line: key }).length;
// Chip thumbs after the first two load lazily at low priority so the first card photo (LCP) wins (fix round 3).
const chip = (l, i) => `<button class="chip switch__chip" type="button" aria-pressed="${l.key === state.line}" data-line="${l.key}" data-track="collection_switch" data-track-value="${l.key}">${l.thumb ? `<span class="switch__ph"><img src="${img(`t/${l.thumb}`)}" width="40" height="40" alt="" decoding="async"${i >= 2 ? ' loading="lazy" fetchpriority="low"' : ''}></span>` : ''}<span>${escapeHtml(l.chip)}</span><span class="switch__n">· <span class="t-num" data-n>${l.list.length}</span>${l.suffix ? ` ${escapeHtml(l.suffix)}` : ''}</span></button>`;
const opt = (kind, key, label, n) => `<button class="fopt t-num" type="button" aria-pressed="false" data-f${kind}="${escapeHtml(key)}" data-track="collection_filter" data-track-value="${kind}:${escapeHtml(key)}"${n ? '' : ' disabled'}><span>${escapeHtml(label)}</span> <span class="fopt__n" data-n>${n}</span></button>`;

function lookHtml(l, i) {
  const c = cardData(l.handle);
  const p = getProduct(l.handle);
  const im = productImages(p).find((x) => x.index === l.index) || { width: 928, height: 1152 };
  return `<li class="grid__band look-tile" data-look="${i}" data-handle="${l.handle}" data-fold-scope>
  <figure class="look-tile__fig">
    <span class="look-tile__media" data-fold-src${lqipStyle(l.file)}>
      <img src="${img(`w720/${l.file}`)}" srcset="${img(l.file)} 480w, ${img(`w720/${l.file}`)} 720w" sizes="(max-width: 767px) 92vw, 34vw" width="${im.width}" height="${im.height}" alt="${escapeHtml(c.img.alt)}" loading="lazy" decoding="async">
      <button class="look-tile__spot" type="button" style="left:${l.spot[0]}%;top:${l.spot[1]}%" data-quick="${l.handle}" data-quick-track="${TRACK}" data-track="collection_look_quick" aria-haspopup="dialog" aria-label="Shop this look: ${escapeHtml(c.name)}, ${formatPrice(c.price)}"><span class="look-tile__ring" aria-hidden="true">+</span></button>
    </span>
    <figcaption class="look-tile__cap">
      <p class="t-eyebrow">The look</p>
      <p class="look-tile__name"><a ${linkAttrs(c.live)}>${escapeHtml(c.name)}</a></p>
      <p class="t-small look-tile__var">${escapeHtml([c.line, c.range].filter(Boolean).join(' · '))}</p>
      <div class="look-tile__buy">
        <p class="look-tile__price">${c.from ? 'from ' : ''}<span class="t-price">${formatPrice(c.price)}</span></p>
        <button class="btn btn--solid look-tile__add" type="button" data-quick="${l.handle}" data-quick-track="${TRACK}" data-track="collection_look_quick" aria-haspopup="dialog">Add to bag · ${formatPrice(c.price)}</button>
      </div>
    </figcaption>
  </figure>
</li>`;
}

export function render() {
  const first = results().slice(0, PAGE);
  return `
<section class="colshop" data-section="col-shop" aria-label="All sleepwear for her">
  <div class="switch" data-switch>
    <div class="container">
      <div class="switch__row" role="group" aria-label="Choose a line">${LINES.map(chip).join('')}</div>
    </div>
  </div>
  <div class="container colshop__bar">
    <button class="fbtn" type="button" data-filter-open data-track="collection_filter_open" aria-haspopup="dialog" aria-controls="fsheet">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>
      Filter · Sort <span class="fbtn__n t-num" data-active-n hidden></span>
    </button>
    <p class="colshop__status t-small" data-status aria-live="polite"><span class="t-num">${first.length < items.length ? `${first.length} of ` : ''}${items.length}</span> sets · Featured</p>
  </div>
  <div class="container colshop__trust">${trustLine()}</div>
  <div class="container colshop__body">
    <div class="fsheet" id="fsheet" data-fsheet role="dialog" aria-modal="true" aria-labelledby="fsheet-h" hidden>
      <div class="fsheet__scrim" data-dialog-close></div>
      <div class="fsheet__panel">
        <div class="fsheet__top">
          <h2 class="fsheet__h" id="fsheet-h">Filter &amp; sort</h2>
          <button class="icon-btn fsheet__x" type="button" data-dialog-close>${closeIcon}<span class="visually-hidden">Close</span></button>
        </div>
        <div class="fsheet__body">
          <div class="fgroup">
            <label class="fgroup__h" for="fsort">Sort</label>
            <select class="fsort" id="fsort" data-sort data-track="collection_sort">${SORTS.map((s) => `<option value="${s.key}">${escapeHtml(s.label)}</option>`).join('')}</select>
          </div>
          <fieldset class="fgroup">
            <legend class="fgroup__h">Size</legend>
            <div class="fgroup__opts" data-group="size">${SIZES.map((s) => opt('size', s, s, sizeCount(s))).join('')}</div>
          </fieldset>
          <fieldset class="fgroup">
            <legend class="fgroup__h">Price</legend>
            <div class="fgroup__opts" data-group="band">${BANDS.map((b) => opt('band', b.key, b.label, bandCount(b))).join('')}</div>
          </fieldset>
          <p class="fgroup__fit t-small">Sizes are body measurements; tap + on a T-shirt PJs set for its size guide.</p>
        </div>
        <div class="fsheet__foot">
          <button class="btn btn--outline fsheet__clear" type="button" data-clear>Clear all</button>
          <button class="btn btn--solid fsheet__show" type="button" data-show data-track="collection_filter_show"><span>Show <span class="t-num" data-show-n>${items.length}</span> sets</span></button>
        </div>
      </div>
    </div>
    <div class="colshop__main">
      <ul class="grid" role="list" data-grid aria-label="Sets">
        ${first.map((x, i) => storeCard(x.c, { track: TRACK, eager: i < 2, reveal: i >= 4, cls: 'grid__card' })).join('')}
      </ul>
      <div class="colshop__more" data-more-wrap>
        <p class="t-small" data-more-text></p>
        <button class="btn btn--outline" type="button" data-more data-track="collection_load_more">Show more</button>
      </div>
    </div>
  </div>
  <template data-band-tpl>
    <li class="grid__band match-band" data-gband="match" data-chapter="match" aria-labelledby="mband-h">
      <div class="match-band__head">
        <p class="t-eyebrow">Make it a match</p>
        <h2 class="t-h2 match-band__h" id="mband-h">Twin with your mini</h2>
        <p class="t-small match-band__sub">The kids’ version of the same T-shirt PJs, sizes 2–12. Both prices shown; each set is priced on its own.</p>
      </div>
      ${pairsHtml(PAIRS, { id: 'cpair', label: 'Women’s sets with a kids twin', duo: true })}
    </li>
  </template>
</section>`;
}

export function mount(el) {
  const grid = el.querySelector('[data-grid]');
  const sw = el.querySelector('[data-switch]');
  const hdr = document.getElementById('header-root');
  const sheet = el.querySelector('[data-fsheet]');
  const status = el.querySelector('[data-status]');
  const moreWrap = el.querySelector('[data-more-wrap]');
  const moreBtn = el.querySelector('[data-more]');
  let shown = PAGE;

  /* ---- node cache: one <li> per product, reused across reflows so Flip can follow it ---- */
  const nodes = new Map();
  grid.querySelectorAll('[data-card]').forEach((n) => nodes.set(n.dataset.handle, n));
  const tpl = document.createElement('template');
  const nodeFor = (x, reveal = false) => {
    if (!nodes.has(x.handle)) {
      tpl.innerHTML = storeCard(x.c, { track: TRACK, reveal, cls: 'grid__card' }).trim();
      nodes.set(x.handle, tpl.content.firstElementChild);
    }
    return nodes.get(x.handle);
  };
  const band = el.querySelector('[data-band-tpl]').content.firstElementChild;
  // Lazy build (LCP): the Make it a Match band is wired when it nears the screen (800 px), not during first paint.
  let bandWired = false;
  const wireBand = () => { if (!bandWired) { bandWired = true; mountPairs(band, PAIRS, { prefix: 'collection_match', duo: true }); } };
  if ('IntersectionObserver' in window) {
    const bio = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { bio.disconnect(); wireBand(); } }, { rootMargin: '800px 0px' });
    bio.observe(band);
  } else wireBand();
  band.addEventListener('focusin', wireBand, { once: true });
  const looks = new Map();
  const lookFor = (i) => {
    if (!looks.has(i)) { tpl.innerHTML = lookHtml(LOOKS[i], i).trim(); looks.set(i, tpl.content.firstElementChild); }
    return looks.get(i);
  };
  const cols = () => Math.max(1, getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length);

  /** The ordered children for the current state: cards, the match band after row 3, looks after rows 5 and 10. */
  function sequence(list, all = list) {
    const n = cols();
    const out = [];
    const visible = new Set(all.map((x) => x.handle)); // looks of sets further down the results may lead earlier
    const lookPool = LOOKS.map((l, i) => ({ l, i })).filter(({ l }) => visible.has(l.handle));
    const showBand = (state.line === 'all' || state.line === 'tshirt') && !activeFilters();
    list.forEach((x, i) => {
      out.push(nodeFor(x, i >= 4 && !mounted));
      const row = (i + 1) / n;
      if (showBand && row === 3) out.push(band);
      if ((row === 5 || row === 10) && lookPool.length && i + 1 < list.length) {
        const { i: li } = lookPool.shift();
        out.push(lookFor(li));
      }
    });
    return out;
  }
  let mounted = false;
  const paintGrid = () => {
    const list = results();
    const page = list.slice(0, shown);
    const seq = sequence(page, list);
    // Write only what changed (keeps focus and running window transitions).
    seq.forEach((node, i) => { if (grid.children[i] !== node) grid.insertBefore(node, grid.children[i] || null); });
    while (grid.children.length > seq.length) grid.lastElementChild.remove();
    const left = list.length - page.length;
    moreWrap.hidden = left <= 0;
    el.querySelector('[data-more-text]').textContent = `Showing ${page.length} of ${list.length} sets`;
    moreBtn.textContent = `Show ${Math.min(PAGE, left)} more · ${left} left`;
    return { list, page };
  };

  /* ---- filters: counts and greyed options follow the state; written only when a value changes ---- */
  const setText = (node, v) => { if (node.textContent !== String(v)) node.textContent = v; };
  const paintControls = (list) => {
    el.querySelectorAll('[data-line]').forEach((b) => {
      const on = b.dataset.line === state.line;
      const n = b.dataset.line === state.line ? list.length : lineCount(b.dataset.line);
      b.setAttribute('aria-pressed', String(on));
      setText(b.querySelector('[data-n]'), n);
      b.disabled = !on && n === 0;
    });
    el.querySelectorAll('[data-fsize]').forEach((b) => {
      const on = state.sizes.has(b.dataset.fsize);
      const n = sizeCount(b.dataset.fsize);
      b.setAttribute('aria-pressed', String(on));
      setText(b.querySelector('[data-n]'), n);
      b.disabled = !on && n === 0;
    });
    el.querySelectorAll('[data-fband]').forEach((b) => {
      const on = state.bands.has(b.dataset.fband);
      const n = bandCount(BANDS.find((x) => x.key === b.dataset.fband));
      b.setAttribute('aria-pressed', String(on));
      setText(b.querySelector('[data-n]'), n);
      b.disabled = !on && n === 0;
    });
    const act = activeFilters();
    const badge = el.querySelector('[data-active-n]');
    badge.hidden = !act; setText(badge, act ? String(act) : '');
    setText(el.querySelector('[data-show-n]'), list.length);
    const sort = SORTS.find((s) => s.key === state.sort).label;
    status.innerHTML = `<span class="t-num">${list.length}</span> ${list.length === 1 ? 'set' : 'sets'} · ${escapeHtml(lineOf(state.line).chip)} · ${escapeHtml(sort)}`;
    dispatchEvent(new CustomEvent('wardrobe:count', { detail: { n: list.length } }));
  };

  /* ---- reflow (§4.5): the first cards leave and enter (desktop 6 cards, 600 ms; phone 4, 480 ms), the rest swap at once.
     A line change starts a beat after the H1 word (word morph, then the cards). Cards that stay glide to their new
     place (Flip); cards that go tip down and fade from where they were (a snapshot over the grid, removed after); cards
     that come rise in, staggered. Filters and sort use the same reflow without the beat. ---- */
  let dur = 0.6, phone = false;
  mm.add({ phone: '(max-width: 767px)', desk: '(min-width: 768px)' }, (ctx) => { phone = ctx.conditions.phone; dur = phone ? 0.48 : 0.6; });
  const LEAD = () => (phone ? 4 : 6);
  const leadCards = () => [...grid.children].filter((n) => n.matches('[data-card]')).slice(0, LEAD()).filter((n) => {
    const r = n.getBoundingClientRect(); return r.bottom > -40 && r.top < innerHeight + 40;
  });
  let flip = null, ghosts = [];
  const dropGhosts = () => { ghosts.forEach((g) => { gsap.killTweensOf(g); g.remove(); }); ghosts = []; };
  function reflow(why = 'filter') {
    if (prefersReduced()) { paintControls(paintGrid().list); initCards(grid); return; }
    flip?.progress(1).kill(); dropGhosts();
    const before = leadCards();
    const st = Flip.getState(before);
    const g0 = grid.getBoundingClientRect();
    const leave = before.map((n) => ({ n, r: n.getBoundingClientRect() }));
    const { list } = paintGrid();
    paintControls(list);
    initCards(grid);
    const after = leadCards();
    const kept = new Set(after);
    const delay = why === 'line' ? dur * 0.35 : 0;
    // Leaving cards: a still snapshot where each one was, tipping down and fading out.
    leave.filter(({ n }) => !kept.has(n) && !n.isConnected).forEach(({ n, r }, i) => {
      const g = n.cloneNode(true);
      g.removeAttribute('data-card'); g.removeAttribute('data-reveal'); g.inert = true; g.setAttribute('aria-hidden', 'true');
      g.classList.add('grid__ghost');
      Object.assign(g.style, { left: `${r.left - g0.left}px`, top: `${r.top - g0.top}px`, width: `${r.width}px`, height: `${r.height}px` });
      grid.append(g); ghosts.push(g);
      gsap.fromTo(g, { opacity: 1, y: 0, scale: 1 }, { opacity: 0, y: 28, scale: 0.94, duration: dur * 0.7, delay: delay * 0.5 + i * 0.03, ease: 'power2.in', onComplete: () => { g.remove(); ghosts = ghosts.filter((x) => x !== g); } });
    });
    const entering = after.filter((n) => !before.includes(n));
    // A line whose first cards are already in place (All → T-shirt PJs: the T-shirt sets lead both) re-deals them: each
    // dips and settles, staggered, so the tap still shows on the grid. Filters and sort leave unmoved cards still.
    const r0 = new Map(leave.map(({ n, r }) => [n, r]));
    const unmoved = after.filter((n) => { const a = r0.get(n), r = n.getBoundingClientRect(); return a && Math.abs(a.left - r.left) < 2 && Math.abs(a.top - r.top) < 2; });
    gsap.set(entering, { opacity: 0, y: 40 });
    flip = Flip.from(st, {
      targets: after.filter((n) => before.includes(n) && !unmoved.includes(n)), duration: dur, delay, ease: 'power3.inOut', absolute: false, scale: false,
    });
    flip.add(gsap.to(entering, { opacity: 1, y: 0, duration: dur, stagger: 0.05, ease: 'power3.out', clearProps: 'opacity,transform' }), delay + dur * 0.1);
    if (why === 'line' && unmoved.length) {
      flip.add(gsap.timeline()
        .to(unmoved, { y: 18, scale: 0.97, opacity: 0.55, duration: dur * 0.35, stagger: 0.05, ease: 'power2.in' })
        .to(unmoved, { y: 0, scale: 1, opacity: 1, duration: dur * 0.65, stagger: 0.05, ease: 'power3.out', clearProps: 'opacity,transform' }, dur * 0.35), delay);
    }
  }

  /* ---- the Wardrobe Switch ---- */
  const gridTop = () => grid.getBoundingClientRect().top - sw.offsetHeight - 8;
  /* ---- the first-visit preview (col-head): the chip highlight follows, nothing else moves ---- */
  const row = el.querySelector('.switch__row');
  const pv = (key) => {
    row.classList.toggle('is-pv', key !== state.line);
    el.querySelectorAll('[data-line]').forEach((b) => b.classList.toggle('is-pv', key !== state.line && b.dataset.line === key));
  };
  onChange(({ why, key }) => {
    if (why === 'preview') { pv(key); return; }
    pv(state.line);
    shown = PAGE;
    if (why === 'line' && gridTop() < 0) {
      // Tapped on the sticky chips deep in the grid: go to the top of the grid first (400 ms), then reflow.
      smoothScrollTo(grid, { offset: -(sw.offsetHeight + (hdr?.offsetHeight || 0) + 8), duration: 0.4 });
      setTimeout(() => reflow('line'), prefersReduced() ? 0 : 420);
      return;
    }
    reflow(why);
  });
  el.querySelectorAll('[data-line]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.line === state.line) return;
    // A size or price kept from another line could empty this one: drop the filters that would.
    const keep = { sizes: new Set(state.sizes), bands: new Set(state.bands) };
    if (!results({ ...state, ...keep, line: b.dataset.line }).length) { keep.sizes.clear(); keep.bands.clear(); }
    update({ line: b.dataset.line, ...keep }, 'line');
  }));
  el.addEventListener('click', (e) => {
    const s = e.target.closest('[data-fsize]'), p = e.target.closest('[data-fband]');
    if (!s && !p) return;
    const b = s || p;
    if (b.disabled) return;
    const set = new Set(s ? state.sizes : state.bands);
    const key = s ? b.dataset.fsize : b.dataset.fband;
    set.has(key) ? set.delete(key) : set.add(key);
    update(s ? { sizes: set } : { bands: set });
  });
  el.querySelector('[data-sort]').addEventListener('change', (e) => update({ sort: e.target.value }));
  el.querySelector('[data-clear]').addEventListener('click', () => {
    el.querySelector('[data-sort]').value = 'featured';
    update({ sizes: new Set(), bands: new Set(), sort: 'featured' });
  });
  moreBtn.addEventListener('click', () => {
    const firstNew = results()[shown];
    shown += PAGE;
    paintGrid();
    initCards(grid); initReveals(grid);
    nodes.get(firstNew?.handle)?.querySelector('.card__link')?.focus({ preventScroll: true });
  });

  /* ---- Filter · Sort: bottom sheet on phones, the same panel as a sticky rail from 1024 px ---- */
  const dlg = makeDialog(sheet, { initialFocus: '.fsheet__h' });
  sheet.querySelector('.fsheet__h').tabIndex = -1;
  el.querySelector('[data-filter-open]').addEventListener('click', (e) => dlg.open(e.currentTarget));
  sheet.querySelector('[data-show]').addEventListener('click', () => dlg.close());
  addEventListener('wardrobe:filter', (e) => dlg.open(e.detail?.opener)); // the phone bar's "Filter & sort"
  const rail = matchMedia('(min-width: 1024px)');
  const asRail = () => {
    if (rail.matches) { if (dlg.isOpen()) dlg.close(); sheet.hidden = false; sheet.removeAttribute('role'); sheet.removeAttribute('aria-modal'); sheet.setAttribute('aria-label', 'Filter and sort'); }
    else { sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.removeAttribute('aria-label'); if (!sheet.classList.contains('is-open')) sheet.hidden = true; }
  };
  rail.addEventListener('change', asRail); asRail();

  /* ---- the chips sit under the header while it shows (header hides on scroll down) ---- */
  if (hdr) new MutationObserver(() => sw.classList.toggle('is-under', !hdr.classList.contains('is-hidden'))).observe(hdr, { attributes: true, attributeFilter: ['class'] });

  // First paint: the server-rendered first 24 stay; add the bands for the real column count.
  paintGrid();
  paintControls(results());
  mounted = true;
  addEventListener('resize', (() => { let t; return () => { clearTimeout(t); t = setTimeout(paintGrid, 200); }; })(), { passive: true });
}
