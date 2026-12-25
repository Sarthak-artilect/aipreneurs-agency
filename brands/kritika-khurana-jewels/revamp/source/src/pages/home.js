// Home page: sections in order (DESIGN-DIRECTION §5, Home). Each entry is a section module
// or { section, data } for page-specific settings, mirroring a Shopify template JSON.
import '../styles/card.css';
import '../sections/hero-eclipse/section.css';
import '../sections/manifesto/section.css';
import '../sections/sky-chapter/section.css';
import '../sections/orbit-rail/section.css';
import '../sections/category-portals/section.css';
import '../sections/founder-note/section.css';
import '../sections/shop-the-look/section.css';
import '../sections/promise-band/section.css';
import '../sections/press-strip/section.css';
import '../sections/spotted/section.css';
import '../sections/gifting/section.css';
import '../sections/faq/section.css';
import '../sections/sticky-shop/section.css';

import * as hero from '../sections/hero-eclipse/section.js';
import * as manifesto from '../sections/manifesto/section.js';
import * as chapter from '../sections/sky-chapter/section.js';
import * as orbit from '../sections/orbit-rail/section.js';
import * as portals from '../sections/category-portals/section.js';
import * as founder from '../sections/founder-note/section.js';
import * as look from '../sections/shop-the-look/section.js';
import * as promise from '../sections/promise-band/section.js';
import * as trust from '../sections/trust-strip/section.js';
import * as press from '../sections/press-strip/section.js';
import * as spotted from '../sections/spotted/section.js';
import * as gifting from '../sections/gifting/section.js';
import * as faq from '../sections/faq/section.js';
import * as capture from '../sections/capture/section.js';
import * as sshop from '../sections/sticky-shop/section.js';
import { ScrollTrigger, preloadNear } from '../lib/motion.js';
import { applySky } from '../lib/sky.js';

const SOL = { sky: 'sol', chapter: 'I', kicker: 'Collection', handles: ['theia', 'idalia', 'zook', 'ethena', 'lumi', 'sol'],
  feature: { handle: 'theia-choker', file: 'theia-choker-3.webp', w: 1333, h: 2000, x: 58, y: 42 } };
// Alai and Elas lead with their on-body shots: their white packshots glared on the dark Luna sky.
const LUNA = { sky: 'luna', chapter: 'II', kicker: 'Collection', handles: ['maialana', 'zila', 'alai', 'lyda', 'elas', 'gaia'],
  images: { alai: [1, 2], elas: [1, 2] },
  feature: { handle: 'eris', file: 'eris-3.webp', w: 1333, h: 2000, x: 55, y: 60 } };
/** Every product handle rendered above or around the rail, so New Arrivals only shows pieces not seen yet. */
const usedHandles = [...hero.HANDLES, ...[SOL, LUNA].flatMap((c) => [...c.handles, c.feature.handle]), ...portals.HANDLES, ...look.HANDLES];

export const sections = [
  hero,
  manifesto, // pulled up over the end of the hero runway: the eclipse flows straight into it
  // CRO: the five promises right under the hero moment, in its night sky (audit H-4: they were hidden in policy pages)
  // KK-001 (matrix #9): repairs lead; Isharya and Palmonas lead with a warranty-style promise, KK's sat third.
  { section: trust, data: { sky: 'luna', keys: ['repair', 'ship', 'dispatch', 'hand', 'pay'] } },
  // Every piece appears once on the page: hero (Eos Choker, Estelle Choker), chapters, features, portals and looks
  // each use their own pieces; the orbit rail filters out whatever is already shown (see usedHandles).
  { section: chapter, data: SOL },
  { section: chapter, data: LUNA },
  { section: orbit, data: { exclude: usedHandles } },
  portals,
  founder,
  press, // proof right after the founder: "As seen in"
  look,
  spotted, // on-body rail (labelled brand photos) + reviews slot (needs client export)
  gifting, // gift box fact + "Under ₹3,000" from real prices
  faq,
  promise, // full policy wording, final sale shown not hidden
  capture, // one honest field, no popup
  sshop, // phones only, after the hero
];

/**
 * Sky is deterministic per section. Hero: the eclipse (sol -> luna by scroll). Manifesto: luna.
 * Chapters: their own sky. Everything after the Luna chapter: [data-sky-follow] = the visitor's chosen
 * sky (nav toggle only, default Solaris), so a full-page capture and a live scroll always match.
 * The page chrome (nav, html) follows whichever section is under the nav; this never persists.
 */
export function mount(app) {
  const spy = () => [...app.querySelectorAll(':scope > section[data-sky], :scope > section[data-sky-follow]'), document.querySelector('#footer-root > footer')]
    .filter(Boolean).forEach((el) => {
      const set = () => el.dataset.sky && applySky(el.dataset.sky, { persist: false });
      ScrollTrigger.create({ trigger: el, start: 'top 45%', end: 'bottom 45%', onEnter: set, onEnterBack: set });
    });
  // Footer mounts after this; wire the spy on the next frame.
  requestAnimationFrame(spy);
  preloadNear(app);
}
