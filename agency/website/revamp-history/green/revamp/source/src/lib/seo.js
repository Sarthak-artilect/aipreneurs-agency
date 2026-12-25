// Head tags and JSON-LD, written into each page's HTML at build time by the prerender (vite.config.js).
// DESIGN-DIRECTION §5 "Head and schema". Facts only from source/ via brand.js and content.js:
// Organization + ProfessionalService (address = locality Gurugram + country IN only, no street: missing.md L8),
// on /contact/ a ContactPage whose mainEntity is that Organization (no ContactPoint hours or languages: missing.md L1, L8),
// Service x 5 (no offers, no prices), FAQPage word for word the visible FAQ. No ratings, no reviews, no founder claims.
// The preview stays noindex. Domain is not confirmed (missing.md M7): SITE holds the planned domain
// (IMPLEMENTATION.md §3) and is the one value to change at launch.
import { brand } from './brand.js';
import { hero, pillars, faq, plain } from './content.js';
import { escapeHtml } from './data.js';

export const SITE = 'https://theaipreneurs.com';
const ORG = `${SITE}/#organization`;
const AREAS = [
  { '@type': 'Country', name: 'India' }, { '@type': 'Country', name: 'United Arab Emirates' },
  { '@type': 'Country', name: 'United States' }, { '@type': 'Country', name: 'United Kingdom' },
]; // content/audience.md BRIEF A2

const PAGES = {
  home: {
    path: '/',
    title: 'The AiPreneurs | AI Services Agency for D2C Brands, India', // §5 Head and schema
    description: 'Free 30-minute AI growth audit for D2C brands. We review your store, ads and workflows with you, and you leave with an action plan.',
    ogTitle: hero.title,
    image: '/media/hero-f1-2400.webp', imageW: 2400, imageH: 1340,
    imageAlt: 'Three chevron-shaped glass towers on a rocky headland above the sea, in daylight',
  },
  contact: {
    path: '/contact/',
    title: 'Contact | The AiPreneurs',
    description: 'Book a free 30-minute AI growth audit with The AiPreneurs. WhatsApp or call +91 96677 52043, or email tech@theaipreneurs.com. Gurugram, India.',
    ogTitle: 'Contact us',
    image: '/media/hero-f3-2400.webp', imageW: 2400, imageH: 1340,
    imageAlt: 'Three chevron-shaped glass towers on a rocky headland under an emerald dusk sky',
  },
};

function graph(page) {
  const p = PAGES[page];
  const org = {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG,
    name: brand.name,
    legalName: brand.legalName,
    url: `${SITE}/`,
    logo: `${SITE}/img/logo-mark-green.svg`,
    image: `${SITE}${PAGES.home.image}`,
    description: 'AI services agency for D2C brands, based in Gurugram, India.',
    email: brand.contact.email,
    telephone: brand.contact.phone.replace(/\s/g, ''),
    address: { '@type': 'PostalAddress', addressLocality: 'Gurugram', addressCountry: 'IN' },
    areaServed: AREAS,
    knowsAbout: pillars.map((x) => x.word),
  };
  const nodes = [
    org,
    { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: brand.name, publisher: { '@id': ORG }, inLanguage: 'en-IN' },
    { '@type': page === 'contact' ? 'ContactPage' : 'WebPage', '@id': `${SITE}${p.path}#webpage`, url: `${SITE}${p.path}`, name: p.title, description: p.description,
      isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': ORG }, inLanguage: 'en-IN',
      ...(page === 'contact' ? { mainEntity: { '@id': ORG }, primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE}${p.image}`, width: p.imageW, height: p.imageH } } : {}) },
  ];
  if (page === 'home') {
    pillars.forEach((x) => nodes.push({
      '@type': 'Service', '@id': `${SITE}/#service-${x.id}`, name: x.word, serviceType: x.services.join(', '),
      description: x.line, provider: { '@id': ORG }, areaServed: AREAS,
    }));
    nodes.push({
      '@type': 'FAQPage', '@id': `${SITE}/#faq`,
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: plain(f.q), acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': nodes };
}

/** Everything that goes in <head> for a page, as an HTML string. */
export function headFor(page) {
  const p = PAGES[page];
  if (!p) return '';
  const e = escapeHtml;
  const json = JSON.stringify(graph(page)).replace(/</g, '\\u003c');
  return [
    `<title>${e(p.title)}</title>`,
    `<meta name="description" content="${e(p.description)}">`,
    `<link rel="canonical" href="${SITE}${p.path}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${e(brand.name)}">`,
    `<meta property="og:locale" content="en_IN">`,
    `<meta property="og:url" content="${SITE}${p.path}">`,
    `<meta property="og:title" content="${e(p.ogTitle)}">`,
    `<meta property="og:description" content="${e(p.description)}">`,
    `<meta property="og:image" content="${SITE}${p.image}">`,
    `<meta property="og:image:width" content="${p.imageW}">`,
    `<meta property="og:image:height" content="${p.imageH}">`,
    `<meta property="og:image:alt" content="${e(p.imageAlt)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${e(p.ogTitle)}">`,
    `<meta name="twitter:description" content="${e(p.description)}">`,
    `<meta name="twitter:image" content="${SITE}${p.image}">`,
    `<script type="application/ld+json">${json}</script>`,
  ].join('\n');
}
