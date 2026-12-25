// Shopify port: sections/main-product.liquid (blocks: breadcrumb, media gallery, title, rating, price, size picker,
// quantity, buy buttons, policy lines, help + share, and the make-it-a-match snippet).
// Product §1–5 (DESIGN-DIRECTION §5; CRO-SPEC P1–P12, P19, and the first phone screen in §5):
//   Header 0–88 · breadcrumb ≈ 88–116 · gallery 118–398 (snap rail, 224 × 280 slides, ≈ 1.5 in view, dots) · H1
//   "Pretty Gangsta" + "Tshirt PJs by PC · ★ 5.0 · 1 review" · ₹1,799 + "Size guide" · S–3XL pills · fit line
//   ("Model wears S", or the chosen size's chart values) · quantity + "Add to bag · ₹1,799" · "Buy it now" · policy
//   line with the final-sale rule (owner decision 3: quoted from the refund policy, no [confirm] tag) · delivery line · COD + payment line. All of it inside 844 px, at full opacity,
//   final position, never revealed. Policy rows (fix round 1): one fact per row with a dot, 14 px, --ink. The phone bar (pdp-bar) takes over once the main button has scrolled away.
// Desktop: 2-column photo grid on the left (the bright four; "See all 12 photos" opens the zoom view), buy column on the right, sticky (top follows its own height so a
// column taller than the screen still scrolls to its end), with Make it a Match beside the buy block.
// Motion: the print name sets once on load after the fonts (kineticSet, wdth 70 / wght 500 → Anybody wide: wdth 118 /
// wght 820 on desktop, wdth 105 / wght 820 on phones; 900 ms, legible all the way, inside a fixed line box: no shift);
// then nothing moves at rest.
// Gallery dots follow the visitor's swipe. Tap a photo: full-screen zoom (lib/zoom.js, lazy). Button press scale .97.
// Picker (CRO 18): every size is in stock; none is preselected; the button is never disabled: with no size it keeps its
// label and price, and a tap asks for the size in the fit line and moves focus to the pills.
import { escapeHtml, formatPrice, linkAttrs, needsInput, route } from '../../lib/data.js';
import { brand, sizeCharts } from '../../lib/brand.js';
import { card, GALLERY, photo, photoLqip, REVIEW, state, setState, payload, addLabel, chartTable, fitLine } from '../../lib/pdp.js';
import { kineticSet, prefersReduced, mm } from '../../lib/motion.js';
import { MAX_QTY, toast, noteViewed } from '../../lib/ui.js';
import { makeDialog, closeIcon } from '../../lib/dialog.js';
import * as match from '../pdp-match/section.js';

const CHART = sizeCharts.tshirt;
const forHer = route('/collections/all-sleepwear-women');

// Desktop shows the four bright photos (GALLERY 0–3) as a 2 × 2 grid; the rest stay in the phone rail (last) and in the
// zoom viewer behind "See all 12 photos" (fix round 2: tiles 4 and 6 of the old six were a blue-hour and a car shot, and
// a 2 × 2 grid ends level with the buy column, so no empty blush column runs beside it).
const DAY = 4;
const slide = (n, i) => `<li class="gal__i${i >= DAY ? ' gal__i--night' : ''}"${i === 0 ? ' data-fold-src' : ''}${photoLqip(n)}>
  <button class="gal__zoom" type="button" data-zoom="${i}" aria-label="Zoom photo ${i + 1} of ${GALLERY.length}">${photo(n, { eager: i < 2, sizes: '(max-width: 767px) 260px, (max-width: 1199px) 28vw, 400px', alt: i === 0 ? card().img.alt : `${card().img.alt}, view ${i + 1} of ${GALLERY.length}`, cls: i === 0 ? 'gal__lcp' : '' })}</button>
</li>`;

// Desktop sets the name on two fixed lines ("Pretty / Gangsta") so the wide end state never needs a narrower size;
// phones keep one line beside the price.
const nameLines = (n) => { const [first, ...rest] = n.split(' '); return rest.length ? `<span class="buy__w">${escapeHtml(first)}</span> <span class="buy__w">${escapeHtml(rest.join(' '))}</span>` : escapeHtml(n); };

