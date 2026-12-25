const ymdL = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
// The day after a YYYY-MM-DD, in local time: check-out is never the check-in day (no zero-night stay).
const nextDay = (v) => { const n = new Date(`${v}T00:00:00`); n.setDate(n.getDate() + 1); return ymdL(n); };
// The dates sheet (lazy chunk of the product page): two date fields, "Apply dates". The preview has no rates engine: it never
// computes a price from the dates, so the page says "Price for your dates on the next step". Same family as the search sheet.
import { stopScroll, startScroll, prefersReduced } from '../../lib/motion-core.js';

let root, panel, form, apply, opener;
export function open(cur, onApply) {
  if (!root) {
    root = document.createElement('div');
    root.className = 'sheet';
    root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-labelledby', 'dsheet-h');
    root.hidden = true;
    root.innerHTML = `<div class="sheet__scrim" data-ds-close></div>
<form class="sheet__panel" tabindex="-1">
  <div class="sheet__top"><h2 id="dsheet-h" class="sheet__h">Your dates</h2><button class="icon-btn" type="button" data-ds-close><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg><span class="visually-hidden">Close</span></button></div>
  <div class="stay-form">
    <label class="stay-field"><span>Check-in</span><input type="date" name="in" required></label>
    <label class="stay-field"><span>Check-out</span><input type="date" name="out" required></label>
  </div>
  <p class="bag__note">The price on this page is for the dates in the field. For other dates the price is shown on the next step.</p>
  <button class="btn btn--solid sheet__go" type="submit" data-track="pdp_dates_change">Apply dates</button>
</form>`;
    document.body.append(root);
    panel = root.querySelector('.sheet__panel'); form = root.querySelector('form');
    root.querySelectorAll('[data-ds-close]').forEach((b) => b.addEventListener('click', close));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !root.hidden) close(); });
    root.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const f = [...root.querySelectorAll('button:not([disabled]), input')];
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
      else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
    });
    form.in.addEventListener('change', () => {
      if (!form.in.value) return;
      form.out.min = nextDay(form.in.value);
      if (form.out.value <= form.in.value) form.out.value = nextDay(form.in.value);
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const out = form.out.value <= form.in.value ? nextDay(form.in.value) : form.out.value;
      apply?.({ in: form.in.value, out }); close();
    });
  }
  apply = onApply;
  const today = ymdL(new Date());
  form.in.min = today; form.in.value = cur.in || ''; form.out.min = nextDay(cur.in || today); form.out.value = cur.out || '';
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
