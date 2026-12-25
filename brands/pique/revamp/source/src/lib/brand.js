// Pique facts, verbatim from source/brand.json (transcribed from brief/pique-brief.png). Nothing here is invented.
// Illustrative demo content (the SAMPLE creator Ananya, her Reel caption, comments, DMs, handles, timestamps, example
// keywords) lives in DEMO and is always rendered with a visible SAMPLE tag (DESIGN-DIRECTION V2 §0, §5 copy ledger).
import { facts, needsInput, img } from './data.js';

export const brand = {
  name: facts.name,                    // "Pique"
  domain: facts.domain,                // "usepique.io"
  status: facts.status,                // "Coming soon"
  headline: facts.headline,            // "Turn audience interest into growth."
  subhead: facts.subhead,
  tagline: facts.tagline,              // "Pique — creator conversations that convert."
  problem: facts.problem,              // 4 lines
  solution: facts.solution,
  steps: facts.how_it_works,           // Engage / Capture / Convert
  features: facts.features,            // 6
  audience: facts.audience,            // 4
  whyItWins: facts.why_it_wins,        // 4
  businessModel: facts.business_model, // 3
  snapshot: facts.ui_mock,             // Campaign Snapshot (sample numbers, always tagged SAMPLE)
  cta: 'Join the waitlist',            // owner's CTA (audit H-4)
  logoNote: '[needs client input: logo file. SVG rebuild shown, client to confirm]',
};

/** Brief section headings (brief/pique-brief.png). */
export const HEADINGS = {
  problem: 'The Problem', solution: 'The Solution', how: 'How It Works', features: 'Core Features',
  audience: 'Who It’s For', why: 'Why It Wins', model: 'Business Model',
};

/** SAMPLE persona (owner decision 2026-11-12: AI portrait, labelled SAMPLE; source/assets/persona/README.md). */
export const PERSONA = {
  name: 'Ananya',
  handle: '@ananya.explains',
  role: 'Personal-finance educator',
  initial: 'A',
  alt: 'Ananya, a sample creator (AI-generated portrait, not a real person)',
  avif: { 96: img('ananya-sample-96.avif'), 192: img('ananya-sample-192.avif') },
  webp: { 96: img('ananya-sample-96.webp'), 192: img('ananya-sample-192.webp') },
};

/** Fixed-box avatar (24–96 px). Portrait in AVIF/WebP, never the LCP, low priority; SAMPLE tag sits beside it.
 *  `alt: ''` for repeats of the same person in one view (decorative). */
export function avatar(size = 40, { cls = '', alt = PERSONA.alt } = {}) {
  const src = size > 48 ? 192 : 96;
  return `<span class="av ${cls}" style="--av:${size}px"><picture><source type="image/avif" srcset="${PERSONA.avif[src]}"><img src="${PERSONA.webp[src]}" width="${size}" height="${size}" alt="${alt}" loading="lazy" decoding="async" fetchpriority="low"></picture></span>`;
}

