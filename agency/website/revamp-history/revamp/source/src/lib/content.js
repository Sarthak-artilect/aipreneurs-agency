// Home page copy, one place, each line with its source. Sections and the JSON-LD (lib/seo.js) both read from here,
// so the FAQPage schema is word for word the visible FAQ. Copy is draft and provisional (missing.md M4).
// Owner gate 2026-10-31 (DESIGN-DIRECTION §0) overrides older wording: "Book a free audit", the demo is free,
// Green Soul is never named ("a D2C brand", no client-identifying detail), AiPreneurs School may be named.

export const hero = {
  // Owner review 2026-10-31: one heading per step. Step 1 is §0's H1; steps 2-3 are draft lines, owner to approve.
  title: 'Find out where AI fits your brand.',
  titles: ['Find out where AI fits your brand.', 'See it working before you decide.', 'Stay three steps ahead.'],
  // brand.json category, shortened in DESIGN-DIRECTION §5 home row 2
  kicker: 'AI services agency for D2C brands',
  // §0: today / next / ahead stay as chapter labels in the hero kicker during strokes 1, 2, 3
  chapters: ['Today', 'Next', 'Ahead'],
  // content/policies.md (free 30-minute call) + missing.md H2 resolved (store, ads, workflows)
  sub: 'Free 30-minute call for your brand, ads or workflows.', // owner review 2026-10-31
  // White frame (§5 home row 3): policies.md + offer.md, "Free AI growth audit" = missing.md H2 resolved
  whiteEyebrow: 'Free AI growth audit',
  whiteBig: '30 minutes',
  whiteItems: ['Your store', 'Your ads', 'Your workflows'],
  whitePlan: 'You leave with an action plan.',
};

export const statement = {
  // §5 home row 5 (story.md, offer.md, missing.md resolved)
  // Beats 2-3: owner review 2026-10-31 (manual day-to-day work; we train the team or build custom workflows).
  beats: [
    'You have seen what AI can do.',
    'Your team still does the manual, day-to-day work?',
    'Talk to us. We train them, or build custom workflows for them.',
    'Rohit Khatri, Senior PM at Microsoft, and a team from a ₹200 Cr+ D2C brand.',
  ],
  payoff: 'Take manual work off your team.', // missing.md "Resolved 2026-10-28" (owner wording)
};

// content/offer.md (research/service-fit.md §3 pillars, one-liners rewritten in old-build COPY-r2 "Services chapters").
export const pillarsIntro = {
  title: 'Five ways in. One place to start.', // old-build COPY-r2 section 6
  sub: 'We do a lot. The audit picks the one thing to fix first.', // old-build COPY-r2 section 6
  price: 'Price on request.', // content/policies.md (BRIEF A3)
};
// Order: owner review 2026-10-31 (Build first). Art: lib/illustrations.js.
export const pillars = [
  {
    id: 'build', word: 'Build',
    // Owner review 2026-10-31: any product, built to the client's requirement.
    line: 'Turn your idea into a working build.',
    services: ['Shopify stores and websites', 'Apps and custom products, built to your requirement', 'Internal tools that cut manual work'],
    also: null,
    art: 'build', alt: 'Line drawing of a store being built: browser, product grid, shopping bag on a pen path, ruler and phone',
  },
  {
    id: 'automate', word: 'Automate',
    line: 'Take the manual work out of orders, support and reporting.',
    services: ['Workflow automation', 'Custom workflow builds', 'Operational work your team does by hand', 'Support ops and helpdesk flows'],
    also: 'AI tools and training for teams',
    art: 'automate', alt: 'Line drawing of a gear wired to workflow steps, a checklist and a server rack',
  },
  {
    id: 'converse', word: 'Converse',
    line: 'Answer shoppers on WhatsApp, chat and phone, with a person to hand over to.',
    services: ['WhatsApp automation', 'Chatbot / shopping assistant', 'AI calling agents'],
    also: null,
    art: 'converse', alt: 'Line drawing of a chat bubble, a phone conversation, a headset and a voice wave',
  },
  {
    id: 'grow', word: 'Grow',
    line: 'Paid, owned and AI-search growth, checked against real orders.',
    services: ['Analytics and attribution', 'Email/SMS flows (Klaviyo)', 'SEO and AI-search visibility', 'Performance marketing'],
    also: 'Amazon ads',
    art: 'grow', alt: 'Line drawing of a rising bar chart, a search lens, an envelope and a funnel',
  },
  {
    id: 'create', word: 'Create',
    line: 'AI content and video ads, made for how often ads need new creative.',
    services: ['AI content production', 'AI video ads'],
    also: null,
    art: 'create', alt: 'Line drawing of a video frame, a clapper, an image card, a film strip and sparkles',
  },
];

