// Every word the room shows comes from clients/sarthak-dhama/intake (site.ts, projects.ts, services.ts,
// timeline.md, newsletter.md), BRIEF.md and the owner's decisions recorded in SD-001 (2026-12-29).
// No number appears unless the brief lists it as cleared. Sarthak's city is never shown; "Remote" is the word.

export const person = {
  name: 'Sarthak Dhama',
  title: 'AI Consultant',
  email: 'workwithsarthakdhama@gmail.com',
  handle: '@sarthakdhama.ai',
  // WhatsApp number not supplied yet (BRIEF F2). Leave null: Book a call uses email until it arrives.
  whatsapp: null,
  timezone: 'Asia/Kolkata',
};

export const hero = {
  headline: 'I build the systems behind the business.',
  line: 'AI Consultant · AI systems, websites and stores, automations.',
  positioning:
    'I build AI systems, websites and stores, and the automations that help brands and service businesses run better, from scope to launch.',
  how: { mouse: 'Make yourself at home. Everything has a story.', touch: 'Make yourself at home. Everything has a story.' },
};

export const meta = {
  title: 'Sarthak Dhama · AI Consultant',
  description:
    'Sarthak Dhama is an AI consultant who builds AI systems, websites and stores, and the automations that help brands and service businesses run better.',
};

export const CATEGORY_LABEL = { web: 'Websites and stores', ai: 'AI', operations: 'Operations' };
export const QUALIFIERS = ['PARTLY LIVE', 'IN USE, PARTLY MANUAL', 'SOME STEPS BY HAND'];

