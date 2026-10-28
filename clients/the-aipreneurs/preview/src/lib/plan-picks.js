// "Add to your plan" picks (COPY C44, DD §4.4 M3; owner decision 2 = yes). UI state only, kept for the session.
// Chapter checks call togglePick(); the final band and sticky ask call bindPicksCta() so their link switches to
// prefill C and their micro-line to "your picks go in the message" once anything is marked.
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
export function bindPicksCta(link, micro) {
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