/** Illustrative UI copy, owner-approved as demo content. Render only with sampleTag(). */
export const DEMO = {
  keyword: 'GUIDE',
  chips: ['GUIDE', 'LINK', 'FREE'],
  reelCaption: 'Comment GUIDE and I’ll DM you my free guide.',
  dm: 'Here’s the free guide you asked for. Tap below to grab it.',
  linkCard: 'Free guide · your link here',
  times: ['7:01 PM', '7:02 PM', 'Last 7 days'],
  // Comment pool (§0). Handles are SAMPLE. Mixed so each chip lights a different subset.
  comments: [
    ['GUIDE 🙏', '@riya.saves'], ['link?', '@arjun.k'], ['guide pls', '@kabir.reads'], ['is it free?', '@dev.budget'],
    ['need the GUIDE!!', '@kavya_m'], ['wow', '@kunal_v'], ['FREE guide pls', '@ishaan.sips'], ['drop the link', '@tanvi.notes'],
    ['GUIDE', '@rahul.invests'], ['saving this 🔥', '@neha.daily'], ['commenting for the guide', '@sana.k'], ['how do I get this', '@pooja.r'],
    ['GUIDE please', '@aditi.money'], ['where’s the link', '@yash.p'], ['free?? 😍', '@nikita.s'], ['this is so useful', '@rohan.m'],
    ['guide 🙌', '@zoya.learns'], ['send the link pls', '@aman.j'], ['GUIDE!!', '@kriti.v'], ['is the guide free', '@harsh.b'],
    ['love this', '@anjali.t'], ['GUIDE', '@siddh.x'], ['link pls 🙏', '@maya.reads'], ['first time here', '@om.prakash'],
    ['need this FREE guide', '@diya.c'], ['guide', '@karan.fin'], ['how does this work?', '@sneha.l'], ['GUIDE 🔥', '@varun.s'],
    ['drop the LINK', '@ira.n'], ['free pls', '@ayaan.r'], ['the guide pls', '@tara.saves'], ['so true', '@manav.k'],
    ['GUIDE 🙏🙏', '@lavanya.p'], ['link?', '@farhan.a'], ['saving for later', '@ritu.s'], ['guide please!', '@jay.money'],
    ['FREE?', '@naina.k'], ['need the guide', '@parth.d'], ['🔥🔥', '@leela.m'], ['GUIDE', '@dhruv.e'],
  ],
  waitlistComment: ['how do I join?', '@you'],
};

/**
 * V3 hero (design/v3/HERO-SPEC.md §4): the three trigger words and what each one sends. Only these trigger a DM.
 * Every line is SAMPLE demo copy (PAGE-PLAN §6 ledger #14–16 + HERO-SPEC §11 ledger), never a Pique fact. `feature` is
 * the brand.json feature (verbatim) the keyword demonstrates. `snap` = Campaign Snapshot rows the keyword moves.
 */
export const KEYWORDS = {
  guide: {
    word: 'GUIDE', feature: facts.features[3], // "Freebie / link delivery"
    dm: DEMO.dm,                                // "Here’s the free guide you asked for. Tap below to grab it."
    card: { title: 'Free guide', sub: 'Tap to open' },   // round 2 (F4): instruction wording, body font
    chip: 'Guide sent by Pique',                 // round 3 (R2): says who sent it
    clicks: true,                               // round 2 (F5): the viewer opens the guide → Link Clicks +1
  },
  link: {
    word: 'LINK', feature: facts.features[1],  // "Keyword triggers"
    dm: 'Here’s the link you asked for.',
    card: { title: 'Your link', sub: 'Tap to open' },    // round 2 (F4)
    chip: 'Link sent by Pique',
    clicks: true,                               // the viewer taps "Open" at the end of ② → Link Clicks +1 in ③
  },
  free: {
    word: 'FREE', feature: facts.features[2],  // "Lead capture"
    dm: 'Where should I send it? Reply with your email.',
    reply: 'you@example.com',                   // reserved example domain: nothing is sent or stored
    chip: 'Lead captured by Pique',
    leads: true,                                // Leads Captured +1
  },
};

/** V3 hero UI lines (HERO-SPEC §11 ledger + PAGE-PLAN §6). */
export const COPY = {
  eyebrow: 'Instagram comment-to-DM for creators',
  label: 'Comment a keyword',
  placeholder: 'Type the word',
  windowTitle: 'Comments on this Reel',
  replying: 'Reply to a comment',             // round 2 (F8): was "Replying to your comment" ("your" = two people)
  noKeyword: 'No keyword · no DM',
  noTrigger: 'No trigger: try GUIDE, LINK or FREE',
  ghost: 'DMs land here',
  howLink: 'See how it works',
  notInstagram: 'Concept UI, not Instagram',
  onList: 'You’re on the list',
  previewNote: 'Concept preview: this form doesn’t send or store anything.',
};