// Order = order on the page. Live work first. Statuses are honest labels. The three changes of 2026-12-29
// (studio site, content production and the Green Soul agents to LIVE) are the owner's, as the operator of each.
export const projects = [
  {
    slug: 'aipreneurs-school-shopify-store', brand: 'school', category: 'web', client: 'AiPreneurs School',
    title: 'Shopify store with its own section system', statuses: ['LIVE'],
    problem: 'A storefront the brand could keep extending section by section, without a rebuild each time.',
    built: 'A section-based design system, product and cart pages, and motion.', systems: 'Shopify theme (Liquid), reusable sections, GSAP motion.',
    role: 'Scoped and built by me, with Rohit Khatri as co-founder of the brand.', service: 'website-and-shopify-development',
    links: { live: 'https://www.theaipreneurs.school/' },
    shot: { src: '/img/work/aipreneurs-home-full.jpg', alt: 'The full AiPreneurs School home page, from the headline down to the footer', label: 'theaipreneurs.school' },
    flowTitle: 'How the store is put together', flow: ['Section design system', 'Collection pages', 'Product page', 'Cart', 'Motion layer'],
    state: 'Live at theaipreneurs.school. The school programme itself is in pilot.',
  },
  {
    slug: 'artilect-studio-website', brand: 'artilect', category: 'web', client: 'Artilect Designs', title: 'Studio website', statuses: ['LIVE'],
    problem: 'A studio site that had to carry 3D, motion and project films.',
    built: 'Built in Next.js with 3D, scroll motion and project films; reviewed with the studio round by round.', systems: 'Next.js and React, GSAP scroll motion, 3D in the browser.', role: 'Scoped and built by me, for the studio as a client.',
    note: 'Live on its hosting address while the studio moves its own domain over.', service: 'website-and-shopify-development',
    links: { live: 'https://artilect-website.vercel.app/' },
    shot: { src: '/img/captures/artilect-full.jpg', alt: 'The Artilect Designs studio website home page', label: 'artilect-website.vercel.app' },
    flowTitle: 'What the site carries', flow: ['Film hero', 'Work index', 'Project pages', 'Process', 'Contact'],
    state: 'Live, reviewed with the studio. Its own domain is pending on their side.',
  },
  {
    slug: 'green-soul-support-operation', brand: 'greensoul', category: 'operations', client: 'Green Soul',
    title: 'A support operation built around the ticket', statuses: ['LIVE'],
    problem: 'Spare-part and assembly orders raised outside the support ticket, so the ticket never knew where the order was.',
    built: 'Agents raise spare-part and assembly orders from the support ticket. The order goes from ticket to draft order, payment and warehouse, and its progress comes back to the same ticket.',
    role: 'Scoped and built by me, in-house. Vendor-owned parts are identified.', note: 'Paused once for a warehouse-sync failure; live again.', systems: 'Zendesk tickets, n8n workflows, Shopify draft orders, the warehouse system.',
    service: 'business-process-automation',
    flowTitle: 'The path of one order', flow: ['Support ticket', 'Draft order', 'Payment', 'Warehouse', 'Back to the ticket'],
    state: 'Live. The flow was paused once after a warehouse-sync failure and is running again. Parts owned by a vendor are identified as theirs.',
  },
  {
    slug: 'green-soul-voice-and-support-agents', brand: 'greensoul', category: 'ai', client: 'Green Soul',
    title: 'AI agents for support and cart recovery', statuses: ['LIVE'],
    problem: 'Support and abandoned-cart calls made by hand, and the same shopper questions arriving on WhatsApp, Instagram and the site.',
    built: 'A voice agent for support and abandoned-cart calls, and a shopping assistant on WhatsApp, Instagram and the site. Both hand off to the same helpdesk.',
    role: 'Scoped and built by me, in-house.', systems: 'Voice and chat agents on approved brand information, Zendesk for the hand-off, the store for order context.', service: 'ai-voice-and-support-agents',
    flowTitle: 'Two agents, one helpdesk', flow: ['Call or chat arrives', 'Agent answers', 'Needs a person?', 'Helpdesk ticket', 'Human agent'],
    state: 'Live. A person is always reachable from any conversation. No call recordings or customer details are shown here.',
  },
  {
    slug: 'rohit-khatri-ai-content-production', brand: 'rohit', category: 'ai', client: 'Rohit Khatri AI',
    title: 'AI Content Production System', statuses: ['LIVE'],
    avatar: { src: '/img/brands/rohit-dp-2.jpg', alt: 'Rohit Khatri', handle: '@rohitkhatri.ai' },
    problem: 'A founder with a voice and no time to research, script, record, edit and publish every piece by hand.',
    built: 'An AI-powered content production pipeline connecting research, voice generation, avatars, video creation and automated editing, in one streamlined system. A carousel engine beside it turns one approved prompt into branded slides.',
    role: 'Scoped and built by me. Rohit is the face and the voice of the channel; I run the system with a small human team.',
    systems: 'Claude Code agents and MCP servers for research, drafting and quality checks · ElevenLabs for the voice · HeyGen for the avatar · image and video models for the scenes · ffmpeg for the cut-by-cut assembly.',
    oversight: 'Automated: research, idea and angle tables, the first draft, the voice and avatar takes, scene generation, visual QA, captions and covers. Human: every stage passes a named approval gate, and a person edits and publishes.',
    service: 'ai-content-production',
    links: { live: 'https://www.instagram.com/rohitkhatri.ai/' },
    shot: { src: '/img/work/rohit-khatri-ai-page-2.jpg', alt: 'Reel and carousel covers from the Rohit Khatri AI Instagram page', label: 'instagram.com/rohitkhatri.ai' },
    flowTitle: 'From topic to published piece', flow: ['Research', 'Script', 'Voice · ElevenLabs', 'Avatar · HeyGen', 'Scenes and edit', 'Captions and cover', 'Approval gate', 'Publish'],
    state: 'Live: the system produces the channel today. Reels made on it, a carousel set and the production tooling are in the Creative Lab on the laptop.',
    evidence: 'The covers above; five reels and a carousel set in the Creative Lab.',
  },
  {
    slug: 'artilect-client-approvals', brand: 'artilect', category: 'operations', client: 'Artilect Designs',
    title: 'Client approvals with a recorded decision trail', statuses: ['IN BUILD'],
    problem: 'Approvals given in messages, with no record of who agreed to which version.',
    built: 'Stage gates, link-based client approval and an audit trail.', role: 'Scoped and built by me, for the studio.',
    note: 'In build. The portal is not live yet.', service: 'ai-tools-for-teams',
  },
  {
    slug: 'green-soul-attribution-checks', brand: 'greensoul', category: 'operations', client: 'Green Soul',
    title: 'Checking attribution against the underlying orders', statuses: ['LIVE'],
    problem: 'Channel reports that did not agree with the orders underneath them.',
    built: 'Store, web analytics, ad platform and checkout data in one warehouse, with reconciliation tests.', systems: 'Postgres, dbt, SQL tests, Metabase dashboards.',
    role: 'Scoped and built by me, in-house.', service: 'data-analytics-and-reporting',
  },
  {
    slug: 'amazon-ads-recommendations', brand: 'amazon', category: 'operations', client: 'Amazon Ads',
    title: 'Amazon Ads recommendations with human approval', statuses: ['LIVE'],
    problem: 'Too many possible ad actions, with no ranking of which ones mattered.',
    built: 'Ranks actions by money at stake. A person approves every recommendation.',
    role: 'Scoped and built by me for a seller account. Amazon is the platform, not a client.', service: 'data-analytics-and-reporting',
  },
  {
    slug: 'artilect-rendering-with-input-gates', brand: 'artilect', category: 'ai', client: 'Artilect Designs',
    title: 'Plain-English rendering with input gates', statuses: ['IN BUILD'],
    problem: 'Studio staff asking for renders in plain English, with incomplete briefs reaching the image model.',
    built: 'A gatekeeper agent checks the inputs, an image model renders, and every delivery is versioned.',
    role: 'Scoped and built by me, for the studio.', note: 'In build. Not in use at the studio yet.', service: 'ai-tools-for-teams',
  },
  {
    slug: 'aipreneurs-agency-site', brand: 'agency', category: 'web', client: 'The AiPreneurs', title: 'Agency site and offer', statuses: ['IN BUILD'],
    problem: 'An agency that needed its offer, its page and its proof laid out before it speaks to brands.',
    built: 'The agency site, its offer in five lines of work (Automate, Converse, Build, Grow, Create) and the engine that builds every brand preview we show.',
    role: 'Built by me, with Rohit Khatri. The agency is an upcoming effort, not a list of paying clients.', service: 'website-and-shopify-development',
    systems: 'Vite and vanilla JavaScript, a 3D mark in WebGL, GSAP scroll motion; the brand-preview engine runs on Claude Code agents.',
    links: { preview: 'https://the-aipreneurs-v3.vercel.app/' },
    shot: { src: '/img/work/agency-home.jpg', alt: 'The AiPreneurs agency home page', label: 'the-aipreneurs-v3.vercel.app' },
    note: 'In build.',
  },
  {
    slug: 'claude-to-cad-bridge', brand: 'tooling', category: 'ai', client: 'AI tooling', title: 'Claude-to-CAD bridge', statuses: ['PROTOTYPE'],
    problem: 'An AI can describe a drawing, but CAD software needs a real file it can open and send back.',
    built: 'An MCP server that lets an AI write real DXF drawings and round-trip them through CAD software.',
    role: 'My own project.', service: 'ai-tools-for-teams',
  },
  {
    slug: 'opus-edge-brand-to-store-theme', brand: 'shopify', category: 'web', client: 'Opus Edge', title: 'Brand strategy to store theme', statuses: ['PROTOTYPE'],
    problem: 'A brand idea with no strategy, design system or store behind it yet.',
    built: 'Strategy, a design system and a full store theme. Not a launched brand.', role: 'Scoped and built by me.',
    note: 'A preview store: products, prices and reviews are samples.',
    service: 'website-and-shopify-development', links: { preview: 'https://opusedge.in/' },
    shot: { src: '/img/work/opus-edge-home-full.jpg', alt: 'The full Opus Edge preview store home page, from the headline down to the footer', label: 'opusedge.in · preview store' },
  },
  {
    slug: 'shopify-theme-rebuild', brand: 'shopify', category: 'web', client: 'Shopify theme', title: 'A Shopify theme rebuilt under a deadline', statuses: ['PROTOTYPE'],
    problem: 'An existing theme that had to be rebuilt cleanly, page for page, against a deadline.',
    built: 'A clean-room rebuild, checked page by page with automated visual diffs.', role: 'Scoped and built by me.',
    service: 'website-and-shopify-development',
  },
  {
    slug: 'urbanfiling-services-website', brand: null, hide: true, category: 'web', client: 'UrbanFiling', title: 'Services website', statuses: ['PROTOTYPE'],
    problem: 'A services site that an audit found wanting, with enquiries that needed somewhere to land.',
    built: 'A static site rebuilt after an audit, with forms wired to a spreadsheet.', role: 'Scoped and built by me.',
    service: 'website-and-shopify-development',
  },
  {
    slug: 'green-soul-website-revamp', brand: 'greensoul', category: 'web', client: 'Green Soul', title: 'Website revamp', statuses: ['CONCEPT'],
    problem: "The brand's site needed a position and a design direction before a new theme made sense.",
    built: 'Positioning, competitor teardowns, a design direction and a new theme. Proposed work.',
    role: 'Scoped and drafted by me. Proposed, not yet commissioned.', service: 'website-and-shopify-development',
  },
];
export const projectBySlug = (s) => projects.find((p) => p.slug === s);
export const shown = () => projects.filter((p) => !p.hide);

