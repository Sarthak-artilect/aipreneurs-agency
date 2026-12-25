// Platform port: TEST_RESULTS + MEDIA_WITH_FOOTER_SLIDER (restyled and merged). Shopify-style: sections/test-list.liquid.
// Chapter 03 Tested (DESIGN-DIRECTION §5 home row 7). Headline lines read from brand/home-image-15.webp; the 7 tests in
// live order with their explanations (content/pages__testing-proof.md) as tap-to-expand ruled rows, each with the small
// stamp component (pressed in view; the full Seven Stamps moment is the PDP's); the FAQ "What if a batch fails a test?" answer and the NABL / Eurofins line,
// verbatim. Image: brand/home-image-17.webp, cropped above its baked caption. No result values: not in source/.
import { brand, tests, faqs, reportsHref } from '../../lib/brand.js';
import { escapeHtml } from '../../lib/data.js';
import { chapterHead, srcNote, frame, liveLink } from '../../lib/chapter.js';
import { stamp, pressStamps } from '../../lib/components/stamp.js';

export function render() {
  const fail = faqs.find((f) => f.q.startsWith('What if a batch fails'));
  return `
<section class="chap chtest" id="ch-03" aria-labelledby="ch-03-h">
  <div class="container chtest__grid">
    <div class="chtest__intro">
      ${chapterHead(2, ['Proof Over', 'Promises.'], { sub: 'Every batch gets tested. Every report gets published.', source: 'image: brand/home-image-15.webp' })}
      ${srcNote('image: brand/home-image-15.webp')}
      ${frame('home-image-17-crop', [480, 828, 1200], { w: 1200, h: 780, alt: 'Gloved hands holding a whey protein concentrate pouch to its front label under a lab machine', sizes: '(max-width: 767px) 92vw, 40vw', frameCls: 'chtest__img' })}
    </div>
    <div class="chtest__list">
      <p class="chtest__band t-mono"><span>${escapeHtml(brand.lines.sevenPassed.text.replace(/\s*PASSED$/, ''))}</span>${stamp()}<span class="visually-hidden">PASSED</span><span class="chtest__count t-num" aria-hidden="true">7/7</span></p>
      <ol class="chtest__rows" role="list" data-reveal-group="70">
        ${tests.map((t, i) => `<li data-reveal><details class="trow">
          <summary><span class="trow__n t-num">${String(i + 1).padStart(2, '0')}</span><span class="trow__name">${escapeHtml(t.name)}</span><span class="trow__pass">${stamp({ small: true })}<span class="visually-hidden">PASSED</span></span></summary>
          <p class="trow__text">${escapeHtml(t.text)}</p>
        </details></li>`).join('')}
      </ol>
      ${fail ? `<div class="chtest__faq"><p class="chtest__q t-mono">${escapeHtml(fail.q)}</p><p class="chtest__a">${escapeHtml(fail.a)}</p></div>` : ''}
      <p class="chtest__nabl">${escapeHtml(brand.lines.nabl.text)}</p>
      <div class="btn-row">${liveLink(reportsHref, 'Check test reports', 'btn btn--solid', 'data-track="home_tested_reports"')}</div>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  pressStamps(el);
}