/**
 * V3 hero amendment A, "Narrated story" (design/v3/HERO-SPEC-A.md §4, §5, §9 ledger). Every line here is SAMPLE demo
 * copy from the §9 ledger. Round 3: the hero's step titles are plain words (Comment / Auto-DM / Result); the brand.json
 * how_it_works titles (Engage / Capture / Convert) stay for the later How-it-works section.
 * `people` = the three SAMPLE commenters shown on BOTH screens (phone comments + dashboard rows), from the pool, ordered
 * so the row pushed out of the dashboard in ③ is a keyword row and the "No keyword" row stays (round 3, R8).
 * `viewer` = the autoplay SAMPLE viewer (used nowhere else in the hero; ledger). A visitor's own comment posts as @you.
 * Round 3 (R7): every hero person has a distinct initial and none is "A" (Ananya is the creator): K, N, I, R, Y (you).
 */
export const STORY = {
  viewer: '@kavya_m',                                               // was @aarav.learns (round 3, R7)
  people: [DEMO.comments[9], DEMO.comments[28], DEMO.comments[0]], // @neha.daily "saving this 🔥", @ira.n "drop the LINK", @riya.saves "GUIDE 🙏"
  titles: ['Comment', 'Auto-DM', 'Result'],                         // round 3 (R1), hero step bar only
  phoneLabel: 'Your viewer’s phone',
  dashLabel: 'Your Pique dashboard',
  tryLabel: 'Try it: tap a word',                                   // round 3 (R10): was "Try it as a viewer"
  pause: 'Pause demo', play: 'Play demo',                          // 6b fix round 1 (M7): the hero's pause control
  commentBox: 'Add a comment…',
  noKeyword: 'No keyword',                       // dashboard row with no trigger word
  lines: {
    // ③ lines: step ③ shows a conversion (round 2 F5, reworded round 3 R1 to match "Link Clicks").
    guide: ['A viewer comments GUIDE', 'Pique DMs them the free guide', 'You see their click'],
    link: ['A viewer comments LINK', 'Pique DMs them your link', 'You see their click'],
    free: ['A viewer comments FREE', 'Pique asks for their email', 'You get a new lead'],
  },
  captionTail: { link: ' and I’ll DM you the link.' }, // Reel caption ending per keyword (default: the GUIDE caption's)
  you: (word) => `You comment ${word}`,          // step ① when the visitor tapped or typed
  none: (text) => [`You comment “${text}”`, 'No keyword, so no DM', 'Try GUIDE, LINK or FREE'],
};

/** Facts the client has not supplied (source/missing.md). */
export const GAPS = {
  prices: () => needsInput('prices'),
  limits: () => needsInput('plan limits'),
  foundingPrice: () => needsInput('founding price amount'),
  legal: () => needsInput('legal pages'),
  company: () => needsInput('founder / company'),
  answer: () => needsInput('answer'),
};

/* =====================================================================================================
   V3 step 6b: the rest of the page (design/v3/PAGE-PLAN.md §2b #2–#12, §6 copy ledger). Facts come from brand.json via
   `brand` above; every other line here is a §6 ledger line (owner to confirm) or SAMPLE demo content, which every
   section renders next to a visible Sample tag. No proof, counts, prices, setup times or platform claims.
   Handles: picked from the DEMO pool; never the hero's people (@kavya_m, @neha.daily, @ira.n, @riya.saves) and never a
   persona's handle as a commenter.
   ===================================================================================================== */

/** 4:5 SAMPLE portrait (AI-made, not a real person), 160×200 and 352×440, AVIF + WebP. */
const portrait = (key) => ({
  avif: `${img(`${key}-sample-160x200.avif`)} 160w, ${img(`${key}-sample-352x440.avif`)} 352w`,
  webp: `${img(`${key}-sample-160x200.webp`)} 160w, ${img(`${key}-sample-352x440.webp`)} 352w`,
  src: img(`${key}-sample-352x440.webp`),
});

