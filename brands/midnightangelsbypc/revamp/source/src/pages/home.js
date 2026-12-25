// home page: sections in order (DESIGN-DIRECTION §5 "Home"), mirroring templates/index.json.
// SLEEP → SLAY → MATCH; a way to buy in every screen; the page ends on a next step (H11) and the phone bar (S7).
import '../styles/chapter.css';
import * as getup from '../sections/home-getup/section.js';
import '../sections/home-getup/section.css';
import * as bests from '../sections/home-bestsellers/section.js';
import '../sections/home-bestsellers/section.css';
import * as trust from '../sections/home-trust/section.js';
import '../sections/home-trust/section.css';
import * as portals from '../sections/home-portals/section.js';
import '../sections/home-portals/section.css';
import * as sleep from '../sections/home-sleep/section.js';
import * as slay from '../sections/home-slay/section.js';
import '../sections/home-slay/section.css';
import * as studio from '../sections/home-studio/section.js';
import '../sections/home-studio/section.css';
import * as match from '../sections/home-match/section.js';
import '../sections/home-match/section.css';
import * as offers from '../sections/home-offers/section.js';
import '../sections/home-offers/section.css';
import * as founders from '../sections/home-founders/section.js';
import '../sections/home-founders/section.css';
import * as faq from '../sections/home-faq/section.js';
import '../sections/home-faq/section.css';
import * as capture from '../sections/home-capture/section.js';
import '../sections/home-capture/section.css';
import * as closing from '../sections/home-closing/section.js';
import '../sections/home-closing/section.css';
import * as bar from '../sections/home-bar/section.js';
import { assertUniquePhotos } from '../lib/curation.js';

export const sections = [getup, bests, trust, portals, sleep, slay, studio, match, offers, founders, faq, capture, closing, bar];

// Fix round 3: no photo appears twice on the home page (lib/curation.js).
export function mount(app) { assertUniquePhotos(app); }
