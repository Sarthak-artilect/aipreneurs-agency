// Port: components/product/BuyBlock.tsx (breadcrumb + gallery + panel). Plan row `buy-block` (1 screen): P1 breadcrumb, P2 gallery
// with zoom, P3 title, P4 rating link, P5 price (the page's own line, never "total"), P6 dates + guests, P7 guests stepper (the home
// sleeps 3), P8 one verb "Reserve", P9 all of it inside the first phone screen, P10 the cancellation line under the button.
// Nothing here moves except the date sheet opening (motion: none). Gallery = native scroll-snap; dots are written only when the
// picture in view changes. Mount also owns the page's stay state (dates, guests) and writes it into every [data-add] on the page.
import { escapeHtml, picture, img, linkAttrs, ext, route, ROOT } from '../../lib/data.js';
import { brand, policies } from '../../lib/brand.js';
import { noteViewed, readBag, updateStay } from '../../lib/ui.js';
import { refundableAt, nextRate } from '../../lib/dates.js';
import { stopScroll, startScroll, prefersReduced } from '../../lib/motion-core.js';
import { fitOf } from '../../lib/views.js';
import { render as renderTerms } from '../stay-terms/section.js';

const W = [480, 720, 960];
const SIZES = '(min-width: 1024px) 60vw, 100vw';
const SIZES_TILE = '(min-width: 1024px) 30vw, 100vw'; // photos 2-5 are half-width tiles from 1024 px

/** The Reserve payload (lib/ui.js [data-add]): handle, title, price (tracking only), priceLine, size (the dates line), img, sleeps. */
export function addPayload(p) {
  return {
    handle: p.handle, title: p.title, price: p.price.amount, priceLine: p.price.label, size: p.dates?.line || '', img: `${p.handle}-1-480.webp`,
    sleeps: p.sleeps, area: p.area, dates: p.dates ? { in: p.dates.in, out: p.dates.out } : null, base: p.dates ? { in: p.dates.in, out: p.dates.out } : null, guests: 2,
  };
}
export const waHref = (p, dates) => `${brand.whatsappBare}?text=${encodeURIComponent(`Hello bnbme, I have a question about ${p.title}${dates ? ` for ${dates}` : ''}.`)}`;

