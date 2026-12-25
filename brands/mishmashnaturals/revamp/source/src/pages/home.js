// Home (DESIGN-DIRECTION §5 "Home", rows 1–13): sections in order, mirroring a Shopify template JSON (templates/index.json).
// head(): the LCP preload (the pouch cut-out, same srcset and sizes as the hero's <img>) and the Name Print opening,
// inlined so it never waits for the page's JS (sections/hero PRINT_SCRIPT). The sticky phone bar is rendered by the hero
// and mounted there after the whole hero section (mountBar(bar, section)). <body data-hydrate="idle">: the sections
// (and GSAP with them) load once the pouch has painted and mount when the page is idle or at the first input.
// The chapters are the pouch's four rainbow bands: 01 Play (red) · 02 Colour (yellow) · 03 Safe (green) · 04 Their name
// (blue); row 13, the footer, is the shell.
import { img, srcset } from '../lib/data.js';
import { POUCH_SRC } from '../lib/pouch.js';
import * as hero from '../sections/hero/section.js';
import * as trust from '../sections/trust/section.js';
import * as play from '../sections/play/section.js';
import * as kits from '../sections/kits/section.js';
import * as colour from '../sections/colour/section.js';
import * as safe from '../sections/safe/section.js';
import * as proof from '../sections/proof/section.js';
import * as name from '../sections/name/section.js';
import * as faq from '../sections/faq/section.js';
import * as capture from '../sections/capture/section.js';
import * as close from '../sections/close/section.js';

export function head() {
  return `<link rel="preload" as="image" href="${img(`${POUCH_SRC}-600.webp`)}" imagesrcset="${srcset(POUCH_SRC, [600, 900])}" imagesizes="${hero.HERO_SIZES}" fetchpriority="high">
<script>${hero.PRINT_SCRIPT}</script>`;
}

export const sections = [
  hero, //    1 · Out of the Pouch (+ the name sheet, the sticky phone bar) · H1, S7
  trust, //   2 · Trust strip · H2
  play, //    3 · 01 Play: pick what they'll play with · H3
  kits, //    4 · Kits rail · H4
  colour, //  5 · 02 Colour: where each colour comes from · H5
  safe, //    6 · 03 Safe: why kids needed their own (+ the consultants) · H5, H6
  proof, //   7 · Real kids, real parents (+ the stall film behind a tap) · H6
  name, //    8 + 9 · 04 Their name (+ Mishka, the founder) · H7, H8
  faq, //    10 · FAQ · H9
  capture, // 11 · Capture · H10
  close, //  12 · Closing CTA · H11
];
