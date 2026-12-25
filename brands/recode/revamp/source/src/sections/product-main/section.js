// Shopify port: sections/main-product.liquid (+ assets/product-main.js: variant picker → URL ?variant=, gallery,
// quantity, pincode check; snippets/sticky-bar.liquid). Markup lives in ./markup.js and is prerendered into the page HTML;
// this file adds behaviour and motion. No GSAP on this page (DESIGN-DIRECTION §3 "Load order").
//
// Moment 6 "Shade takeover" (§4.6), ONE code path for phone and desktop (mobile parity: tap = click, same timings):
//   Pick a dot → the root's registered `--shade` transitions (480 ms --ease-inout): the dot ring, the CTA dot and
//   under-swipe, the 6 % wash behind the buy panel and the sticky bar's dot all follow it with no per-element JS.
//   The swipe beside the shade name redraws (drawStroke restart, 600 ms --ease-swipe); the name sets kinetically
//   (per-letter clip rise + wdth 75 → 100, 420 ms --ease-out, 15 ms stagger, CSS keyframes); the gallery glides to
//   the shade's packshot (one-slide smooth scroll ≤ 400 ms after an instant jump to its neighbour); ?variant= updates.
//   Desktop hover preview (fine pointers only): the swipe tints to the hovered shade and a tooltip names it; nothing is
//   committed. Phones: the selected name is always shown in full above the dots (no hover), and the sticky bar's dot
//   and label update. Photos for a shade are fetched on hover / pointerdown.
//   Reduced motion: colour, photo and name change instantly; the swipe is shown drawn.
// Moment 5 "Swatch-morph" (§4.5), receiving side: the swipe and the first photo carry view-transition names
//   (shade-swipe, pdp-hero) for the cross-document transition from a collection card; cleared once it has run.
import { formatPrice } from '../../lib/data.js';
import { mountBar } from '../../lib/sticky-bar.js';
import { noteViewed, toast } from '../../lib/ui.js';
import { drawStroke, prefersReduced } from '../../lib/motion-lite.js';
import { render as markup, shades, HANDLE, TITLE, payload, addLabel, kinetic } from './markup.js';

export const render = markup;
export const ssr = 'product-main';

const pad = (n) => String(n).padStart(2, '0');
const MAX_QTY = 5;

