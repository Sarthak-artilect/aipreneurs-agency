// "Add to your plan" picks (COPY C44, DD §4.4 M3; owner decision 2 = yes). UI state only, kept for the session.
// Chapter checks call togglePick(); main.js calls bindAllPicksCtas() once after every section mounts, so EVERY
// primary CTA ([data-track=cta_primary_click]: header, hero, audit, the five "Start with the audit →", team, final,
// sticky) switches to prefill C, and any [data-picks-micro] beside it to "your picks go in the message".
// Port: a small theme script (sessionStorage) + the same data attributes; no backend.
import { prefill, primaryCta } from './brand.js';
import { whatsappLink, track, EVENTS } from './track.js';

const KEY = 'aip-plan-picks';
const read = () => { try { return JSON.parse(sessionStorage.getItem(KEY)) || []; } catch { return []; } };
let picks = read();

export const getPicks = () => [...picks];
export const hasPick = (check) => picks.includes(check);

/** Toggle a check in the plan. Fires plan_check_add on add. Returns true when the check is now in the plan. */
export function togglePick(check, lane = '') {
  const on = !picks.includes(check);
  picks = on ? [...picks, check] : picks.filter((c) => c !== check);
  try { sessionStorage.setItem(KEY, JSON.stringify(picks)); } catch {}
  if (on) track(EVENTS.planCheck, { lane, check });
  window.dispatchEvent(new CustomEvent('plan:change', { detail: { picks: getPicks() } }));
  return on;
}

/** Keep a CTA link (and its micro-line element) in sync with the picks: prefill C when any are marked, else A. */
const bound = new WeakSet();
export function bindPicksCta(link, micro) {
  if (!link || bound.has(link)) return () => {};
  bound.add(link);
  const apply = () => {
    const list = getPicks();
    const href = whatsappLink(list.length ? prefill.C(list) : prefill.A);
    if (href) link.href = href;
    if (list.length) link.dataset.trackPicks = 'yes'; else delete link.dataset.trackPicks;
    if (micro) micro.textContent = list.length ? primaryCta.microPicks : primaryCta.micro;
  };
  apply();
  window.addEventListener('plan:change', apply);
  return () => window.removeEventListener('plan:change', apply);
}

/** Binds every primary CTA in `root` (one loop, idempotent). The micro-line is the [data-picks-micro] in the
 *  link's own CTA wrapper, if any. Links without a WhatsApp number (data-unbuilt) are left alone. */
export function bindAllPicksCtas(root = document) {
  root.querySelectorAll('[data-track="cta_primary_click"]').forEach((link) => {
    if (link.dataset.unbuilt) return;
    bindPicksCta(link, link.parentElement?.querySelector('[data-picks-micro]') || null);
  });
}
