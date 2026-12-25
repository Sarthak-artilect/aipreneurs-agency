// Date rules shared by the build (catalog.js, page-data.js) and the browser (cards, stay page, drawer). No imports: runs in Node and in the browser.
// Port: lib/dates.ts.
export const MONTHS = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
const pad2 = (n) => String(n).padStart(2, '0');
/** The crawl date (source/stay-prices.json "crawled"); the build injects it (vite define). */
// eslint-disable-next-line no-undef
export const CRAWLED = __CRAWLED__; // no typed-in backup: without the define the build stops instead of using an old date

/** A page's start date ("29 Nov") → ISO. A start before the crawl date is next year's ("11 Jan" crawled 29 Nov → 2027-01-11); a start on the crawl date stays. (Bug 16) */
export function startIso(from, crawled = CRAWLED) {
  if (!from) return null;
  const [d, m] = String(from).split(' ');
  const cy = Number(String(crawled).slice(0, 4));
  const mk = (y) => `${y}-${pad2(MONTHS[m] + 1)}-${pad2(Number(d))}`;
  const iso = mk(cy);
  return iso < String(crawled).slice(0, 10) ? mk(cy + 1) : iso;
}
/** ISO date + n days → ISO (UTC arithmetic: no time-zone drift). */
export const addDays = (iso, n) => new Date(Date.parse(`${iso}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
export const daysBetween = (a, b) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 864e5);
export const shortDate = (iso) => { const [, m, d] = iso.split('-'); return `${Number(d)} ${Object.keys(MONTHS)[Number(m) - 1]}`; };

/** The visitor's calendar date in Dubai (Asia/Dubai), never earlier than the crawl date (a wrong clock must not show the line too early). */
export function dubaiToday(now = new Date(), crawled = CRAWLED) {
  const t = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dubai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
  return t < crawled ? crawled : t;
}
/** "Has a refundable rate" shows only when check-in is 6 or more calendar days after today (the source gives no cut-off time at exactly 5). */
export const refundableAt = (checkIn, today = dubaiToday()) => !!checkIn && daysBetween(today, checkIn) >= 6;
/** The check-in a card is judged on: the earlier of its printed start date and the guest's picked check-in; with neither, none. */
export const cardCheckIn = (printed, picked) => (printed && picked ? (printed < picked ? printed : picked) : printed || picked || '');
/** The rate a stay holds after check-in changes (booking drawer, stay page). Checked only when check-in changes: inside the limit a selected refundable rate is cleared; outside it, with nothing selected, refundable is selected; a non-refundable pick never changes. */
export const nextRate = (rate, oldIn, newIn, today = dubaiToday()) => {
  if ((oldIn || '') === (newIn || '')) return rate;
  const near = !refundableAt(newIn, today);
  if (near && rate === 'refundable') return '';
  if (!near && !rate) return 'refundable';
  return rate;
};
/** The first rate of a stay with no history: refundable only while check-in is 6 or more days away. */
export const firstRate = (checkIn, today = dubaiToday()) => (refundableAt(checkIn, today) ? 'refundable' : '');
