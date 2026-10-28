// FAQ copy, word for word from COPY.md "FAQ (section 10)". PURE module: section.js renders it and vite.config.js
// writes the same words into the FAQPage JSON-LD in index.html. Placeholders stay visible text (never filled here).
// Port: FAQ blocks of sections/faq.liquid (question / answer settings) + the JSON-LD snippet.

export const FAQ_TITLE = 'Questions founders ask first';
/** Low-commitment link in the last answer (prefill B, whatsapp_click, section faq). */
export const ASK_LINK = 'Not ready for a call? Ask one question on WhatsApp';

export const FAQS = [
  { id: 'will-ai-work', q: 'Will AI really work for our business?',
    a: 'Maybe, or maybe not yet. The call is how we find out. We look at your store, ads and workflows, and you leave with an action plan of what to fix or automate first. If AI isn’t the answer yet, the plan says so.' },
  { id: 'automated', q: 'Is the audit automated?',
    a: 'No. It’s a 30-minute call with our team. We go through your store, ads and workflows with you and talk it through. On the call: {{who joins the call}}.' },
  { id: 'new-agency', q: 'You’re a new agency. Why should we trust you?',
    a: 'Fair question. Client case studies: {{proof}}. Today you can judge the team: Rohit Khatri, Senior PM at Microsoft (Xbox), and a team from a ₹200 Cr+ D2C brand. The first call is free, so you can judge us on that too.' },
  { id: 'too-many-services', q: 'You offer a lot. What are you actually good at?',
    a: 'We group the work into five: automate, converse, build, grow and create. You don’t buy all five. The audit picks the one place to start.' },
  { id: 'cost', q: 'What does it cost?',
    a: 'The audit call is free. Every service is priced on request, once we know what you need.' },
  { id: 'replace-team', q: 'Will this replace my team?',
    a: 'No. We take manual work off your team, and a person approves what matters.' },
  { id: 'school', q: 'Is this The AiPreneurs School?',
    a: 'No. The School teaches. The AiPreneurs is an agency that sells services: we do the work, we don’t teach it.', ask: true },
];

/** {{label}} -> the visible placeholder form "[needs client input: label]". */
export const fillPlaceholders = (text, wrap = (s) => s) => text.replace(/\{\{(.+?)\}\}/g, (_, l) => wrap(`[needs client input: ${l}]`));

/** FAQPage JSON-LD (same words as the page). */
export function faqJsonLd() {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: fillPlaceholders(f.a) } })),
  });
}