export function render({ pdp: p }) {
  const photos = p.photos;
  const slides = photos.map((ph, i) => {
    const full = `${ph.file}`; // the source copy, fetched only in the full-screen view
    // Tile 1 carries the home page's finished frame, static (Curtains Open, DESIGN-DIRECTION §4.1): two sheer strips and the area word as
    // siblings of the photo (the LCP image is never transformed), aria-hidden. Zero layout cost: all absolutely placed.
    const dress = i === 0 ? `<span class="pdp-gal__sheer pdp-gal__sheer--l" aria-hidden="true"></span><span class="pdp-gal__sheer pdp-gal__sheer--r" aria-hidden="true"></span><span class="area-word pdp-gal__word" style="--fit:${fitOf(p.area)}" aria-hidden="true">${escapeHtml(p.area)}</span>` : '';
    return `<li class="pdp-gal__i${i === 0 ? ' pdp-gal__i--first' : ''}" data-full="${escapeHtml(full)}" data-w="${ph.width}" data-h="${ph.height}">${picture(ph, { sizes: i === 0 ? SIZES : SIZES_TILE, widths: W, eager: i === 0, priority: i === 0, avif: i === 0, full: i === 0, attrs: i === 0 ? 'data-vt-target' : '' })}${dress}</li>`;
  }).join('');
  const crumbs = [
    { l: 'Home', h: '/' }, { l: 'Stays', h: '/stays' }, { l: 'Dubai', h: '/stays/dubai' }, ...(p.areaKnown ? [{ l: p.area, h: p.palmSlug ? `/stays/dubai/${p.palmSlug}` : '/stays/dubai' }] : []),
  ];
  const add = escapeHtml(JSON.stringify(addPayload(p)));
  const amount = p.price.label.split(' · ')[0];
  return `<section class="pdp-buy" data-section="buy-block" aria-label="${escapeHtml(p.title)}" data-handle="${escapeHtml(p.handle)}" data-title="${escapeHtml(p.title)}" data-sleeps="${p.sleeps}" data-price="${escapeHtml(p.price.label)}" data-amount="${escapeHtml(amount)}"${p.dates ? ` data-in="${p.dates.in}" data-out="${p.dates.out}" data-line="${escapeHtml(p.dates.line)}"` : ''}>
  <nav class="pdp-crumbs" aria-label="Breadcrumb"><ol>${crumbs.map((c) => `<li><a ${linkAttrs(c.h)} data-track="pdp_crumb" data-track-value="${escapeHtml(c.l)}">${escapeHtml(c.l)}${ext(c.h)}</a></li>`).join('')}</ol></nav>
  <div class="pdp-gal" data-gallery>
    <ul class="pdp-gal__track" role="list" tabindex="0" aria-label="Photos of ${escapeHtml(p.title)}" data-gal-track>${slides}</ul>
    <div class="pdp-gal__dots" aria-hidden="true" data-gal-dots>${photos.map((_, i) => `<span${i ? '' : ' class="is-on"'}></span>`).join('')}</div>
    <button class="pdp-gal__arrow pdp-gal__arrow--prev" type="button" data-gal-prev aria-label="Previous photo"><span aria-hidden="true">←</span></button>
    <button class="pdp-gal__arrow pdp-gal__arrow--next" type="button" data-gal-next aria-label="Next photo"><span aria-hidden="true">→</span></button>
    <button class="pdp-gal__all" type="button" data-gal-open data-track="pdp_photos_open">Show all photos</button>
  </div>
  <div class="pdp-panel">
    <h1 class="pdp-h1">${escapeHtml(p.title)}</h1>
    <p class="pdp-proof">${p.rating ? `<a class="pdp-rate" href="#reviews" data-track="pdp_reviews_link"><span aria-hidden="true"><span class="card__star">★</span> ${escapeHtml(p.rating)} · ${p.reviews} review${p.reviews === 1 ? '' : 's'}</span><span class="visually-hidden">Rated ${escapeHtml(p.rating)} from ${p.reviews} review${p.reviews === 1 ? '' : 's'}</span></a>` : ''}${p.fav ? '<span class="pdp-fav">Guest favourite</span>' : ''}<span class="pdp-area">${escapeHtml(p.place)}</span></p>
    <p class="pdp-price price" data-pdp-price>${escapeHtml(p.price.label)}</p>
    <p class="pdp-note" data-pdp-note hidden>Price for your dates on the next step</p>
    <div class="pdp-pick" role="group" aria-label="Dates and guests">
      <button class="pdp-dates" type="button" data-dates-open aria-haspopup="dialog" aria-label="Dates: ${p.dates ? escapeHtml(p.dates.line) : 'add dates'}. Change dates"><span class="pdp-pick__l">Dates</span><span class="pdp-dates__v" data-dates-text>${p.dates ? escapeHtml(p.dates.line) : 'Add dates'}</span></button>
      <div class="qty pdp-guests" role="group" aria-label="Guests">
        <button class="qty__b" type="button" data-pdp-guests="-1" aria-label="One guest fewer" disabled>−</button>
        <span class="qty__n" aria-live="polite" data-guests-text>2 guests</span>
        <button class="qty__b" type="button" data-pdp-guests="1" aria-label="One guest more"${p.sleeps <= 2 ? ' disabled' : ''}>+</button>
      </div>
    </div>
    <button class="btn btn--solid pdp-reserve" type="button" data-add="${add}" data-track="pdp_reserve" data-reserve-main>Reserve · ${escapeHtml(amount)}</button>
    <p class="pdp-policy">${escapeHtml(brand.bagNote)}<br><strong class="pdp-pay" data-pay-line${refundableAt(p.dates?.in) ? '' : ' data-off aria-hidden="true"'}>${escapeHtml(policies.payAtBookingRefundable)}</strong></p>
    <a class="pdp-wa" href="${waHref(p, p.dates ? p.dates.line.replace('→', 'to') : '')}" target="_blank" rel="noopener" data-track="pdp_whatsapp" data-wa-link>A person on WhatsApp at any hour</a>
  </div>
  ${renderTerms({ pdp: p })}
</section>`;
}

