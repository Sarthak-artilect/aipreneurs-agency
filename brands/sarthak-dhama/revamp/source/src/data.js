// Every word the room shows comes from clients/sarthak-dhama/intake (site.ts, projects.ts, services.ts,
// timeline.md, newsletter.md) and BRIEF.md. No number appears unless the brief lists it as cleared.
// Sarthak's city is never shown; "Remote" is the word.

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
export const QUALIFIERS = ['PARTLY LIVE', 'IN USE, PARTLY MANUAL'];

// Order = order on the page. Live work first. Statuses are honest labels and are never upgraded.
export const projects = [
  {
    slug: 'aipreneurs-school-shopify-store', category: 'web', client: 'AiPreneurs School',
    title: 'Shopify store with its own section system', statuses: ['LIVE'],
    problem: 'A storefront the brand could keep extending section by section, without a rebuild each time.',
    built: 'A section-based design system, product and cart pages, and motion.',
    role: 'Scoped and built by me.', service: 'website-and-shopify-development',
    links: { live: 'https://www.theaipreneurs.school/' },
    shot: { src: '/img/work/aipreneurs-home-full.jpg', alt: 'The full AiPreneurs School home page, from the headline down to the footer', label: 'theaipreneurs.school · capture of the live store' },
    flowTitle: 'How the store is put together', flow: ['Section design system', 'Collection pages', 'Product page', 'Cart', 'Motion layer'],
    state: 'Live at theaipreneurs.school. The home page shown here was captured from the public site.',
  },
  {
    slug: 'artilect-studio-website', category: 'web', client: 'Artilect, Dubai', title: 'Studio website', statuses: ['IN BUILD'],
    problem: 'A studio site that had to carry 3D, motion and a project film.',
    built: 'Built in Next.js with 3D, scroll motion and a project film.', role: 'Scoped and built by me.',
    note: 'In build. Not launched yet.', service: 'website-and-shopify-development',
  },
  {
    slug: 'green-soul-support-operation', category: 'operations', client: 'Green Soul',
    title: 'A support operation built around the ticket', statuses: ['LIVE'],
    problem: 'Spare-part and assembly orders raised outside the support ticket, so the ticket never knew where the order was.',
    built: 'Agents raise spare-part and assembly orders from the support ticket. The order goes from ticket to draft order, payment and warehouse, and its progress comes back to the same ticket.',
    role: 'Scoped and built by me. Vendor-owned parts are identified.', note: 'Paused once for a warehouse-sync failure; live again.',
    service: 'business-process-automation',
    flowTitle: 'The path of one order', flow: ['Support ticket', 'Draft order', 'Payment', 'Warehouse', 'Back to the ticket'],
    state: 'Live. The flow was paused once after a warehouse-sync failure and is running again. Parts owned by a vendor are identified as theirs.',
  },
  {
    slug: 'artilect-client-approvals', category: 'operations', client: 'Artilect, Dubai',
    title: 'Client approvals with a recorded decision trail', statuses: ['IN BUILD'],
    problem: 'Approvals given in messages, with no record of who agreed to which version.',
    built: 'Stage gates, link-based client approval and an audit trail.', role: 'Scoped and built by me.',
    note: 'In build. The portal is not live yet.', service: 'ai-tools-for-teams',
  },
  {
    slug: 'green-soul-attribution-checks', category: 'operations', client: 'Green Soul',
    title: 'Checking attribution against the underlying orders', statuses: ['LIVE'],
    problem: 'Channel reports that did not agree with the orders underneath them.',
    built: 'Store, web analytics, ad platform and checkout data in one warehouse, with reconciliation tests.',
    role: 'Scoped and built by me.', service: 'data-analytics-and-reporting',
  },
  {
    slug: 'amazon-ads-recommendations', category: 'operations', client: 'Amazon ads',
    title: 'Amazon ads recommendations with human approval', statuses: ['LIVE'],
    problem: 'Too many possible ad actions, with no ranking of which ones mattered.',
    built: 'Ranks actions by money at stake. A person approves every recommendation.',
    role: 'Scoped and built by me.', service: 'data-analytics-and-reporting',
  },
  {
    slug: 'rohit-khatri-ai-content-production', category: 'ai', client: 'Rohit Khatri AI',
    title: 'AI content production for founders', statuses: ['IN USE, PARTLY MANUAL'],
    problem: 'A founder with a voice and no time to research, script, record, edit and publish every piece by hand.',
    built: 'One repeatable pipeline: research, script, voice and avatar, edit and thumbnail. It runs the Rohit Khatri AI channel today, alongside a carousel engine that turns one prompt into branded slides.',
    role: 'Scoped and built by me.', service: 'ai-content-production',
    flowTitle: 'From topic to finished piece', flow: ['Research', 'Script', 'Voice and avatar', 'Edit', 'Thumbnail'],
    state: 'In use, partly manual: some of its steps are still done by hand. A carousel engine that turns one prompt into branded slides runs alongside it.',
  },
  {
    slug: 'green-soul-voice-and-support-agents', category: 'ai', client: 'Green Soul',
    title: 'AI agents for support and cart recovery', statuses: ['PILOT', 'PARTLY LIVE'],
    problem: 'Support and abandoned-cart calls made by hand, and the same shopper questions arriving on WhatsApp, Instagram and the site.',
    built: 'A voice agent for support and abandoned-cart calls, in pilot, and a shopping assistant on WhatsApp, Instagram and the site, partly live. Both hand off to the same helpdesk.',
    role: 'Scoped and built by me.', service: 'ai-voice-and-support-agents',
    flowTitle: 'Two agents, one helpdesk', flow: ['Call or chat arrives', 'Agent answers', 'Needs a person?', 'Helpdesk ticket', 'Human agent'],
    state: 'The voice agent is in pilot. The shopping assistant on WhatsApp, Instagram and the site is partly live. No call recordings or customer details are shown here.',
  },
  {
    slug: 'artilect-rendering-with-input-gates', category: 'ai', client: 'Artilect, Dubai',
    title: 'Plain-English rendering with input gates', statuses: ['IN BUILD'],
    problem: 'Studio staff asking for renders in plain English, with incomplete briefs reaching the image model.',
    built: 'A gatekeeper agent checks the inputs, an image model renders, and every delivery is versioned.',
    role: 'Scoped and built by me.', note: 'In build. Not in use at the studio yet.', service: 'ai-tools-for-teams',
  },
  {
    slug: 'claude-to-cad-bridge', category: 'ai', client: 'AI tooling', title: 'Claude-to-CAD bridge', statuses: ['PROTOTYPE'],
    problem: 'An AI can describe a drawing, but CAD software needs a real file it can open and send back.',
    built: 'An MCP server that lets an AI write real DXF drawings and round-trip them through CAD software.',
    role: 'Scoped and built by me.', service: 'ai-tools-for-teams',
  },
  {
    slug: 'opus-edge-brand-to-store-theme', category: 'web', client: 'Opus Edge', title: 'Brand strategy to store theme', statuses: ['PROTOTYPE'],
    problem: 'A brand idea with no strategy, design system or store behind it yet.',
    built: 'Strategy, a design system and a full store theme. Not a launched brand.', role: 'Scoped and built by me.',
    note: 'A preview store. Its photos are stock and its products, prices and reviews are samples.',
    service: 'website-and-shopify-development', links: { preview: 'https://opusedge.in/' },
    shot: { src: '/img/work/opus-edge-home-full.jpg', alt: 'The full Opus Edge preview store home page, from the headline down to the footer', label: 'opusedge.in · preview store' },
  },
  {
    slug: 'shopify-theme-rebuild', category: 'web', client: 'Shopify theme', title: 'A Shopify theme rebuilt under a deadline', statuses: ['PROTOTYPE'],
    problem: 'An existing theme that had to be rebuilt cleanly, page for page, against a deadline.',
    built: 'A clean-room rebuild, checked page by page with automated visual diffs.', role: 'Scoped and built by me.',
    service: 'website-and-shopify-development',
  },
  {
    slug: 'urbanfiling-services-website', category: 'web', client: 'UrbanFiling', title: 'Services website', statuses: ['PROTOTYPE'],
    problem: 'A services site that an audit found wanting, with enquiries that needed somewhere to land.',
    built: 'A static site rebuilt after an audit, with forms wired to a spreadsheet.', role: 'Scoped and built by me.',
    service: 'website-and-shopify-development',
  },
  {
    slug: 'green-soul-website-revamp', category: 'web', client: 'Green Soul', title: 'Website revamp', statuses: ['CONCEPT'],
    problem: "The brand's site needed a position and a design direction before a new theme made sense.",
    built: 'Positioning, competitor teardowns, a design direction and a new theme. Proposed work.',
    role: 'Scoped and drafted by me. Proposed, not yet commissioned.', service: 'website-and-shopify-development',
  },
];
export const projectBySlug = (s) => projects.find((p) => p.slug === s);

