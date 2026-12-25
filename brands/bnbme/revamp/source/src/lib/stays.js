// Collection state and list rendering (browser). One small module the collection's sections talk to:
//   state          area, q, dates (in/out), guests, bedrooms, features, sort: read from the URL (?area=&in=&out=&guests=&bedrooms=3,4&feature=pets&sort=price&q=),
//                  written back with history.replaceState, so Back, reload and a shared link keep the choice.
//   loadRows()     dubai-index.json (73 compact rows, emitted at build): fetched on the first filter, sort or "show more", never bundled.
//   view(rows, s)  the filtered, sorted lists: priced homes (grid-a = the first 8, grid-b the next 16, then "show more") and the homes priced on request.
// Nothing here computes a price: a card shows the line its own page prints (source/stay-prices.json). Dates only relabel cards whose
// nights differ from the picked ones ("Price for your dates on the next step").
// Home doors link here: ?area=<slug> · ?guests=4 (sleeps 4 or more) · ?bedrooms=3,4 (3 bedrooms or more) · ?feature=pets.
// Port: lib/stays.ts + a client component for the filters (Next.js).
import { MAX_GUESTS_DUBAI } from './limits.js';
import { ROOT, areaSlug } from './data.js';

export const FIRST = 8;      // grid-a (SELL-PLAN collection grid-a)
export const SHOWN = 24;     // priced homes before "Show more" (grid-a 8 + grid-b 16)
export const DEFAULTS = { area: '', q: '', in: '', out: '', guests: 2, bedrooms: [], features: [], sort: 'avail' };

const ISO = /^\d{4}-\d{2}-\d{2}$/;
const list = (v) => String(v || '').split(',').map((x) => x.trim()).filter(Boolean);

export function parse(search) {
  const p = new URLSearchParams(search);
  const s = { ...DEFAULTS, bedrooms: [], features: [] };
  s.area = areaSlug(p.get('area') || '');
  s.q = (p.get('q') || '').trim().slice(0, 60);
  if (ISO.test(p.get('in') || '') && ISO.test(p.get('out') || '') && p.get('out') > p.get('in')) { s.in = p.get('in'); s.out = p.get('out'); }
  const g = parseInt(p.get('guests'), 10);
  if (g >= 1) s.guests = Math.min(g, MAX_GUESTS_DUBAI); // a higher ?guests= becomes the Dubai limit (A7)
  s.bedrooms = list(p.get('bedrooms')).flatMap((b) => (/^\d\+$/.test(b) ? [0, 1, 2, 3, 4].filter((n) => n >= parseInt(b, 10)).map(String) : [b])).filter((b) => /^[0-4]$/.test(b));
  s.features = [...new Set([...list(p.get('feature')), ...(p.get('pets') ? ['pets'] : [])])];
  if (['price', 'rating'].includes(p.get('sort'))) s.sort = p.get('sort');
  return s;
}
export function serialize(s) {
  const p = new URLSearchParams();
  if (s.area) p.set('area', s.area);
  if (s.q) p.set('q', s.q);
  if (s.in) { p.set('in', s.in); p.set('out', s.out); }
  if (s.guests !== 2) p.set('guests', s.guests);
  if (s.bedrooms.length) p.set('bedrooms', s.bedrooms.join(','));
  if (s.features.length) p.set('feature', s.features.join(','));
  if (s.sort !== 'avail') p.set('sort', s.sort);
  const q = p.toString();
  return q ? `?${q}` : '';
}
export const isDefault = (s) => serialize(s) === '';

export let state = parse(typeof location !== 'undefined' ? location.search : '');
const subs = new Set();
export const subscribe = (fn) => { subs.add(fn); return () => subs.delete(fn); };
/** Change the state (a patch), keep the URL in step and tell everyone. */
export function set(patch) {
  state = { ...state, ...patch };
  try { history.replaceState(history.state, '', `${location.pathname}${serialize(state)}${location.hash}`); } catch {}
  subs.forEach((fn) => fn(state));
}

let loading = null, index = null;
export function loadRows() {
  loading ||= fetch(`${ROOT}dubai-index.json`).then((r) => r.json()).then((j) => (index = j)).catch(() => { loading = null; return { rows: [], features: [] }; });
  return loading;
}
export const rowsLoaded = () => index;

/** Nights between two ISO dates (the picked stay). */
export const nightsBetween = (a, b) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 864e5);

/** Filtered and sorted. Priced homes never open with a home whose page prints only a nightly figure (plan grid-a): those slide below the 8th place. */
export function view(idx, s) {
  const bit = (id) => idx.features.findIndex((f) => f.id === id);
  const q = s.q.toLowerCase();
  let rows = idx.rows.filter((r) => (!s.area || areaSlug(r.a) === s.area)
    && (r.s || 0) >= s.guests
    && (!s.bedrooms.length || s.bedrooms.includes(String(r.b)))
    && s.features.every((id) => bit(id) >= 0 && (r.g & (1 << bit(id))))
    && (!q || `${r.t} ${r.a}`.toLowerCase().includes(q)));
  let priced = rows.filter((r) => r.k !== 'request');
  const ask = rows.filter((r) => r.k === 'request');
  if (s.sort === 'price') priced = [...priced.filter((r) => r.k === 'nights').sort((a, b) => a.u - b.u), ...priced.filter((r) => r.k === 'nightly').sort((a, b) => a.u - b.u)];
  else if (s.sort === 'rating') priced = [...priced].sort((a, b) => (Number(b.r) || 0) - (Number(a.r) || 0) || (b.n || 0) - (a.n || 0));
  const head = [], tail = [];
  for (const r of priced) (r.k === 'nightly' || head.length >= FIRST ? tail : head).push(r);
  priced = [...head, ...tail];
  const best = [...ask].sort((a, b) => (b.n || 0) - (a.n || 0));
  const lead = best.find((r) => r.h.endsWith('-46d40')); // the plan's first card of the request block
  return { all: rows, priced, ask: lead ? [lead, ...best.filter((r) => r !== lead)] : best };
}
