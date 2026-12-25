// The demo dataset (source/samples.json): 18 public Instagram Reels from top creators in six niches, captured on 30 Nov 2026
// (covers, play counts and each creator's usual views = the median of their recent Reels; see source/captured.json), and plans.
// Views and usual views are in thousands. The outlier multiple is always computed, never typed.
import niches from '@source/samples.json';
import planData from '@source/plans.json';
import launch from '@source/launch.json';
import { ROOT, escapeHtml } from './data.js';

export { niches, escapeHtml as esc };
export { launch };
export const plans = planData.plans.filter((p) => !p.future); // Studio is a future plan: the PM keeps it off the page
export const regions = planData.currencies;
/** '₹999' and '$19': the lowest open price in each currency. */
export const lowest = Object.fromEntries(Object.keys(regions).map((r) => [r, `${regions[r].symbol}${Math.min(...plans.map((p) => p[r])).toLocaleString('en-IN')}`]));
export const money = (p, r) => `${regions[r].symbol}${p[r].toLocaleString('en-IN')}`;
export const planCommon = planData.all;
export const videos = niches.flatMap((n) => n.videos.map((v) => ({ ...v, niche: n.niche })));
export const byId = (id) => videos.find((v) => v.id === id);
export const times = (v) => v.views / v.usual;
export const fmtX = (v) => `${times(v).toFixed(1)}×`;
/** Thousands as K; millions with three significant figures below 10M (1.05M, 3.25M, 1.5M) and one decimal above (15.7M). */
export const fmtK = (n) => { if (n < 1000) return `${n}K`; const m = n / 1000; return `${(m < 10 ? Math.round(m * 100) / 100 : Math.round(m * 10) / 10).toString()}M`; };
/** The creator's handle, as shown on Instagram: lower case inside an upper-case mono label. */
export const who = (v) => `<span class="who">@${v.handle}</span>`;
const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const file = (v, size = '') => `${ROOT}img/covers/${v.id}${size}.webp`;
export const coverSet = (v) => `${file(v, '-s')} 216w, ${file(v)} 432w, ${file(v, '-l')} 720w`;
/** A cover at the size it is shown (`sizes`), so it is never stretched on a sharp screen. */
export const coverImg = (v, { sizes = '112px', eager = false } = {}) =>
  `<img src="${file(v)}" srcset="${coverSet(v)}" sizes="${sizes}" width="432" height="768" alt="" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
/** Play mark, with the Reel's own length where there is room. */
export const playTag = (v, withTime = true) =>
  `<span class="vid"><svg aria-hidden="true" viewBox="0 0 10 12"><path d="M0 0v12l10-6z" fill="currentColor"/></svg>${withTime ? `<span>${clock(v.secs)}</span>` : ''}</span>`;

/** One line, word for word, under the first and the last button. The price is read from the plans. */
export const fromLine = `Planned pricing from <b>${lowest.india}</b> or <b>${lowest.global}</b> a month, before applicable taxes · Try the demo without an account`;
/** The one action everywhere, in the owner's words (V13.5.1): billing is not open, so it asks for early access. */
export const CTA = 'Get early access →';

// v4: the creators behind the Reels, our creative observations, and the app marks from the owner's V11 draft.
import creatorsData from '@source/creators.json';
import insights from '@source/insights.json';
import appmarks from '@source/appmarks.json';
export { insights, appmarks };
export const creators = creatorsData;
export const creatorOf = (v) => creators.find((c) => c.handle === v.handle);
export const creatorsIn = (key) => (key === 'all' ? [...creators].sort((a, b) => parseFol(b.followers) - parseFol(a.followers)).slice(0, 6) : creators.filter((c) => c.nicheKey === key));
const parseFol = (s) => parseFloat(s) * (s.endsWith('m') ? 1e6 : s.endsWith('k') ? 1e3 : 1);
/** Likes + comments per view, as a percentage. */
export const engagement = (v) => ((v.likes + v.comments) / (v.views * 1000)) * 100;
export const fmtPct = (p) => `${p < 1 ? p.toFixed(2) : p.toFixed(1)}%`;
export const fmtN = (n) => (n >= 1e6 ? `${(Math.round(n / 1e5) / 10).toString()}M` : n >= 1e3 ? `${Math.round(n / 1e3)}K` : String(n));
export const avatar = (c, size = 36) => `<img class="ava" src="${ROOT}img/covers/${c.avatar}-s.webp" width="${size}" height="${size}" alt="" loading="lazy" decoding="async">`;
export const bestX = (c) => Math.max(...c.strip);
export const code = (v) => v.url.match(/reel\/([^/]+)/)[1];
