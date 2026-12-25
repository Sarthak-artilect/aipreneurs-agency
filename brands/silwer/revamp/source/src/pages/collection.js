// Collection /collections/all (DESIGN-DIRECTION §5 "Collection"): sections in order, mirroring a Shopify template JSON
// (templates/collection.json). CRO-SPEC §4 rows C1–C9 + the shell; first phone screen CRO-SPEC §5.
// head(): a tiny pre-paint script that honours ?series=active|ease (the home hero, the Choose tiles, the menu and the
// sticky bar link here with it): it sets <html data-plp="active|ease"> before the first paint, so the grid, the chips
// and the trust row are already in the filtered state (CSS in plp-grid/section.css) and nothing flashes; the grid's
// mount() then takes the state over. Plus the collection's structured data (BreadcrumbList + ItemList; audit C-2).
// mount(): the shell bits that span sections: the sticky phone bar (after the grid, S7). (html.is-hdr-off, which keeps
// the sticky chips and the Side by Side band clear of the header, is set by the header's mount() on every page.)
import { LIVE_ORIGIN, img, srcset } from '../lib/data.js';
import { all, inSeries } from '../lib/catalogue.js';
import { mountBar } from '../lib/sticky-bar.js';
import * as plpHead from '../sections/plp-head/section.js';
import * as plpGrid from '../sections/plp-grid/section.js';
import * as sideBySide from '../sections/side-by-side/section.js';
import * as plpTesters from '../sections/plp-testers/section.js';
import * as plpNext from '../sections/plp-next/section.js';
import * as plpRecent from '../sections/plp-recent/section.js';

/** The pre-paint script. With ?series=ease the first cards on screen are the two Ease pairs (lazy in the HTML, which
 *  is built for the "All" view): preload their images at high priority, with the cards' own srcset and sizes. */
function prepaint() {
  const sizes = '(min-width: 1024px) 24vw, (min-width: 768px) 30vw, 46vw'; // = the grid cards' sizes (plp-grid)
  const ease = inSeries('ease').map((x) => [img(`${x.img}-480.webp`), srcset(x.img, [480, 720])]);
  return `(function(){try{var s=new URLSearchParams(location.search).get('series');if(s!=='active'&&s!=='ease')return;document.documentElement.setAttribute('data-plp',s);if(s!=='ease')return;${JSON.stringify(ease)}.forEach(function(e){var l=document.createElement('link');l.rel='preload';l.as='image';l.href=e[0];l.setAttribute('imagesrcset',e[1]);l.setAttribute('imagesizes',${JSON.stringify(sizes)});l.setAttribute('fetchpriority','high');document.head.appendChild(l)})}catch(e){}})();`;
}

export function head() {
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${LIVE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Shop all', item: `${LIVE_ORIGIN}/collections/all` },
      ] },
      { '@type': 'ItemList', name: "Men's walking shoes", itemListElement: all().map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.title, url: `${LIVE_ORIGIN}${x.path}` })) },
    ],
  };
  return `<script>${prepaint()}</script>\n<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`;
}

export const sections = [
  plpHead, //    1 · Header: breadcrumb, count, H1, the series line (+ the sticky phone bar) · C1, S7
  plpGrid, //    2–4 · Sticky chips + Filters sheet / rail, the grid by series, the trust row after the first row · C2–C5
  sideBySide, // 5 · Side by Side (the signature) · C6
  plpTesters, // 6 · Tester notes
  plpNext, //    7 · Next step: size help, Body Science ↗, two priced buttons · C8
  plpRecent, //  8 · Recently viewed (hidden when empty) · C9   (C7 bundles: n/a, none exist)
];

export function mount() {
  // Sticky phone bar (S7): on only once the whole grid (#shop) has scrolled out, so it never sits beside a card's own
  // price and "+" (one ask per screen, CRO ★2) nor doubles the sticky chips; it then shows over Side by Side (where it
  // is the only ask: the band carries names and prices, no button) and the tester notes, and hides over the page's own
  // priced pairs ([data-cta-pair]: Side by Side's last row, the next-step band), the footer, and any open sheet or bag.
  mountBar(document.querySelector('[data-sbar]'), document.getElementById('shop'));
  // html.is-hdr-off (the sticky chips and the Side by Side band follow the header): set by the header's mount() on
  // every page since product fix round 2.
}
