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
  how: { mouse: 'Scroll to zoom · drag to look around · click anything · Esc steps back', touch: 'Drag to look around · pinch to zoom · tap anything' },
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
    shot: { src: '/img/work/aipreneurs-home-full.jpg', alt: 'The full AiPreneurs School home page, from the headline down to the footer', label: 'theaipreneurs.school · capture of the live store' },
    flowTitle: 'How the store is put together', flow: ['Section design system', 'Collection pages', 'Product page', 'Cart', 'Motion layer'],
    state: 'Live at theaipreneurs.school. The home page shown here was captured from the public site. The school programme itself is in pilot.',
  },
  {
    slug: 'artilect-studio-website', brand: 'artilect', category: 'web', client: 'Artilect Designs', title: 'Studio website', statuses: ['LIVE'],
    problem: 'A studio site that had to carry 3D, motion and project films.',
    built: 'Built in Next.js with 3D, scroll motion and project films; reviewed with the studio round by round.', systems: 'Next.js and React, GSAP scroll motion, 3D in the browser.', role: 'Scoped and built by me, for the studio as a client.',
    note: 'Live on its hosting address while the studio moves its own domain over.', service: 'website-and-shopify-development',
    links: { live: 'https://artilect-website.vercel.app/' },
    shot: { src: '/img/captures/artilect-full.jpg', alt: 'The Artilect Designs studio website home page, captured from the live site', label: 'artilect-website.vercel.app · capture of the live site' },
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
    title: 'AI-powered content production system', statuses: ['LIVE'],
    avatar: { src: '/img/brands/rohit-dp.jpg', alt: 'Rohit Khatri', handle: '@rohitkhatri.ai' },
    problem: 'A founder with a voice and no time to research, script, record, edit and publish every piece by hand.',
    built: 'An AI-powered production workflow that connects research, scripting, voice generation, an AI avatar, scene generation, editing and content assembly into one streamlined system. A carousel engine beside it turns one approved prompt into branded slides.',
    role: 'Scoped and built by me. Rohit is the face and the voice of the channel; I run the system with a small human team.',
    systems: 'Claude Code agents and MCP servers for research, drafting and quality checks · ElevenLabs for the voice · HeyGen for the avatar · image and video models for the scenes · ffmpeg for the cut-by-cut assembly.',
    oversight: 'Automated: research, idea and angle tables, the first draft, the voice and avatar takes, scene generation, visual QA, captions and covers. Human: every stage passes a named approval gate, and a person edits and publishes.',
    service: 'ai-content-production',
    links: { live: 'https://www.instagram.com/rohitkhatri.ai/' },
    shot: { src: '/img/work/rohit-khatri-ai-page.jpg', alt: 'Six real reel and carousel covers from the Rohit Khatri AI Instagram page', label: 'instagram.com/rohitkhatri.ai · real covers from the page' },
    flowTitle: 'From topic to published piece', flow: ['Research', 'Script', 'Voice · ElevenLabs', 'Avatar · HeyGen', 'Scenes and edit', 'Captions and cover', 'Approval gate', 'Publish'],
    state: 'Live: the system produces the channel today. Reels made on it, a carousel set and the production tooling are in the Creative Lab on the laptop.',
    evidence: 'Real covers from the page above; five reels and a carousel set in the Creative Lab.',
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
    shot: { src: '/img/work/agency-home.jpg', alt: 'The AiPreneurs agency home page, captured from its latest preview build', label: 'the-aipreneurs-v3.vercel.app · preview build' },
    note: 'In build. A preview, not a launched site.',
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
    note: 'A preview store. Its photos are stock and its products, prices and reviews are samples.',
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
    id: 'rohit', name: 'Rohit Khatri AI', logo: { src: '/img/brands/rohit-dp.jpg', round: true },
    role: 'Founder client and collaborator', what: 'The AI-powered production system behind the Instagram page: research to published reels and carousels, with a human gate at every stage.',
    shot: '/img/work/rohit-khatri-ai-page.jpg', link: 'https://www.instagram.com/rohitkhatri.ai/',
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
export const board = {
  title: 'On the board right now',
  sub: 'What is built and running today, with its real status. Each card opens the build behind it.',
  pins: [
    { slug: 'artilect-studio-website', label: 'Studio website', does: 'Artilect Designs: 3D, motion and project films, live on its hosting address.', tag: 'LIVE', shot: '/img/captures/artilect-viewport.jpg', shotKind: 'Capture of the live site' },
    { slug: 'rohit-khatri-ai-content-production', label: 'Content production system', does: 'Research to published reel: voice, avatar, scenes and cut, with a human gate at every stage.', tag: 'LIVE', shot: '/img/work/rohit-khatri-ai-page.jpg', shotKind: 'Real covers from the page' },
    { slug: 'green-soul-voice-and-support-agents', label: 'Support voice agent', does: 'Answers support calls from approved information and hands off to the helpdesk when a person is needed.', tag: 'LIVE' },
    { slug: 'green-soul-voice-and-support-agents', label: 'Support chat agent', does: 'The shopping assistant on WhatsApp, Instagram and the site, on the same helpdesk.', tag: 'LIVE' },
    { slug: 'green-soul-voice-and-support-agents', label: 'Cart-recovery agent', does: 'Calls shoppers who left a cart behind; the same voice agent, a different script.', tag: 'LIVE' },
    { slug: 'green-soul-support-operation', label: 'Ticket-to-order flow', does: 'Spare-part orders raised inside the support ticket; progress written back to it.', tag: 'LIVE', shot: '/img/work/stop-04.jpg', shotKind: 'Illustration, not a screenshot' },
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
    when: '2026 to now', what: 'Independent builds', detail: 'Independent builds for a small set of clients and my own projects.',
    projects: ['aipreneurs-school-shopify-store', 'artilect-studio-website', 'artilect-client-approvals', 'artilect-rendering-with-input-gates', 'rohit-khatri-ai-content-production', 'aipreneurs-agency-site', 'claude-to-cad-bridge', 'opus-edge-brand-to-store-theme'],
  },
  {
    when: 'June 2024 to now', what: 'Green Soul', detail: 'Three areas of work: servicing and conversational AI · automation and operations · growth, data and reporting to the founders.',
    projects: ['green-soul-support-operation', 'green-soul-attribution-checks', 'green-soul-voice-and-support-agents', 'green-soul-website-revamp'],
  },
  { when: '2020 to 2023', what: "Bachelor's in Computer Science", detail: 'Degree. [institution name pending owner approval]', projects: [] },
];

// The TV: a short silent film about the work, cut from real captures, real outputs and real reels. It plays on the TV itself.
export const film = {
  title: 'Selected work',
  sub: 'Three sites I built, scrolled slowly. Nothing else on the screen.',
  src: '/media/v3/tv-selected.mp4', src720: '/media/v3/tv-selected-720.mp4', poster: '/media/v3/tv-selected-poster.jpg',
  ambient: true, // the idle picture is drawn in the browser (room.js tvAmbient): no video file, no loading, no captions
  note: 'The three sites are captures of the real pages. Nothing was staged.',
  chapters: [
    { at: 0, name: 'AiPreneurs School store · live' },
    { at: 10, name: 'Artilect Designs studio site · live' },
    { at: 20, name: 'The AiPreneurs agency · preview build' },
  ],
};

export const story = {
  title: 'Story Time',
  src: '/media/v3/story/story-film-v2.mp4', src720: '/media/v3/story/story-film-v2-720.mp4', poster: '/media/v3/story/story-poster-v2.jpg',
  // Narrative subtitles (WebVTT) arrive from the owner's writer after the reference review; null = no subtitles yet.
  subtitles: null,
  transcript: [
    'Sarthak Dhama grew up in Meerut, curious about how things work. School there, then college.',
    'His first job was as a customer experience analyst, on a team that did a lot of its work by hand.',
    'He learned the CRM, found its APIs and built small automations for himself, then for his teammates. Automation became a habit.',
    'He moved into the core product team and kept asking the same question across marketing, supply chain and sales: why does anyone do this by hand?',
    'In 2025 AI changed how he worked. Workflows became agents and experiments became systems.',
    'A mentor opened doors and encouraged him to explore AI. Together they started an AI content channel with a highly automated pipeline, a person still calling every cut.',
    'At Green Soul he helped the customer experience team with voice agents and chatbots, and built an AI assistant with a colleague in marketing.',
    'A lawyer asked for help, so he built an ITR filing pilot. A LinkedIn conversation led to Artilect, an architecture studio: AI for their workflows and a new website.',
    'With his mentor he built The AiPreneurs School from scratch, and now The AiPreneurs Agency. The journey continues, one day at a time.',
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
  { id: 'cad', kind: 'build', title: 'Claude-to-CAD bridge', line: 'An MCP server that lets an AI write real DXF drawings and round-trip them through CAD software.', images: ['/img/lab/cad-bridge.jpg'], poster: '/img/lab/cad-bridge.jpg', source: 'Prototype · illustration, not a screenshot', project: 'claude-to-cad-bridge' },
];

// The wall frames: a photograph is captioned as a photograph, a capture as a capture.
export const gallery = [
  { id: 'agency', src: '/img/work/agency-home.jpg', frame: '/img/work/frame-agency.jpg', title: 'The AiPreneurs', kind: 'capture', project: 'aipreneurs-agency-site',
    caption: 'Capture of the agency site, latest preview build. The agency I build with Rohit Khatri; in build, upcoming.',
    logo: { src: '/img/brands/aipreneurs-wordmark.svg', onLight: true, alt: 'The AiPreneurs' },
    lead: 'An AI services agency for growing brands: we build the store or site, automate the manual work behind it, put AI agents on WhatsApp, chat and calls, and produce content on a pipeline.',
    list: { title: 'What it builds', items: ['Websites and Shopify stores', 'Workflow automation and custom workflow builds', 'WhatsApp, chat and AI calling agents', 'AI content production and video ads', 'Analytics, email flows and performance marketing', 'App development, on request'] },
    link: { href: 'https://the-aipreneurs-v3.vercel.app/', label: 'Open the preview build ↗' } },
  { id: 'burj', src: '/img/work/burj-dusk.jpg', frame: '/img/work/frame-burj.jpg', title: 'Dubai', kind: 'photo', tall: true,
    caption: 'Photograph, licensed stock. Not a trip, not a milestone: a place I am working towards.',
    lead: 'A place I haven\'t stopped working towards.',
    body: 'Not a trip and not a milestone. The frame is the reminder; the work is the way in.' },
  { id: 'opus', src: '/img/work/opus-edge-home-full.jpg', frame: '/img/work/frame-opus.jpg', title: 'Opus Edge', kind: 'capture', project: 'opus-edge-brand-to-store-theme', tall: true,
    caption: 'Capture of the preview store. Photos are stock; products, prices and reviews are samples.',
    logo: { src: '/img/brands/opus-edge.svg', alt: 'Opus Edge' },
    lead: 'A furniture brand taken from idea to brand foundation to a full Shopify store theme. Prototype: the store is a preview, not a launched brand.',
    list: { title: 'What I built', items: ['Brand strategy and positioning', 'A design system for the store', 'A full Shopify theme, home to checkout', 'Preview store with sample catalogue'] } },
  { id: 'rohit-page', src: '/img/work/rohit-khatri-ai-page.jpg', frame: '/img/work/frame-rohit.jpg', title: 'Rohit Khatri AI', kind: 'capture', project: 'rohit-khatri-ai-content-production', tall: true,
    caption: 'Real reel and carousel covers from the page my production system makes.',
    avatar: { src: '/img/brands/rohit-dp.jpg', alt: 'Rohit Khatri', handle: '@rohitkhatri.ai' },
    lead: 'An AI-powered content production system: research, script, voice, avatar, scenes, cut and cover on one pipeline, with a human approval gate at every stage.',
    link: { href: 'https://www.instagram.com/rohitkhatri.ai/', label: 'Open the page ↗' } },
];

export const audio = { music: '/media/room-jazz.mp3' };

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
