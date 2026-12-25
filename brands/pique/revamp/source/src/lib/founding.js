// Founding-creator card (PAGE-PLAN #8 + #11, owner decision 3): one component, shown as a preview in "Why it wins" and
// personalised with the visitor's name when they join (the #11 form or the waitlist sheet). Preview only: nothing is
// sent or stored; the name is made from the email's local part in the page and kept for this visit only.
// join(email) fires `waitlist:joined` on window ({ email, name }) so the card in #8, the #11 form and the sheet all show
// the same success state, wherever the visitor joined.
import { escapeHtml, needsInput } from './data.js';
import { brand, PAGE } from './brand.js';
import { leafMark } from './logo.js';

const F = PAGE.founding;

/** The card. `name` empty = the "Your name" slot (preview). */
export function foundingCard({ name = '', cls = '' } = {}) {
  return `<div class="fc ${cls}${name ? ' is-named' : ''}">
  <div class="fc__top">${leafMark({ size: 24 })}<span class="fc__brand">${escapeHtml(brand.name)}</span><span class="tag-sample">${F.tag}</span></div>
  <p class="fc__role">${F.role}</p>
  <p class="fc__name"><span class="fc__slot">${F.name}</span><span class="mark fc__who">${escapeHtml(name)}</span></p>
  <p class="fc__price">${F.price} ${needsInput('amount')}</p>
  <p class="fc__foot"><span>${escapeHtml(brand.domain)}</span><span>${escapeHtml(brand.status)}</span></p>
</div>`;
}

/** "sarthak.dhama@x.com" -> "Sarthak Dhama" (letters only, at most two words; "You" when nothing is left). */
export function nameFromEmail(email = '') {
  const local = String(email).split('@')[0].replace(/[._+-]+/g, ' ').replace(/[^A-Za-z\s]/g, '').trim();
  const out = local.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase()).join(' ');
  return (out || 'You').slice(0, 24);
}

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).trim());

export const joined = { email: '', name: '', via: '' };
/** Marks the visitor as joined (this visit only) and tells every waitlist surface. */
export function join(email, via) {
  joined.email = email.trim();
  joined.name = nameFromEmail(joined.email);
  joined.via = via;
  window.dispatchEvent(new CustomEvent('waitlist:joined', { detail: { ...joined } }));
  return joined;
}

/** Puts a name on a rendered card (`.fc`); `mark` grows the sprout mark under it afterwards. */
export function nameCard(card, name, { mark = true } = {}) {
  if (!card) return;
  const who = card.querySelector('.fc__who');
  who.textContent = name;
  who.classList.remove('is-hit');
  card.classList.add('is-named');
  if (mark) requestAnimationFrame(() => requestAnimationFrame(() => who.classList.add('is-hit')));
}