export function mount(el) {
  const d = el.dataset;
  const sleeps = Number(d.sleeps) || 3;
  const state = { in: d.in || '', out: d.out || '', guests: 2 };
  const fmt = (s) => new Date(`${s}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  const line = () => (state.in && state.out ? `${fmt(state.in)} → ${fmt(state.out)}` : 'Add dates');
  const changed = () => state.in !== (d.in || '') || state.out !== (d.out || '');
  noteViewed(d.handle);

  /* ---- stay state → every Reserve, WhatsApp link, the bar and the note ---- */
  const reserve = el.querySelector('[data-reserve-main]');
  const text = el.querySelector('[data-dates-text]');
  const note = el.querySelector('[data-pdp-note]');
  const gtxt = el.querySelector('[data-guests-text]');
  const gbtn = [...el.querySelectorAll('[data-pdp-guests]')];
  function sync(write = true) {
    text.textContent = line();
    el.querySelector('[data-dates-open]').setAttribute('aria-label', `Dates: ${line()}. Change dates`);
    note.hidden = !changed();
    gtxt.textContent = `${state.guests} guest${state.guests > 1 ? 's' : ''}`;
    gbtn[0].disabled = state.guests <= 1; gbtn[1].disabled = state.guests >= sleeps;
    reserve.textContent = changed() ? 'Reserve' : `Reserve · ${d.amount}`;
    document.querySelectorAll('[data-add]').forEach((b) => {
      try { const j = JSON.parse(b.dataset.add); j.dates = state.in ? { in: state.in, out: state.out } : null; j.size = line(); j.guests = state.guests; b.dataset.add = JSON.stringify(j); } catch {}
    });
    document.querySelectorAll('[data-wa-link]').forEach((a) => { a.href = `${new URL(a.href).origin}${new URL(a.href).pathname}?text=${encodeURIComponent(`Hello bnbme, I have a question about ${d.title}${state.in ? ` for ${line().replace('→', 'to')}` : ''}.`)}`; });
    const pay = el.querySelector('[data-pay-line]');
    if (pay) { const on = refundableAt(state.in); if (pay.hasAttribute('data-off') === on) { pay.toggleAttribute('data-off', !on); if (on) pay.removeAttribute('aria-hidden'); else pay.setAttribute('aria-hidden', 'true'); } } // the 25% line follows check-in (its row keeps its height)
    const cur = readBag()[0];
    if (write && cur?.handle === d.handle) updateStay({ dates: state.in ? { in: state.in, out: state.out } : null, guests: state.guests, rate: nextRate(cur.rate || '', cur.dates?.in, state.in) });
    dispatchEvent(new CustomEvent('stay:change', { detail: { ...state, changed: changed(), line: line() } }));
  }
  gbtn.forEach((b) => b.addEventListener('click', () => { state.guests = Math.max(1, Math.min(sleeps, state.guests + Number(b.dataset.pdpGuests))); sync(); (b.disabled ? gbtn.find((x) => !x.disabled) : b)?.focus(); }));
  el.querySelector('[data-dates-open]').addEventListener('click', () => {
    import('./dates-sheet.js').then((m) => m.open({ in: state.in, out: state.out, line: d.line }, (v) => { state.in = v.in; state.out = v.out; sync(); }));
  });
  // dates or guests changed inside the booking drawer → the page shows them too
  addEventListener('bag:change', (e) => {
    const s = e.detail?.list?.[0];
    if (!s || s.handle !== d.handle) return;
    const a = s.dates?.in || '', b = s.dates?.out || '', g = Number(s.guests) || 2;
    if (a === state.in && b === state.out && g === state.guests) return;
    state.in = a; state.out = b; state.guests = g; sync(false);
  });

  /* ---- gallery: dots written only when the picture in view changes; arrows from 768 px ---- */
  const track = el.querySelector('[data-gal-track]');
  const slides = [...track.children], dots = [...el.querySelectorAll('[data-gal-dots] span')];
  let cur = 0, raf = 0;
  const show = () => {
    raf = 0;
    const i = Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
    if (i === cur) return;
    dots[cur].classList.remove('is-on'); dots[i].classList.add('is-on'); cur = i;
  };
  track.addEventListener('scroll', () => { raf ||= requestAnimationFrame(show); }, { passive: true });
  const go = (n) => track.scrollTo({ left: Math.max(0, Math.min(slides.length - 1, n)) * track.clientWidth, behavior: prefersReduced() ? 'auto' : 'smooth' });
  el.querySelector('[data-gal-prev]').addEventListener('click', () => go(cur - 1));
  el.querySelector('[data-gal-next]').addEventListener('click', () => go(cur + 1));
  track.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') go(cur + 1); else if (e.key === 'ArrowLeft') go(cur - 1); });

  /* ---- "Show all photos": a full-screen dialog, the photos stacked, native pinch zoom (desktop: click toggles 2×) ---- */
  let dlg;
  const openAll = (start = 0) => {
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.className = 'pdp-photos';
      dlg.setAttribute('aria-label', `All photos of ${d.title}`);
      dlg.innerHTML = `<div class="pdp-photos__bar"><p class="pdp-photos__t">${slides.length} photos</p><button class="icon-btn" type="button" data-photos-close><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg><span class="visually-hidden">Close photos</span></button></div>
<div class="pdp-photos__scroll" data-photos-scroll>${slides.map((s, i) => `<figure class="pdp-photos__f"><img src="${ROOT}img/${s.dataset.full}" width="${s.dataset.w}" height="${s.dataset.h}" alt="${escapeHtml(d.title)}, photo ${i + 1}" loading="lazy" decoding="async"></figure>`).join('')}</div>`;
      document.body.append(dlg);
      dlg.addEventListener('click', (e) => {
        if (e.target.closest('[data-photos-close]')) return dlg.close();
        const f = e.target.closest('.pdp-photos__f img');
        if (f && matchMedia('(hover: hover) and (pointer: fine)').matches) {
          const r = f.getBoundingClientRect();
          f.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
          f.classList.toggle('is-zoom');
        }
      });
      dlg.addEventListener('close', () => { startScroll(); dispatchEvent(new CustomEvent('dialog:change')); dlg.querySelectorAll('.is-zoom').forEach((i) => i.classList.remove('is-zoom')); });
    }
    stopScroll(); dispatchEvent(new CustomEvent('dialog:change'));
    dlg.showModal();
    const f = dlg.querySelectorAll('.pdp-photos__f')[start];
    dlg.querySelector('[data-photos-scroll]').scrollTop = f ? f.offsetTop - 56 : 0;
  };
  el.querySelector('[data-gal-open]').addEventListener('click', () => openAll(cur));
  slides.forEach((s, i) => s.addEventListener('click', () => { if (matchMedia('(min-width: 768px)').matches) openAll(i); }));
}
