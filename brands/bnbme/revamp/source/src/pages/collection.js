// collection page: sections in the plan's order (design/SELL-PLAN.md, DESIGN-DIRECTION §5 Collection). The shell (header, footer + consent bar) is
// mounted by main.js. Build-time page data (lib/page-data.js collection()) is given to every render(); the browser hydrates the prerendered HTML.
// This module's mount() is the page's one controller: it listens to lib/stays.js (area, filters, sort, dates, guests) and re-renders the lists from
// dubai-index.json (fetched on the first change, never bundled). Nothing here computes a price.
import * as header from '../sections/coll-header/section.js';
import * as datesBar from '../sections/dates-bar/section.js';
import * as filters from '../sections/filters/section.js';
import * as gridA from '../sections/grid-a/section.js';
import * as trust from '../sections/coll-trust/section.js';
import * as gridB from '../sections/grid-b/section.js';
import * as ask from '../sections/coll-ask/section.js';
import * as next from '../sections/coll-next/section.js';
import * as areas from '../sections/coll-areas/section.js';
import { LIVE_ORIGIN, escapeHtml, preloadImage } from '../lib/data.js';
import { state, set, subscribe, loadRows, view, isDefault, nightsBetween, FIRST, SHOWN } from '../lib/stays.js';
import { preloadNear, cardWipes } from '../lib/motion-core.js';
import { paintRefund } from '../lib/refund.js';
import { img } from '../lib/data.js';
import { DUBAI_VIEW } from '../lib/views.js';

export const sections = [header, datesBar, filters, gridA, trust, gridB, ask, next, areas];

/** <head> extras: canonical and the first 24 homes as an ItemList (the live page lists 30 of 73). */
export function head({ col }) {
  const url = `${LIVE_ORIGIN}/stays/dubai`;
  const ld = {
    '@context': 'https://schema.org', '@type': 'ItemList', name: 'Holiday homes in Dubai', url,
    numberOfItems: col.total,
    itemListElement: col.first24.map((r, i) => ({ '@type': 'ListItem', position: i + 1, url: `${LIVE_ORIGIN}/properties/${r.h}`, name: r.t })),
  };
  // The window's view is the one high-priority image (§4.12): two preloads, a phone one (same srcset and sizes as the <picture>) and a desktop one. The first card is eager, not high priority.
  const set = (e) => `${img(`${DUBAI_VIEW}-v780.${e}`)} 780w, ${img(`${DUBAI_VIEW}-v1170.${e}`)} 1170w`;
  const lcp = `<link rel="preload" as="image" type="image/avif" media="(max-width:1023px)" imagesrcset="${set('avif')}" imagesizes="(max-width:767px) 100vw, 52vw" fetchpriority="high">\n<link rel="preload" as="image" type="image/avif" media="(min-width:1024px)" href="${img(`${DUBAI_VIEW}-w1280.avif`)}" fetchpriority="high">`;
  const crumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', `${LIVE_ORIGIN}/`], ['Stays', `${LIVE_ORIGIN}/stays`], ['Dubai', url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) };
  return [lcp, `<link rel="canonical" href="${escapeHtml(url)}">`, `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`, `<script type="application/ld+json">${JSON.stringify(crumbs).replace(/</g, '\\u003c')}</script>`].join('\n');
}

const KEY = 'bnbme:coll';
const sig = (s, more, all) => JSON.stringify([s.area, s.q, s.guests, s.bedrooms, s.features, s.sort, more, all]);
const read = () => { try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch { return null; } };

