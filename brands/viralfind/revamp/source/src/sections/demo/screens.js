// The product's seven working screens, rendered from facts/*.json (ported from the owner's v5 screens.js, re-laid out
// for a fixed pane: every screen fits the same height, so nothing scrolls inside the page and nothing jumps between screens).
// Port: a Liquid-free static page; these are plain template functions.
import { niches, videos, times, fmtX, fmtK, esc, creators, creatorOf, creatorsIn, insights, engagement, fmtPct, fmtN, avatar, bestX, topBy, coverImg, playTag } from '../../lib/samples.js';
import { reelCard } from '../../lib/cards.js';
import { btn } from '../../lib/btn.js';

export const nicheName = (key) => (key === 'all' ? 'All niches' : niches.find((n) => n.key === key).niche);
export const nicheOf = (v) => niches.find((n) => n.niche === v.niche);
const pool = (key) => (key === 'all' ? videos : videos.filter((v) => v.niche === nicheName(key)));
const ins = (v) => insights.videos[v.id];
export const beats = (v) => v.structure.replace(/\.$/, '').split('→').map((s) => s.trim()).map((s) => s[0].toUpperCase() + s.slice(1));

/** The two orders the feed can show for a niche: six Reels across all niches, three inside one. Both computed from facts/samples.json. */
export function orders(key) {
  const n = key === 'all' ? 6 : 3, p = pool(key);
  const views = topBy('views', n, p), outlier = topBy('outlier', n, p);
  const all = [...views, ...outlier.filter((v) => !views.includes(v))];
  const rank = (list, v) => list.indexOf(v) + 1; // 0 = not in this order
  return { views, outlier, all, rv: (v) => rank(views, v), ro: (v) => rank(outlier, v) };
}

const ic = (d) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
export const ICONS = {
  explore: ic('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>'),
  inspiration: ic('<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/>'),
  watchlist: ic('<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  swipe: ic('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
  reel: ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M10 9.5l4.5 2.5-4.5 2.5z"/>'),
  creator: ic('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
  plan: ic('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
};
export const SCREENS = [
  ['explore', ICONS.explore, 'Explore', 'Explore'], ['inspiration', ICONS.inspiration, 'Inspiration', 'Inspire'], ['watchlist', ICONS.watchlist, 'Watchlist', 'Watch'], ['swipe', ICONS.swipe, 'Swipe Files', 'Swipe'],
  ['reel', ICONS.reel, 'Reel Intelligence', 'Reel'], ['creator', ICONS.creator, 'Creator Intelligence', 'Creator'], ['plan', ICONS.plan, 'Plan your week', 'Plan'],
];
export const head = (title, aside = '') => `<div class="sc__head"><div><p class="sc__title">${title}</p>${aside ? `<p class="sc__aside">${aside}</p>` : ''}</div></div>`;
export const chips = (key) => `<div class="niches" role="group" aria-label="Try another niche">${[['all', 'All niches'], ...niches.map((n) => [n.key, n.niche])].map(([k, t]) => `<button class="chip" type="button" data-niche="${k}" data-track="home_demo_niche" data-track-value="${k}" aria-pressed="${k === key}"><span>${esc(t)}</span></button>`).join('')}</div>`;
export const sw = (mode) => `<div class="seg sw" role="group" aria-label="Rank the Reels by" data-sw data-on="${mode}"><button type="button" data-rank="views" data-track="home_demo_rank" data-track-value="views" aria-pressed="${mode === 'views'}">Views</button><button type="button" data-rank="outlier" data-track="home_demo_rank" data-track-value="outlier" aria-pressed="${mode === 'outlier'}">Outlier</button></div>`;
export const strip = (c, n = 24) => `<span class="strip" aria-hidden="true">${c.strip.slice(0, n).map((x) => `<i style="--h:${Math.min(x, 4) / 4}" class="${x >= 1 ? 'up' : ''}"></i>`).join('')}</span>`;

export const screens = {
  explore: ({ key = 'all', mode = 'views' }) => {
    const o = orders(key);
    const first = new Set(o.views.slice(0, 2));
    return `
    <div class="sc__head"><div><p class="sc__title">Standout Reels</p><p class="sc__aside">${nicheName(key)} · Instagram</p></div>${sw(mode)}</div>
    <div class="feedwrap"><div class="feed" data-feed data-mode="${mode}"${mode === 'outlier' ? ' data-lit' : ''} data-count="${o.views.length}">
      ${o.all.map((v) => reelCard(v, { eager: first.has(v), sizes: '(min-width: 900px) 240px, 40px', lit: mode === 'outlier', attrs: `data-rv="${o.rv(v)}" data-ro="${o.ro(v)}" style="--rv:${o.rv(v)};--ro:${o.ro(v)}"` })).join('')}
    </div><div class="flare" aria-hidden="true"><i></i></div></div>
    <p class="visually-hidden" aria-live="polite" data-live></p>
    ${key === 'all' ? '' : `<div class="faces" aria-label="Creators in ${esc(nicheName(key))}">${creatorsIn(key).map((c) => `<span>${avatar(c, 32)}<b>@${esc(c.handle)}</b><small>${esc(c.followers)} followers</small></span>`).join('')}</div>`}
    ${chips(key)}`;
  },
};
/** The other six screens load on the first tap (or, from 900 px, when the browser is idle): the first screen ships only Explore. */
export const ready = () => import('./screens-more.js').then((m) => Object.assign(screens, m.more));
