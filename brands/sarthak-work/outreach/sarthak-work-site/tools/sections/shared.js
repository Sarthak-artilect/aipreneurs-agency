// Helpers every section uses. No dependencies, no DOM, so the folder copies straight into sarthak-work-site/tools.
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const STATE_NAME = { done: 'Done', now: 'In progress', next: 'Not started' };

const DAY = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
const IST = 'Asia/Kolkata';
export const dateLabel = (iso) => DAY.format(new Date(`${iso}T00:00:00Z`)).replace(',', '');
export const shortDate = (iso) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: IST }).format(new Date(iso));
export const stamp = (iso) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true, timeZone: IST }).format(new Date(iso));
export const etaLabel = (eta) => (eta.startsWith('week:') ? `Week of ${dateLabel(eta.slice(5)).replace(/^\w+ /, '')}` : dateLabel(eta));

// The calendar day in India for an instant, as YYYY-MM-DD. The same day the page's script computes for its reader.
export const istDay = (iso) => new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: IST }).format(new Date(iso));
