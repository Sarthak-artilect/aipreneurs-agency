// Booking drawer "Your stay" (DESIGN-DIRECTION §4.7; CRO-SPEC S3). The starter's mock bag, restyled and re-shaped for stays:
// one home (its photo: data-add "img" names a file already on the page, e.g. "<handle>-1-480.webp"), its dates, its guests, the two rates as radio cards (their lines word for word), the price line the home's own
// page prints (never computed, never "total"), the cancellation line, the currency line, and Reserve → toast.
// Opens as a bottom sheet whose handle is the gold rod; drag the handle down to close. Lazy chunk (≤ 4 KB gz), fetched on
// the first Reserve / "Your stay" tap and prefetched when the browser is idle. Focus is trapped, Esc closes, scroll is locked.
// Reduced motion: instant (CSS). Port: components/BookingDrawer.tsx.
import { escapeHtml, img, ROOT, route } from './data.js';
import { brand, policies } from './brand.js';
import { readBag, updateStay, toast, MAX_QTY } from './ui.js';
import { stopScroll, startScroll, prefersReduced } from './motion-core.js';
import { refundableAt, nextRate } from './dates.js';
import { needsInput } from './data.js';

let root, panel, body, opener = null, dragging = null, needRate = false;
const html = document.documentElement;
const staysHref = route('/stays/dubai') || `${ROOT}stays/dubai/`;
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fmt = (s) => (s ? new Date(`${s}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '');

function build() {
  root = document.createElement('div');
  root.className = 'bag';
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-labelledby', 'bag-h');
  root.hidden = true;
  root.innerHTML = `
<div class="bag__scrim" data-bag-close></div>
<div class="bag__panel" tabindex="-1">
  <div class="bag__handle" data-bag-handle aria-hidden="true"><span></span></div>
  <div class="bag__top">
    <h2 class="bag__h" id="bag-h">Your stay</h2>
    <button class="icon-btn" type="button" data-bag-close><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg><span class="visually-hidden">Close</span></button>
  </div>
  <div class="bag__scroll" data-bag-body></div>
</div>`;
  document.body.append(root);
  panel = root.querySelector('.bag__panel');
  body = root.querySelector('[data-bag-body]');
  root.querySelectorAll('[data-bag-close]').forEach((b) => b.addEventListener('click', close));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !root.hidden) close(); });
  root.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = [...root.querySelectorAll('a[href], button:not([disabled]), input:not([disabled])')];
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  root.addEventListener('change', (e) => {
    const t = e.target;
    if (t.matches('[data-date]')) {
      const s = readBag()[0]; const d = { ...(s.dates || {}), [t.dataset.date]: t.value };
      if (d.in && d.out && d.out <= d.in) { const n = new Date(`${d.in}T00:00:00`); n.setDate(n.getDate() + 1); d.out = ymd(n); }
      updateStay({ dates: d, rate: nextRate(s.rate || '', s.dates?.in, d.in) }); render(false); // the rate is re-checked only when check-in changes
    } else if (t.matches('[name="rate"]')) { needRate = false; updateStay({ rate: t.value }); render(false); }
  });
  root.addEventListener('click', (e) => {
    const g = e.target.closest('[data-guests]');
    if (g) {
      const s = readBag()[0];
      const max = Number(s.sleeps) || MAX_QTY;
      updateStay({ guests: Math.max(1, Math.min(max, (Number(s.guests) || 2) + Number(g.dataset.guests))) });
      render(false);
      (body.querySelector(`[data-guests="${g.dataset.guests}"]:not([disabled])`) || body.querySelector('[data-guests]:not([disabled])'))?.focus();
    }
    if (e.target.closest('[data-reserve]')) {
      const s = readBag()[0];
      if (s && !s.rate) {
        needRate = true; render(false); body.querySelector('.rates input')?.focus({ preventScroll: true });
        const al = body.querySelector('[role="alert"]'), ft = body.querySelector('.bag__foot'); // the alert sits above the sticky foot, never under it
        if (al && ft) { const over = al.getBoundingClientRect().bottom - ft.getBoundingClientRect().top; if (over > -8) body.scrollTop += over + 8; }
        return;
      } // no rate picked: the drawer stays open and asks
      toast('Not booked in this preview');
    }
  });
  // Drag the handle (the gold rod) down: follows the finger, closes past 30 % of the sheet or on a flick; else returns.
  const handle = root.querySelector('[data-bag-handle]');
  handle.addEventListener('pointerdown', (e) => {
    dragging = { y: e.clientY, t: performance.now(), dy: 0 };
    handle.setPointerCapture(e.pointerId);
    panel.style.transition = 'none';
  });
  handle.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    dragging.dy = Math.max(0, e.clientY - dragging.y);
    panel.style.transform = `translateY(${dragging.dy}px)`;
  });
  const end = () => {
    if (!dragging) return;
    const { dy, t } = dragging; dragging = null;
    panel.style.transition = ''; panel.style.transform = '';
    const fast = dy / Math.max(1, performance.now() - t) > 0.6;
    if (dy > panel.offsetHeight * 0.3 || fast) close();
  };
  handle.addEventListener('pointerup', end);
  handle.addEventListener('pointercancel', end);
}

const RATES = [
  { id: 'refundable', name: 'Refundable rate', line: policies.cancellation.refundable, pay: policies.payAtBooking },
  { id: 'nonrefundable', name: 'Non-refundable rate', line: policies.cancellation.nonRefundable },
];

function render(focusPanel = true) {
  const s = readBag()[0];
  if (!s) {
    body.innerHTML = `<div class="bag__empty"><p>No stay picked yet. Choose a home, then Reserve.</p><a class="btn btn--solid" href="${staysHref}" data-bag-close data-track="drawer_browse">See holiday homes in Dubai</a></div>`;
    return;
  }
  const today = ymd(new Date());
  const d = s.dates || {};
  const guests = Number(s.guests) || 2, max = Number(s.sleeps) || MAX_QTY;
  const near = !refundableAt(d.in); // check-in inside 6 days, past, or none
  const picked = d.in && d.out && !(s.base && s.base.in === d.in && s.base.out === d.out); // dates other than the ones the page's price is for
  const priceShows = !picked && !!s.priceLine;
  // one tag at most (PM sign-off §3): inside 6 days of check-in the open question about that window; otherwise which rate the shown price is for, only while a price shows
  const tag = near && d.in ? needsInput('Refundable rate inside five days of check-in') : priceShows ? needsInput('Which rate this price is for') : '';
  const scroll = body.scrollTop;
  body.innerHTML = `
<ul class="bag__list" role="list"><li class="bag__item">
  <span class="bag__thumb">${s.img ? `<img src="${img(s.img)}" width="96" height="72" alt="" decoding="async">` : ''}</span>
  <span class="bag__body"><span class="bag__name">${escapeHtml(s.title)}</span>${s.area ? `<span class="bag__var">${escapeHtml(s.area)}</span>` : ''}</span>
</li></ul>
<div class="stay-form">
  <label class="stay-field"><span>Check-in</span><input type="date" data-date="in" min="${today}" value="${escapeHtml(d.in || '')}"></label>
  <label class="stay-field"><span>Check-out</span><input type="date" data-date="out" min="${d.in || today}" value="${escapeHtml(d.out || '')}"></label>
  <div class="stay-field stay-field--guests"><span id="guests-l">Guests</span>
    <span class="qty" role="group" aria-labelledby="guests-l">
      <button class="qty__b" type="button" data-guests="-1" aria-label="One guest fewer"${guests <= 1 ? ' disabled' : ''}>−</button>
      <span class="qty__n" aria-live="polite">${guests}</span>
      <button class="qty__b" type="button" data-guests="1" aria-label="One guest more"${guests >= max ? ' disabled' : ''}>+</button>
    </span>
  </div>
</div>
<fieldset class="rates"><legend class="visually-hidden">Rate</legend>
  ${RATES.map((r) => `<label class="rate${s.rate === r.id ? ' is-on' : ''}"><input type="radio" name="rate" value="${r.id}" data-track="drawer_rate" data-track-value="${r.id}"${s.rate === r.id ? ' checked' : ''}>
    <span class="rate__name">${r.name}</span><span class="rate__line">${escapeHtml(r.line)}</span></label>`).join('')}
  ${needRate && !s.rate ? '<p class="bag__note" role="alert">Choose a rate</p>' : ''}
</fieldset>
<div class="bag__foot">
  ${picked ? `<p class="bag__sub"><span class="bag__price">${fmt(d.in)} → ${fmt(d.out)} · price on the next step</span></p>
  <p class="bag__note">${guests} guest${guests > 1 ? 's' : ''}. Price for your dates on the next step.</p>` : `<p class="bag__sub"><span class="bag__lbl">Price for your stay</span> <span class="bag__price">${escapeHtml(s.priceLine || '')}</span></p>`}
  ${tag ? `<p class="bag__note bag__tag">${tag}</p>` : ''}
  <p class="bag__policy">${escapeHtml(brand.bagNote)}</p>
  <button class="btn btn--solid bag__checkout" type="button" data-reserve data-track="${s.rate ? 'drawer_reserve' : 'drawer_reserve_blocked'}">Reserve${s.priceLine && !picked ? ` · ${escapeHtml(s.priceLine.split(' · ')[0])}` : ''}</button>
  <p class="bag__note">${escapeHtml(brand.currencyLine)}</p>
</div>`;
  body.scrollTop = scroll;
  if (focusPanel) panel.focus();
}

export function open({ added } = {}) {
  if (!root) build();
  render();
  if (!root.hidden) return;
  opener = document.activeElement;
  root.hidden = false;
  stopScroll();
  dispatchEvent(new CustomEvent('dialog:change'));
  requestAnimationFrame(() => { root.classList.add('is-open'); (added ? root.querySelector('button[data-bag-close]') : panel).focus(); });
}
export function close() {
  if (!root || root.hidden) return;
  root.classList.remove('is-open');
  startScroll();
  dispatchEvent(new CustomEvent('dialog:change'));
  const done = () => { root.hidden = true; };
  prefersReduced() ? done() : setTimeout(done, 340);
  opener?.focus?.();
}
