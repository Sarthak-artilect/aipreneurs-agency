// Shopify port: sections/source-notes.liquid (custom: one text block per source). Platform port: RICH_TEXT.
// Sources (owner decision 3, fix round 3): the page-foot list the footnote marks (srcMark, lib/chapter.js) link to.
// W3 (V2-PLAN §5: "footer with the Sources/unknowns details"): one closed <details> directly above the footer; a mark opens it.
// Each entry says in plain words where a number or line was read from (PLAIN, for the founder); the exact file path
// stays traceable in the entry's title attribute and, with ?sources in the URL, inline after it (html.show-sources,
// which also shows the full inline notes). Must be the page's LAST section: it reads the marks rendered above it.
import { escapeHtml } from '../../lib/data.js';
import { takeSources } from '../../lib/chapter.js';
import { wheyInside, brand, votes, made } from '../../lib/brand.js';

// Source key (as passed to srcMark) → plain words. Unmapped keys fall back to the key itself.
const PLAIN = {
  [wheyInside.pctSource]: 'Pack label, Whey Concentrate Cocoa (product photo 5), and the home page image "Minimal ingredients in"',
  'image: brand/home-image-16.webp': 'Home page image: "Minimal ingredients in"',
  'image: brand/home-image-15.webp': 'Home page image: "Proof Over Promises"',
  [brand.lines.builtByVotes.source]: 'Home page image: "Built by Votes"',
  [votes.total.source]: 'Home page image: "How we co-created this product" (the vote count)',
  [votes.poll.source]: 'Home page image: the whey or plant protein poll',
  [votes.name.source]: 'Our Story page, OWN Rule 1',
  [votes.trials.source]: 'Home page image: the plant protein trials',
  [`${made.nothingToHide.source}, the line about where it is made`]: 'Home page image: "Nothing to hide", the line about where it is made',
  'image: brand/home-image-23.webp': 'Home page image: the partner facility collage (GMP badge)',
  [brand.lines.sevenPassed.source]: 'Printed on the front of every pouch (pack photo: Whey Concentrate Cocoa 1 kg)',
};

/** Plain words for buyers: the mapped label, or the key with any internal capture path ("screenshot
 *  (audit/before/x.png)") replaced by the capture date. The exact key shows only with ?sources. */
const SHOT_DATE = '2026-10-27'; // audit/before captures (crawl of 2026-10-27)
const plain = (t) => PLAIN[t] || t.replace(/\s*screenshot \(audit\/before\/[^)]+\)/, `, screenshot ${SHOT_DATE}`);

export function render() {
  const list = takeSources();
  if (!list.length) return '';
  return `
<section class="sources" aria-labelledby="sources-h">
  <div class="container">
    <details class="sources__d" data-sources>
    <summary class="sources__sum"><h2 class="sources__h t-eyebrow" id="sources-h">Sources for the numbers marked ¹–${list.length}</h2><span class="sources__plus" aria-hidden="true"></span></summary>
    <ol class="sources__list t-mono" role="list">
      ${list.map((t, i) => { const pl = plain(t); return `<li id="src-${i + 1}" tabindex="-1"><span class="sources__n t-num">${i + 1}</span><span>${escapeHtml(pl)}${pl !== t ? `<span class="sources__path"> · ${escapeHtml(t)}</span>` : ''}</span></li>`; }).join('')}
    </ol>
    </details>
  </div>
</section>`;
}

export function mount(el) {
  const d = el.querySelector('[data-sources]');
  if (new URLSearchParams(location.search).has('sources')) { document.documentElement.classList.add('show-sources'); if (d) d.open = true; }
  if (!d) return;
  // W3: the list is a closed <details> by the footer (V2: draft furniture folds away). A footnote mark (¹) opens it
  // before the browser jumps to its entry, so the marks still land on their source.
  const open = () => { if (/^#src-\d+$/.test(location.hash)) d.open = true; };
  document.addEventListener('click', (e) => { if (e.target.closest?.('a[href^="#src-"]')) d.open = true; }, true);
  addEventListener('hashchange', open);
  open();
}
