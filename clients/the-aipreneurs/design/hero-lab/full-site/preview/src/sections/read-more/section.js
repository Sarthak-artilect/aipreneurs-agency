// Shopify port: none (Port: static). Would be sections/read-more.liquid (heading, intro, blocks: h3 + text, links).
// Read-more SEO block (DESIGN-DIRECTION §5 "Read-more block"). Pattern from Noir & Blanco, not its link farm: native
// <details> with the full text in the initial HTML (prerendered), teaser always visible, about 300 words, 7 real links,
// no keyword or city lists, no hidden text. Every line traces to offer.md, audience.md, policies.md (lib/content.js).
// Motion: the chevron turns on open (CSS, same on phone and desktop); ScrollTrigger re-measures after the toggle so
// the sticky footer curtain and every trigger below stay right. Reduced motion: no turn.
import './section.css';
import { readMore } from '../../lib/content.js';
import { brand, whatsappLink, cta } from '../../lib/brand.js';
import { route, escapeHtml } from '../../lib/data.js';
import { ScrollTrigger } from '../../lib/motion.js';

export function render() {
  const links = [
    ['Services', '#services'], ['Process', '#process'], ['Work', '#work'], ['FAQ', '#faq'], ['Contact', route('/contact/')],
  ];
  return `
<section class="readmore" id="about" data-section="read-more" data-scheme="night" aria-labelledby="readmore-title">
  <div class="readmore__in">
    <h2 class="readmore__title" id="readmore-title">${escapeHtml(readMore.title)}</h2>
    <p class="readmore__intro">${escapeHtml(readMore.intro)}</p>
    <details class="readmore__more">
      <summary class="readmore__toggle"><span class="readmore__chev chev-shape" aria-hidden="true"></span><span>Read more</span></summary>
      <div class="readmore__body">
        ${readMore.blocks.map((b) => `<h3>${escapeHtml(b.h)}</h3><p>${escapeHtml(b.p)}</p>`).join('')}
        <nav class="readmore__links" aria-label="More on this site">
          <ul role="list">
            ${links.map(([l, h]) => `<li><a class="link-underline" href="${h}">${l}</a></li>`).join('')}
            <li><a class="link-underline" href="${escapeHtml(whatsappLink(cta.prefillQuestion))}" target="_blank" rel="noopener" data-track="whatsapp_click" data-section="read-more">WhatsApp<span class="visually-hidden"> (opens in a new tab)</span></a></li>
            <li><a class="link-underline" href="mailto:${brand.contact.email}" data-track="email_click" data-section="read-more">${brand.contact.email}</a></li>
          </ul>
        </nav>
      </div>
    </details>
  </div>
</section>`;
}

export function mount(el) {
  el.querySelector('details').addEventListener('toggle', () => ScrollTrigger.refresh());
}
