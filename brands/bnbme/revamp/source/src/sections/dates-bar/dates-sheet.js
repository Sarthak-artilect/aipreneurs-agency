// The dates and guests sheet (lazy chunk of the collection). Check-in, check-out (out is always after in), a guests stepper, "Show homes".
// The preview has no rates engine: it never computes a price from the dates (a card whose nights differ says "Price for your dates on the
// next step"). Guests hide homes whose sleeps figure is lower. Same sheet family as lib/search.js.
import { MAX_GUESTS_DUBAI } from '../../lib/limits.js';
import { stopScroll, startScroll, prefersReduced } from '../../lib/motion-core.js';
import { state, set } from '../../lib/stays.js';

const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
let root, form, guestsN, opener, guests = 2;

function build() {
  root = document.createElement('div');
  root.className = 'sheet';
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-labelledby', 'cds-h');
  root.hidden = true;
  root.innerHTML = `<div class="sheet__scrim" data-ds-close></div>
<form class="sheet__panel" tabindex="-1" novalidate>
  <div class="sheet__top"><h2 id="cds-h" class="sheet__h">Your dates and guests</h2><button class="icon-btn" type="button" data-ds-close><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg><span class="visually-hidden">Close</span></button></div>
  <div class="stay-form">
    <label class="stay-field"><span>Check-in</span><input type="date" name="in"></label>
    <label class="stay-field"><span>Check-out</span><input type="date" name="out"></label>
  </div>
  <div class="stay-field stay-field--guests"><span id="cds-g">Guests</span>
    <div class="qty" role="group" aria-labelledby="cds-g"><button class="qty__b" type="button" data-g="-1" aria-label="One guest fewer">−</button><span class="qty__n" data-g-n aria-live="polite">2</span><button class="qty__b" type="button" data-g="1" aria-label="One guest more">+</button></div></div>
  <p class="bag__note" data-ds-err role="alert" hidden>Check-out is after check-in.</p>
  <p class="bag__note">Homes that sleep fewer guests are hidden. Each home shows the nights its price is for; for other dates the price is shown on the next step.</p>
  <button class="btn btn--solid sheet__go" type="submit" data-track="collection_dates_apply">Show homes</button>
  <button class="btn btn--ghost sheet__go" type="button" data-ds-clear data-track="collection_dates_clear">Clear dates</button>
</form>`;
  document.body.append(root);
  form = root.querySelector('form');
  guestsN = root.querySelector('[data-g-n]');
  root.querySelectorAll('[data-ds-close]').forEach((b) => b.addEventListener('click', close));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !root.hidden) close(); });
  root.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = [...root.querySelectorAll('button:not([disabled]), input')];
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
    else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
  });
  const paint = () => { guestsN.textContent = `${guests}`; root.querySelector('[data-g="-1"]').disabled = guests <= 1; root.querySelector('[data-g="1"]').disabled = guests >= MAX_GUESTS_DUBAI; };
  root.querySelectorAll('[data-g]').forEach((b) => b.addEventListener('click', () => { guests = Math.min(MAX_GUESTS_DUBAI, Math.max(1, guests + Number(b.dataset.g))); paint(); }));
  form.in.addEventListener('change', () => {
    form.out.min = form.in.value;
    if (form.out.value <= form.in.value) { const n = new Date(`${form.in.value}T00:00:00`); n.setDate(n.getDate() + 1); form.out.value = ymd(n); }
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const err = root.querySelector('[data-ds-err]');
    const a = form.in.value, b = form.out.value;
    if ((a || b) && !(a && b && b > a)) { err.hidden = false; return; } // zero nights is never accepted
    err.hidden = true;
    set({ in: a, out: b, guests });
    close();
  });
  root.querySelector('[data-ds-clear]').addEventListener('click', () => { set({ in: '', out: '' }); close(); });
  root._paint = paint;
}

export function open() {
  if (!root) build();
  const today = ymd(new Date());
  form.in.min = today; form.in.value = state.in || ''; form.out.min = state.in || today; form.out.value = state.out || '';
  guests = state.guests; root._paint();
  root.querySelector('[data-ds-err]').hidden = true;
  opener = document.activeElement;
  root.hidden = false; stopScroll(); dispatchEvent(new CustomEvent('dialog:change'));
  requestAnimationFrame(() => { root.classList.add('is-open'); form.in.focus(); });
}
function close() {
  if (!root || root.hidden) return;
  root.classList.remove('is-open'); startScroll(); dispatchEvent(new CustomEvent('dialog:change'));
  const done = () => { root.hidden = true; };
  prefersReduced() ? done() : setTimeout(done, 240);
  opener?.focus?.();
}