/**
 * #6 audience tabs: one named SAMPLE creator per brand.json audience (owner decision 4, 2026-11-15; portraits:
 * source/assets/persona/README.md). Keywords from the approved set GUIDE / LINK / FREE (PRICE was never approved, so
 * the brand tab reuses LINK). Captions are SAMPLE (ledger #20). Six SAMPLE comments each; rows with the keyword light.
 * Round 2 (L3): ordered so, in the two desktop columns (row-major), hits and misses alternate like a feed.
 */
export const CREATORS = [
  { name: PERSONA.name, handle: PERSONA.handle, photo: portrait('ananya'), kw: 'GUIDE',
    alt: 'Ananya, a sample educator: smiling, arms crossed, white linen shirt, in a bright home studio (AI-generated, not a real person)',
    caption: DEMO.reelCaption,
    comments: [['GUIDE', '@rahul.invests'], ['saving for later', '@ritu.s'], ['so true', '@manav.k'], ['need the guide', '@parth.d'], ['GUIDE 🙏🙏', '@lavanya.p'], ['how does this work?', '@sneha.l']] },
  { name: 'Vikram', handle: '@vikram.trains', photo: portrait('vikram'), kw: 'FREE',
    alt: 'Vikram, a sample fitness coach: smiling, sage-green tee, dumbbells and kettlebells behind him (AI-generated, not a real person)',
    caption: 'Comment FREE and I’ll DM you my free training plan.',
    comments: [['FREE', '@rhea.builds'], ['love this', '@anjali.t'], ['what does it cost?', '@harsh.b'], ['FREE pls', '@nikhil.v'], ['need the FREE plan', '@diya.c'], ['wow', '@om.prakash']] },
  { name: 'Tobi', handle: '@tobi.presets', photo: portrait('tobi'), kw: 'LINK',
    alt: 'Tobi, a sample seller of templates and presets: round glasses, oatmeal knit, at an oak desk with a pen tablet and camera (AI-generated, not a real person)',
    caption: 'Comment LINK and I’ll DM you the preset pack.',
    comments: [['LINK', '@karan.fin'], ['first time here', '@pooja.r'], ['is it on sale?', '@yash.p'], ['link pls', '@siddh.x'], ['drop the LINK 🔥', '@kriti.v'], ['where’s the link?', '@farhan.a']] },
  { name: 'Meera', handle: '@meera.pours', photo: portrait('meera'), kw: 'LINK',
    alt: 'Meera, a sample candle-brand founder: mist-green apron, holding a lit amber-jar candle in front of shelves of jars (AI-generated, not a real person)',
    caption: 'Comment LINK and I’ll DM you the shop link.',
    comments: [['LINK', '@sana.k'], ['love the colour', '@leela.m'], ['need this', '@naina.k'], ['link pls 🙏', '@tara.saves'], ['LINK please', '@dhruv.e'], ['🔥🔥', '@varun.s']] },
];

