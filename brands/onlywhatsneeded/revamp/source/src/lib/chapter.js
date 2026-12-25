// Home chapters 01–05 (DESIGN-DIRECTION §4.1 dock targets, §5 home rows 3, 5–9) and small render helpers they share.
// DOM-free: used by render() at build time. Platform port: snippets/chapter-head (custom component).
import { img, escapeHtml, lqipStyle } from './data.js';

/** The five label panels / chapters, in index order. */
export const CHAPTERS = [
  { n: '01', id: 'ch-01', label: "What's in" },
  { n: '02', id: 'ch-02', label: "What's not" },
  { n: '03', id: 'ch-03', label: 'Tested' },
  { n: '04', id: 'ch-04', label: 'Voted' },
  { n: '05', id: 'ch-05', label: 'Made' },
];

/** Kinetic-width headline lines (§4.3): each line is nowrap at its final width, so widening never rewraps. */
export const lines = (arr, tail = '') => arr.map((l, i) => `<span class="line">${escapeHtml(l)}${i === arr.length - 1 ? tail : ''}</span>`).join('');

/** Chapter heading block: mono index "01 / 05 · What's in", then the H2 that widens on entry. */
export function chapterHead(i, titleLines, { id, sub = '', source = '' } = {}) {
  const c = CHAPTERS[i];
  return `<header class="chead">
  <p class="chead__n t-eyebrow"><span class="t-num">${c.n} / 05</span><span>${escapeHtml(c.label)}</span></p>
  <h2 class="chead__h t-display" id="${id || `${c.id}-h`}" data-reveal="widen">${lines(titleLines, source ? srcMark(source) : '')}</h2>
  ${sub ? `<p class="chead__sub">${escapeHtml(sub)}</p>` : ''}
</header>`;
}

/* Source notes (owner decision 3, revised in fix round 3): every number or line that exists only in a brand image
   carries a small footnote mark (srcMark) that links to the page-foot "Sources" block (sections/sources). The full
   inline note (srcNote) is in the HTML but shows only with ?sources in the URL (html.show-sources); a needs-input
   placeholder passed as `extra` always stays visible. Marks are numbered in render order; sections/sources reads and
   clears the list (takeSources), so it must be the page's last section. */
const SOURCES = [];
const srcIndex = (text) => { let i = SOURCES.indexOf(text); if (i < 0) i = SOURCES.push(text) - 1; return i + 1; };
/** Footnote mark linking to the Sources block. plain: no link (inside aria-hidden decorative copies). */
export const srcMark = (text, { plain = false } = {}) => {
  const n = srcIndex(text);
  return plain ? `<sup class="fn" aria-hidden="true">${n}</sup>`
    : `<sup class="fn"><a href="#src-${n}" aria-label="Source ${n}">${n}</a></sup>`;
};
export const srcNote = (text, extra = '') =>
  `<p class="src-note${extra ? ' has-extra' : ''}"><span class="src-note__t">Source ${srcIndex(text)}: ${escapeHtml(text)}</span>${extra ? ` ${extra}` : ''}</p>`;
/** The page's sources in mark order (and reset, for the next page rendered in the same process). */
export const takeSources = () => SOURCES.splice(0);

/** Responsive <img> for a derived file set in public/img (`${base}-${w}.webp`). w/h = the largest file's size. */
export function pic(base, widths, { w, h, alt = '', sizes = '100vw', cls = '', eager = false } = {}) {
  const src = (x) => img(`${base}-${x}.webp`);
  const mid = widths[Math.min(1, widths.length - 1)];
  return `<img src="${src(mid)}" srcset="${widths.map((x) => `${src(x)} ${x}w`).join(', ')}" sizes="${sizes}" width="${w}" height="${h}" alt="${escapeHtml(alt)}"${cls ? ` class="${cls}"` : ''} ${eager ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"'} decoding="async">`;
}
/** Media frame with the blurred placeholder behind the photo (o.lqip === false: plain frame, no blur). */
export const frame = (base, widths, o = {}) =>
  `<div class="media${o.frameCls ? ` ${o.frameCls}` : ''}"${o.lqip === false ? '' : lqipStyle(`${base}-${widths[0]}.webp`)}>${pic(base, widths, o)}</div>`;

/** External link to the live site (opens a new tab, says so to screen readers). */
export const liveLink = (href, label, cls = 'btn btn--ghost', attrs = '') =>
  `<a class="${cls}" href="${escapeHtml(href)}" target="_blank" rel="noopener"${attrs ? ` ${attrs}` : ''}>${escapeHtml(label)}<span class="visually-hidden"> (opens the live site)</span></a>`;
