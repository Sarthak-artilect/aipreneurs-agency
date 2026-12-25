// contact page: sections in order (DESIGN-DIRECTION §5 Contact). Each is prerendered into contact/index.html at build
// time (vite.config.js) and mounted here in the same order. Header (row 1) and footer-matrix (row 5, its link goes to
// WhatsApp on this page) are the shared shell (sections/header, sections/footer). No preloader on this page (§4.13).
import * as hero from '../sections/contact-hero/section.js';
import * as threeToSend from '../sections/three-to-send/section.js';
import * as direct from '../sections/direct/section.js';

export const sections = [hero, threeToSend, direct];