/** Section copy for #2–#12 (ledger numbers in comments). */
export const PAGE = {
  surfaces: {
    title: 'Works where your audience comments',             // #8
    cards: [                                                  // SAMPLE: comment row → the creator's DM
      { kind: 'Post', comment: ['the guide pls', '@tanvi.notes'], dm: DEMO.dm },
      { kind: 'Reel', comment: ['drop the link', '@aman.j'], dm: KEYWORDS.link.dm },
    ],
    cover: 'My free guide',                                   // round 2 L1: the Post's carousel cover (SAMPLE)
    gap: 'Stories, Live and other channels:',                 // #9 + [needs client input]
    safety: 'Is it safe for my account?',                     // #10
  },
  byHand: {
    toggle: ['By hand', 'With Pique'],                        // #11
    waiting: 'no reply yet',                                  // #12
    // SAMPLE: six comments under one Reel; the keyword rows (GUIDE / LINK / FREE) get a DM with Pique.
    comments: [['GUIDE please', '@aditi.money'], ['wow', '@kunal_v'], ['send the link pls', '@ishaan.sips'], ['FREE?', '@ayaan.r'], ['first time here', '@nikita.s'], ['guide 🙌', '@zoya.learns']],
  },
  recipes: {
    title: 'Start with one keyword',                          // #13
    // Scenario headline = a brand.json problem line; feature = a brand.json feature; the rest is SAMPLE.
    cards: [
      { kw: 'guide', problem: facts.problem[2], feature: facts.features[3], comment: ['guide please!', '@jay.money'], result: 'DM sent' },
      { kw: 'free', problem: facts.problem[0], feature: facts.features[2], comment: ['free pls', '@kabir.reads'], result: 'Lead captured' },
      { kw: 'link', problem: facts.problem[1], feature: facts.features[1], comment: ['link pls 🙏', '@maya.reads'], result: 'Link sent' },
    ],
    try: (word) => `Try ${word} in the demo`,                 // #17 (+ ↑)
  },
  how: {
    // #18 editorial grouping (owner to confirm): Engage = features 0, 1 · Capture = 3, 2 · Convert = 4, 5.
    groups: [[0, 1], [3, 2], [4, 5]],
    phrase: 'creator conversion platform',                    // gets the marker on entry (brand.json solution)
    comment: ['FREE pls', '@dev.budget'],                     // SAMPLE viewer through all three steps (FREE: a lead)
    trigger: 'DM',                                            // #19 "GUIDE → DM"
    pause: 'Pause', play: 'Play',                             // #19
  },
  safety: {
    title: 'Is Pique safe for my Instagram account?',         // #21
    questions: ['How does Pique connect to Instagram?', 'Will my followers get spammed?', 'Who sees my audience’s data?'], // #22
  },
  founding: { role: 'Founding creator', name: 'Your name', price: 'Founding-creator price:', tag: 'Preview card' }, // #23
  plans: { title: 'Plans', price: 'Prices:' },                // #24; fix round 1 L4: one line under the cards
  faq: {
    title: 'Questions',                                       // #25
    safetyLink: 'See the three open safety questions',        // fix round 1 F2 (FAQ answer → #safety)
  },
  joinedToast: 'You’re on the list · preview, not sent',      // V2 line
  emailError: 'Enter a valid email, like you@example.com',   // fix round 1 L3
  joinedLine: 'You’re on the list',                           // ledger #27 (status line under the #11 form)
  changeEmail: 'Change email',                                // fix round 1 M6: the #11 button after joining
  portraitTag: 'Sample · AI portrait',                        // fix round 1 F4: on the #6 portraits
  footer: {
    open: 'Open questions for Pique',                         // #29
    unbuiltToast: 'Pique hasn’t supplied this page yet',      // fix round 1 F1
  },
};

/** Every gap on the page, in one place (#12 footer block; source/missing.md + PAGE-PLAN §2b "Gaps"). */
export const OPEN_QUESTIONS = [
  ['Prices, currency and free-tier limits', 'Plans, FAQ'],
  ['Founding-creator price and what founding creators get', 'Why it wins, waitlist, FAQ'],
  ['Launch date and how the waitlist works', 'FAQ'],
  ['Safety answers: how Pique connects to Instagram, spam and rate limits, who sees audience data, Meta / platform status', 'Safety, FAQ'],
  ['Channels beyond Instagram posts and Reels (Stories, Live, others)', 'Where it works'],
  ['Setup time, and where captured leads go', 'FAQ'],
  ['Consent line for the waitlist form', 'Waitlist, sheet'],
  ['Contact path', 'Footer'],
  ['Founder / company name, privacy policy and terms', 'Footer'],
  ['Logo file (an SVG rebuild of the brief’s leaf, recoloured for this concept)', 'Header, footer'],
  ['Confirm Pique is Instagram-only (the brief says post or Reel)', 'Hero, Where it works, Safety, FAQ'],
];
