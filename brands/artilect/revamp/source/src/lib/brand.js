// Every string on the page, verbatim, with its source in a comment. Copy changes go through DESIGN-DIRECTION §5 first.
import { live } from './data.js';

export const brand = {
  name: 'Artilect Designs',
  logoDark: { src: 'brand/artilect-logo-dark.svg', width: 666, height: 78 },
  logoWhite: { src: 'brand/artilect-logo-white.svg', width: 666, height: 78 },
  contact: { // site/src/lib/site.ts
    phone: '+971 58 560 9718', phoneHref: 'tel:+971585609718',
    email: 'info@artilect.ai', emailHref: 'mailto:info@artilect.ai',
    location: 'Dubai, United Arab Emirates',
  },
  cta: { label: 'Start a Project', href: live('/contact') }, // SITE.cta
  nav: [ // SITE.nav
    { label: 'About Us', href: live('/about') },
    { label: 'Interior Design', href: live('/interior-design') },
    { label: 'Project Management', href: live('/design-pm') },
    { label: 'Sustainability', href: live('/sustainability') },
    { label: 'Work', href: live('/work') },
    { label: 'Press', href: live('/press') },
  ],
  footerStudio: [ // SITE.nav + SITE.more
    { label: 'About Us', href: live('/about') }, { label: 'Work', href: live('/work') }, { label: 'Press', href: live('/press') },
    { label: 'Our Process', href: live('/work-process') }, { label: 'Industries', href: live('/industries') }, { label: 'FAQ', href: live('/faq') },
  ],
  privacy: { label: 'Privacy', href: live('/privacy') }, // SITE.more
  footerLine: 'Interior Design · Project Management · Sustainability', // content/home.md, footer
};

export const hero = {
  h1: 'Spaces that elevate experience, inspire people, and drive success.', // content/home.md
  // v6 §1: the plate carries the real logo (lib/logo.js, from public/img/brand/artilect-logo-dark.svg), not set type
  chip: { playing: 'Film playing · sound off', paused: 'Play film' }, // new UI string (§5.2)
};

/** The three services (§5 4–6). ground: the block's ground. name: SITE.nav. line: content/home.md one-liners. */
export const services = [
  { key: 'id', ground: 'cream', id: 'interior-design', name: 'Interior Design', lines: ['Interior', 'Design'], href: live('/interior-design'),
    line: 'Spaces that elevate experience' }, // content/home.md
  { key: 'pm', ground: 'sand', id: 'design-pm', name: 'Project Management', lines: ['Project', 'Management'], href: live('/design-pm'),
    line: 'Design intent, delivered on site' }, // content/home.md
  { key: 'sus', ground: 'cream', id: 'sustainability', name: 'Sustainability', lines: ['Sustainability'], href: live('/sustainability'),
    line: 'Built in from the first decision' }, // content/home.md
];