// The work dashboard in the monitor: one card per brand, in the owner's priority order. The role line says
// what I am to each brand, so no card reads as ownership of, or endorsement by, the brand.
export const brands = [
  {
    id: 'artilect', name: 'Artilect Designs', logo: { src: '/img/brands/artilect.svg', wide: true },
    role: 'Client · a design studio', what: 'Their website, a client-approvals portal and a rendering tool with input gates.',
    shot: '/img/captures/artilect-viewport.jpg', link: 'https://artilect-website.vercel.app/',
  },
  {
    id: 'agency', name: 'The AiPreneurs', logo: { src: '/img/brands/aipreneurs-wordmark.svg', wide: true, onLight: true },
    role: 'The agency I build with Rohit Khatri', what: 'Website and store builds, workflow automation, WhatsApp, chat and voice agents, AI content and growth for D2C brands. Upcoming.',
    shot: '/img/work/agency-home.jpg', link: 'https://the-aipreneurs-v3.vercel.app/',
  },
  {
    id: 'greensoul', name: 'Green Soul', logo: { glyph: 'leaf', text: 'Green Soul', placeholder: true },
    role: 'In-house · a D2C ergonomic furniture brand', what: 'A support operation built around the ticket, voice and chat agents, and reconciled reporting.',
  },
  {
    id: 'school', name: 'The AiPreneurs School', logo: { src: '/img/brands/school-wordmark.svg', wide: true, mark: '/img/brands/school-mark.svg' },
    role: 'Sister brand of the agency, built with Rohit Khatri', what: 'Its Shopify store, built section by section. The programme is in pilot.',
    shot: '/img/captures/school-viewport.jpg', link: 'https://www.theaipreneurs.school/',
  },
  {
    id: 'rohit', name: 'Rohit Khatri AI', logo: { src: '/img/brands/rohit-dp-2.jpg', round: true },
    role: 'Founder client and collaborator', what: 'The AI-powered production system behind the Instagram page: research to published reels and carousels, with a human gate at every stage.',
    shot: '/img/work/rohit-khatri-ai-page-2.jpg', link: 'https://www.instagram.com/rohitkhatri.ai/',
  },
  {
    id: 'amazon', name: 'Amazon Ads', logo: { src: '/img/brands/amazon-ads.svg', wide: true, placeholder: true },
    role: 'Platform · a tool for a seller account', what: 'Ranks ad actions by money at stake; a person approves every recommendation.',
  },
  {
    id: 'shopify', name: 'Shopify theme work', logo: { glyph: 'shopify', text: 'Shopify themes' }, marks: { opus: '/img/brands/opus-edge.svg' },
    role: 'Theme builds for stores', what: 'A theme rebuilt page for page under a deadline, and a brand-to-store preview theme.',
    shot: '/img/work/opus-edge-home-full.jpg', link: 'https://opusedge.in/',
  },
  {
    id: 'tooling', name: 'AI tooling', logo: { glyph: 'sd', text: 'Own projects' },
    role: 'My own prototypes', what: 'An MCP bridge that lets an AI write real CAD drawings.',
  },
];
export const brandById = (id) => brands.find((b) => b.id === id);
export const brandProjects = (id) => shown().filter((p) => p.brand === id);