export function render() {
  const c = card();
  const share = typeof navigator !== 'undefined' && navigator.share ? 'Share' : 'Copy link';
  return `<section class="pdp" data-section="pdp-main" data-fold-scope>
  <div class="container pdp__grid">
    <nav class="crumbs pdp__crumbs t-small" aria-label="Breadcrumb">
      <ol>
        <li><a ${forHer ? `href="${forHer}"` : linkAttrs('/collections/all-sleepwear-women')}>For Her</a></li>
        <li><a ${linkAttrs('/collections/tshirt-pjs-by-pc')}>Tshirt PJs by PC</a></li>
        <li><span aria-current="page">${escapeHtml(c.name)}</span></li>
      </ol>
    </nav>

    <div class="pdp__gallery">
      <ul class="gal" role="list" data-gal tabindex="0" aria-label="${escapeHtml(c.name)} photos, ${GALLERY.length}: swipe for more">
        ${GALLERY.map(slide).join('')}
      </ul>
      <button class="gal__all" type="button" data-zoom-all data-track="pdp_gallery_all">See all ${GALLERY.length} photos</button>
      <div class="gal__dots" aria-hidden="true">${GALLERY.map((_, i) => `<span class="gal__dot${i ? '' : ' is-on'}"></span>`).join('')}</div>
    </div>

    <div class="pdp__buy" data-buycol>
      <div class="buy" data-buy>
        <div class="buy__head">
          <h1 class="buy__name" data-name>${nameLines(c.name)}</h1>
          <p class="buy__price"><span class="t-price" data-price>${formatPrice(c.price)}</span><span class="visually-hidden"> per set</span></p>
        </div>
        <div class="buy__row">
          <p class="buy__sub"><span>${escapeHtml(c.line)}</span><span aria-hidden="true"> · </span><a class="buy__rating" href="#reviews"><span aria-hidden="true">★</span> ${REVIEW.rating}<span class="visually-hidden"> out of 5</span> · ${REVIEW.count} review</a></p>
          <button class="buy__guide" type="button" data-guide aria-haspopup="dialog" data-track="pdp_size_guide">Size guide</button>
        </div>
        <div class="buy__sizes" role="radiogroup" aria-label="Size" aria-describedby="buy-fit">
          ${c.variants.map((v, i) => `<button class="size t-num" type="button" role="radio" aria-checked="false" tabindex="${i ? -1 : 0}" data-v="${escapeHtml(v.size)}"${v.available ? '' : ' disabled'}>${escapeHtml(v.size)}${v.available ? '' : '<span class="visually-hidden"> (sold out)</span>'}</button>`).join('')}
        </div>
        <p class="buy__fit" id="buy-fit" data-fit aria-live="polite">Model wears S</p>
        <div class="buy__act">
          <div class="qty buy__qty" role="group" aria-label="Quantity">
            <button class="qty__b" type="button" data-q="-1" aria-label="One less" disabled>−</button>
            <span class="qty__n" data-qn>1</span>
            <button class="qty__b" type="button" data-q="1" aria-label="One more">+</button>
          </div>
          <button class="btn btn--solid buy__add" type="button" data-buy-add data-track="pdp_pick_size">${addLabel()}</button>
        </div>
        <button class="btn btn--outline buy__now" type="button" data-buy-now data-track="pdp_buy_now">Buy it now</button>
        <ul class="buy__policy policy" role="list" aria-label="Shipping, payment and returns">
          ${brand.pdpRows.map((r) => `<li>${escapeHtml(r.text)}</li>`).join('')}
          <li>${escapeHtml(brand.deliveryLine)}</li>
          <li class="buy__pay">${needsInput('Payment marks')}</li>
        </ul>
      </div>
      <div class="buy__help">
        <p>Not sure about the size? <a class="buy__wa" href="${brand.whatsappSize}%20${encodeURIComponent(c.name)}" target="_blank" rel="noopener" data-track="pdp_whatsapp">Chat with us on WhatsApp</a></p>
        <button class="buy__share" type="button" data-share data-track="pdp_share">${share}</button>
      </div>
      ${match.render()}
    </div>
  </div>

  <div class="szg" role="dialog" aria-modal="true" aria-labelledby="szg-h" hidden>
    <div class="szg__scrim" data-dialog-close></div>
    <div class="szg__panel">
      <div class="szg__top"><h2 class="szg__h" id="szg-h">Size guide · T-shirt PJs</h2><button class="icon-btn" type="button" data-dialog-close>${closeIcon}<span class="visually-hidden">Close</span></button></div>
      <div data-szg-chart>${chartTable(CHART)}</div>
      ${CHART.notes.map((n) => `<p class="szg__note t-small">${escapeHtml(n)}</p>`).join('')}
      <p class="szg__note t-small">Model wears S ("MODEL IS WEARING SIZE SMALL"). Model height: ${needsInput()}</p>
      <p class="szg__note t-small">Still not sure? <a class="link-underline" href="${brand.whatsappSize}%20${encodeURIComponent(c.name)}" target="_blank" rel="noopener" data-track="pdp_whatsapp">Chat with us on WhatsApp</a></p>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const c = card();
  noteViewed(c.handle);
  const add = el.querySelector('[data-buy-add]');
  const now = el.querySelector('[data-buy-now]');
  const fit = el.querySelector('[data-fit]');
  const qn = el.querySelector('[data-qn]');
  const [minus, plus] = el.querySelectorAll('[data-q]');
  const pillsEl = el.querySelector('.buy__sizes');
  let asking = false;

  const paint = () => {
    el.querySelectorAll('.buy__sizes .size').forEach((p, i, all) => {
      const on = p.dataset.v === state.size;
      p.setAttribute('aria-checked', String(on));
      p.tabIndex = on || (!state.size && i === [...all].findIndex((x) => !x.disabled)) ? 0 : -1;
    });
    const label = addLabel();
    if (add.textContent !== label) add.textContent = label;
    if (state.size) { add.dataset.add = payload(); add.dataset.track = 'pdp_add_to_bag'; asking = false; }
    else { add.removeAttribute('data-add'); add.dataset.track = 'pdp_pick_size'; }
    const f = asking ? `Pick your size first: ${c.range}` : state.size ? fitLine(CHART, state.size) : 'Model wears S';
    if (fit.textContent !== f) fit.textContent = f;
    fit.classList.toggle('is-ask', asking);
    pillsEl.classList.toggle('is-ask', asking);
    qn.textContent = state.qty;
    minus.disabled = state.qty <= 1; plus.disabled = state.qty >= MAX_QTY;
  };
  paint();
  addEventListener('pdp:change', paint);

  const ask = () => { asking = true; paint(); pillsEl.querySelector('.size:not([disabled])')?.focus(); };
  el.addEventListener('click', (e) => {
    const p = e.target.closest('.buy__sizes .size');
    if (p && !p.disabled) return setState({ size: p.dataset.v });
    const q = e.target.closest('[data-q]');
    if (q) return setState({ qty: Math.max(1, Math.min(MAX_QTY, state.qty + Number(q.dataset.q))) });
  });
  pillsEl.addEventListener('keydown', (e) => {
    const p = e.target.closest?.('.size');
    if (!p || !['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    const group = [...pillsEl.querySelectorAll('.size:not([disabled])')];
    const next = group[(group.indexOf(p) + (/Right|Down/.test(e.key) ? 1 : -1) + group.length) % group.length];
    setState({ size: next.dataset.v }); next.focus();
  });
  // No size yet: lib/ui.js ignores the button (no data-add); ask for the size instead of a dead tap.
  add.addEventListener('click', () => { if (!state.size) ask(); });
  now.addEventListener('click', () => { if (!state.size) ask(); else toast('Checkout is not part of this preview'); });

  // Share: Web Share where the phone has it, else copy the link.
  el.querySelector('[data-share]').addEventListener('click', async () => {
    const data = { title: `${c.name} · ${brand.name}`, url: location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(location.href); toast('Link copied'); }
    } catch { /* closed the share sheet */ }
  });

  // Size guide sheet (verbatim chart; the chosen size's row is marked).
  const szg = el.querySelector('.szg');
  const dlg = makeDialog(szg, { initialFocus: '[data-dialog-close]' });
  el.querySelector('[data-guide]').addEventListener('click', (e) => {
    szg.querySelector('[data-szg-chart]').innerHTML = chartTable(CHART, { pick: state.size });
    dlg.open(e.currentTarget);
  });

  // Gallery: dots follow the swipe (one write per change); tap → zoom.
  const gal = el.querySelector('[data-gal]');
  const dots = [...el.querySelectorAll('.gal__dot')];
  let cur = 0, raf = 0;
  gal.addEventListener('scroll', () => {
    raf ||= requestAnimationFrame(() => {
      raf = 0;
      const step = gal.firstElementChild.getBoundingClientRect().width + 8;
      const i = Math.max(0, Math.min(dots.length - 1, Math.round(gal.scrollLeft / step)));
      if (i === cur) return;
      dots[cur].classList.remove('is-on'); dots[i].classList.add('is-on'); cur = i;
    });
  }, { passive: true });
  gal.addEventListener('click', (e) => {
    const z = e.target.closest('[data-zoom]');
    if (z) import('../../lib/zoom.js').then((m) => m.open(Number(z.dataset.zoom), z));
  });
  const all = el.querySelector('[data-zoom-all]');
  all.addEventListener('click', () => import('../../lib/zoom.js').then((m) => m.open(0, all)));

  // Desktop: the shorter of the two columns sticks (fix round 2: the 2 × 2 photo grid holds while the buy column and
  // Make it a Match scroll beside it); a column taller than the screen scrolls to its end first.
  const col = el.querySelector('[data-buycol]');
  const galCol = el.querySelector('.pdp__gallery');
  const stick = () => {
    el.style.setProperty('--stick', `${Math.min(96, innerHeight - col.offsetHeight - 24)}px`);
    el.style.setProperty('--gstick', `${Math.min(96, innerHeight - galCol.offsetHeight - 24)}px`);
  };
  if ('ResizeObserver' in window) { const ro = new ResizeObserver(stick); ro.observe(col); ro.observe(galCol); }
  addEventListener('resize', stick, { passive: true });
  stick();

  match.mount(el.querySelector('[data-section="pdp-match"]'));

  // The print name sets once (§4.2 PDP; fix round 2): narrow-light → Anybody wide. Final axes live in CSS (phone wdth
  // 105 / wght 820, desktop wdth 118 / wght 820), so reduced motion and a late font show the same end state. Starts
  // after document.fonts.ready + one frame, only if Anybody 800 is really loaded (≤ 400 ms wait; else no set).
  const name = el.querySelector('[data-name]');
  if (prefersReduced()) return;
  const run = (to) => () => {
    let tl, dead = false;
    const clear = () => { name.style.removeProperty('--wdth'); name.style.removeProperty('--wght'); };
    // Hold the start axes from the first paint (render and mount share a frame), so the name never shows its end state
    // and then jumps back; a late or missing font clears them (end state, no set).
    if (scrollY <= 200) { name.style.setProperty('--wdth', '70'); name.style.setProperty('--wght', '500'); }
    const ready = document.fonts?.ready ? document.fonts.ready.then(() => document.fonts.load('800 1em Anybody')) : Promise.resolve();
    Promise.race([ready.then(() => true), new Promise((r) => setTimeout(() => r(false), 400))]).then((ok) => {
      if (dead) return;
      if (!ok || scrollY > 200 || (document.fonts && !document.fonts.check('800 1em Anybody'))) { clear(); return; }
      requestAnimationFrame(() => {
        if (dead) return;
        tl = kineticSet(name, { from: { wdth: 70, wght: 500 }, to, letters: 'none', duration: 0.9, scaleX: 0.97 });
        tl.eventCallback('onComplete', clear);
        tl.play(0);
      });
    });
    return () => { dead = true; tl?.progress(1).kill(); clear(); };
  };
  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', run({ wdth: 118, wght: 820 }));
  mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', run({ wdth: 105, wght: 820 }));
}
