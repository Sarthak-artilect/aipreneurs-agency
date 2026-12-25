// Brand facts used by shared sections, verbatim from source/content (note the source file on each entry).
// The builder fills this during Foundation. Anything not in source/ stays a needsInput() placeholder.
import { img, needsInput } from './data.js';

export const brand = {
  name: 'Sarthak Dhama',
  announcement: null, // source/content/announcement-bar.md, if the live site has one
  logo: null, // { src: img('logo-1.webp'), width, height } from source/assets/web/brand/
  contact: { phone: null, email: null }, // source/content/pages__contact.md
  instagram: null, // source/content/social-links.md
  story: needsInput('Brand story'), // replace with a verbatim founder or brand quote if source/ has one
  // Conversion facts (design/CRO-SPEC.md "Verified facts"). Verbatim or a short form of a verbatim line; null hides the element.
  trust: [], // 3-4 lines for the trust strip, e.g. { text: 'Free shipping across India', source: 'content/pages__shipping.md' }
  bagNote: null, // the one policy line shown in the bag above Checkout (returns, exchange, cancel or final sale)
  payment: null, // payment methods as the live site states them, e.g. 'UPI, cards and net banking'; never add COD unless the source says so
  whatsapp: null, // wa.me link from source/, opened with a prefilled message
};

/** Store policies quoted on the product page. Every line verbatim, with its source page. */
export const policies = {
  shipping: { summary: null, lines: [], source: null },
  returns: { summary: null, lines: [], source: null },
  care: { summary: null, lines: [], source: null },
};

export { img };
