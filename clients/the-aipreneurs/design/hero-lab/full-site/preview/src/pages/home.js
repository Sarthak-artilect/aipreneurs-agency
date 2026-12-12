// home page: sections in order (DESIGN-DIRECTION §5 Home). Each entry is a section module or { section, data }.
// Every section is prerendered into index.html at build time (vite.config.js) and mounted here in the same order.
// Header (row 1) and footer-matrix (row 14) are the shared shell (sections/header, sections/footer).
// Opening and hero: hero-c, Version C final (owner pick 2026-12-11, review copy; Rohit's approval pending). It replaces
// hero-d's cover and 3D logo and keeps hero-d's offer and film. No preloader.
// The site header is the only header, on screen throughout (2026-11-21). The earlier hero-steps section stays in the repo.
import * as hero from '../sections/hero-c/section.js';
import * as pillars from '../sections/pillars/section.js';
import * as processSection from '../sections/process/section.js';
import * as reel from '../sections/reel/section.js';
import * as cases from '../sections/cases/section.js';
import * as founder from '../sections/founder/section.js';
import * as faq from '../sections/faq/section.js';
import * as galaxy from '../sections/galaxy/section.js';
import * as threeToSend from '../sections/three-to-send/section.js';
import * as readMore from '../sections/read-more/section.js';
import * as sticky from '../sections/sticky-cta/section.js';

// Order (owner 2026-11-23): the people come before the services. A new agency's proof is its team.
// The free-audit form is on this page too, last before the footer (owner 2026-11-23); the contact page keeps its own copy.
// The read-more block moved up, in front of the closing call, so nothing stands between the form and the footer.
// Owner 2026-12-12: the sunset story (statement: "You've seen the AI hype...", "we train your team") is off the home page.
// The hero already says what AiPreneurs does and what it is for; after "Stay three steps ahead." the founder comes next.
// The module stays in the repo (sections/statement) and the contact page is untouched.
export const sections = [hero, founder, pillars, processSection, reel, cases, faq, readMore, galaxy, threeToSend, sticky];
