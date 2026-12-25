// Brand facts used by shared sections, verbatim from source/content (note the source file on each entry).
// The builder fills this during Foundation. Anything not in source/ stays a needsInput() placeholder.
import { img, needsInput } from './data.js';

export const brand = {
  name: 'Sarthak.Work',
  announcement: null, // source/content/announcement-bar.md, if the live site has one
  logo: null, // { src: img('logo-1.webp'), width, height } from source/assets/web/brand/
  contact: { phone: null, email: null }, // source/content/pages__contact.md
  instagram: null, // source/content/social-links.md
  story: needsInput('Brand story'), // replace with a verbatim founder or brand quote if source/ has one
};

/** Store policies quoted on the product page. Every line verbatim, with its source page. */
export const policies = {
  shipping: { summary: null, lines: [], source: null },
  returns: { summary: null, lines: [], source: null },
  care: { summary: null, lines: [], source: null },
};

export { img };
