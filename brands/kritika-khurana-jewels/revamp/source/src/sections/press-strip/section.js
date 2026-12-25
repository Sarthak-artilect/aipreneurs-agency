// Shopify port: sections/press-strip.liquid (text blocks: publication + optional headline).
// "As seen in": publications linked from the brand's Instagram bio (2026-11-11, CRO-SPEC verified facts).
// Text marks only: no logos were supplied, so none are drawn or faked. Article URLs: source/content/social-links.md.
import { brand, escapeHtml } from '../../lib/data.js';

export function render() {
  return `
<section class="press" data-sky-follow aria-labelledby="press-title">
  <div class="container press__inner">
    <h2 class="eyebrow press__title" id="press-title">As seen in</h2>
    <ul class="press__list" role="list">
      ${brand.press.map((p) => `<li class="press__item">
        ${p.url ? `<a class="press__name link-underline" href="${escapeHtml(p.url)}" target="_blank" rel="noopener">${escapeHtml(p.name)} <span aria-hidden="true">↗</span><span class="visually-hidden"> (opens the article)</span></a>` : `<span class="press__name">${escapeHtml(p.name)}</span>`}
        ${p.line ? `<q class="press__line">${escapeHtml(p.line)}</q>` : ''}
      </li>`).join('')}
    </ul>
  </div>
</section>`;
}
