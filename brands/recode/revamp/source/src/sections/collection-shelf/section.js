// Shopify port: sections/main-collection.liquid (+ assets/collection-shelf.js: facets, sort, ribbon). Markup lives in
// ./markup.js and is prerendered into collections/best-lipsticks/index.html; this file adds behaviour and motion.
// No GSAP on this page (DESIGN-DIRECTION §3 "Load order"): CSS, IntersectionObserver, drawStroke and the Web Animations API.
//
// Moment 4 "Swipe ribbon" (§4.4), one file for both devices (phone = same logic, 10 px stroke, 2-column rows):
//   Ribbon: a 14 px (phone 10 px) zig-zag stroke under the sticky chips. ONE progress value drives the stroke, the
//   crayon at its tip and the display count: products in card rows whose top has passed under the sticky bar (so it
//   reads "00 / 23" at load and fills from 0 when the grid top meets the bar; True Stay advances it by its 8 shades);
//   each row step eases in 360 ms. "23 / 23" lands exactly when the stroke completes.
//   Its gradient holds every product's colour in grid order; the Velvet Vibes crayon cut-out (tilted 30°, nib on the
//   stroke end) rides the tip, so it visibly draws the stroke.
//   Payoff: when the last card row has passed the bar, a second, thicker pass (desktop 20 px, phone 14 px) draws over
//   the ribbon (drawStroke 600 ms --ease-swipe) and the readout turns into "Every lipstick, swiped." Scrolling back up
//   undoes it. rAF on scroll, writes only on change.
//   End-of-grid payoff (fix round 3): under the last card row the whole shelf's colour range lands as ONE full-width
//   stroke (desktop 40 px, phone 26 px; seven swings, one per weekday), drawn once in view over 1100 ms
//   (playStrokesInView, same on both widths), with "23 / 23 · Every shade, swiped." in display type.
//   Reduced motion: the full ribbon and its thick pass are drawn statically; the count still follows scroll.
// Feature tiles (Velvet Vibes 05 after 4 cards, True Stay 01 after 12; 2 x 2 desktop, full width phone): the shade's
//   zig-zag at poster scale draws once when the tile is 50 % in view, 1000 ms --ease-swipe (drawStroke, same on both
//   widths; reduced motion: drawn). Hidden while a filter is on, so a filtered grid never has a 2 x 2 hole.
// "The Week" band (inside the grid after row 2 desktop / row 4 phone): seven weekday swipes draw once in view,
//   Sunday → Saturday, 80 ms apart, 500 ms each (playStrokesInView, both widths), and are the shade picker for its Add.
//   Card dot → stroke: desktop on hover (pointerenter), phone once when the card is ≥ 50 % in view; drawStroke 500 ms.
//   Chip reflow: a FLIP on the Web Animations API (≤ 480 ms) instead of GSAP Flip, to keep the page GSAP-free.
// Moment 5 "Swatch-morph" (§4.5): on navigation to a built product page the clicked card's swatch mark and packshot get
//   view-transition names (shade-swipe, pdp-hero); cross-document View Transitions do the rest.
// Reduced motion: ribbon drawn full, dots shown as strokes, filters change instantly.
import { render as markup, ribbonStops, vvRoute, vvPrice } from './markup.js';
import '../shade-help/section.css';
import { mountCards } from '../../lib/card.js';
import { mountBar } from '../../lib/sticky-bar.js';
import { drawStroke, prefersReduced, smoothScrollTo, playStrokesInView } from '../../lib/motion-lite.js';

export const render = markup;
export const ssr = 'collection-shelf';

const pad = (n) => String(n).padStart(2, '0');