// The pegboard: what is on the desk right now. Each pin points at a project card.
export const board = {
  title: 'On the desk right now',
  sub: 'Pinned to the board: what I am building or running at the moment, with its real status.',
  pins: [
    { slug: 'artilect-studio-website', label: 'Studio site · Artilect', tag: 'IN BUILD' },
    { slug: 'artilect-client-approvals', label: 'Approvals portal', tag: 'IN BUILD' },
    { slug: 'artilect-rendering-with-input-gates', label: 'Render gates', tag: 'IN BUILD' },
    { slug: 'green-soul-voice-and-support-agents', label: 'Voice + chat agents', tag: 'PILOT' },
    { slug: 'rohit-khatri-ai-content-production', label: 'Content pipeline', tag: 'IN USE' },
    { slug: 'green-soul-support-operation', label: 'Ticket-to-order flow', tag: 'LIVE' },
  ],
};

// Services, in the owner's order (BRIEF D2). No prices: every card is scoped before priced.
export const services = [
  {
    slug: 'ai-content-production', name: 'AI content for founders', status: 'In use, partly manual',
    promise: 'Run your content end to end on one repeatable pipeline, from research to finished posts and video.',
    who: 'For founders and creators with a voice and no time to produce.',
    flow: ['Research', 'Script', 'Voice and avatar', 'Edit', 'Thumbnail', 'Your review', 'You publish'],
    experience: "My working example runs one channel today and is labelled 'in use, partly manual'. It is not a fully automatic system, and I will not sell it as one.",
    safeguards: ['Nothing is published without your approval.', "Voice and avatar likeness are used only with the person's consent.", 'I point out where a platform asks for AI-generated content to be labelled. The labelling decision stays with you.'],
    proof: ['rohit-khatri-ai-content-production'],
  },
  {
    slug: 'website-and-shopify-development', name: 'Websites and Shopify', status: '1 live, others in build or prototype',
    promise: 'Build a maintainable storefront or service site around its buying journey.',
    who: 'For brands and service firms with a rebuild or a launch.',
    flow: ['Page map and buying journey', 'Design system and sections', 'Templates: collection, product, cart', 'Content and motion', 'Phone and desktop checks', 'Launch and handover'],
    experience: 'One store is live. A studio site is in build and not launched yet. Three more builds are prototypes or concepts, and each is labelled that way.',
    safeguards: ['Your live store is not changed until you approve the launch.', 'I work through a staff or collaborator account, never your owner login.', 'You keep ownership of the theme, the code and every account.'],
    proof: ['aipreneurs-school-shopify-store', 'artilect-studio-website', 'opus-edge-brand-to-store-theme', 'shopify-theme-rebuild', 'urbanfiling-services-website'],
  },
  {
    slug: 'ai-voice-and-support-agents', name: 'WhatsApp, Instagram and voice agents', status: 'Pilot, partly live',
    promise: 'Answer repeat questions by voice and chat, and hand off to your team when a person is needed.',
    who: 'For stores and service teams with the same support questions every day.',
    flow: ['Customer calls or messages', 'Agent answers from approved information', 'Can it finish?', 'Helpdesk ticket with the conversation', 'Human agent'],
    experience: 'My working example is at Green Soul: the voice agent is in pilot and the shopping assistant is partly live. A pilot is not a finished rollout, and I label it that way.',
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
    experience: 'Two examples are live: attribution checked against orders at Green Soul, and Amazon ads recommendations where a person approves every action.',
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
  says: ['I would rather show you a working system than describe one.', 'Everything on this site carries its real status.', 'It is not a fully automatic system, and I will not sell it as one.'],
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
    projects: ['aipreneurs-school-shopify-store', 'artilect-studio-website', 'artilect-client-approvals', 'artilect-rendering-with-input-gates', 'rohit-khatri-ai-content-production', 'claude-to-cad-bridge', 'opus-edge-brand-to-store-theme'],
  },
  {
    when: 'June 2024 to now', what: 'Green Soul', detail: 'Three areas of work: servicing and conversational AI · automation and operations · growth, data and reporting to the founders.',
    projects: ['green-soul-support-operation', 'green-soul-attribution-checks', 'green-soul-voice-and-support-agents', 'green-soul-website-revamp'],
  },
  { when: '2020 to 2023', what: "Bachelor's in Computer Science", detail: 'Degree. [institution name pending owner approval]', projects: [] },
];

