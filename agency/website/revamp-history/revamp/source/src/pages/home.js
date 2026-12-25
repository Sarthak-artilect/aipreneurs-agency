// home page: sections in order (DESIGN-DIRECTION §5 Home). Each entry is a section module or { section, data }.
// Every section is prerendered into index.html at build time (vite.config.js) and mounted here in the same order.
// Header (row 1) and footer-matrix (row 14) are the shared shell (sections/header, sections/footer).
// Opening and hero: hero-d (owner-approved 2026-11-14). It brings its own opening cover, so the preloader is off,
// and its docked band stands in for the header until the film has passed. The earlier hero-steps section stays in the repo.
import * as hero from '../sections/hero-d/section.js';
import * as statement from '../sections/statement/section.js';
import * as pillars from '../sections/pillars/section.js';
import * as processSection from '../sections/process/section.js';
import * as reel from '../sections/reel/section.js';
import * as cases from '../sections/cases/section.js';
import * as founder from '../sections/founder/section.js';
import * as faq from '../sections/faq/section.js';
import * as galaxy from '../sections/galaxy/section.js';
import * as readMore from '../sections/read-more/section.js';
import * as sticky from '../sections/sticky-cta/section.js';

export const sections = [hero, statement, pillars, processSection, reel, cases, founder, faq, galaxy, readMore, sticky];