// Owner's process (owner-brief-2026-10-31.md row 6); lines from DESIGN-DIRECTION §5 home row 7.
// §0: the demo build is free, so stage 3 may say "free demo". They are called stages, never steps.
export const process = {
  title: 'From a free call to a working demo.',
  stages: [
    { name: 'Brand audit', line: 'Free 30-minute call. You leave with an action plan.' },
    { name: 'Scope of work', line: 'We agree what gets built first.' },
    { name: 'Demo build', line: 'We build a working demo. The demo is free.' },
    { name: 'Book a demo', line: 'See it working, then decide.' },
  ],
};

export const reel = {
  words: ['Made', 'with AI'],
  // portfolio-projects.ts.txt lab stamp SPEC WORK; DESIGN-DIRECTION §4.8
  // Source caption verbatim (portfolio-projects.ts.txt "AI micro-films", stamp SPEC WORK).
  label: 'Film made with AI', // invented products, generated 2026-10-31; no client work
};

// source/docs/portfolio-projects.ts.txt: LIVE projects only, titles exact, problem/built rewritten as "we".
// Plates 1-2 (Green Soul) stay anonymous with no client-identifying detail (§0): "spare-part and assembly" is dropped.
export const casesIntro = { title: 'Already running.' };
export const cases = [
  {
    eyebrow: 'Support operations · a D2C brand', tone: 'ember', mock: 'ticket',
    line: 'Agents raise orders from the support ticket, and progress comes back to the same ticket.',
    title: 'A support operation built around the ticket',
    flow: ['Support ticket', 'Draft order', 'Payment', 'Warehouse', 'Back to the ticket'],
    problem: 'Orders were raised outside the support ticket, so the ticket never knew where the order was.',
    built: 'Agents now raise orders from the support ticket. The order goes from ticket to draft order, payment and warehouse, and its progress comes back to the same ticket.',
    note: 'Paused once for a warehouse-sync failure; live again.',
  },
  {
    eyebrow: 'Analytics · a D2C brand', tone: 'paper', mock: 'warehouse',
    line: 'Store, web analytics, ad platform and checkout data in one warehouse, with reconciliation tests.',
    title: 'Checking attribution against the underlying orders',
    flow: [['Store', 'Web analytics', 'Ad platform', 'Checkout'], 'One warehouse', 'Reconciliation tests'],
    problem: 'Channel reports that did not agree with the orders underneath them.',
    built: 'We brought store, web analytics, ad platform and checkout data into one warehouse, with reconciliation tests.',
    note: null,
  },
  {
    // Owner review 2026-10-31: the real product, Stakewise (01_Projects/Amazon Agent), masked: no client, product or money data.
    eyebrow: 'Amazon ads · Stakewise', tone: 'night', mock: 'stakewise',
    title: 'AI intelligence for Amazon ads',
    line: 'Stakewise ranks every ad action by money at stake. A person approves every recommendation.',
  },
  {
    // Owner review 2026-10-31. A built-to-brief offer, so the pill says that and not Live (missing.md P11).
    eyebrow: 'Customer experience', tone: 'peach', mock: 'cx', pill: 'Built for you',
    title: 'Customer experience, automated',
    line: 'You bring the requirement. We build the chatbot and AI calling around it.',
    flow: [['WhatsApp', 'Website chat', 'Phone call'], 'AI agent', 'Answered', 'A person takes over'],
  },
  {
    eyebrow: 'Shopify store · AiPreneurs School', tone: 'wine', mock: 'site',
    line: 'A section-based design system, product and cart pages, and motion. Extended section by section, without a rebuild.',
    title: 'Shopify store with its own section system',
    flow: ['Section design system', 'Collection pages', 'Product page', 'Cart', 'Motion layer'],
    problem: 'A storefront the brand could keep extending section by section, without a rebuild each time.',
    built: 'We built a section-based design system, product and cart pages, and motion.',
    note: null,
    link: { href: 'https://www.theaipreneurs.school/', label: 'View the live site', host: 'theaipreneurs.school' },
  },
];

// Founder (§5 home row 10, §0 Team row). owner-brief-2026-10-31.md row 8; missing.md R1 (no numbers attached).
export const founder = {
  eyebrow: 'The team', // neutral until the owner confirms who joins the calls (fact-check r2)
  name: 'Rohit Khatri',
  lines: ['Three-time founder.', 'Senior PM at Microsoft.', 'Ships products. Helps brands grow.'],
  team: 'Team from a ₹200 Cr+ D2C brand', // §0: credential line only, no names, photos or brand name
  instagram: 'https://www.instagram.com/rohitkhatri.ai/', // missing.md "Answered 2026-10-31" R2; no follower count
  img: 'rohit-cutout-560-rohit-to-approve.webp', imgSmall: 'rohit-cutout-420-rohit-to-approve.webp', // Rohit still has to approve (§0)
};