/** Service blocks (§5 4–6): text, value, CTA and the media with its caption. */
export const worlds = {
  id: {
    text: 'Theme-based interiors that bring brands to life — from the first brief and mood boards to 3D walkthroughs and a full detail drawing pack.', // content/home.md, v2 passed
    value: 'Five steps from brief to aftercare. Concept in 5–7 days.', // process.ts, v2 passed
    cta: 'Explore Interior Design',
    media: { kind: 'line', file: 'v5/key-02', w: 1920, h: 1439, caption: 'Key, Saadiyat Island · Drawing → Render', // home.ts SERVICES[0] caption family; "Elevation" unconfirmed (Q12)
      alt: 'Key, Saadiyat Island — a long wood-toned table built around a tree, terracotta-coloured chairs and a banquette under arched mirrors (render)',
      drawing: { file: 'v5/drawing-key-lines', w: 1920, h: 994, // linework from Assets/24-10-25/section/right.jpg (scripts/v5-drawing.mjs)
        alt: 'Key, Saadiyat Island — the café drawn in line: arched windows, a tree, stools and the counter (drawing)' } },
  },
  pm: {
    text: "Design-led, not construction management. We bridge the gap between approved drawings and built reality, with a designer's eye on every site decision.", // v2 passed
    value: 'Non-Conformance Reports within 24 hours. 1–2 site visits a week. Snag sign-off through to handover.', // content/design-pm.md, v2 passed
    cta: 'Explore Project Management',
    /* v6 §3 Site walk: a built photo, a site-inspection markup layer drawn over it, resolving to the clean handover photo.
       PROCESS ILLUSTRATION ONLY: the source never says Artilect project-managed this site (audit/fact-questions.md Q-v6-1).
       Pin labels are verbatim from content/design-pm.md (process steps 02, 03, 05 and the "1–2× Site visits / week" stat). */
    media: { kind: 'walk', file: 'v6/chicago-02', w: 1600, h: 1194, caption: 'Joe & The Juice, Streeterville, Chicago · Built', // media/completed/chicago-02.jpg; projects.json location
      alt: 'Joe & The Juice, Streeterville, Chicago — a fluted timber counter end and a long dark-timber service counter under paper lantern pendants and a black slatted ceiling',
      stage: { walk: 'Site Inspection', done: 'Snag & Handover' }, // content/design-pm.md process steps 03 and 05
      pins: [ // phone: true → one of the three pins kept at 390 px
        { label: 'Submittal Review', phone: true },                        // design-pm.md process 02
        { label: 'Site Inspection · 1–2× Site visits / week', phone: true }, // process 03 + stat "1–2× Site visits / week"
        { label: 'NCRs within 24h', phone: true },                         // process 03: "Weekly visits; NCRs within 24h; live snag register."
        { label: 'Live snag register' },                                   // process 03, same line
        { label: 'Snag sign-off' },                                        // process 05: "Final walkthrough, snag sign-off, and as-built handover pack."
      ] },
  },
  sus: {
    text: 'LEED ID+C advisory that starts at the first design conversation — materials, MEP, and certification strategy, not a checklist at handover.', // content/home.md, v2 passed
    value: 'Led by Girish Mishra, LEED AP ID+C. Enter late and the credits worth having are already out of reach.', // content/sustainability.md, v2 passed
    cta: 'Explore Sustainability',
    /* v6 §4 The Green Thread (owner fix, 2026-11-10): one project per frame, never the same project twice. Frame 1 is the
       Saars Green film; frames 2–7 are six other projects that appear nowhere else on the page (not Key, Streeterville or the
       five work plates). Caption = client + location from site/src/data/projects.json; "Built" only for a media/completed/
       file, "Render" only for a media/renders/ file. NO LEED, certification or sustainability claim about any of them:
       the thread names Artilect's disciplines, the frames are simply rooms (audit/fact-questions.md Q-v6-2). */
    media: { kind: 'thread',
      title: 'The Green Thread — seven disciplines, one system', // content/sustainability.md
      disciplines: ['Sustainability Strategy', 'LEED ID+C Feasibility', 'Design-Stage Advisory', 'Material & Finish Review', // content/sustainability.md, (01)–(07)
        'Contractor Coordination', 'Documentation & Certification', 'Brand-Rollout Framework'],
      film: { file: 'loop-saars-10', caption: 'Saars Green · Walkthrough · Concept', label: 'Saars Green walkthrough film', // content/home.md film label
        alt: 'Saars Green, from the walkthrough film — lounge seating and planting under ring pendants beside full-height glazing' },
      frames: [
        { file: 'v6/gt-kimbo', w: 1600, h: 900, caption: 'Kimbo Café, Al Zahia Mall, Sharjah, UAE', // projects/kimbo-cafe-al-zahia/hero.jpg
          alt: 'Kimbo Café, Al Zahia Mall — a green living wall and hexagonal timber pendant clusters over round tables and green velvet seating' },
        { file: 'v6/gt-manchester', w: 1600, h: 1200, caption: 'Joe & The Juice, Manchester, UK · Built', // completed/manchester-01.jpg
          alt: 'Joe & The Juice, Manchester — a cream sofa, timber armchairs and a broad-leaf plant at a daylit street window' },
        { file: 'v6/gt-pret', w: 1600, h: 901, caption: 'Pret A Manger, Al Jabriya, Kuwait', // projects/pret-a-manger-al-jabriya/04.jpg
          alt: 'Pret A Manger, Al Jabriya — a daylit double-height café with trees, timber armchairs and a glazed roof' },
        { file: 'v6/gt-riyadh-park', w: 1600, h: 1200, caption: 'Joe & The Juice, Riyadh Park Mall, Riyadh, KSA · Render', // renders/riyadh-park-interior.jpg
          alt: 'Joe & The Juice, Riyadh Park Mall — timber shelving, plants and rows of tables along full-height windows under paper pendants (render)' },
        { file: 'v6/gt-360-mall', w: 1600, h: 1070, caption: 'Joe & The Juice, 360 Mall, Kuwait', // projects/joe-the-juice-360-mall-kuwait/04.jpg
          alt: 'Joe & The Juice, 360 Mall — timber armchairs and a slatted bench around a planter on a pale stone floor, under a pink-lit wall' },
        { file: 'v6/gt-manhattan', w: 1600, h: 900, caption: 'Joe & The Juice, 322 7th Avenue, New York, USA', // projects/joe-the-juice-manhattan/hero.jpg
          alt: 'Joe & The Juice, 322 7th Avenue — a leather banquette and timber chairs beside tall street windows under paper lantern pendants' },
      ] },
  },
};