// The pegboard: what is on the desk right now. Each pin points at a project card.
// Round 8: what he is working on, not a status list. Each card is an area of work on file and opens the project behind it (that project keeps its honest status there).
export const board = {
  title: 'Currently Building',
  sub: 'What\'s on my desk these days. Pick a card to see the work behind it.',
  pins: [
    { id: 'agents', slug: 'green-soul-voice-and-support-agents', label: 'AI Agents & Automation', does: 'Agents that answer the calls and messages a team repeats all day, and know when to bring in a person.', icon: '<svg viewBox="0 0 96 68" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 12h50a6 6 0 0 1 6 6v22a6 6 0 0 1-6 6H34L22 56V46h-8a6 6 0 0 1-6-6V18a6 6 0 0 1 6-6z"/><path d="M24 25v8M34 21v16M44 24v10M54 27v4"/><path d="M78 26h4a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6h-2v8l-9-8H52" opacity=".55"/></svg>' },
    { id: 'creative', slug: 'rohit-khatri-ai-content-production', label: 'Creative AI Production', does: 'Research, voice, avatar and edit, joined into one line that turns a topic into a finished reel.', pic: '/img/board-v1/creative.webp' },
    { id: 'digital', slug: 'artilect-studio-website', label: 'Digital Experiences', does: 'Websites with film, 3D and motion in them. This room is one too.', pic: '/img/board-v1/digital.webp' },
    { id: 'commerce', slug: 'aipreneurs-school-shopify-store', label: 'E-commerce Systems', does: 'Shopify stores that grow section by section, and the order flows that run behind them.', pic: '/img/board-v1/commerce.webp' },
    { id: 'agency', slug: 'aipreneurs-agency-site', label: 'The AiPreneurs Agency', does: 'Building an agency with Rohit Khatri, beginning with its own site and offer.', pic: '/img/board-v1/agency.webp' },
    { id: 'lab', slug: 'claude-to-cad-bridge', label: 'New Experiments', does: 'Getting an AI to draw real CAD files, then seeing what else it can make.', pic: '/img/board-v1/lab.webp' },
  ],
};