export function mount(el) {
  const reduced = prefersReduced();
  const list = shades();
  const byId = new Map(list.map((s) => [String(s.id), s]));
  const rail = el.querySelector('[data-rail]');
  const slides = [...rail.children];
  const swipe = el.querySelector('.pdp__swipe-svg path');
  const kn = el.querySelector('[data-kn]');
  const knSr = el.querySelector('[data-kn-sr]');
  const live = el.querySelector('[data-live]');
  const addBtn = el.querySelector('[data-add-main]');
  const addLbl = el.querySelector('[data-add-label]');
  const priceEl = el.querySelector('[data-price]');
  const nowPrice = el.querySelector('[data-now-price]');
  const qn = el.querySelector('[data-qn]');
  const qMinus = el.querySelector('[data-q="-1"]');
  const qPlus = el.querySelector('[data-q="1"]');
  const cap = el.querySelector('[data-cap]');
  const capDot = el.querySelector('[data-cap-dot]');
  const count = el.querySelector('[data-count]');
  const gdots = el.querySelector('[data-gdots]');
  const thumbs = el.querySelector('[data-thumbs]'); // desktop thumbnail strip (≥ 1024 px; display:none on phones)
  const thumbBtns = thumbs ? [...thumbs.querySelectorAll('[data-go]')] : [];
  let cur = list.find((s) => el.querySelector(`input[name="vv-shade"][value="${s.id}"]`)?.checked) || list[0];
  let qty = 1;

  noteViewed(HANDLE);

  /* ---------- Sticky phone bar (P18): shade dot + name, Add to bag with the price; after the main button leaves ---------- */
  const bar = document.createElement('aside');
  bar.className = 'sbar pdp-sbar';
  bar.setAttribute('aria-label', TITLE);
  bar.setAttribute('aria-hidden', 'true');
  bar.innerHTML = `<div class="sbar__in">
    <p class="sbar__label"><span class="btn__dot" aria-hidden="true"></span><span class="pdp-sbar__t"><span data-bar-name>${cur.label}</span><span class="pdp-sbar__p">${formatPrice(cur.price)}</span></span></p>
    <button class="btn btn--solid" type="button" data-track="pdp_bar_add_to_bag">${addLabel(cur)}</button>
  </div>`;
  const barBtn = bar.querySelector('button');
  const barName = bar.querySelector('[data-bar-name]');
  const barPrice = bar.querySelector('.pdp-sbar__p');
  bar.style.setProperty('--shade', cur.color);
  document.body.append(bar);
  mountBar(bar, el.querySelector('[data-cta]'));

  /* ---------- Buy state: the bag payload and every price label follow the shade and the quantity ---------- */
  function syncBuy() {
    const p = payload(cur, qty);
    const label = addLabel(cur, qty);
    addBtn.dataset.add = JSON.stringify(p);
    barBtn.dataset.add = JSON.stringify(p);
    if (addLbl.textContent !== label) addLbl.textContent = label;
    if (barBtn.textContent !== label) barBtn.textContent = label;
    const price = formatPrice(cur.price);
    if (priceEl.textContent !== price) { priceEl.textContent = price; nowPrice.textContent = price; barPrice.textContent = price; }
    qn.textContent = qty;
    qMinus.disabled = qty <= 1;
    qPlus.disabled = qty >= MAX_QTY;
  }
  el.querySelector('.pdp__cta .qty').addEventListener('click', (e) => {
    const b = e.target.closest('[data-q]');
    if (!b || b.disabled) return;
    qty = Math.max(1, Math.min(MAX_QTY, qty + Number(b.dataset.q)));
    syncBuy();
  });
  el.querySelector('[data-now]').addEventListener('click', () => toast('Checkout is not part of this preview'));

  /* ---------- Pincode check (P11): the live store's delivery app answers per PIN; the preview states the policy ---------- */
  const pin = el.querySelector('[data-pin]');
  const pinIn = pin.querySelector('input');
  const pinOut = pin.querySelector('[data-pin-out]');
  pin.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = pinIn.value.trim();
    const ok = /^[1-9][0-9]{5}$/.test(v);
    pinIn.setAttribute('aria-invalid', String(!ok));
    pinOut.classList.toggle('is-err', !ok);
    // Policy lines verbatim (pages__shipping-policy.md); the exact date and COD per PIN come from the live app.
    pinOut.textContent = ok
      ? `${v}: ground courier across India; it takes 3 to 20 days to deliver. COD service may not be available for certain pin codes. The live store confirms both for your PIN.`
      : 'Enter a 6-digit PIN code.';
  });
  pinIn.addEventListener('input', () => { pinIn.value = pinIn.value.replace(/\D/g, '').slice(0, 6); });

  /* ---------- Gallery: caption, counter and per-shade dots follow the photo in view (writes only on change) ---------- */
  let photo = -1, dotsFor = null;
  const shadeOfSlide = (i) => list.find((s) => s.n === slides[i].dataset.n) || cur;
  function onPhoto(i) {
    if (i === photo) return;
    if (thumbBtns.length) {
      thumbBtns[photo]?.setAttribute('aria-current', 'false');
      const t = thumbBtns[i];
      t?.setAttribute('aria-current', 'true');
      // Keep the active thumb in view inside the strip (never scrolls the page).
      if (t && thumbs.offsetParent) {
        const top = t.offsetTop - thumbs.offsetTop, bottom = top + t.offsetHeight;
        if (top < thumbs.scrollTop || bottom > thumbs.scrollTop + thumbs.clientHeight) {
          thumbs.scrollTo({ top: top - thumbs.clientHeight / 2 + t.offsetHeight / 2, behavior: reduced ? 'instant' : 'smooth' });
        }
      }
    }
    photo = i;
    const s = shadeOfSlide(i);
    count.textContent = pad(i + 1);
    if (cap.textContent !== s.label) { cap.textContent = s.label; capDot.style.setProperty('--dot', s.color); }
    if (dotsFor !== s.n) {
      dotsFor = s.n;
      const idx = s.photos.map((n) => n - 1);
      gdots.innerHTML = idx.length > 1
        ? idx.map((k, j) => `<button class="pdp__gdot" type="button" data-go="${k}" aria-label="${s.label}, photo ${j + 1} of ${idx.length}"></button>`).join('')
        : '';
    }
    gdots.querySelectorAll('[data-go]').forEach((b) => b.setAttribute('aria-current', String(Number(b.dataset.go) === i)));
  }
  const slideW = () => rail.clientWidth || 1;
  const index = () => Math.max(0, Math.min(slides.length - 1, Math.round(rail.scrollLeft / slideW())));
  let rf = 0;
  rail.addEventListener('scroll', () => { rf ||= requestAnimationFrame(() => { rf = 0; onPhoto(index()); }); }, { passive: true });
  /** Glide to photo i: far jumps land on the neighbour instantly, then one smooth slide (≤ 400 ms, §4.6). */
  function goTo(i, { instant = false } = {}) {
    const w = slideW();
    const from = index();
    slides[i]?.querySelector('img')?.setAttribute('loading', 'eager');
    if (instant || reduced) { rail.scrollTo({ left: i * w, behavior: 'instant' }); onPhoto(i); return; }
    if (Math.abs(i - from) > 1) rail.scrollTo({ left: (i - Math.sign(i - from)) * w, behavior: 'instant' });
    requestAnimationFrame(() => rail.scrollTo({ left: i * w, behavior: 'smooth' }));
  }
  el.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => goTo(Math.max(0, Math.min(slides.length - 1, index() + Number(b.dataset.step))))));
  gdots.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) goTo(Number(b.dataset.go)); });
  thumbs?.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) goTo(Number(b.dataset.go)); });

  /* ---------- Shade takeover ---------- */
  const preload = (s) => s.photos.forEach((n) => slides[n - 1]?.querySelector('img')?.setAttribute('loading', 'eager'));
  function select(s, { animate = true, url = true } = {}) {
    if (!s) return;
    const changed = s !== cur;
    cur = s;
    // One variable on the root (+ the bar, which lives in <body>): @property --shade transitions it (tokens.css).
    el.style.setProperty('--shade', s.color);
    bar.style.setProperty('--shade', s.color);
    if (changed) {
      kn.classList.toggle('is-anim', animate && !reduced);
      kn.innerHTML = kinetic(s.label);
      knSr.textContent = `${s.n} ${s.name}`;
      barName.textContent = s.label;
      live.textContent = `Selected ${s.n} ${s.name}`;
      if (animate) drawStroke(swipe, { duration: 600, from: 1, to: 0, restart: true });
    }
    syncBuy();
    goTo(s.photos[0] - 1, { instant: !animate });
    if (url) {
      const u = new URL(location.href);
      u.searchParams.set('variant', s.id);
      history.replaceState(history.state, '', u);
    }
  }
  const pick = el.querySelector('[data-pick]');
  pick.addEventListener('change', (e) => {
    const r = e.target.closest('input[name="vv-shade"]');
    if (r) select(byId.get(r.value));
  });
  // Fetch a shade's photos as soon as the visitor shows intent (hover on desktop, touch on phones).
  pick.addEventListener('pointerover', (e) => { const r = e.target.closest('.pick__o')?.querySelector('input'); if (r) preload(byId.get(r.value)); });
  pick.addEventListener('pointerdown', (e) => { const r = e.target.closest('.pick__o')?.querySelector('input'); if (r) preload(byId.get(r.value)); });
  // Desktop hover preview: the swipe tints, a tooltip names the shade (CSS), nothing is committed.
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    pick.addEventListener('pointerover', (e) => {
      const o = e.target.closest('.pick__o');
      if (o) el.style.setProperty('--preview', o.style.getPropertyValue('--dot'));
    });
    pick.addEventListener('pointerleave', () => el.style.removeProperty('--preview'));
  }

  /* ---------- Initial state: ?variant= deep link (instant, no animation) ---------- */
  const q = new URLSearchParams(location.search).get('variant');
  const deep = q && byId.get(q);
  if (deep && deep.available && deep !== cur) {
    const r = el.querySelector(`input[name="vv-shade"][value="${deep.id}"]`);
    if (r) r.checked = true;
    select(deep, { animate: false, url: false });
  } else {
    syncBuy();
    onPhoto(0);
  }

  /* ---------- Swatch-morph: clear the view-transition names once the incoming transition has run ---------- */
  const clearVT = () => el.querySelectorAll('[style*="view-transition-name"]').forEach((n) => { n.style.viewTransitionName = ''; });
  addEventListener('pagereveal', (e) => (e.viewTransition?.finished || Promise.resolve()).then(clearVT), { once: true });
  setTimeout(clearVT, 800);
}