export function mount(el) {
  mountCards();
  const grid = el.querySelector('[data-grid]');
  const items = [...grid.querySelectorAll(':scope > .shelf__item')];
  const week = grid.querySelector('[data-week]');
  const help = grid.querySelector('[data-help]');
  const feats = [...grid.querySelectorAll('[data-feat]')].map((li) => ({ li, after: li.dataset.feat === 'vv05' ? 4 : 12 }));
  const chips = [...el.querySelectorAll('.chip[data-f]:not(.chip--all)')];
  const allChip = el.querySelector('.chip--all');
  const allLabel = el.querySelector('[data-all-label]');
  const sortSel = el.querySelector('[data-sort]');
  const bar = el.querySelector('[data-bar]');
  const status = el.querySelector('[data-status]');
  const seenEl = el.querySelector('[data-seen]');
  const totalEl = el.querySelector('[data-total]');
  const grad = el.querySelector('[data-grad]');
  const ink = el.querySelector('.shelf__rib-ink');
  const ribWrap = el.querySelector('[data-rib]');
  const tip = el.querySelector('[data-tip]');
  const pay = el.querySelector('[data-pay]');
  const ribbon = el.querySelector('.shelf__ribbon');
  const end = el.querySelector('[data-end]');
  const gradEnd = el.querySelector('[data-grad-end]');
  const reduced = prefersReduced();
  const state = { format: null, finish: null, stock: null, sort: 'featured' };

  /* ---------- Filters (format · finish · stock, AND across groups) and sort ---------- */
  const has = (li, g, v) => (g === 'stock' ? li.dataset.stock === '1' : (li.dataset[g] || '').split(' ').includes(v));
  const passes = (li, skip) => ['format', 'finish', 'stock'].every((g) => g === skip || !state[g] || has(li, g, state[g]));
  const nOf = (list) => list.reduce((a, li) => a + Number(li.dataset.n), 0);
  const visible = () => items.filter((li) => !li.hidden);

  function order(list) {
    const by = { featured: (a, b) => a.dataset.order - b.dataset.order, 'price-asc': (a, b) => a.dataset.price - b.dataset.price || a.dataset.order - b.dataset.order, 'price-desc': (a, b) => b.dataset.price - a.dataset.price || a.dataset.order - b.dataset.order }[state.sort];
    // Sold-out always last, whatever the sort (C-8).
    return [...list].sort((a, b) => (b.dataset.stock - a.dataset.stock) || by(a, b));
  }

  function syncChips() {
    for (const c of chips) {
      const [g, v] = c.dataset.f.split(':');
      const on = state[g] === v;
      const n = nOf(items.filter((li) => passes(li, g) && has(li, g, v)));
      c.setAttribute('aria-pressed', String(on));
      c.querySelector('[data-n]').textContent = n;
      // Impossible options are greyed before the tap (never an empty grid).
      c.disabled = !on && n === 0;
    }
    const any = state.format || state.finish || state.stock;
    allChip.setAttribute('aria-pressed', String(!any));
    allLabel.textContent = any ? 'Clear all' : 'All';
  }

  function apply({ scroll = false } = {}) {
    const before = new Map(visible().map((li) => [li, li.getBoundingClientRect()]));
    const show = order(items.filter((li) => passes(li)));
    const showSet = new Set(show);
    for (const li of items) li.hidden = !showSet.has(li);
    for (const li of show) grid.append(li); // reorder (hidden items stay after, untouched)
    placeWeek();
    placeFeats();
    syncChips();
    const total = nOf(show);
    totalEl.textContent = pad(total);
    end.querySelector('[data-end-n]').textContent = end.querySelector('[data-end-total]').textContent = pad(total);
    setColors(show);
    status.textContent = `Showing ${total} ${total === 1 ? 'lipstick' : 'lipsticks'}`;
    flip(show, before);
    measure();
    if (scroll && grid.getBoundingClientRect().top < bar.getBoundingClientRect().bottom) {
      smoothScrollTo(el.querySelector('.shelf__body'), { offset: -(bar.getBoundingClientRect().height + headerRow()) });
    }
  }

  /** FLIP with the Web Animations API: items that stay glide to their new slot, items that arrive rise in. */
  function flip(show, before) {
    if (reduced || !Element.prototype.animate) return;
    show.forEach((li, i) => {
      const a = before.get(li);
      const b = li.getBoundingClientRect();
      if (a) {
        const dx = a.left - b.left, dy = a.top - b.top;
        if (Math.abs(dx) + Math.abs(dy) < 1) return;
        li.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.16,1,.3,1)' });
      } else {
        li.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 480, delay: Math.min(i, 6) * 30, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
      }
    });
  }

  help?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-format]');
    if (b) document.dispatchEvent(new CustomEvent('shelf:filter', { detail: { format: b.dataset.format } }));
  });
  el.querySelector('[data-chips]').addEventListener('click', (e) => {
    const c = e.target.closest('.chip');
    if (!c || c.disabled) return;
    if (c === allChip) { state.format = state.finish = state.stock = null; }
    else {
      const [g, v] = c.dataset.f.split(':');
      state[g] = state[g] === v ? null : v;
    }
    apply({ scroll: true });
  });
  sortSel.addEventListener('change', () => { state.sort = sortSel.value; apply({ scroll: true }); });
  // Deep links from the "Which format is yours?" chooser (shade-help section) and ?format= in the URL.
  document.addEventListener('shelf:filter', (e) => {
    Object.assign(state, { format: null, finish: null, stock: null }, e.detail || {});
    apply();
    smoothScrollTo(el.querySelector('.shelf__body'), { offset: -(bar.getBoundingClientRect().height + headerRow()) });
  });

  /* ---------- The Week band: placed after row 2 (desktop) / row 4 (phone); hidden when Velvet Vibes is filtered out ---------- */
  function cols() { return getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length || 2; }
  function placeWeek() {
    if (!week) return;
    const vis = visible();
    const vvShown = vis.some((li) => li.dataset.item === 'recode-velvet-vibes-lip-crayon-1-5-g');
    week.hidden = !vvShown;
    if (!vvShown) return;
    const c = cols();
    const after = c <= 2 ? 8 : c * 2;
    const ref = vis[after] || null; // insert before the (after+1)th visible card; at the end when the list is short
    if (ref ? week.nextElementSibling !== ref : grid.lastElementChild !== week) grid.insertBefore(week, ref);
  }
  /** Feature tiles: after 4 and 12 visible cards (3 columns: 3 and 9); off while any filter is on. */
  function placeFeats() {
    const vis = visible();
    const on = !(state.format || state.finish || state.stock);
    const c = cols();
    if (help) {
      help.hidden = !on;
      const hr = vis[6] || null;
      if (on) { if (hr ? help.nextElementSibling !== hr : grid.lastElementChild !== help) grid.insertBefore(help, hr); }
    }
    for (const f of feats) {
      f.li.hidden = !on;
      if (!on) continue;
      const after = c === 3 ? (f.after === 4 ? 3 : 9) : f.after;
      const ref = vis[after] || null;
      if (ref ? f.li.nextElementSibling !== ref : grid.lastElementChild !== f.li) grid.insertBefore(f.li, ref);
    }
  }
  if (feats.length) {
    const fp = feats.map((f) => f.li.querySelector('.feat__stroke path'));
    if (reduced) drawStroke(fp, { to: 0 });
    else if ('IntersectionObserver' in window) {
      for (const p of fp) { p.style.transition = 'none'; p.style.strokeDashoffset = '1'; }
      const fio = new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          fio.unobserve(e.target);
          drawStroke(e.target.querySelector('.feat__stroke path'), { duration: 1000 });
        }
      }, { threshold: 0.5 });
      feats.forEach((f) => fio.observe(f.li));
    }
  }
  if (week) {
    week.addEventListener('change', (e) => {
      const r = e.target.closest('input[name="week-day"]');
      if (!r) return;
      const btn = week.querySelector('.week__add');
      const d = JSON.parse(btn.dataset.add);
      Object.assign(d, { size: r.value, price: Number(r.dataset.price), shade: `var(--${r.dataset.key})` });
      btn.dataset.add = JSON.stringify(d);
      btn.textContent = `Add ${r.dataset.name} · ${vvPrice()}`;
      week.style.setProperty('--c', `var(--${r.dataset.key})`);
      week.querySelector('[data-week-pick]').textContent = r.dataset.name.replace(' ', ' · ');
      const im = week.querySelector('[data-week-img]');
      im.src = im.src.replace(/crayons\/\w+-640/, `crayons/${r.dataset.key}-640`);
      im.alt = `Velvet Vibes Lip Crayon, ${r.dataset.name}`;
    });
  }

  /* ---------- Ribbon + tip dot + count: one progress value ---------- */
  const headerRow = () => (document.documentElement.classList.contains('nav-hidden') ? 0 : parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hdr-row')) || 0);
  // Measuring twin of the ribbon path, without pathLength (getPointAtLength in user units).
  const twin = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  twin.setAttribute('d', ink.getAttribute('d'));
  const twinSvg = ink.ownerSVGElement;
  twinSvg.append(twin); twin.style.display = 'none';
  const LEN = twin.getTotalLength();
  let rows = [], total = 0, ribW = 0, ribH = 0, raf = 0, seen = -1, off = -1, tipKey = '', endY = Infinity, done = null;
  function setColors(show) {
    const list = show.map((li) => ({ n: Number(li.dataset.n), colors: li.dataset.colors.split(',') }));
    grad.innerHTML = gradEnd.innerHTML = ribbonStops(list);
  }
  /** The payoff: thick second pass + "Every shade, swiped." Toggles only on change. */
  function setDone(on) {
    if (on === done) return;
    done = on;
    ribbon.classList.toggle('is-done', on);
    if (reduced) { pay.style.strokeDashoffset = '0'; return; }
    if (on) drawStroke(pay, { duration: 600, from: 1, to: 0, restart: true });
    else { pay.style.transition = 'none'; pay.style.strokeDashoffset = '1'; }
  }
  function measure() {
    const y = scrollY;
    const gTop = grid.getBoundingClientRect().top + y;
    // Card rows from layout offsets (not rects: a FLIP in progress would report old positions).
    const byTop = new Map();
    for (const li of visible()) {
      const t = Math.round(gTop + li.offsetTop - grid.offsetTop);
      byTop.set(t, (byTop.get(t) || 0) + Number(li.dataset.n));
    }
    rows = [...byTop.entries()].sort((a, b) => a[0] - b[0]);
    // Payoff line: 40 % down the last card row (min 120 px), so it lands after "23 / 23" while the bar is still up.
    // (Dense placement can put a later card beside a feature tile: the last ROW is the lowest card, not the last li.)
    const vis = visible();
    const last = vis.reduce((m, li) => (!m || li.offsetTop >= m.offsetTop ? li : m), null);
    endY = last ? gTop + last.offsetTop - grid.offsetTop + Math.max(120, last.offsetHeight * 0.4) : Infinity;
    total = rows.reduce((a, r) => a + r[1], 0);
    const r = ribWrap.getBoundingClientRect();
    ribW = r.width; ribH = r.height;
    el.style.setProperty('--bar-b', `${Math.round(bar.offsetHeight + headerRow())}px`);
    off = -1; tipKey = '';
    tick();
    if (cur >= 0) draw();
  }
  function tick() {
    raf = 0;
    if (!rows.length) return;
    const line = scrollY + bar.getBoundingClientRect().bottom + 8; // the sticky bar's bottom edge, in page y
    let k = -1; // a row counts once its top has passed under the bar: "00" at load
    while (k + 1 < rows.length && rows[k + 1][0] <= line) k++;
    let cum = 0;
    for (let i = 0; i <= k; i++) cum += rows[i][1];
    // Stroke = the count, exactly; step() glides between rows (instant under reduced motion).
    let p = cum;
    p = Math.min(1, p / Math.max(1, total));
    const n = Math.min(total, cum);
    if (n !== seen) { seen = n; seenEl.textContent = pad(n); }
    setDone(line >= endY);
    target = p;
    if (reduced) { cur = 1; draw(); }
    else if (cur < 0) { cur = p; draw(); } else if (!ease) ease = requestAnimationFrame(step);
  }
  // Each row step glides along the curve: stroke end and tip dot share `cur`, eased toward `target` (~360 ms).
  let target = 0, cur = -1, ease = 0, lastT = 0;
  function step(t) {
    const dt = lastT ? Math.min(64, t - lastT) : 16;
    lastT = t;
    cur += (target - cur) * (1 - Math.exp(-dt / 90));
    if (Math.abs(target - cur) < 0.0008) cur = target;
    draw();
    ease = cur === target ? 0 : requestAnimationFrame(step);
    if (!ease) lastT = 0;
  }
  function draw() {
    const p = cur;
    const o = Math.round((1 - p) * 1000) / 1000;
    if (o !== off) {
      off = o;
      ink.style.strokeDashoffset = String(o);
      const pt = twin.getPointAtLength(LEN * p);
      const key = `${Math.round((pt.x / 1200) * ribW)},${Math.round((pt.y / 40) * ribH)}`;
      // The crayon's nib (its box's top centre) sits on the stroke end; CSS adds the 30° tilt via --tilt.
      if (key !== tipKey) { tipKey = key; const [x, yy] = key.split(','); tip.style.transform = `translate3d(${x}px, ${yy}px, 0) rotate(var(--tilt))`; }
    }
  }
  setColors(visible());
  placeWeek();
  placeFeats();
  if (reduced) { pay.style.strokeDashoffset = '0'; ribbon.classList.add('is-thick'); }
  if (week) playStrokesInView(week.querySelector('.week__days'), week.querySelectorAll('.week__swipe path'));
  // End-of-grid payoff (both widths): the full-width shelf stroke draws once in view, 1100 ms, then the line rises.
  playStrokesInView(end, end.querySelectorAll('path'), { duration: 1100, threshold: 0.4 });
  addEventListener('scroll', () => { raf ||= requestAnimationFrame(tick); }, { passive: true });
  let lastCols = cols();
  addEventListener('resize', () => requestAnimationFrame(() => { const c = cols(); if (c !== lastCols) { lastCols = c; placeWeek(); placeFeats(); } measure(); }), { passive: true });
  addEventListener('load', measure, { once: true });
  document.fonts?.ready.then(measure);
  measure();

  /* ---------- Card dot → stroke ---------- */
  const stroke = (cardEl, on) => {
    const svg = cardEl.querySelector('.card__stroke');
    if (!svg) return;
    cardEl.classList.toggle('is-stroked', on);
    drawStroke(svg, { duration: 500, to: on ? 0 : 1 });
  };
  if (reduced) {
    grid.querySelectorAll('.card').forEach((c) => stroke(c, true));
  } else if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    grid.addEventListener('pointerover', (e) => {
      const c = e.target.closest('.card');
      if (c && !c.contains(e.relatedTarget)) stroke(c, true);
    });
    grid.addEventListener('pointerout', (e) => {
      const c = e.target.closest('.card');
      if (c && !c.contains(e.relatedTarget)) stroke(c, false);
    });
  } else if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { stroke(e.target, true); io.unobserve(e.target); }
    }, { threshold: 0.5 });
    grid.querySelectorAll('.card').forEach((c) => io.observe(c));
  }

  /* ---------- Swatch-morph into the product page (cross-document View Transition) ---------- */
  let picked = null;
  grid.addEventListener('click', (e) => {
    const a = e.target.closest('a.card__link');
    picked = a && !a.dataset.unbuilt ? a.closest('.card') : null;
  });
  addEventListener('pageswap', (e) => {
    if (!picked || !e.viewTransition) return;
    const mark = picked.querySelector('.card__mark');
    const im = picked.querySelector('.card__img:not(.card__img--alt)');
    if (mark) mark.style.viewTransitionName = 'shade-swipe';
    if (im) im.style.viewTransitionName = 'pdp-hero';
  });
  addEventListener('pagereveal', () => {
    grid.querySelectorAll('.card__mark, .card__img').forEach((n) => { n.style.viewTransitionName = ''; });
  });

  /* ---------- Sticky phone bar: after the header block (CRO: sticky CTA after the hero), ONE bottom layer at a time:
     scrolling down shows this bar, scrolling up shows the tab bar instead (CSS, html.nav-hidden); no side label pill.
     The grid's phone padding-bottom keeps the last row's Add buttons clear of either bar. ---------- */
  const sbar = document.createElement('aside');
  sbar.className = 'sbar shelf-sbar';
  sbar.setAttribute('aria-label', 'Start with Velvet Vibes');
  sbar.setAttribute('aria-hidden', 'true');
  sbar.innerHTML = `<div class="sbar__in">
    <a class="btn btn--solid" href="${vvRoute()}" data-track="collection_bar_shop"><span class="btn__dot" aria-hidden="true"></span>Shop Velvet Vibes · ${vvPrice()}</a>
  </div>`;
  document.body.append(sbar);
  mountBar(sbar, el.querySelector('.shelf__head'));

  /* ---------- Initial state (?format= deep link) ---------- */
  const q = new URLSearchParams(location.search).get('format');
  if (q && items.some((li) => has(li, 'format', q))) state.format = q;
  syncChips();
  if (state.format) apply();
}