// Services, in the owner's order (BRIEF D2). No prices: every card is scoped before priced.
export const services = [
  {
    slug: 'ai-content-production', name: 'AI content for founders', status: 'Live',
    promise: 'Run your content end to end on one repeatable pipeline, from research to finished posts and video.',
    who: 'For founders and creators with a voice and no time to produce.',
    flow: ['Research', 'Script', 'Voice and avatar', 'Edit', 'Thumbnail', 'Your review', 'You publish'],
    experience: 'My working example produces one channel today. The production stages run on the system; every stage passes a human approval gate and a person publishes. It is not a hands-off system, and I will not sell it as one.',
    safeguards: ['Nothing is published without your approval.', "Voice and avatar likeness are used only with the person's consent.", 'I point out where a platform asks for AI-generated content to be labelled. The labelling decision stays with you.'],
    proof: ['rohit-khatri-ai-content-production'],
  },
  {
    slug: 'website-and-shopify-development', name: 'Websites and Shopify', status: 'Live sites; others in build or prototype',
    promise: 'Build a maintainable storefront or service site around its buying journey.',
    who: 'For brands and service firms with a rebuild or a launch.',
    flow: ['Page map and buying journey', 'Design system and sections', 'Templates: collection, product, cart', 'Content and motion', 'Phone and desktop checks', 'Launch and handover'],
    experience: 'A store and a studio site are live. The agency page is in build. Two more builds are prototypes and one is a concept, and each is labelled that way.',
    safeguards: ['Your live store is not changed until you approve the launch.', 'I work through a staff or collaborator account, never your owner login.', 'You keep ownership of the theme, the code and every account.'],
    proof: ['aipreneurs-school-shopify-store', 'artilect-studio-website', 'aipreneurs-agency-site', 'opus-edge-brand-to-store-theme', 'shopify-theme-rebuild'],
  },
  {
    slug: 'ai-voice-and-support-agents', name: 'WhatsApp, Instagram and voice agents', status: 'Live',
    promise: 'Answer repeat questions by voice and chat, and hand off to your team when a person is needed.',
    who: 'For stores and service teams with the same support questions every day.',
    flow: ['Customer calls or messages', 'Agent answers from approved information', 'Can it finish?', 'Helpdesk ticket with the conversation', 'Human agent'],
    experience: 'My working example is at Green Soul: a voice agent for support and abandoned-cart calls and a shopping assistant on WhatsApp, Instagram and the site, both live and both handing off to the same helpdesk.',
    safeguards: ['A person is always reachable from any conversation.', 'Recordings and transcripts stay in your accounts. None are shown on this site.', 'The agent answers only from information you have approved.'],
    proof: ['green-soul-voice-and-support-agents'],
  },
  {
    slug: 'ai-tools-for-teams', name: 'AI tool kits for teams', status: 'In build',
    promise: 'Turn a repeatable task into an AI tool your team can run, with review gates.',
    who: 'For teams who are not technical and have a clear task to hand over.',
    flow: ['Request in plain English', 'Input gate: is the brief complete?', 'AI does the task', 'Versioned result', 'Person reviews'],
    experience: 'The CAD bridge is a prototype. The approvals tool and the rendering pipeline are in build and not in use yet, so neither is presented as a shipped client product.',
    safeguards: ['A person reviews the result before it is used.', 'The tool runs on accounts you own.', 'Every output is versioned and can be traced to its request.'],
    proof: ['artilect-client-approvals', 'artilect-rendering-with-input-gates', 'claude-to-cad-bridge'],
  },
  {
    slug: 'data-analytics-and-reporting', name: 'Dashboards and analytics', status: 'Live',
    promise: 'Reconcile business data and make the next action inspectable.',
    who: 'For founders questioning channel reports or ad decisions.',
    flow: ['Store, analytics, ads, checkout', 'One warehouse', 'Reconciliation tests', 'Dashboards', 'Ranked actions', 'Person approves'],
    experience: 'Two examples are live: attribution checked against orders at Green Soul, and Amazon Ads recommendations where a person approves every action.',
    safeguards: ['A person approves every recommendation.', 'The warehouse runs on accounts you own.', 'Sources are connected with read access wherever that is enough.'],
    proof: ['green-soul-attribution-checks', 'amazon-ads-recommendations'],
  },
  {
    slug: 'newsletter', name: 'Newsletter', status: 'Pilot: 12 drafted, 3 sent, paused since August', draft: true,
    promise: 'One finished issue a week: the stories found, the facts checked, the issue written and its pictures made.',
    who: 'For founders and creators with an audience and no editor.',
    flow: ["Find the week's stories", 'You pick', 'Fact sheets', 'Draft', 'Review board', 'Subject lines', 'Pictures', 'You send'],
    experience: 'My working example is a pilot for Rohit Khatri AI. It is paused, and I label it that way.',
    safeguards: ['Nothing is sent without your approval.', 'Every claim is traced to a source.', 'The list and the sending account stay yours.'],
    proof: [],
  },
  {
    slug: 'business-process-automation', name: 'Ops and workflow automation', status: 'Live',
    promise: 'Move work between systems without losing its status or owner.',
    who: 'For store operators and service-business teams.',
    flow: ['Support ticket', 'Draft order', 'Payment', 'Warehouse', 'Progress back to the ticket'],
    experience: 'My main example runs live at Green Soul. It was paused once after a warehouse-sync failure and brought back, which is why every flow I build has retry rules, logs and a pause.',
    safeguards: ['A person approves any step where a decision matters.', 'I use scoped access to each system, not owner logins.', 'An audit makes no changes to your live systems.'],
    proof: ['green-soul-support-operation'],
  },
];
export const pricingLine = 'Scoped before priced. You see the written scope first and decide from there.';

export const audit = {
  title: 'Workflow audit and build roadmap',
  body: 'Fixed scope: one team and one main workflow. You get a map of how it runs today, the manual steps, and a ranked list of what to automate first. No changes to your live systems.',
  cta: 'Ask about an audit',
};

export const about = {
  lead: "I'm an AI consultant. I help brand founders and leaders automate their operations and build the systems behind them.",
  paragraphs: [
    'I scope the work and build it myself: AI systems, websites and stores, automations and internal tools. Most of it runs inside Green Soul, a D2C ergonomic furniture brand. The rest is for a small set of clients and my own projects.',
    'I would rather show you a working system than describe one, so everything on this site carries its real status.',
  ],
  blocks: [
    { name: 'Who I work with', body: 'Brand founders, store operators and service-business owners who have a process that eats their team\'s time. Remote by default, with a written scope and async updates.' },
    { name: 'What I build myself', body: 'The storefront or site, the AI workflow, the automation between your tools, and the reporting on top. One person scopes it and builds it, so nothing is lost in a hand-off.' },
    { name: 'How a messy process becomes a system', body: 'I map how the work runs today, including the manual steps and the exceptions, then build the smallest version that runs for real and keep a person in the loop wherever a decision matters.' },
    { name: 'What you receive', body: 'A working build with its honest status, the logs and checks that show it running, a runbook, and a walkthrough so your team can run it without me.' },
  ],
  methodTitle: 'How a build runs',
  method: [
    { name: 'Map', body: 'I map the workflow as it runs today, including the manual steps and the exceptions.' },
    { name: 'Build', body: 'I build it myself and keep a person in the loop wherever a decision matters.' },
    { name: 'Verify', body: 'Duplicate and retry rules, logs and an acceptance check come before go-live.' },
    { name: 'Hand over', body: 'You get a runbook and a walkthrough, so your team can run it without me.' },
  ],
  says: ['I would rather show you a working system than describe one.', 'Everything on this site carries its real status.', 'It is not a hands-off system, and I will not sell it as one.'],
};

