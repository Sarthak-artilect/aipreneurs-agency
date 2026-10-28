// Brand facts used by shared sections, verbatim from source/brand.json and source/content/*.md (note the source on each entry).
// The builder fills this during Foundation. Anything not in source/ stays a needsInput() placeholder.
import { img, needsInput, client } from './data.js';

export const brand = {
  name: 'The AiPreneurs',
  tagline: null, // source/brand.json tagline (verbatim)
  announcement: null, // only if the owner supplied one
  logo: null, // { src: img('logo-1.webp'), width, height } from source/assets/web/brand/ (or the approved provisional wordmark)
  contact: { phone: null, whatsapp: client.whatsapp || null, email: null, address: null, hours: null }, // source/brand.json contact
  instagram: null, // source/brand.json socials
  story: needsInput('Brand story'), // replace with a verbatim founder or brand line from source/content/story.md
  legal: { company: null, taxId: null }, // BRIEF G5
};

/** The site's primary action (client.json "primaryAction"): label and target come from COPY.md, the event from MEASUREMENT.md. */
export const primaryCta = { label: null, href: null, event: 'cta_primary_click' };

/** Policies quoted next to the ask. Every line verbatim, with its source file (source/content/policies.md). */
export const policies = {
  shipping: { summary: null, lines: [], source: null },
  returns: { summary: null, lines: [], source: null },
  cancellation: { summary: null, lines: [], source: null },
};

export { img };
