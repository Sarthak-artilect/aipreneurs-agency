// Shopify port: sections/product-details.liquid (product.description split by its own headings + collapsible-tab
// blocks; Shipping / Returns blocks read shop.policies). Product §5 rows 4–5.
// Every line is verbatim: the overview, the six key features, the disclaimer and the Made in India block come from
// products.json description_html (virtual:descriptions); Shipping and Returns from the policy pages (lib/brand.js).
// Ingredients, wear time and how to apply are not in source/: ONE needsInput line (no draft furniture).
// "About it" is open by default (row 4). Motion: a quiet in-view rise (initReveals), the same on every device.
import './section.css';
import descriptions from 'virtual:descriptions';
import { escapeHtml, needsInput } from '../../lib/data.js';
import { policies } from '../../lib/brand.js';
import { HANDLE } from '../product-main/markup.js';

const strip = (s) => s.replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

/** Split the description by its own bold headings: overview, Key Features, Disclaimer, Made In India (+ maker lines). */
export function parse(html = '') {
  const lists = [...html.matchAll(/<ul>([\s\S]*?)<\/ul>/g)].map((m) => [...m[1].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((x) => strip(x[1])).filter(Boolean));
  const paras = [...html.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((m) => strip(m[1])).filter(Boolean);
  const iMade = paras.findIndex((p) => /^Made In India/i.test(p));
  return {
    overview: paras.find((p) => p.length > 120) || '',
    features: lists[0] || [],
    disclaimer: lists[1] || [],
    made: iMade >= 0 ? paras.slice(iMade) : [],
  };
}

const acc = (id, title, body, open = false) => `<details class="facts__i" id="${id}"${open ? ' open' : ''}>
      <summary class="facts__s"><span>${title}</span><span class="facts__plus" aria-hidden="true"></span></summary>
      <div class="facts__b">${body}</div>
    </details>`;
const ul = (list) => `<ul class="facts__ul">${list.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}</ul>`;

export function render() {
  const d = parse(descriptions[HANDLE]?.html);
  return `<section class="facts section" aria-labelledby="facts-h">
  <div class="container facts__grid">
    <div class="facts__about" data-reveal>
      <p class="t-label facts__k">About it</p>
      <h2 class="t-h3 facts__h" id="facts-h">Comfortable wear in a single swipe.</h2>
      <p class="facts__lede">${escapeHtml(d.overview)}</p>
      <h3 class="facts__sub">Key Features</h3>
      <ul class="facts__feat" role="list">${d.features.map((f) => `<li><svg viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M6 30 C60 10 110 8 150 22 C190 36 230 34 280 18 C330 4 380 6 420 22 C460 36 520 30 594 12" fill="none" vector-effect="non-scaling-stroke"/></svg><span>${escapeHtml(f)}</span></li>`).join('')}</ul>
    </div>
    <div class="facts__list" data-reveal>
      ${acc('f-ingr', 'Ingredients, wear time and how to apply', `<p>${needsInput('ingredients, wear time and how to apply per shade')}</p>`)}
      ${acc('f-made', 'Made in India', d.made.map((l) => `<p>${escapeHtml(l)}</p>`).join(''))}
      ${acc('f-good', 'Good to know', ul(d.disclaimer))}
      ${acc('f-ship', 'Shipping', ul(policies.shipping.lines))}
      ${acc('f-ret', 'Returns', ul(policies.returns.lines))}
    </div>
  </div>
</section>`;
}