export const toolkit = [
  { group: 'Websites and stores', tools: ['Shopify themes', 'Next.js', 'React'], used: 'A Shopify store with its own section system; a studio site in Next.js.' },
  { group: 'Automation and workflows', tools: ['n8n', 'Zendesk', 'Helpdesk and order workflows'], used: 'Orders raised from the support ticket and written back to it.' },
  { group: 'Data and reporting', tools: ['SQL', 'Postgres', 'dbt', 'Metabase'], used: 'A warehouse where reported figures are tested against real orders.' },
  { group: 'AI workflows', tools: ['Claude Code', 'Gemini image models', 'MCP servers', 'Voice and avatar tools'], used: 'A content pipeline, a render pipeline with input gates, and a CAD bridge.' },
  { group: 'Motion', tools: ['GSAP'], used: 'Scroll motion on client sites.' },
];

// My path: only the dated rows of the CV that may be shown (intake/timeline.md). The institution names are not cleared.
export const path = [
  {
    when: '2026 to now', what: 'Independent builds', detail: 'Independent builds for a small set of clients and my own projects: stores and sites, an AI content pipeline, approval and rendering tools, and a CAD bridge of my own.',
    projects: ['aipreneurs-school-shopify-store', 'artilect-studio-website', 'artilect-client-approvals', 'artilect-rendering-with-input-gates', 'rohit-khatri-ai-content-production', 'aipreneurs-agency-site', 'claude-to-cad-bridge', 'opus-edge-brand-to-store-theme'],
  },
  {
    when: 'June 2024 to now', what: 'Green Soul', detail: 'In-house at a D2C ergonomic furniture brand. Three areas of work: servicing and conversational AI · automation and operations · growth, data and reporting to the founders.',
    projects: ['green-soul-support-operation', 'green-soul-attribution-checks', 'green-soul-voice-and-support-agents', 'green-soul-website-revamp'],
  },
  { when: '2020 to 2023', what: "Bachelor's in Computer Science", detail: 'A computer science degree, and the first small programs that made a repetitive job shorter.', projects: [] },
];

// The TV: a gaming break. The console (the PS5 under the TV) boots on the screen itself, then a short original
// cinematic sequence plays, silent: four stills made for it (intake/film/ps5/STILLS.md), slow camera moves, cross-fades.
// Nothing borrowed: no game footage, no console branding, no text. At rest the TV shows an ambient picture drawn in the browser.
export const film = {
  title: 'Neon Coast',
  src: '/media/v3/tv-ps5.mp4', src720: '/media/v3/tv-ps5-720.mp4', poster: '/media/v3/tv-ps5-poster.jpg',
  ambient: true, // the idle picture is drawn in the browser (room.js ambient): no video file, no loading, no captions
  boot: 2300, // ms of the console start-up drawn on the screen before the sequence fades in
};

export const story = {
  title: 'Story Time',
  src: '/media/v3/story/story-film-v2.mp4', src720: '/media/v3/story/story-film-v2-720.mp4', poster: '/media/v3/story/story-poster-v2.jpg',
  // Narrative subtitles: the owner's English track (story/subtitles/Story_Time_EN.vtt, 21 cues timed to the 21 shots of story-film-v2), drawn by story.js; no player menu.
  subtitles: '/media/v3/story/story-en.vtt',
  // Background music (round 7, the owner's file ~/Downloads/the_mountain-life-story-149913.mp3 → intake/audio/round7/MUSIC.md): a soft piano bed under the silent film, extended to the film's length, −18 LUFS; a speaker button mutes it.
  bed: '/media/v3/story/story-bed-v1.mp3',
  // The same words, for the written version and screen readers (first person, as the subtitles are).
  transcript: [
    'I grew up in Meerut, a curious kid with big dreams. I was always looking beyond what was right in front of me.',
    'School was where that curiosity first began to take shape. College came next. Then it was time to find my own way.',
    'My first job was as a customer experience analyst. So much work was done by hand. I wondered if there was a better way.',
    'I learned the CRM, explored its APIs and built my first automations. What helped me work better soon helped my teammates, too.',
    'In product, I automated work across marketing, supply chain and sales.',
    'Then came 2025. AI opened up a whole new way to build. Workflows became agents. I wanted to help others build with AI, too.',
    'A mentor guided me deeper into AI and opened doors I hadn\'t imagined. We built an AI content pipeline. Humans still chose every cut.',
    'At Green Soul, I built voice and chat agents to ease repetitive work. With a colleague, I built AI to help marketing make informed decisions.',
    'A lawyer needed help with tax filing. I built an end-to-end pilot. A LinkedIn connection led to Artilect: AI for architecture and a new website.',
    'Together with my mentor, I built The AiPreneurs School from scratch. Now, The AiPreneurs Agency aims to make tech easier for growing brands.',
    'And here I am, still curious, still learning, still building. I don\'t have the whole story yet. I\'m building it, one day at a time.',
  ],
};

