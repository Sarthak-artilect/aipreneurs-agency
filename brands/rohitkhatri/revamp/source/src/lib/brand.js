// Brand facts used by sections. Every string is a ✅ row of source/FACTS.md, verbatim from the crawled page named
// next to it, or the owner brief (source/BRIEF.md). Every gap in source/missing.md is a needsInput() placeholder.
// 📄 (internal doc, needs Rohit's OK) and ❓ (conflict) rows are NOT here on purpose: no Xbox, no follower,
// reach, engagement, subscriber or reader numbers, no "2 startups, 1 exit", no Upscalio, no collab logos.
import { img, needsInput } from './data.js';

const SCHOOL = 'https://www.theaipreneurs.school';

export const brand = {
  name: 'Rohit Khatri',
  /** Wordmark: brand-design-guide.md §1. Always lowercase, DM Sans 700, set as live text (never an image). */
  wordmark: 'rohitkhatri.ai',
  logo: null, // no logo file exists (DESIGN-DIRECTION §2 "Logo")
  announcement: null,

  /** Credential line. ✅ FACTS.md rows 1–4; wording from pages__about.md ("Senior Product Manager · Microsoft",
   *  "TEDx speaker", "UNESCO awardee", "Three-time founder"). Order fixed by DESIGN-DIRECTION §5 home row 3. */
  credentials: ['Senior Product Manager at Microsoft', 'TEDx speaker', 'UNESCO awardee', 'three-time founder'],

  /** Bio, verbatim: source/web/theaipreneurs-school/content/pages__about.md (also pages__facts.md). */
  bio: 'Rohit Khatri is a Senior Product Manager at Microsoft, a TEDx speaker and UNESCO awardee, and a three-time founder who has built AI-native products from scratch. He uses the AI tools and workflows he teaches every day in real product work.',
  /** Founder fact, verbatim fragment of the bio (✅ FACTS.md row 4). */
  founderLine: 'a three-time founder who has built AI-native products from scratch',
  /** ✅ FACTS.md row 5, verbatim third person from pages__about.md (the first-person version waits for Rohit's OK). */
  heroLine: 'He uses the AI tools and workflows he teaches every day in real product work.',
  /** ✅ FACTS.md row 6, verbatim from pages__facts.md. */
  teaches: 'Rohit Khatri teaches every live session of AI Foundations.',

  /** Philosophy line. Owner brief (BRIEF.md): "suggested, not final tagline". Used as chapter labels. */
  philosophy: ['Think', 'Build', 'Learn', 'Share', 'Repeat'],
  chapters: ['THINK', 'BUILD', 'LEARN', 'SHARE', 'OPEN', 'BEYOND', 'REPEAT'],

  /** Hinge phrase of the concept, verbatim from pages__about.md (the school's About copy). */
  showYourWork: 'what means something is that you can show your work',

  /** Contact and profiles. Only what source/ verifies. */
  contact: {
    email: null,
    emailLabel: needsInput('Collaboration email'), // missing.md #10
    booking: needsInput('Booking link'), // missing.md #10
  },
  linkedin: { url: null, label: needsInput('LinkedIn URL') }, // pages__about.md says "Visit LinkedIn →" but the crawl kept no URL
  instagram: { url: null, label: needsInput('Instagram link') }, // missing.md #7, no numbers (#8)
  youtube: { url: null, label: needsInput('YouTube channel URL') }, // missing.md #7

  story: needsInput('AI turning point story — needs Rohit\'s OK'), // brand-identity.md §2 is 📄
  career: needsInput('Career timeline: companies, roles, years'), // missing.md #1
  ventures: [1, 2, 3].map((n) => ({ name: needsInput(`Venture ${n} name, years, one line`) })), // missing.md #1, #2
  proof: {
    tedx: { label: 'TEDx speaker', detail: needsInput('TEDx talk title + link') }, // missing.md #3
    unesco: { label: 'UNESCO awardee', detail: needsInput('UNESCO award name + year') }, // missing.md #3
  },
  beyond: needsInput('One or two personal details for Beyond'), // missing.md #12
  nextCohort: needsInput('Next cohort date'), // DESIGN-DIRECTION §6 new question (c)
};

