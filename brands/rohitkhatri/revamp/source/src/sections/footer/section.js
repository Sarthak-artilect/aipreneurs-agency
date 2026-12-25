// Port: src/components/Footer.astro.
// Footer (DESIGN-DIRECTION §5 home row 12): wordmark; the four worlds; profiles; "Concept preview" note with the open
// client questions (source/missing.md + §6). Only the School has a verified URL; the other worlds and every profile
// URL are visible placeholders. No follower, subscriber or reader numbers anywhere.
import { brand, worlds, newsletter, manifesto, openQuestions } from '../../lib/brand.js';
import { route, escapeHtml } from '../../lib/data.js';
import './section.css';

export const id = 'footer';

const ext = (url, label) => `<a class="ftr__link link-underline" href="${url}" target="_blank" rel="noopener">${label}<span class="visually-hidden"> (opens in a new tab)</span> <span aria-hidden="true">↗</span></a>`;

export function render() {
  const worldItems = worlds.map((w) => `<li><span class="ftr__swatch" style="background:${w.tint}" aria-hidden="true"></span>${
    w.url ? ext(w.url, w.name) : `<span>${escapeHtml(w.name)}</span> ${w.action}`}</li>`).join('');
  return `<footer class="ftr" aria-labelledby="ftr-title">
  <div class="ftr__inner container">
    <div class="ftr__brand">
      <h2 id="ftr-title" class="ftr__mark">${brand.wordmark}</h2>
      <p class="ftr__bio">${brand.credentials.join(' · ')}</p>
      <p class="ftr__note" aria-hidden="true"><span class="hand">think · build · learn · share · repeat</span> <span class="ftr__confirm">[confirm]</span></p>
    </div>
    <nav class="ftr__col" aria-label="Four worlds">
      <h3 class="spec">Worlds</h3>
      <ul role="list">${worldItems}</ul>
    </nav>
    <nav class="ftr__col" aria-label="This site">
      <h3 class="spec">This site</h3>
      <ul role="list">
        <li><a class="ftr__link link-underline" href="${route('/')}">Home</a></li>
        <li><a class="ftr__link link-underline" href="${route('/collections/worlds')}">All four worlds</a></li>
        <li><a class="ftr__link link-underline" href="${route('/products/open-workshop')}">Open Workshop</a></li>
        <li>${ext(newsletter.url, newsletter.label)}</li>
        <li>${ext(manifesto.url, 'The school manifesto')}</li>
      </ul>
    </nav>
    <div class="ftr__col">
      <h3 class="spec">Elsewhere</h3>
      <ul role="list">
        <li>LinkedIn ${brand.linkedin.label}</li>
        <li>Instagram ${brand.instagram.label}</li>
        <li>YouTube ${brand.youtube.label}</li>
        <li>Email ${brand.contact.emailLabel}</li>
      </ul>
    </div>
  </div>
  <div class="ftr__base container">
    <details class="ftr__preview">
      <summary><span class="spec">Concept preview</span> · ${openQuestions.length} open questions for Rohit</summary>
      <ol>${openQuestions.map((q) => `<li>${escapeHtml(q)}</li>`).join('')}</ol>
    </details>
    <p class="ftr__small">Illustrations are original drawings of Rohit for this concept. Facts come from theaipreneurs.school and the owner brief; everything else is marked for Rohit to confirm.</p>
  </div>
</footer>`;
}