export const lab = [
  { id: 'ramayana', kind: 'reel', title: '15 animation styles, one scene', line: 'One Ramayana scene, drawn fifteen ways. Produced on the content pipeline.', src: '/media/lab/reel-ramayana.mp4', poster: '/media/lab/reel-ramayana.jpg', source: 'Reel, produced on the pipeline', project: 'rohit-khatri-ai-content-production' },
  { id: 'animation', kind: 'reel', title: 'Animation-style reel', line: 'A toy-3D character built in code, cut into a reel.', src: '/media/lab/reel-animation.mp4', poster: '/media/lab/reel-animation.jpg', source: 'Reel, produced on the pipeline', project: 'rohit-khatri-ai-content-production' },
  { id: 'cinematic', kind: 'reel', title: 'Cinematic reel', line: 'A map film opened the reel; the rest ran in a terminal.', src: '/media/lab/reel-cinematic.mp4', poster: '/media/lab/reel-cinematic.jpg', source: 'Reel, produced on the pipeline · posted', project: 'rohit-khatri-ai-content-production' },
  { id: 'mcp', kind: 'reel', title: 'Explainer with an AI avatar', line: 'An explainer reel with an AI avatar, used with the person\'s consent.', src: '/media/lab/reel-mcp.mp4', poster: '/media/lab/reel-mcp.jpg', source: 'Reel, produced on the pipeline · posted', project: 'rohit-khatri-ai-content-production' },
  { id: 'maps', kind: 'reel', title: 'Tutorial reel, automated map render', line: 'The map sequence was rendered by a script, not animated by hand.', src: '/media/lab/reel-maps.mp4', poster: '/media/lab/reel-maps.jpg', source: 'Reel, produced on the pipeline', project: 'rohit-khatri-ai-content-production' },
  { id: 'travel', kind: 'tool', tall: true, title: 'Travel-recap renderer', line: 'A renderer that turns a season of trips into a short film. Shown with example data.', src: '/media/lab/travel-recap.mp4', poster: '/media/lab/travel-recap.jpg', source: 'Tool output · example data' },
  { id: 'carousel', kind: 'slides', title: 'Carousel engine', line: 'One prompt to a set of branded slides, reviewed before posting.', images: ['/img/lab/carousel-01.jpg', '/img/lab/carousel-02.jpg', '/img/lab/carousel-03.jpg', '/img/lab/carousel-06.jpg'], poster: '/img/lab/carousel-01.jpg', source: 'Published carousel slides', project: 'rohit-khatri-ai-content-production' },
  { id: 'cad', kind: 'build', title: 'Claude-to-CAD bridge', line: 'An MCP server that lets an AI write real DXF drawings and round-trip them through CAD software.', images: ['/img/lab/cad-bridge.jpg'], poster: '/img/lab/cad-bridge.jpg', source: 'Prototype · illustration', project: 'claude-to-cad-bridge' },
];

// The wall frames. Captions are for visitors: what the frame is, in a line. Provenance and licences live in the project records.
export const gallery = [
  { id: 'agency', src: '/img/work/agency-home.jpg', frame: '/img/work/frame-agency.jpg', title: 'The AiPreneurs', kind: 'capture', project: 'aipreneurs-agency-site',
    // Round 7: the whole home page, not the hero. A recording of one slow scroll through the live site plays in the frame; opened, the real site is embedded (the-aipreneurs-v3.vercel.app allows framing) with the recording as the fallback.
    live: { url: 'https://the-aipreneurs-v3.vercel.app/', src: '/media/v3/agency/agency-scroll-960.mp4', srcSmall: '/media/v3/agency/agency-scroll-480.mp4', poster: '/media/v3/agency/agency-poster.jpg', label: 'the-aipreneurs-v3.vercel.app', seconds: 48 },
    caption: 'The agency I build with Rohit Khatri. The site is being built now.',
    lead: 'An AI services agency for growing brands: we build the store or site, automate the manual work behind it, put AI agents on WhatsApp, chat and calls, and produce content on a pipeline.',
    list: { title: 'What it builds', items: ['Websites and Shopify stores', 'Workflow automation and custom workflow builds', 'WhatsApp, chat and AI calling agents', 'AI content production and video ads', 'Analytics, email flows and performance marketing', 'App development, on request'] },
    link: { href: 'https://the-aipreneurs-v3.vercel.app/', label: 'Open the site ↗' } },
  { id: 'burj', src: '/img/work/burj-dusk.jpg', frame: '/img/work/frame-burj.jpg', title: 'Dubai', kind: 'photo', tall: true,
    caption: 'The next chapter.',
    lead: 'A place I\'m working towards.',
    body: 'The frame is the reminder; the work is the way in.' },
  { id: 'opus', src: '/img/work/opus-edge-home-full.jpg', frame: '/img/work/frame-opus.jpg', title: 'Opus Edge', kind: 'capture', project: 'opus-edge-brand-to-store-theme', tall: true,
    caption: 'A furniture brand taken to a full Shopify store theme. Preview store; products, prices and reviews are samples.',
    logo: { src: '/img/brands/opus-edge.svg', alt: 'Opus Edge' },
    lead: 'A furniture brand taken from idea to brand foundation to a full Shopify store theme. Prototype: the store is a preview, not a launched brand.',
    list: { title: 'What I built', items: ['Brand strategy and positioning', 'A design system for the store', 'A full Shopify theme, home to checkout', 'Preview store with sample catalogue'] } },
  { id: 'rohit-page', src: '/img/work/rohit-khatri-ai-page-2.jpg', frame: '/img/work/frame-rohit-2.jpg', title: 'AI Content Production System', kind: 'capture', project: 'rohit-khatri-ai-content-production', tall: true,
    caption: 'Reels and carousels for Rohit Khatri AI, produced on the system I built.',
    avatar: { src: '/img/brands/rohit-dp-2.jpg', alt: 'Rohit Khatri', handle: '@rohitkhatri.ai' },
    lead: 'An AI-powered content production pipeline connecting research, voice generation, avatars, video creation and automated editing. I designed and built it; a person approves every stage and publishes.',
    link: { href: 'https://www.instagram.com/rohitkhatri.ai/', label: 'Open the page ↗' } },
];

