// product page: sections in the plan's order (design/SELL-PLAN.md, DESIGN-DIRECTION §5 Product). The shell (header, footer + consent bar)
// is mounted by main.js; the Reserve bar is a fixed element, listed last so it never sits between two sections of the flow.
// Build-time page data (lib/page-data.js) is given to every render(); the browser hydrates from the prerendered HTML.
import * as buyBlock from '../sections/buy-block/section.js';
import * as highlights from '../sections/highlights/section.js';
import * as reviews from '../sections/stay-reviews/section.js'; // the stay page's own block; sections/reviews is the home page's
import * as morePalm from '../sections/more-palm/section.js';
import * as details from '../sections/details/section.js';
import * as thingsToKnow from '../sections/things-to-know/section.js';
import * as hostHelp from '../sections/host-help/section.js';
import * as moreDubai from '../sections/more-dubai/section.js';
import * as reserveBar from '../sections/reserve-bar/section.js';
import { preloadImage, escapeHtml, LIVE_ORIGIN, img } from '../lib/data.js';

// stay-terms (the folio) is rendered inside buy-block's grid so that on desktop it sits in the right column under the panel; the order is unchanged.
export const sections = [buyBlock, highlights, reviews, morePalm, details, thingsToKnow, hostHelp, moreDubai, reserveBar];

/** <head> extras (S8, §4.12): the LCP photo preloaded (gallery tile 1, AVIF + WebP source), canonical, og:image, the VacationRental data. */
export function head({ pdp: p }) {
  const first = p.photos[0];
  const url = `${LIVE_ORIGIN}/properties/${p.handle}`;
  const ld = {
    '@context': 'https://schema.org', '@type': 'VacationRental', name: p.title, url, image: first && `${LIVE_ORIGIN}/img/${first.file}`,
    numberOfBedrooms: p.bedrooms, occupancy: { '@type': 'QuantitativeValue', maxValue: p.sleeps },
    address: { '@type': 'PostalAddress', addressLocality: p.area, addressRegion: p.city, addressCountry: 'AE' },
    ...(p.rating ? { aggregateRating: { '@type': 'AggregateRating', ratingValue: p.rating, reviewCount: p.reviews } } : {}),
  };
  return [
    preloadImage(first, { sizes: '(min-width: 1024px) 60vw, 100vw', avif: true, widths: [480, 720, 960], full: true }),
    `<link rel="canonical" href="${escapeHtml(url)}">`,
    `<meta property="og:image" content="${img(first.file)}">`,
    `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`,
  ].join('\n');
}
