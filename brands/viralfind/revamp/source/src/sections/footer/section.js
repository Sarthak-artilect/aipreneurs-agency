// Footer: white with a hairline, the light lockup, the page's own links, the facts the owner still has to supply as a
// bullet list (shown, never invented) and a one-line private-review note.
import './section.css';
import { logo } from '../header/section.js';
import { needsInput } from '../../lib/data.js';

export const name = 'footer';
const gaps = [['Contact', 'email and WhatsApp'], ['Company', 'legal name and address'], ['Privacy policy', 'link'], ['Terms of service', 'link'], ['Trial and refund terms', 'to be confirmed'], ['Intelligence credits', 'what one credit buys']];
export const render = () => `
<footer class="ft">
  <div class="container ft__in">
    <div class="ft__brand">${logo()}<p>Content intelligence for creators who want to grow with better research.</p></div>
    <nav class="ft__nav" aria-label="Footer"><a href="#demo">Demo</a><a href="#how">How it works</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a></nav>
    <ul class="ft__legal" role="list" aria-label="Details still to come">${gaps.map(([k, w]) => `<li><b>${k}</b> ${needsInput(w)}</li>`).join('')}</ul>
    <p class="ft__note">Private review version for the founders. Billing and sign-up are not connected.</p>
  </div>
</footer>`;