// Creative lab. Every picture is an illustration of the idea, never a sample of the piece itself.
export const lab = {
  title: 'Lab',
  sub: 'Things I made because I wanted to. Each picture is an illustration of the idea, not a sample of the piece itself.',
  items: [
    { id: 'micro-films', title: 'AI micro-films', caption: 'Short films made end to end with AI tools.', stamp: 'SPEC WORK', proves: 'Storyboard to finished cut', img: '/img/lab/micro-films.jpg' },
    { id: 'product-ad', title: 'A product ad', caption: 'A product ad produced entirely with AI tools.', stamp: 'SPEC WORK', proves: 'Concept, shots, edit', img: '/img/lab/product-ad.jpg' },
    { id: 'carousel-engine', title: 'The carousel engine', caption: 'One prompt in, a branded carousel out. Part of the content pipeline.', stamp: 'LIVE', proves: 'Prompt to branded slides', img: '/img/lab/carousel-engine.jpg', project: 'rohit-khatri-ai-content-production' },
    { id: 'document-engine', title: 'The document engine', caption: 'Long documents drafted and formatted from a short brief.', stamp: 'LIVE', proves: 'Brief to formatted pages', img: '/img/lab/document-engine.jpg' },
    { id: 'linkedin-pipeline', title: 'Work-to-LinkedIn pipeline', caption: "Finds the week's real wins and drafts posts from them. Nothing goes out unapproved.", stamp: 'PROTOTYPE', proves: 'Draft, approve, then post', img: '/img/lab/linkedin-pipeline.jpg' },
    { id: 'cad-bridge', title: 'The CAD bridge', caption: 'An AI writes a real DXF drawing and CAD software opens it.', stamp: 'PROTOTYPE', proves: 'Prompt to a real drawing file', img: '/img/lab/cad-bridge.jpg', project: 'claude-to-cad-bridge' },
  ],
};

