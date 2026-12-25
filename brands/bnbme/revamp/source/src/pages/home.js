// home page: sections in the plan's order (design/SELL-PLAN.md, DESIGN-DIRECTION §5 Home). Each entry is a section module. The shell (header, footer + consent bar) is mounted by main.js.
// Build-time page data (lib/page-data.js home()) is given to every render(); the browser hydrates the prerendered HTML. The hero's view is the LCP: preloaded in head().
import * as hero from '../sections/hero/section.js';
import * as favourites from '../sections/favourites/section.js';
import * as trust from '../sections/trust/section.js';
import * as doors from '../sections/doors/section.js';
import * as palm from '../sections/palm/section.js';
import * as reviews from '../sections/reviews/section.js';
import * as downtown from '../sections/downtown/section.js';
import * as why from '../sections/why/section.js';
import * as marinaBay from '../sections/marina-bay/section.js';
import * as faq from '../sections/faq/section.js';
import * as groups from '../sections/groups/section.js';
import * as askForDates from '../sections/ask-for-dates/section.js';
import * as riyadh from '../sections/riyadh/section.js';
import * as owner from '../sections/owner/section.js';
import * as closing from '../sections/closing/section.js';
import { LIVE_ORIGIN, escapeHtml, img } from '../lib/data.js';
import { QA } from '../sections/faq/section.js';

/** Pictures below the first screen wait (lib/defer.js) so the hero view, the first favourites and the H1 font are all the first paint asks for. */
export const deferFrom = 1;

export const sections = [hero, favourites, trust, doors, palm, reviews, downtown, why, marinaBay, faq, groups, askForDates, riyadh, owner, closing];

/** <head> extras (S8): the LCP view preloaded for each width (AVIF), canonical, og:image, the FAQPage data. */
export function head({ home: h }) {
  const v = h.views[0];
  const phone = [480, 960].map((w) => `${img(`${v.file}-c${w}.avif`)} ${w}w`).join(', ');
  const desk = [720, 960, 1280].map((w) => `${img(`${v.file}.webp`, w, 'avif')} ${w}w`).join(', ');
  const url = `${LIVE_ORIGIN}/`;
  const ld = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: QA.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
  return [
    `<link rel="preload" as="image" type="image/avif" media="(max-width: 1023px)" imagesrcset="${phone}" imagesizes="100vw" fetchpriority="high">`,
    `<link rel="preload" as="image" type="image/avif" media="(min-width: 1024px)" imagesrcset="${desk}" imagesizes="58vw" fetchpriority="high">`,
    `<link rel="canonical" href="${escapeHtml(url)}">`,
    `<meta property="og:image" content="${img(`${v.file}.webp`)}">`,
    `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`,
  ].join('\n');
}
