// Offer constants with no imports, so vite.config.js can use them when it prerenders the hero into index.html.
// Verbatim from design/COPY.md (Home, "Primary CTA, everywhere", "Prefilled WhatsApp texts"). brand.js re-exports.
// Port: theme settings (CTA label, micro-line, WhatsApp prefill texts).

/** The primary action (client.json "primaryAction" = book). Label + micro-line: COPY.md Home; event: MEASUREMENT.md §2. */
export const primaryCta = {
  label: 'Book a free call',
  micro: 'Free · 30 min · opens WhatsApp', // drop "· opens WhatsApp" once the calendar is live (CP §5)
  microPicks: 'Free · 30 min · your picks go in the message', // when "add to your plan" checks are marked (COPY C44)
  event: 'cta_primary_click',
  dest: 'whatsapp', // later: 'calendar' (booking URL, missing H1)
};

/** Prefilled WhatsApp texts, COPY.md "Prefilled WhatsApp texts" (needs client confirmation, C35). Plain text, no emoji. */
export const prefill = {
  A: "Hi AiPreneurs, I'd like the free AI growth audit (30-min call). Brand / website: ",
  B: 'Hi AiPreneurs, a quick question before I book a call: ',
  /** Prefill C: only when the visitor marked checks; every primary CTA (lib/plan-picks.js). Capped at 5 checks. */
  C: (checks) => `Hi AiPreneurs, I'd like the free AI growth audit (30-min call). I'd like to start with: ${checks.slice(0, 5).join(', ')}. Brand / website: `,
};

/** wa.me link (same format as track.js whatsappLink), for prerendered markup. */
export const waHref = (number, text = '') =>
  `https://wa.me/${String(number).replace(/\D/g, '')}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

/** Team credentials, exact lines only (brand.json team_credentials; proof.md; COPY C10, C11). */
export const CREDENTIALS = {
  rohit: { person: 'Rohit Khatri', line: 'Senior PM at Microsoft (Xbox)' },
  team: { person: 'Our team', line: 'Team from a ₹200 Cr+ D2C brand' },
};
