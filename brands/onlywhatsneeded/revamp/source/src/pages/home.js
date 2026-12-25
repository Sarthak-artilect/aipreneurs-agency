// Home page V2 (V2-PLAN §5 Home: 18 sections → 11; W3 r1 order): hero (The Unfold) → trust strip → Our Products (a
// swipe rail on phones) → Which protein is mine? → 01 What's in → 02 What's not → 03 Tested → 04 Voted → 05 Made → Founder + OWN Rules → closing band
// (bundles + FAQ + capture + closing CTA) → Sources (closed, by the footer) → footer. Header and footer mount
// automatically. The chapter index comes first in the DOM: a zero-height sticky strip, the dock target of the Unfold.
// The slim phone "Shop protein" bar shows from the end of the hero.
import { cutout } from '../lib/data.js';
import * as chapterIndex from '../sections/chapter-index/section.js';
import * as hero from '../sections/hero-unfold/section.js';
import * as trust from '../sections/trust-strip/section.js';
import * as chooser from '../sections/home-chooser/section.js';
import * as labelCards from '../sections/label-cards/section.js';
import * as whatsIn from '../sections/ch-whats-in/section.js';
import * as whatsNot from '../sections/ch-whats-not/section.js';
import * as tested from '../sections/ch-tested/section.js';
import * as tally from '../sections/ch-tally/section.js';
import * as made from '../sections/ch-made/section.js';
import * as founder from '../sections/founder/section.js';
import * as close from '../sections/home-close/section.js';
import * as sources from '../sections/sources/section.js'; // last: it lists the footnote marks rendered above it
import * as shopBar from '../sections/shop-bar/section.js'; // slim sticky bar on phones, after the hero

export const sections = [chapterIndex, hero, trust, labelCards, chooser, whatsIn, whatsNot, tested, tally, made, founder, close, sources, shopBar];

/** LCP: preload the hero pouch cut-out with the same srcset/sizes as the <img> (§3.5). */
export function head() {
  const p = cutout('hero');
  return `<link rel="preload" as="image" imagesrcset="${p.srcset}" imagesizes="${hero.SIZES}" fetchpriority="high">`;
}