export const philosophy = { // content/home.md, Studio Philosophy
  text: 'Architecture should serve the brand and the people in it — every line earns its place, every material tells the truth.',
  em: ['every line', 'every material'], // set in italic (§5.3)
  by: 'Artilect Designs — Studio Philosophy',
};

export const statement = {
  text: 'We design environments where brands come alive and people want to stay — then we make sure they get built exactly as imagined.', // content/home.md
  sub: 'A Dubai interior design studio — for retail, F&B (cafés and speciality restaurants) and corporate offices, across the GCC primarily and the global markets of Europe and the USA.', // home.ts HERO.subtitle, residential removed (§6)
};

export const deliver = {
  title: 'How we deliver', // v2 passed
  leadIn: 'Five steps, from brief to aftercare.', // process.ts
  steps: [ // process.ts: title, duration, summary
    { title: 'Briefing From Client', duration: '1 Day', summary: 'Concept, location, zoning and equipment needs.' },
    { title: 'Concept Development', duration: '5–7 Days', summary: '2–3 mood boards, schematic layout and zoning.' },
    { title: '3D Visual & Video Walk-Thru', duration: '10–15 Days', summary: 'Render pack and walkthrough, final edits to sign-off.' },
    { title: 'Detail Drawing Pack', duration: '10–14 Days', summary: 'Full contractor pack — MEP where required.' },
    { title: 'Aftercare', duration: 'Ongoing', summary: 'Weekly check-ins through build-out to handover.' },
  ],
};

export const projects = {
  title: 'Selected work', // v2 "Selected projects", shortened (A7)
  /* v6 §5 stacking plates: the v5 projects (lead + rail) minus Streeterville, whose counter now carries the PM site walk.
     name = client, place = location, sector = category (site/src/data/projects.json). tag: only where v5 had a label. */
  plates: [
    { name: 'Joe & The Juice', place: 'Al Hamra Mall, Ras Al Khaimah', sector: 'F&B', href: live('/work/joe-the-juice-ras-al-khaimah'), file: 'v6/rak', w: 1600, h: 900, // v5 lead, no label
      alt: 'Joe & The Juice, Al Hamra Mall, Ras Al Khaimah — warm dining room with marble-look tables, framed prints and globe pendants' },
    { name: 'Joe & The Juice', place: 'Pittsburgh International Airport, USA', sector: 'F&B', tag: 'Built', href: live('/work'), file: 'v6/pittsburgh', w: 1600, h: 1074,
      alt: 'Joe & The Juice, Pittsburgh International Airport — a cream curved banquette, timber stools at a long counter and globe pendants under the brand sign' },
    { name: 'SALT', place: 'Seven Malls, Abha, KSA', sector: 'F&B', tag: 'Built', href: live('/work'), file: 'v6/salt-abha', w: 1600, h: 1200,
      alt: "SALT, Seven Malls, Abha — planted terrace with director's chairs against a stone-clad wall and glazed doors" },
    { name: 'SALT', place: 'Makkah, KSA', sector: 'F&B', href: live('/work'), file: 'v6/makkah', w: 1600, h: 900, // v5: no label
      alt: 'SALT, Makkah — terracotta-coloured chairs at a long counter, facing a round window onto the Haram' },
    { name: 'Aggreko', place: 'Jebel Ali, Dubai', sector: 'Corporate', tag: 'Render', href: live('/work'), file: 'v6/aggreko', w: 1600, h: 900, // v5 label "Render"
      alt: 'Aggreko, Jebel Ali — reception with a curved timber desk, white lounge chairs on a round rug and a slatted oval ceiling (render)' },
  ],
  sectors: 'F&B · Hospitality · Retail · Corporate', // home.ts
  capabilities: '3D visualization · BIM modeling · Technical drawings', // home.ts
  close: { label: 'View all projects', href: live('/work') }, // v2
};

