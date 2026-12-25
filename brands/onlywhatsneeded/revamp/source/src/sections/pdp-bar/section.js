// Platform port: PRODUCT_CALL_TO_ACTION sticky bar (P-12). Shopify-style: snippets/sticky-atc.liquid.
// PDP sticky buy (V2-PLAN owner decision 4; §3 "Sticky ATC on phone"; KK sticky-atc pattern).
//   Phones: a split bar "Add to bag · ₹3,899 | Buy now" at the bottom of the screen whenever the buy box's own button
//   is off-screen (from frame 0 if it sits below the fold, and always once the gallery has scrolled out); hidden
//   while that button or the footer is in view. Buy now → toast.
//   Desktop: a sticky label strip under the header (thumb · title · size · price · stamp · Add to bag) once the main
//   Add to bag has scrolled above; it follows the header as it hides and shows.
// Both follow the picker (pdp-main fires 'pdp:pack'): name, size · flavour, price and the pack that is added;
// disabled when the combination has no pack. Reduced motion: appear instantly (CSS).
import { formatPrice, escapeHtml, img, packCut } from '../../lib/data.js';
import { product, titleParts } from '../../lib/pdp.js';
import { stamp } from '../../lib/components/stamp.js';
import { toast } from '../../lib/ui.js';

/** One size string everywhere (the buy box's subline, e.g. "1Kg Pack · Cocoa"): the title's own segments after the name. */
const sizeOf = (title) => titleParts(String(title).replace(/[<>&"]/g, '')).slice(1).join(' · ');
const payload = (p, size = sizeOf(p.title)) => escapeHtml(JSON.stringify({ handle: p.handle, title: p.title, price: p.price_min ?? p.price, size, qty: 1, img: packCut('hero')?.file || null }));

export function render() {
  const p = product();
  return `
<div class="pdp-sticky" data-pdp-sticky>
  <aside class="sbar sbar--pdp" data-sbar aria-label="Order bar">
    <div class="sbar__in">
      <button class="btn btn--solid sbar__add" type="button" data-add="${payload(p)}" data-sbar-add data-track="pdp_bar_add_to_bag">Add to bag · <span data-sbar-price>${formatPrice(p.price_min)}</span></button>
      <button class="btn btn--ghost sbar__buy" type="button" data-buy-now data-track="pdp_bar_buy_now">Buy now</button>
    </div>
  </aside>
  <div class="pstrip" data-pstrip aria-label="Order strip">
    <div class="pstrip__in container">
      <img class="pstrip__thumb" src="${img('whey-protein-2-1-160.webp')}" width="160" height="160" alt="" loading="lazy" decoding="async" data-pstrip-img>
      <p class="pstrip__t"><span class="pstrip__n" data-pstrip-n>${escapeHtml(p.generic_name)}</span><span class="pstrip__v" data-pstrip-v>${escapeHtml(sizeOf(p.title))}</span></p>
      <p class="pstrip__p t-price" data-pstrip-p>${formatPrice(p.price_min)}</p>
      <span class="pstrip__stamp">${stamp()}<span class="visually-hidden">7 Critical Lab Tests PASSED</span></span>
      <button class="btn btn--solid" type="button" data-add="${payload(p)}" data-pstrip-add data-track="pdp_strip_add_to_bag">Add to bag</button>
    </div>
  </div>
</div>`;
}

export function mount(el) {
  const bar = el.querySelector('[data-sbar]');
  const strip = el.querySelector('[data-pstrip]');
  const main = document.querySelector('[data-order]');
  const foot = document.getElementById('footer-root');
  const hdr = document.getElementById('header-root');
  const [barAdd, barPrice, stripAdd, stripN, stripV, stripP] = ['sbar-add', 'sbar-price', 'pstrip-add', 'pstrip-n', 'pstrip-v', 'pstrip-p'].map((k) => el.querySelector(`[data-${k}]`));
  el.querySelector('[data-buy-now]').addEventListener('click', () => toast('Checkout is not part of this preview'));

  document.addEventListener('pdp:pack', ({ detail: { pack, flavour, size, qty = 1, label } }) => {
    const ok = !!pack;
    const sz = label || `${size} · ${flavour}`;
    const data = ok ? JSON.stringify({ handle: pack.handle, title: pack.title, price: pack.price, size: sz, qty, img: pack.photo ? pack.photo.src.split('/').pop() : packCut('hero')?.file || null }) : '';
    [barAdd, stripAdd].forEach((b) => { b.disabled = !ok; if (ok) b.setAttribute('data-add', data); else b.removeAttribute('data-add'); });
    barPrice.textContent = ok ? formatPrice(pack.price) : '—';
    stripN.textContent = ok ? pack.title.split('|')[0].trim() : 'Not available in this combination';
    stripV.textContent = sz;
    stripP.textContent = ok ? formatPrice(pack.price) : '—';
  });

  if (!('IntersectionObserver' in window)) return;
  // Writes only on change (a class or style write per scroll event, even unchanged, is a mutation storm for observers).
  const state = { bar: null, strip: null, y: '' };
  const show = (node, on, key) => { if (state[key] === on) return; state[key] = on; node.classList.toggle('is-on', on); node.setAttribute('aria-hidden', String(!on)); };
  let footIn = false, raf = 0;
  const set = () => {
    raf = 0;
    const dialog = document.documentElement.classList.contains('dialog-open');
    const mr = main ? main.getBoundingClientRect() : null;
    // Phone bar: whenever the main Add to bag is off-screen (so from frame 0 when it sits below the fold, and from
    // the moment the gallery has scrolled out), never while the main button, the footer or a dialog is in view.
    const mainIn = !!mr && mr.top < innerHeight - 8 && mr.bottom > 0;
    show(bar, !!mr && !mainIn && !footIn && !dialog, 'bar');
    // Desktop strip: once the main Add to bag has scrolled above; it sits under the header while the header shows.
    show(strip, !!mr && mr.bottom < 0 && !footIn && !dialog, 'strip');
    const y = hdr && !hdr.classList.contains('is-hidden') ? `${hdr.offsetHeight}px` : '0px';
    if (y !== state.y) { state.y = y; strip.style.setProperty('--strip-y', y); }
  };
  const queue = () => { raf ||= requestAnimationFrame(set); };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue, { passive: true });
  addEventListener('dialog:change', queue);
  if (foot) new IntersectionObserver(([e]) => { footIn = e.isIntersecting; queue(); }).observe(foot);
  set();
}
