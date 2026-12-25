// The search card (Where · When · Who + the primary button), shared by the hero and the closing section so both behave the same (plan: "same behaviour
// as the hero search"). Where is a native select of the areas, When opens the dates and guests sheet (the collection's lazy chunk), Who is a select.
// The button is a real link to the collection: an empty search opens /stays/dubai (no area, no dates, 2 guests). One controller binds every card on the page.
import { MAX_GUESTS_DUBAI } from '../../lib/limits.js';
import { escapeHtml, linkAttrs, route } from '../../lib/data.js';
import { state, set, subscribe, serialize } from '../../lib/stays.js';

const I = {
  pin: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 10-13 0C5.5 15.4 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/></svg>',
  cal: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3.5v4M16 3.5v4"/></svg>',
  who: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-4 3.6-6 7-6s6.2 2 7 6"/></svg>',
};

/** @param {{areas:{name:string,slug:string}[], total:number}} h  @param {{track:string, row?:string}} o */
export function searchCard(h, { track, row = '' } = {}) {
  return `<form class="hsearch" data-hsearch role="search" aria-label="Search holiday homes in Dubai" action="${route('/stays/dubai') ?? '#'}">
  <div class="hsearch__fields">
    <label class="hf"><span class="visually-hidden">Where</span>${I.pin}<select name="area" data-where><option value="">All Dubai</option>${h.areas.map((a) => `<option value="${a.slug}">${escapeHtml(a.name)}</option>`).join('')}</select></label>
    <button class="hf hf--when" type="button" data-when aria-haspopup="dialog" data-track="home_dates_open">${I.cal}<span class="visually-hidden">When: </span><span data-when-t>Add dates</span></button>
    <label class="hf"><span class="visually-hidden">Who</span>${I.who}<select name="guests" data-who>${Array.from({ length: MAX_GUESTS_DUBAI }, (_, i) => `<option value="${i + 1}"${i === 1 ? ' selected' : ''}>${i + 1} guest${i ? 's' : ''}</option>`).join('')}</select></label>
  </div>
  <div class="hsearch__row">
    <a class="btn btn--solid hsearch__go" ${linkAttrs('/stays/dubai')} data-hsearch-go data-track="${track}">Search ${h.total} Dubai homes</a>${row}
  </div>
</form>`;
}

const fmt = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
export const datesText = (s) => (s.in ? `${fmt(s.in)} → ${fmt(s.out)}` : 'Add dates');

/** The collection address for the current choices (empty choices: the plain collection). */
export const searchHref = () => `${route('/stays/dubai')}${serialize(state)}`;

/** Wire every card, the pill and anything else that shows the choices. `onArea(slug)` is the hero's view swap. */
export function mountSearch(root, { onArea } = {}) {
  const forms = [...root.querySelectorAll('[data-hsearch]')];
  const names = new Map();
  forms.forEach((f) => f.querySelectorAll('[data-where] option').forEach((o) => names.set(o.value, o.textContent)));
  const sync = () => {
    const href = searchHref();
    forms.forEach((f) => {
      f.querySelector('[data-where]').value = state.area;
      f.querySelector('[data-who]').value = String(state.guests);
      f.querySelector('[data-when-t]').textContent = datesText(state);
      f.querySelector('[data-hsearch-go]').setAttribute('href', href);
    });
    document.querySelectorAll('[data-pill-text]').forEach((p) => { p.textContent = `${names.get(state.area) || 'All Dubai'} · ${datesText(state)} · ${state.guests} guest${state.guests === 1 ? '' : 's'}`; });
    document.querySelectorAll('[data-pill-go]').forEach((a) => a.setAttribute('href', href));
  };
  forms.forEach((f) => {
    f.addEventListener('submit', (e) => e.preventDefault());
    f.querySelector('[data-where]').addEventListener('change', (e) => { set({ area: e.target.value }); onArea?.(e.target.value); });
    f.querySelector('[data-who]').addEventListener('change', (e) => set({ guests: Number(e.target.value) }));
  });
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-when]') || e.target.closest('[data-pill-dates]')) import('../dates-bar/dates-sheet.js').then((m) => m.open());
  });
  subscribe(sync);
  sync();
}
