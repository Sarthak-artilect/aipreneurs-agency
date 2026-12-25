// Home (DESIGN-DIRECTION §5 "Home"): sections in order, mirroring a Shopify template JSON (templates/index.json).
// head(): the hero still's preload (the LCP), with the same sizes string as the stack in the Teardown, so the preload
// and the <img> pick the same file. The sticky phone bar is rendered by the Teardown (shopBar('home')) and mounted
// there with its hero sentinel (mountBar), so it turns on in the frame the hold ends.
// Fix round 1 (page length, critic HIGH 1): the range rail lives inside Choose your pair (one header), and "Join the
// walk." lives in the footer (sections/footer, on every page); no chapter was dropped.
import { stillPreload } from '../lib/parts.js';
import * as teardown from '../sections/teardown/section.js';
import * as trust from '../sections/trust/section.js';
import * as choose from '../sections/choose/section.js';
import * as lining from '../sections/lining/section.js';
import * as version8 from '../sections/version8/section.js';
import * as words from '../sections/words/section.js';
import * as compare from '../sections/compare/section.js';
import * as faq from '../sections/faq/section.js';
import * as close from '../sections/close/section.js';

export const head = () => stillPreload(teardown.STILL_SIZES);

export const sections = [
  teardown, // 1 · The Teardown (+ The Settle, the static reduced-motion figure, the sticky phone bar) · H1, S7
  trust, //    2 · Trust strip · H2
  choose, //   3 + 4 · Choose your pair, then all five pairs (rail) · H3, H4, S10
  lining, //   5 · The Silwer Lining · H5
  version8, // 6 · Version 8 · H8, H6 (testers)
  words, //    7 · Real walks · Real words · H6
  compare, //  8 · Compare · H5
  faq, //      9 · FAQ · H9
  close, //   11 · Closing CTA · H11 (10 · Join the walk: the footer's capture · H10)
];
