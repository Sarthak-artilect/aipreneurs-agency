// Brand facts used by shared sections, verbatim from source/ (the source file is noted on each entry).
// Owner-gate decisions of 2026-10-31 (design/DESIGN-DIRECTION.md §0) override older wording in source/.
// Anything not in source/ stays a needsInput() placeholder. Never invent reviews, numbers, clients or claims.
import client from '@client';
import { img, needsInput, escapeHtml } from './data.js';

const WA = client.whatsapp; // "919667752043" (client.json; brand.json contact.whatsapp "+91 96677 52043")

export const brand = {
  name: 'The AiPreneurs', // brand.json name
  legalName: 'THEAIPRENEURS', // owner 2026-10-31 (missing.md M5 update, DESIGN-DIRECTION §0). No suffix, no GSTIN supplied
  kicker: 'AI services agency for D2C brands', // DESIGN-DIRECTION §5 home row 2 (brand.json category, shortened there)
  logo: { alt: 'The AiPreneurs' }, // markup in lib/logo.js, real geometry from source/assets/owner/
  contact: {
    phone: '+91 96677 52043', // brand.json contact.phone
    phoneHref: 'tel:+919667752043',
    whatsapp: '+91 96677 52043', // brand.json contact.whatsapp
    email: 'tech@theaipreneurs.com', // brand.json contact.email
    city: 'Gurugram, India', // brand.json contact.address (city only; no street supplied, missing.md L8)
    hours: null, // missing.md L8
  },
  socials: null, // missing.md M8: agency socials not supplied, so none are shown
  founder: {
    name: 'Rohit Khatri', // content/proof.md
    line: 'Previously Xbox Commerce at Microsoft', // owner 2026-11-23: Microsoft is past work (Rohit's founder-context)
    founderLine: 'Three-time founder', // missing.md R1 (owner 2026-10-31), no numbers attached
    instagram: 'https://www.instagram.com/rohitkhatri.ai/', // missing.md "Answered 2026-10-31" R2. No follower count
  },
  team: 'Team from a ₹200 Cr+ D2C brand', // content/proof.md, content/story.md: brand unnamed, no names or photos (§0)
  sister: null, // missing.md S5: "Sister agency of The AiPreneurs School" not approved, so omitted
};

/** The one primary action (§0: "Book a free audit" everywhere; WhatsApp prefill until the calendar link exists). */
export const cta = {
  label: 'Book a free audit', // DESIGN-DIRECTION §0
  // Owner's brief 2026-12-23 (v3): the opening hero says "Book a free 30-minute call", the nav says "Book a call".
  // Every other button keeps the §0 label; same destination. Rohit to confirm the two labels.
  labelHero: 'Book a free 30-minute call',
  labelNav: 'Book a call',
  bookingUrl: null, // missing.md H1: calendar link comes later; swap in here and every button follows
  // Prefill texts: research/old-build/COPY-r2.md C35 / CONVERSION-PLAN §5 (draft, owner to confirm, missing.md S4).
  prefillAudit: "Hi AiPreneurs, I'd like the free AI growth audit (30-min call). Brand / website: ",
  prefillQuestion: 'Hi AiPreneurs, a quick question before I book a call: ',
};

/** wa.me link with a prefilled message. */
export const whatsappLink = (text = cta.prefillAudit) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
/** Where every "Book a free audit" button goes: the calendar once supplied, the WhatsApp prefill until then. */
export const bookHref = () => cta.bookingUrl || whatsappLink(cta.prefillAudit);
/** Attributes for a primary booking link (opens a new tab; tracked by section). */
export const bookAttrs = (section = '') =>
  `href="${escapeHtml(bookHref())}" target="_blank" rel="noopener" data-track="cta_primary_click"${section ? ` data-section="${escapeHtml(section)}"` : ''}`;

/** Offer and policy lines, verbatim with their source. Only the booking policy applies (content/policies.md). */
export const policies = {
  audit: {
    // content/policies.md (BRIEF A7) + missing.md "Resolved 2026-10-28" H2
    summary: 'Free AI growth audit',
    lines: ['Free 30-minute call; visitor leaves with an action plan of what to fix/automate first.'],
    source: 'source/content/policies.md',
  },
  pricing: { summary: 'Price on request.', source: 'source/content/policies.md (BRIEF A3)' },
  demo: { summary: 'The demo build is free.', source: 'DESIGN-DIRECTION §0 (owner 2026-10-31)' },
  replyTime: { summary: null, placeholder: () => needsInput('reply time'), source: 'missing.md M2, S6' },
  cancellation: { summary: null, placeholder: () => needsInput('cancellation / reschedule wording'), source: 'missing.md M3' },
  privacy: {
    // research/old-build/COPY-r2.md C34 draft, NOT rendered until the owner signs off the exact wording (missing.md S3).
    line: null,
    draftLine: 'We use your details only to reply about your call.',
    page: null, placeholder: () => needsInput('privacy policy'), source: 'missing.md S3, M5',
  },
  terms: { page: null, placeholder: () => needsInput('terms'), source: 'missing.md M5' },
  never: ['hype', 'guarantees', 'ROAS/revenue number promises', 'fake urgency', "the word 'guaranteed'"], // brand.json never
};

/** Footer legal line: name from the owner. Privacy and terms pages are not supplied yet (missing.md S3, M5): no link
 *  is shown until a real page exists (never pointed at /contact/). Add policies.*.page to bring each link back. */
export const legalLine = (year = new Date().getFullYear()) =>
  [`© ${year} ${brand.legalName}`,
    policies.privacy.page && `<a class="link-underline" href="${policies.privacy.page}">Privacy</a>`,
    policies.terms.page && `<a class="link-underline" href="${policies.terms.page}">Terms</a>`].filter(Boolean).join(' · ');

export { img };
