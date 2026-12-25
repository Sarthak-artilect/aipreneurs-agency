// "Find a home" sheet (S4; DESIGN-DIRECTION §4.3): one lazy dialog opened by every [data-search-open] (the header icon, the
// dates pill, the hero's Search). Where (an area or a name), dates, guests; "Search" opens the Dubai collection with the choice
// in the query (?area=&in=&out=&guests=). Typing searches the crawled homes: lib/catalog.js writes homes-index.json at build
// (all 109 rows) and it is fetched on the first open, so the catalogue never enters a page's JS.
// Reduced motion: instant (CSS). Port: components/SearchSheet.tsx.
import { MAX_GUESTS_DUBAI } from './limits.js';
import { escapeHtml, ROOT, route, linkAttrs, homePath } from './data.js';

import { stopScroll, startScroll, prefersReduced } from './motion-core.js';
import { toast } from './ui.js';

let root, panel, input, list, rows = null, loading = null, opener = null;
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

async function load() {
  if (rows) return rows;
  loading ||= fetch(`${ROOT}homes-index.json`).then((r) => r.json()).then((j) => (rows = j)).catch(() => (rows = []));
  return loading;
}

function build() {
  root = document.createElement('div');
  root.className = 'sheet';
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-labelledby', 'sheet-h');
  root.hidden = true;
  const today = ymd(new Date());
  root.innerHTML = `
<div class="sheet__scrim" data-sheet-close></div>
<form class="sheet__panel" tabindex="-1" data-sheet-form>
  <div class="sheet__top"><h2 id="sheet-h" class="sheet__h">Find a home</h2>
    <button class="icon-btn" type="button" data-sheet-close><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg><span class="visually-hidden">Close</span></button></div>
  <label class="stay-field"><span>Where</span><input type="search" name="q" autocomplete="off" placeholder="An area, a view or a home" data-sheet-q></label>
  <ul class="sheet__results" role="list" data-sheet-results aria-live="polite"></ul>
  <div class="stay-form">
    <label class="stay-field"><span>Check-in</span><input type="date" name="in" min="${today}"></label>
    <label class="stay-field"><span>Check-out</span><input type="date" name="out" min="${today}"></label>
    <label class="stay-field"><span>Guests</span><input type="number" name="guests" min="1" max="${MAX_GUESTS_DUBAI}" value="2" inputmode="numeric"></label>
  </div>
  <button class="btn btn--solid sheet__go" type="submit" data-track="sheet_search">Search homes in Dubai</button>
</form>`;
  document.body.append(root);
  panel = root.querySelector('.sheet__panel');
  input = root.querySelector('[data-sheet-q]');
  list = root.querySelector('[data-sheet-results]');
  root.querySelectorAll('[data-sheet-close]').forEach((b) => b.addEventListener('click', close));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !root.hidden) close(); });
  root.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = [...root.querySelectorAll('a[href], button:not([disabled]), input:not([disabled])')];
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  input.addEventListener('focus', load, { once: true });
  input.addEventListener('input', async () => {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2) { list.innerHTML = ''; return; }
    const all = await load();
    const hits = all.filter((r) => `${r.t} ${r.a} ${r.c}`.toLowerCase().includes(q)).slice(0, 6);
    list.innerHTML = hits.length
      ? hits.map((r) => `<li><a class="hit" ${linkAttrs(homePath(r.h))} data-track="sheet_hit" data-track-value="${escapeHtml(r.h)}"><span class="hit__t">${escapeHtml(r.t)}</span><span class="hit__m">${escapeHtml([r.a, r.c !== 'Dubai' ? r.c : ''].filter(Boolean).join(', '))} · ${escapeHtml(r.p)}</span></a></li>`).join('')
      : `<li class="hit__none">No home matches "${escapeHtml(input.value.trim())}".</li>`;
  });
  const fin = root.querySelector('input[name="in"]'), fout = root.querySelector('input[name="out"]');
  fin.addEventListener('change', () => {
    if (!fin.value) return;
    const n = new Date(`${fin.value}T00:00:00`); n.setDate(n.getDate() + 1); fout.min = ymd(n);
    if (fout.value && fout.value <= fin.value) fout.value = ymd(n);
  });
  root.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const q = String(f.get('q') || '').trim();
    const p = new URLSearchParams();
    if (q) p.set('q', q);
    const din = String(f.get('in') || ''); let dout = String(f.get('out') || '');
    // No zero-night or backwards stay: check-out moves to the day after check-in.
    if (din && dout && dout <= din) { const n = new Date(`${din}T00:00:00`); n.setDate(n.getDate() + 1); dout = ymd(n); }
    if (din) p.set('in', din);
    if (dout) p.set('out', dout);
    if (f.get('guests') && f.get('guests') !== '2') p.set('guests', f.get('guests'));
    const base = route('/stays/dubai');
    if (!base) { toast('The Dubai page is not part of the concept preview'); return; }
    location.href = `${base}${p.toString() ? `?${p}` : ''}`;
  });
}

export function open() {
  if (!root) build();
  if (!root.hidden) return;
  opener = document.activeElement;
  root.hidden = false;
  stopScroll();
  dispatchEvent(new CustomEvent('dialog:change'));
  requestAnimationFrame(() => { root.classList.add('is-open'); input.focus(); });
}
export function close() {
  if (!root || root.hidden) return;
  root.classList.remove('is-open');
  startScroll();
  dispatchEvent(new CustomEvent('dialog:change'));
  const done = () => { root.hidden = true; };
  prefersReduced() ? done() : setTimeout(done, 240);
  opener?.focus?.();
}