// The wall frames: real captures are captioned as captures, illustrations as illustrations.
export const gallery = [
  { id: 'aipreneurs', src: '/img/work/aipreneurs-home-full.jpg', title: 'AiPreneurs School store', caption: 'Capture of the live store, theaipreneurs.school', kind: 'capture', project: 'aipreneurs-school-shopify-store', tall: true },
  { id: 'opus', src: '/img/work/opus-edge-home-full.jpg', title: 'Opus Edge preview store', caption: 'Capture of the preview store. Photos are stock; products, prices and reviews are samples.', kind: 'capture', project: 'opus-edge-brand-to-store-theme', tall: true },
  { id: 'stop-02', src: '/img/work/stop-02.jpg', title: 'AI content studio', caption: 'Illustration, not a screenshot', kind: 'illustration', project: 'rohit-khatri-ai-content-production' },
  { id: 'stop-03', src: '/img/work/stop-03.jpg', title: 'Voice and support agents', caption: 'Illustration, not a screenshot', kind: 'illustration', project: 'green-soul-voice-and-support-agents' },
  { id: 'stop-04', src: '/img/work/stop-04.jpg', title: 'Operations and workflow automation', caption: 'Illustration, not a screenshot', kind: 'illustration', project: 'green-soul-support-operation' },
  { id: 'stop-05', src: '/img/work/stop-05.jpg', title: 'AI prototypes and applied tools', caption: 'Illustration, not a screenshot', kind: 'illustration', project: 'claude-to-cad-bridge' },
];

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
  projects: { name: 'Projects', tint: '#3b82f6' },
  services: { name: 'Services', tint: '#10b981' },
  about: { name: 'About', tint: '#f59e0b' },
  path: { name: 'My path', tint: '#8b5cf6' },
  toolkit: { name: 'Toolkit', tint: '#64748b' },
  mail: { name: 'Mail', tint: '#2563eb' },
};
