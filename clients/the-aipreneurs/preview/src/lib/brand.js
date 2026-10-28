// Brand facts used by shared sections, verbatim from source/brand.json, source/content/*.md and design/COPY.md
// (source noted on each entry). Anything not in source/ stays a needsInput() placeholder; never fill it here.
// Port: theme settings (settings_schema.json / site config): contact, logo, legal, policies.
import { img, needsInput, client } from './data.js';
import { CREDENTIALS } from './offer.js';

export const brand = {
  name: 'The AiPreneurs', // source/brand.json name; COPY C1
  tagline: null, // source/brand.json tagline = null (missing L11). Parent taglines are never reused.
  announcement: null, // none supplied
  /** Logo files (DD §2 "Logo"): real kit files only, never redrawn. Never logo-12…17 (they carry "School"). */
  logo: {
    dark: { src: img('logo-11.svg'), width: 1040, height: 133, alt: 'The AiPreneurs' }, // logo-primary-horizontal-white.svg
    mint: { src: img('logo-10.svg'), width: 1040, height: 133, alt: 'The AiPreneurs' }, // logo-primary-horizontal-mint.svg
    paper: { src: img('logo-8.svg'), width: 1040, height: 133, alt: 'The AiPreneurs' }, // logo-primary-horizontal-green.svg
    icon: { src: img('logo-3.svg'), width: 304, height: 297 }, // logo-icon-green.svg (»»)
    iconWhite: { src: img('logo-5.svg'), width: 304, height: 297 }, // logo-icon-white.svg
  },
  /** source/brand.json contact (BRIEF G2). */
  contact: {
    phone: '+91 96677 52043',
    phoneHref: 'tel:+919667752043',
    whatsapp: client.whatsapp || null, // client.json "whatsapp" = 919667752043
    whatsappDisplay: '+91 96677 52043',
    email: 'tech@theaipreneurs.com',
    address: 'Gurugram, India', // city only, no street address supplied
    hours: needsInput('hours'), // brand.json hours = null (missing L8)
  },
  socials: needsInput('Instagram, LinkedIn'), // brand.json socials = null (missing M8)
  /** source/content/story.md line 7 (owner's words, lightly cut; COPY C12). */
  story: 'We help brands that are early stage and want to grow, with AI services.',
  /** Team credentials: exact lines only (brand.json team_credentials; proof.md; COPY C10, C11). */
  credentials: CREDENTIALS,
  /** Five pillars in offer.md rank order (brand.json services_structure; COPY C14). */
  pillars: ['Automate', 'Converse', 'Build', 'Grow', 'Create'],
  /** Footer legal (BRIEF G5, missing M5): all placeholders. */
  legal: {
    company: needsInput('legal name'),
    taxId: needsInput(),
    privacy: needsInput(),
    terms: needsInput(),
  },
  /** S5: "Sister agency of The AiPreneurs School." shows only if the owner says yes. */
  sisterLine: null,
};

export { primaryCta, prefill } from './offer.js';

/** Policies, verbatim from source/content/policies.md (only the booking policy applies to this page). */
export const policies = {
  booking: {
    summary: 'Free 30-minute call; you leave with an action plan of what to fix or automate first.', // COPY C3, C5
    lines: ['Booking: free 30-minute call; visitor leaves with an action plan of what to fix/automate first.'],
    source: 'source/content/policies.md (BRIEF A7)',
  },
  pricing: { summary: 'Price on request.', lines: ['Price on request.'], source: 'source/content/policies.md (BRIEF A3)' },
  replyTime: needsInput('reply time'), // policies.md: reply time [needs client input] (S6)
  cancellation: { summary: null, lines: [], placeholder: needsInput('cancellation / reschedule wording'), source: 'policies.md: not supplied (M3)' },
  /** COPY C34 (needs client confirmation). */
  privacyLine: 'We use your details only to reply about your call.',
};

export { img };