export const audio = { music: '/media/v3/room-jazz-v3.mp3', title: 'Jazz, by andriih', line: 'A quiet jazz loop for the room. Off until you switch it on.' }; // round 7: the owner's track (intake/audio/round7/MUSIC.md), cut into a 116 s seamless loop at −20 LUFS; v2 (Lyria) stays in intake/audio/round6

export const contact = {
  headline: 'Tell me what you want built.',
  body: 'Say what your team does by hand today, or what you want AI to take over, and which tools it touches. I reply by email, and I work with clients remotely.',
  chips: [
    { label: 'A Shopify store or a website', subject: 'A store or website build' },
    { label: 'Automate an ops workflow', subject: 'Automating an operations workflow' },
    { label: 'An AI content pipeline', subject: 'An AI content pipeline' },
    { label: 'Support or voice agents', subject: 'Support or voice agents' },
    { label: 'A workflow audit', subject: 'A workflow audit and build roadmap' },
  ],
  greeting: "Hey, I'm Sarthak. Tell me what your team does by hand today, or what you want AI to take over.",
  reply: 'Good one. Send it over and I reply by email. If a call makes sense, we book one from there.',
  honest: 'Not a bot: this writes an email to me.',
};

export const mailto = (subject, body) =>
  `mailto:${person.email}?subject=${encodeURIComponent(subject || 'A build')}${body ? `&body=${encodeURIComponent(body)}` : ''}`;
export const bookCall = () =>
  person.whatsapp
    ? `https://wa.me/${person.whatsapp}?text=${encodeURIComponent('Hi Sarthak, I want to book a call about ')}`
    : mailto('Book a call', 'Hi Sarthak, I want to book a call about ');

// OS apps, in dock order.
export const apps = {
  projects: { name: 'Work', tint: '#3b82f6' },
  services: { name: 'Services', tint: '#10b981' },
  about: { name: 'About', tint: '#f59e0b' },
  path: { name: 'My path', tint: '#8b5cf6' },
  toolkit: { name: 'Toolkit', tint: '#64748b' },
  mail: { name: 'Mail', tint: '#2563eb' },
};

// ----- Round 7: the lounge behind the beanbag and the arcade on the TV -----
// Off the Clock: the personal side of the room, made only of what is already in it (the music, the console, the Dubai frame, the film, the three lines he says). No hobbies or preferences are claimed that are not on file.
export const lounge = {
  title: 'Off the Clock',
  line: 'The side of the room that isn\'t work.',
  tiles: [
    { id: 'music', kind: 'music', title: 'Late-night jazz', line: 'A quiet loop for the room. On while you look around, off when you say so.' },
    { id: 'arcade', kind: 'arcade', title: 'After Hours', line: 'The console under the TV: chess with real people, a drive through a neon city, or a cinematic.' },
    { id: 'dubai', kind: 'frame', arg: 'burj', title: 'Dubai, the next chapter', line: 'A place I\'m working towards. The frame is the reminder.' },
    { id: 'story', kind: 'story', title: 'Story Time', line: 'How I got here, in ninety-nine silent seconds.' },
  ],
  saysTitle: 'Things I say',
};

// After Hours: the console's library. `art` is a path without its ending (-800.webp for small, .webp for large).
export const arcade = {
  title: 'After Hours',
  sub: 'Pick your next move.',
  items: [
    { key: 'chess', title: 'Chess Online', line: 'Real opponents, live. Or send a friend the link.', action: 'Play', art: '/img/screens-v1/chess' },
    { key: 'game', title: 'Midnight Run', line: 'The city is yours after dark.', action: 'Play', art: '/img/screens-v1/run' },
    { key: 'film', title: 'Neon Coast', line: 'A short cinematic inspired by GTA VI. Original scenes, nothing to play.', action: 'Watch', art: '/img/screens-v1/film' },
  ],
};