// FAQ: research/old-build/COPY-r2.md "FAQ (section 10)", 7 Q&As, the new-agency placeholder removed (§5 home row 11).
// CTA wording follows §0. C19-C21 are not owner-confirmed, so those answers fall back to policies.md wording (§6).
export const faqIntro = { title: 'Questions founders ask first' };
export const faq = [
  { id: 'will-ai-work', q: 'Will AI really work for our business?',
    a: 'Maybe, or maybe not yet. The call is how we find out. We look at your store, ads and workflows, and you leave with an action plan of what to fix or automate first.' },
  { id: 'automated', q: 'Is the audit automated?',
    a: "No. It's a 30-minute call with our team. We go through your store, ads and workflows with you and talk it through." },
  { id: 'new-agency', q: "You're a new agency. Why should we trust you?",
    a: 'Fair question. You can judge the team: Rohit Khatri, Senior PM at Microsoft, and a team from a ₹200 Cr+ D2C brand. The first call is free, so you can judge us on that too.' },
  { id: 'too-many-services', q: 'You offer a lot. What are you actually good at?',
    a: "We group the work into five: automate, converse, build, grow and create. You don't buy all five. The audit picks the one place to start." },
  { id: 'cost', q: 'What does it cost?',
    a: 'The audit call is free. Every service is priced on request, once we know what you need.' },
  { id: 'replace-team', q: 'Will this replace my team?',
    a: 'No. We take manual work off your team, with a person in the loop.' },
  { id: 'school', q: 'Is this The AiPreneurs School?',
    a: 'No. The School runs courses. The AiPreneurs is an agency that sells services: we do the work for your brand, and train your team on it if you want.' },
];

// Closing call (§5 home row 12): old-build COPY-r2 section 11, CTA per §0.
export const closing = {
  title: 'Bring your store. Leave with a plan.',
  line: 'Free AI growth audit: 30 minutes on your store, ads and workflows, with us.',
  // Reply time is still open (missing.md M2, S6): the clause is left out rather than shown as a placeholder.
  next: 'Tap the button and WhatsApp opens with the message ready.',
};

// Read-more SEO block (§5 "Read-more block"): every line traces to offer.md, audience.md, policies.md.
export const readMore = {
  title: 'AI services for D2C brands, from Gurugram, India.',
  intro: 'The AiPreneurs is an AI services agency for D2C brands, based in Gurugram, India. We help early-stage and growing brands automate manual work, answer shoppers on WhatsApp, chat and phone, build Shopify stores, grow through paid, owned and AI search, and produce AI content and video ads.',
  blocks: [
    { h: 'AI automation for ecommerce', p: 'We take the manual work out of orders, support and reporting with workflow automation, custom workflow builds and helpdesk flows, with a person in the loop.' },
    { h: 'WhatsApp automation, chatbots and AI calling agents', p: 'We set up WhatsApp automation, shopping assistants and AI calling agents that answer shoppers, with a human handoff when one is needed.' },
    { h: 'Shopify and website development', p: 'We build stores and sites around how people buy, plus apps, custom products and internal tools to your requirement.' },
    { h: 'Growth, SEO and AI-search visibility', p: 'Analytics and attribution, email and SMS flows, SEO and visibility in AI search (GEO and AEO), and performance marketing, checked against real orders. We never promise a ROAS or revenue number.' },
    { h: 'AI content production and video ads', p: 'AI content and AI video ads, at the volume ads now need.' },
    { h: 'Who we work with', p: 'Indian D2C brands first, from early stage to growing, plus service businesses and brands in the UAE, the US and the UK that want an India-based team.' },
    { h: 'How the free AI growth audit works', p: 'A free 30-minute call on your store, ads and workflows. You leave with an action plan of what to fix or automate first. Pricing for every service is on request.' },
  ],
};

/** Strip to plain text for JSON-LD. */
export const plain = (s) => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

// Contact page (DESIGN-DIRECTION §5 Contact, §4.13). Questions and errors: research/old-build/COPY-r2.md "Forms".
// Chips are the five pillar words (content/offer.md) plus "Not sure" (§5 contact row 3).
// No privacy line until the owner signs off its wording (missing.md S3, P2); no reply time (M2, S6, P1).
export const contact = {
  title: 'Contact us', // §5 contact row 2
  eyebrow: 'Free AI growth audit', // missing.md H2 resolved
  sub: 'Free 30-minute call for your brand, ads or workflows.', // = hero.sub
  outcome: 'You leave with an action plan of what to fix or automate first.', // content/offer.md line 34 (BRIEF A7)
  formTitle: 'Three questions, then WhatsApp.',
  formLine: 'Tap the button and WhatsApp opens with the message ready.', // = closing.next
  questions: [
    { id: 'brand', label: 'Brand or website', type: 'text', autocomplete: 'organization', error: 'Add your brand name or website.' },
    { id: 'need', label: 'What takes the most manual time today?', type: 'chips',
      options: ['Build', 'Automate', 'Converse', 'Grow', 'Create', 'Not sure'], error: 'Pick one, or "Not sure".' },
    { id: 'name', label: 'Your name', type: 'text', autocomplete: 'name', error: 'Please add your name.' },
  ],
  sent: 'WhatsApp is open with your message. Send it there.',
  directTitle: 'Or reach us directly',
};
