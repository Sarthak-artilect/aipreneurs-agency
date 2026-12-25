// Collection: Shop All V2 (V2-PLAN §5 Shop All; live /shop/all). Sections in order, mirroring a template JSON.
// Header and footer mount automatically. whey-band header (H1, count, intro, trust strip) + Colour Code shelf →
// sticky filter + sort rail (a direct child of <main>, so it stays sticky down the page) → 14 store cards with one
// pastel editorial band → compare table → bundles with savings → next step → sources → slim phone "Shop protein" bar.
import { setFilter, FILTERS, SUBFILTERS } from '../lib/catalogue.js';
import * as colourCode from '../sections/colour-code/section.js';
import * as chips from '../sections/shop-chips/section.js';
import * as grid from '../sections/shop-grid/section.js';
import * as compare from '../sections/shop-compare/section.js';
import * as bundles from '../sections/shop-bundles/section.js';
import * as next from '../sections/shop-next/section.js';
import * as sources from '../sections/sources/section.js'; // last content section: it lists the footnote marks rendered above it
import * as trust from '../sections/trust-strip/section.js'; // phones only (W2): the band's trust strip moves below the grid
import * as shopBar from '../sections/shop-bar/section.js'; // slim sticky bar on phones, after the header band

export const sections = [colourCode, chips, grid, trust, compare, bundles, next, sources, shopBar];

/** LCP is the H1 text (§3.5): no image preload. ItemList JSON-LD of the 14 live product URLs (audit C-12). */
export function head() {
  return grid.itemListLd ? `<script type="application/ld+json">${grid.itemListLd()}</script>` : '';
}

/** W3: the home "Which protein is mine?" tiles deep-link here as ?type=concentrate|isolate|plant|yeast. Applied once
 *  after the sections have mounted, as a chooser tap would (the chips press, the grid filters; no scroll jump). */
export function mount() {
  const key = new URLSearchParams(location.search).get('type');
  if (key && (key in SUBFILTERS || FILTERS.some((f) => f.key === key))) setFilter(key, { scroll: false, source: 'deeplink' });
}
