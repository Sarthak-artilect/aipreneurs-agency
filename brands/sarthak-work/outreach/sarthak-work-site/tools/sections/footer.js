import { esc } from './shared.js';

// The contact sits here: the masthead row is too narrow for a full address on a phone, and it keeps the first screen on the work.
function renderContact(contact) {
  if (!contact?.label) return '';
  if (contact.href && !/^(mailto:|tel:|https:)/.test(contact.href)) throw new Error('identity.contact.href must be mailto:, tel: or https:');
  return contact.href ? `<a class="foot-contact" href="${esc(contact.href)}">${esc(contact.label)}</a>` : `<span class="foot-contact">${esc(contact.label)}</span>`;
}

export const renderFooter = (viewer, identity) => `<footer class="foot">${renderContact(identity?.contact)}<p>Private link for ${esc(viewer.name)}. Please do not forward.</p></footer>`;

export const FOOTER_CSS = `.foot{margin-top:40px;padding:8px 0 32px;border-top:1px solid var(--line);color:var(--ink-2)}
.foot-contact{display:inline-flex;align-items:center;min-height:44px;font:13px/1.3 var(--mono);color:var(--ink)}`;