export const films = {
  title: 'Project films', // content/home.md
  leadIn: 'Every project gets a 3D video walk-through before the detail drawing pack.', // fix round 1; restates process steps 3–4 (process.ts)
  cards: [ // content/home.md: film names and labels
    { title: 'Gharnata', label: 'Walkthrough · F&B', file: 'card-gharnata-21',
      alt: 'Gharnata, from the walkthrough film — a lounge of upholstered sofas and timber armchairs, with shelving, in front of a wide picture window' },
    { title: 'Café Delice', label: 'Walkthrough · F&B', file: 'card-delice-7',
      alt: 'Café Delice, from the walkthrough film — green velvet banquettes and cream armchairs on a white marble floor with black inserts, under arched windows' },
    { title: 'Marina Mall', label: 'Walkthrough · Retail', file: 'card-marina-21',
      alt: 'Marina Mall, from the walkthrough film — a pale stone counter under menu boards, with shelves of pink packaging and a banquette' },
    { title: 'Saars Green', label: 'Walkthrough · Concept', file: 'card-saars-10',
      alt: 'Saars Green, from the walkthrough film — lounge seating and planting under ring pendants beside full-height glazing' },
  ],
};

export const trust = {
  title: 'Trusted by', // v2
  words: 'In their words', // content/home.md
  clients: [ // home.ts TRUST.clients: show = optical height
    { name: 'Joe & The Juice', src: 'logos/joe-and-the-juice.png', width: 141, height: 128, show: 84 },
    { name: 'Unilever', src: 'logos/unilever.svg', width: 180, height: 39, show: 42 },
    { name: 'Pret A Manger', src: 'logos/pret-a-manger.svg', width: 285, height: 39, show: 32 },
    { name: 'Aggreko', src: 'logos/aggreko.svg', width: 180, height: 50, show: 48 },
    { name: 'SALT', src: 'logos/salt.png', width: 128, height: 128, show: 68 },
    { name: "Dave's Hot Chicken", src: 'logos/daves-hot-chicken.png', width: 128, height: 128, show: 84 },
    { name: 'MUG' },
  ],
  stats: [{ value: '15+', label: 'Years in the industry' }, { value: '10+', label: 'Brand Rollouts' }], // home.ts
  sentence: 'We have delivered more than a hundred projects across the GCC and beyond — from independent cafés to global brand rollouts.', // home.ts
  short: { // testimonials.ts, verbatim
    quote: 'Working with Artilect was a game-changer for our brands. Their creativity, attention to detail, and deep understanding of the F&B industry brought our vision to life. From concept to execution, they delivered beyond expectations. Highly recommend!',
    name: 'Najib Yaacoub', role: 'COO — Lavoya Group',
  },
  long: { // testimonials.ts, verbatim. first + rest are one quote, split at the sentence for the phone
    first: 'We have worked with Artilect on numerous projects for various international F&B brands within our portfolio, providing comprehensive design and MEP services.',
    rest: 'What sets Artilect apart from other design agencies is their seamless communication and deep understanding of our needs, along with their quick delivery across all project milestones. Additionally, their 3D video walk-throughs enable us to evaluate the customer experience in much greater detail compared to traditional 3D renderings. Artilect also offers competitive pricing, making them an appealing and practical choice when tendering for our projects.',
    name: 'Khalid Saffy', role: 'Director — Samhaan Group',
  },
  founder: { // home.ts TRUST.founder
    file: 'v3/girish-880.webp', alt: 'Girish Mishra, Founder & CEO of Artilect Designs', name: 'Girish Mishra', role: 'Founder & CEO · LEED AP ID+C',
    quote: 'Design is not merely about creating spaces, but about crafting immersive brand experiences.',
    link: { label: 'About the studio', href: live('/about') },
  },
};

export const enquiry = { // content/home.md heading; the plate is the h2 (§5.11, A8)
  title: "Let's design what's next",
  plate: ['LET’S DESIGN', 'WHAT’S NEXT'],
};

export const meta = {
  title: 'Artilect Designs — Interior Design, PM & Sustainability, Dubai',
  description: 'A Dubai studio for interior design, design-led project management and LEED ID+C sustainability advisory, for brands across the GCC, Europe and the USA.',
};
