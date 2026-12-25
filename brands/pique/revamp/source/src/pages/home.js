// home page, V3 step 6b: the full sales page (design/v3/PAGE-PLAN.md §2a, approved order). The header and footer are
// shell sections mounted on every page by main.js; the waitlist sheet (join-sheet) and the phone sticky bar
// (sticky-join) are shell too. Every entry is prerendered into index.html at build (ssr: true; vite.config.js) and
// hydrated by main.js, so the H1 stays the LCP, the no-JS #waitlist fallback lands on the final form, and each section's
// markup is its finished frame (reduced motion shows it as is; with motion, mount() arms the start pose).
import * as heroDemo from '../sections/hero-demo/section.js';
import * as surfaces from '../sections/surfaces/section.js';
import * as byHand from '../sections/by-hand/section.js';
import * as recipes from '../sections/recipes/section.js';
import * as howItWorks from '../sections/how-it-works/section.js';
import * as audience from '../sections/audience/section.js';
import * as safety from '../sections/safety/section.js';
import * as why from '../sections/why/section.js';
import * as plans from '../sections/plans/section.js';
import * as faq from '../sections/faq/section.js';
import * as waitlist from '../sections/waitlist/section.js';
import '../sections/hero-demo/section.css';
import '../sections/surfaces/section.css';
import '../sections/by-hand/section.css';
import '../sections/recipes/section.css';
import '../sections/how-it-works/section.css';
import '../sections/audience/section.css';
import '../sections/safety/section.css';
import '../sections/why/section.css';
import '../sections/plans/section.css';
import '../sections/faq/section.css';
import '../sections/waitlist/section.css';

export const sections = [heroDemo, surfaces, byHand, recipes, howItWorks, audience, safety, why, plans, faq, waitlist]
  .map((section) => ({ section, ssr: true }));