export function mount(app) {
  const A = app.querySelector('[data-list="a"]'), B = app.querySelector('[data-list="b"]'), AS = app.querySelector('[data-list="ask"]');
  const more = app.querySelector('[data-more]'), moreBtn = app.querySelector('[data-load-more]');
  const askAllBtn = app.querySelector('[data-ask-all]'), askSec = app.querySelector('[data-section="ask-for-dates"]');
  const askH = app.querySelector('[data-ask-h]'), empty = app.querySelector('[data-empty]');
  const gridBSec = app.querySelector('[data-section="grid-b"]');
  const names = Object.fromEntries([...app.querySelectorAll('a[data-area]')].map((a) => [a.dataset.area, a.firstChild.textContent]));
  let loadedMore = false, askAll = false, drawn = isDefault(state) ? sig(state, false, false) : null, restore = null;

  const nav = performance.getEntriesByType?.('navigation')?.[0];
  if (nav?.type === 'back_forward') { // a reload from history: put the loaded homes and the place back
    const sv = read();
    if (sv && sv.search === location.search) { loadedMore = !!sv.loaded; askAll = !!sv.askAll; restore = sv; }
  }

  const applyDates = (s) => {
    const n = s.in ? nightsBetween(s.in, s.out) : 0;
    app.querySelectorAll('.card[data-card] [data-price]').forEach((pr) => { const c = pr.closest('.card'); if (c.querySelector('[data-free]') === null && !c.dataset.from) return; c.toggleAttribute('data-differs', !!s.in && (!c.dataset.from || c.dataset.from !== s.in || Number(c.dataset.nights) !== n)); }); // no start date (8f022) has no nights to match: after a pick it says the same
    paintRefund(app, s.in);
  };

  async function render(animate) {
    const s = state;
    dispatchEvent(new CustomEvent('coll:state', { detail: s }));
    applyDates(s);
    const key = sig(s, loadedMore, askAll);
    if (key === drawn) return; // the prerendered default (or what is already drawn): nothing to fetch, nothing to write
    const idx = await loadRows();
    if (!idx.rows.length) return;
    const v = view(idx, s);
    dispatchEvent(new CustomEvent('coll:head', { detail: { area: s.area ? names[s.area] || s.area : '', n: v.all.length, priced: v.priced.length, animate } }));
    dispatchEvent(new CustomEvent('coll:shown', { detail: { n: v.all.length } }));
    drawn = key;
    const cap = loadedMore ? Infinity : SHOWN;
    A.innerHTML = v.priced.slice(0, FIRST).map((r, i) => gridA.cardItem(r, { eager: i < 4 })).join('');
    B.innerHTML = v.priced.slice(FIRST, cap).map((r) => gridA.cardItem(r)).join('');
    const left = v.priced.length - SHOWN;
    more.hidden = loadedMore || left <= 0;
    if (left > 0) moreBtn.textContent = `Show ${left} more priced homes`;
    gridBSec.hidden = !B.children.length && more.hidden;
    const askRows = askAll ? v.ask : v.ask.slice(0, 4);
    AS.innerHTML = askRows.map(ask.askItem).join('');
    askSec.hidden = !v.ask.length;
    askH.textContent = v.ask.length === 1 ? '1 more Dubai home is priced on request' : `${v.ask.length} more Dubai homes are priced on request`;
    askAllBtn.hidden = askAll || v.ask.length <= 4;
    askAllBtn.textContent = `Show all ${v.ask.length}`;
    empty.hidden = v.priced.length > 0;
    if (!v.priced.length) {
      empty.querySelector('[data-empty-t]').textContent = v.ask.length ? `No home with a price matches these choices. ${v.ask.length === 1 ? '1 home priced on request is' : `${v.ask.length} homes priced on request are`} below.` : 'No home matches these choices.';
    }
    applyDates(s);
    paintRefund(app, s.in);
    preloadNear(app);
    cardWipes(app); // re-rendered cards below the screen get the curtain wipe
  }

  subscribe(() => render(true));
  addEventListener('coll:warm', () => { loadRows().then(() => render(false)); });
  addEventListener('coll:top', () => {
    const top = A.getBoundingClientRect().top + scrollY - 156; // the results line shows under the stuck pill
    if (scrollY > top) scrollTo({ top, behavior: 'auto' });
  });

  moreBtn.addEventListener('click', async () => {
    const before = B.children.length;
    loadedMore = true; await render(false);
    B.children[before]?.querySelector('a')?.focus({ preventScroll: true });
  });
  askAllBtn.addEventListener('click', async () => { askAll = true; await render(false); askAllBtn.setAttribute('aria-expanded', 'true'); });
  app.querySelector('[data-clear-all]')?.addEventListener('click', () => set({ bedrooms: [], features: [], q: '', guests: 2, area: '' }));

  // remember the place for Back (the browser restores bfcache pages whole; this covers a reload from history)
  app.addEventListener('click', (e) => {
    const c = e.target.closest('.card');
    if (!c) return;
    try { sessionStorage.setItem(KEY, JSON.stringify({ search: location.search, loaded: loadedMore, askAll, handle: c.dataset.handle, y: scrollY })); } catch {}
  });

  addEventListener('pageshow', () => paintRefund(app, state.in));
  render(false).then(() => { if (restore) scrollTo({ top: restore.y, behavior: 'auto' }); });
  // the rows are 73 compact rows: read them when the page is idle, so the first filter or "show more" answers at once
  (window.requestIdleCallback || ((f) => setTimeout(f, 3000)))(() => { loadRows(); });
}
