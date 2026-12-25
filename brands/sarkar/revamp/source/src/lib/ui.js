// Small shared UI helpers: toast, bag (UI only), placeholder-link handling, pitch notes drawer.
import { PITCH_NOTES, circled, escapeHtml } from './data.js';
let toastEl, toastTimer;
export function toast(msg) {
  if (!toastEl) {
    toastEl = Object.assign(document.createElement('div'), { className: 'toast' });
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
    document.body.append(toastEl);
  }
  toastEl.textContent = msg;
  requestAnimationFrame(() => toastEl.classList.add('is-on'));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2600);
}

/* Bag: preview-only counter kept for the session. */
const BAG_KEY = 'preview-bag';
export const bagCount = () => { try { return Number(sessionStorage.getItem(BAG_KEY)) || 0; } catch { return 0; } };
export function addToBag(title) {
  const n = bagCount() + 1;
  try { sessionStorage.setItem(BAG_KEY, String(n)); } catch {}
  window.dispatchEvent(new CustomEvent('bag:change', { detail: { count: n } }));
  toast(title ? `${title} added to bag — preview only` : 'Added to bag — preview only');
  return n;
}

/** Links to pages outside the preview show a toast instead of a dead jump. */
export function initUnbuiltLinks() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-unbuilt]');
    if (!a) return;
    e.preventDefault();
    toast('This page is not part of the concept preview');
  });
}

/* Pitch notes: one drawer listing every client-input gap (lib/data.js PITCH_NOTES). Opened by the fixed bottom-left
   chip, by a numbered marker (①) in the page, or by ?notes=1. Native <dialog>: focus trap, Esc to close. */
export function initPitchNotes() {
  if (document.querySelector('.pnotes')) return;
  const items = PITCH_NOTES.map((n, i) => `<li id="pn-${n.id}" class="pnotes__item">
      <span class="pnotes__n" aria-hidden="true">${circled(i + 1)}</span>
      <div><h3 class="pnotes__t">${escapeHtml(n.title)}</h3><p class="pnotes__p">${escapeHtml(n.text)}</p></div>
    </li>`).join('');
  const wrap = document.createElement('div');
  wrap.className = 'pnotes';
  wrap.innerHTML = `<button class="pnotes__chip" type="button" aria-haspopup="dialog" aria-label="Pitch notes (${PITCH_NOTES.length})" title="Pitch notes"><svg class="pnotes__ico" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false"><path d="M2.5 1.5h8l3 3v10h-11z M10.5 1.5v3h3 M5 8h6 M5 11h4" fill="none" stroke="currentColor" stroke-width="1.3"/></svg><span class="pnotes__ct" aria-hidden="true">${PITCH_NOTES.length}</span></button>
  <dialog class="pnotes__dlg" aria-labelledby="pnotes-title">
    <div class="pnotes__head">
      <h2 class="pnotes__title" id="pnotes-title">Pitch notes</h2>
      <button class="pnotes__x" type="button" aria-label="Close pitch notes">Close</button>
    </div>
    <p class="pnotes__lead">Facts the client still has to supply or confirm. Each number matches a marker on the page.</p>
    <ol class="pnotes__list" role="list">${items}</ol>
  </dialog>`;
  document.body.append(wrap);
  // Phones: the button waits until the reader is past the first screen (heroes keep their bottom-left controls).
  const root = document.documentElement;
  const atTop = () => root.classList.toggle('pn-top', scrollY < innerHeight * 0.6);
  addEventListener('scroll', atTop, { passive: true });
  atTop();
  const dlg = wrap.querySelector('dialog');
  const open = (id) => {
    if (!dlg.open) dlg.showModal();
    wrap.querySelectorAll('.pnotes__item').forEach((li) => li.classList.toggle('is-hit', li.id === `pn-${id}`));
    const hit = id && dlg.querySelector(`#pn-${id}`);
    if (hit) hit.scrollIntoView({ block: 'nearest' });
  };
  wrap.querySelector('.pnotes__chip').addEventListener('click', () => open());
  wrap.querySelector('.pnotes__x').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); }); // backdrop
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-pnote]');
    if (!a) return;
    e.preventDefault();
    e.stopPropagation();
    open(a.dataset.pnote);
  }, true);
  if (new URL(location.href).searchParams.get('notes') === '1') open(location.hash.replace(/^#pn-/, ''));
}