/** The four worlds. Names: owner brief (BRIEF.md). Only the School has verified facts. */
export const worlds = [
  {
    key: 'school', tint: 'var(--w-school)', name: 'The AiPreneurs School',
    // ✅ FACTS.md row 7, wording from pages__facts.md: "Indian career-upskilling school", "short, live, mentor-led
    // cohorts", "Price: ₹1,999", "Refund: 14 days, full refund".
    line: 'Short, live, mentor-led AI cohorts.',
    price: 1999, // AI Foundations, pages__facts.md; render with formatPrice()
    refund: '14-day refund',
    url: SCHOOL, action: 'Go to the school',
  },
  {
    key: 'agency', tint: 'var(--w-agency)', name: 'The AiPreneurs Agency',
    line: needsInput('Agency one-line promise'), url: null, action: needsInput('Agency URL'), // missing.md #4
    draft: 'Implementation', // BRIEF.md: "The AiPreneurs Agency (implementation)"; shown with [confirm]
  },
  {
    key: 'content', tint: 'var(--w-content)', name: 'rohitkhatri.ai content and experiments',
    line: needsInput('Channels and one-line promise'), url: null, action: needsInput('Instagram / YouTube links'), // #7
    draft: 'On Instagram and YouTube', // BRIEF.md: "RohitKhatri.ai content & experiments (Instagram, YouTube)"; [confirm]
  },
  {
    key: 'dharma', tint: 'var(--w-dharma)', name: 'The Dharma Code',
    line: needsInput('Tagline'), url: null, action: needsInput('URL and handle'), // missing.md #5 (thedharmacode.in did not resolve)
    draft: 'Reflective, distinct', // BRIEF.md: "The Dharma Code (thedharmacode.in; reflective, distinct)"; [confirm]
  },
];

/** TAPS principles, verbatim from pages__facts.md "What we don't do" (✅ FACTS.md row 8). */
export const principles = ['No hype.', 'No income promises.', 'No fake testimonials.', 'No fake scarcity.'];

/** Verified open resources (crawl of theaipreneurs.school; DESIGN-DIRECTION §6 "Verified extras"). */
export const openTools = [
  { key: 'syllabus', name: 'AI Foundations syllabus', note: 'open, ungated', url: `${SCHOOL}/pages/syllabus` },
  { key: 'quiz', name: 'Self-check quiz', url: `${SCHOOL}/pages/quiz` },
  { key: 'facts', name: 'The facts page', url: `${SCHOOL}/pages/facts` },
  { key: 'claude-code', name: 'Claude Code setup and workflows', url: null, link: needsInput('GitHub URL + one line') }, // missing.md #6
  { key: 'video', name: 'AI video editing projects', url: null, link: needsInput('GitHub URL + one line') },
  { key: 'templates', name: 'AI coding resources and templates', url: null, link: needsInput('GitHub URL + one line') },
];
// It is the school's newsletter (pages__newsletter.md), so it is always labelled as such (fact-check r0 M4).
export const newsletter = { url: `${SCHOOL}/pages/newsletter`, label: "The school's newsletter" }; // no reader count (#14)

/** Manifesto rule 4, verbatim from pages__manifesto.md; always credited to the school. */
export const manifesto = {
  line: 'Most AI knowledge is free. The blogs are free. The docs are free.',
  credit: 'The AiPreneurs School manifesto',
  url: `${SCHOOL}/pages/manifesto`,
};

/** Hype words, from tone-of-voice.md §5 "Never use" (only ever rendered struck through, as <del>). */
export const hypeWords = ['game-changer', 'revolutionary', 'supercharge', 'level up', 'the secret to'];

/** Not a store: kept for starter compatibility. */
export const policies = {
  refund: { summary: '14-day refund', lines: ['Refund: 14 days, full refund.'], source: 'pages__facts.md' },
};

/** The "Concept preview" list for the footer: the open client questions (missing.md + DESIGN-DIRECTION §6). */
export const openQuestions = [
  'Career timeline: companies, roles, years',
  'Founder history: which count and wording is current',
  'TEDx talk title + link; UNESCO award name + year',
  'Agency name, URL, services, 2–3 real results',
  'The Dharma Code URL, tagline, handle',
  'GitHub URLs for the free resources',
  'YouTube URL + 6 selected videos',
  'Current follower and subscriber numbers',
  'Permission to use collaboration logos',
  'Contact email + booking link',
  'One or two personal details for Beyond',
  'Domain + hosting',
  'Which newsletter number is right',
  'OK to write the hero line in first person',
];

export { img };
