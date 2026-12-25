# The AiPreneurs — Brief

> Status: complete, 2026-10-28. Rows marked ★ are **required**: each must be `have`, or carry a recorded decision, before stage 2. Everything here is a fact source: `dev-brief-analyst` turns it into `source/`. Answer in the owner's own words; the copywriter needs them.
> Existing site: none (new site). Drop files into `clients/the-aipreneurs/intake/`, then run `node engine/tools/intake.js the-aipreneurs`.

**Have?** legend: `have` (answer or file below) · `placeholder` (ship with a visible `[needs client input]`) · `generate` (we create it and mark it provisional) · `later` (owner sends it before go-live) · `need` (not discussed yet)

## A. Business and offer

| # | ★ | Need | Why it matters | Have? | Answer / file |
|---|---|---|---|---|---|
| A1 | ★ | What the business sells, in one line (products / services / both) | page types, funnel | have | An agency (sister of The AiPreneurs School) that sells services to D2C brands: store/website development, performance marketing, workflow automation and manpower reduction, WhatsApp/email/chatbot/AI-call agents, AI content production, app development, video ads, custom workflow builds. See intake/docs/owner-brief-2026-10-28.md |
| A2 | ★ | Category and market (city, country, online only) | research category, benchmarks, locale, currency | have | India + global: Indian D2C brands first, open to international (UAE/US/UK) clients. English copy. |
| A3 | ★ | The offer list: name, price (or "from" / "on request"), one-line description, image file names. Use `intake/products.csv` for more than about 8 items | cards, item pages, pricing | have | Services = 5 pillars from research/service-fit.md (Automate · Converse · Build · Grow · Create), owner: "keep the services for now". Price on request. |
| A4 | | Hero offer: the one thing most visitors should buy or book first, and why | hero, primary CTA | have | Free AI growth audit (owner pick 2026-10-28): the free 30-min call reviews their store, ads and workflows; they leave with an action plan. |
| A5 | | Price tier against competitors (budget / mid / premium / luxury) | design tier, reference tier | have | Premium (tone: bold, technical, premium/calm) |
| A6 | | Bundles, plans, packages, minimum order | pricing section | need | |
| A7 | ★ | Policies the ask depends on: shipping, returns, refunds, cancellation, booking, warranty, delivery times (verbatim, or the file) | trust next to the CTA; the fact-checker needs the exact words | have | Booking: free 30-minute call; visitor leaves with an action plan of what to fix/automate first. No other policies apply to a book-a-call page. Cancellation/reschedule wording [needs client input]. |
| A8 | | Platform for the final site (Shopify / static on Vercel / Webflow / WordPress / Next) and payment or booking tools | `IMPLEMENTATION.md` | need | |

## B. Audience

| # | ★ | Need | Why it matters | Have? | Answer / file |
|---|---|---|---|---|---|
| B1 | ★ | Who buys (age, city, situation), in the owner's words | voice, imagery, framing | have | "Can be all, whoever needs the services": early D2C (₹0–5 Cr/yr), growing D2C (₹5–50 Cr), service businesses (clinics, studios, agencies, consultants), global brands wanting an India-based team. |
| B2 | ★ | Where they come from (Instagram / ads / Google / referrals / WhatsApp / events) and on which device | landing pages, above-the-fold spec | have | Instagram / LinkedIn (organic) and paid ads (Meta/Google). Mostly phones. |
| B3 | ★ | What they already believe or doubt before they arrive (top 3 objections) | objections → proof map | have | Top objection: "Will AI really work for our business?" (owner pick). Others to answer anyway: new agency / proof, breadth of services. |
| B4 | | What they compare you with (competitors, alternatives, doing nothing) | positioning | have | Owner asked for market research to decide which portfolio services fit best (research/service-fit.md). |
| B5 | | Three real customer sentences (DMs, reviews, calls), verbatim with source | proof, copy | need | |

## C. Goal and conversion

| # | ★ | Need | Why it matters | Have? | Answer / file |
|---|---|---|---|---|---|
| C1 | ★ | Primary action: buy / lead form / book / WhatsApp / call / download / subscribe | every page's job | have | Book a free call (owner decision 2026-10-28) |
| C2 | | Secondary action | fallback path | have | WhatsApp chat (+91 96677 52043) — also the stand-in for "Book a free call" until the calendar link arrives. |
| C3 | ★ | What happens after the action (who replies, how fast, on which channel) | success state, trust | placeholder | Booking confirmation via email automation, to be set up later by the owner. Reply time [needs client input]. |
| C4 | | KPI and current numbers if any (visits, enquiries, orders per month) | `MEASUREMENT.md` targets | need | |
| C5 | | Analytics in place (GA4 id, Meta pixel, Search Console) or none | `MEASUREMENT.md` | need | |
| C6 | | Lead magnet or first-order offer, if any | CTA ladder | have | Free 30-min call with an action plan |

## D. Voice and story

| # | ★ | Need | Why it matters | Have? | Answer / file |
|---|---|---|---|---|---|
| D1 | ★ | Founder or brand story in the owner's words (5–10 lines) | about section, the hinge | have | "We want to help brands which are early stage and want to grow, and with AI services we can help them, considering we are a team of professionals: Rohit is from Microsoft, and a team from a ₹200 Cr+ D2C brand like me." (owner, 2026-10-28; see intake/docs/owner-brief) |
| D2 | ★ | Three lines you would say; three you would never say | voice guide | have | No hype, no guarantees: never promise ROAS/revenue numbers, no fake urgency, never "guaranteed". (Owner pick.) Lines we would say [needs client input]. |
| D3 | | Tone words, pick 3: warm · direct · playful · premium · technical · calm · bold · witty · caring | type and copy | have | Bold · technical · premium/calm |
| D4 | | Existing copy that must stay (tagline, slogans, product names) | facts | have | Brand name "The AiPreneurs"; parent tagline lines belong to the school and are NOT reused (owner: "completely different thing") |
| D5 | | Languages (English / Hindi / Hinglish / other) | copy, locale | need | |

## E. Brand assets

| # | ★ | Need | Why it matters | Have? | Answer / file |
|---|---|---|---|---|---|
| E1 | ★ | Logo files (SVG, or PNG on transparent), or the decision `generate` a typographic wordmark | header, favicon | have | TAPS kit: intake/brand/logo-primary-horizontal-*.svg (»» AiPreneurs one-line wordmark, no "School") + logo-icon-*.svg |
| E2 | | Colours and fonts (brand kit), or "none, propose" | tokens | have | TAPS kit: #007049 green, #B7E2C7 mint, black, white + ONE agency accent (stage 5). Fonts = the ones the live school site uses: Clash Display (display) + Schibsted Grotesk (body, free OFL) — woff2 in intake/brand/fonts. Neue Haas trial files NOT used. |
| E3 | ★ | Hero imagery: product, people or place photos, or the decision: shoot / generate / placeholders | the hero and the cards | generate | Generate all imagery, provisional: futuristic, animated, in the spirit of library/references (motion-dev, v0, motionsites) and international agency research; TAPS kit colours + own accent. |
| E4 | | Video (own footage only) | hero loop | need | |
| E5 | | Instagram handle and other socials | footer, proof | need | |
| E6 | | Sites you love and hate (3 each, with why) | research, direction | need | |

## F. Proof

| # | ★ | Need | Why it matters | Have? | Answer / file |
|---|---|---|---|---|---|
| F1 | | Reviews or testimonials with name and source (screenshots in `intake/proof/`) | proof near the ask | later | Proofs later (owner). Proof slots are visible placeholders. |
| F2 | | Numbers that are true and checkable (customers served, years, cities, rating with its platform) | proof bands | have | Team credentials only: Rohit Khatri, Senior PM at Microsoft (Xbox); team from a ₹200 Cr+ D2C brand (unnamed). No client numbers. |
| F3 | | Press, awards, certifications, clients (with evidence files) | trust strip | have | Proof = Sarthak's portfolio projects, LIVE ones only (owner decision). Source: intake/docs/portfolio-projects.ts.txt |
| F4 | | Guarantees you really offer | risk reversal | need | |

## G. Pages and constraints

| # | ★ | Need | Why it matters | Have? | Answer / file |
|---|---|---|---|---|---|
| G1 | ★ | Pages needed now vs later (home, about, products or services, single item, pricing, contact, FAQ, blog, legal) | sitemap, `client.json` | have | One single landing page (owner decision) |
| G2 | ★ | Contact paths: phone, WhatsApp number, email, address, hours (exact) | contact, footer, CTAs | have | WhatsApp/phone +91 96677 52043 · email tech@theaipreneurs.com · booking link [needs client input] (owner will share) · location Gurugram, India |
| G3 | | Integrations: payments, booking, CRM, WhatsApp API, newsletter | `IMPLEMENTATION.md` | need | |
| G4 | | Deadline, budget band, domain and hosting status | `HANDOFF.md`, launch | need | |
| G5 | | Legal: company name and tax id for the footer; privacy and terms text, or `generate` provisional ones | legal pages | need | |
| G6 | | Accessibility or compliance requirements | rubric | need | |

## Decisions recorded

| Date | Row | Decision | By |
|---|---|---|---|
| 2026-10-28 | slug | the-aipreneurs | Sarthak |
| 2026-10-28 | E2 | Same TAPS kit + own accent colour | Sarthak |
| 2026-10-28 | C1 | Book a free call | Sarthak |
| 2026-10-28 | F3 | Portfolio projects as proof, live ones only | Sarthak |
| 2026-10-28 | G1 | Single page | Sarthak |
| 2026-10-28 | A3 | Price on request for all services | Sarthak |
| 2026-10-28 | E3 | Generate all imagery (futuristic, animated) | Sarthak |
| 2026-10-28 | A3 | Candidate services = owner list + portfolio (analytics & attribution, AI tools for teams, fractional product & tech, support ops) + SEO/AI-search + Email/SMS (Klaviyo); final set chosen by market research | Sarthak |
| 2026-10-28 | G1 | Plus SEO/AEO/GEO pages (service × city, levels) NOT linked from the main nav; hosting chosen for traffic + conversion; add an SEO/AEO/GEO workflow to the engine | Sarthak |
| 2026-10-28 | F1 | Proofs later; services kept as researched | Sarthak |
| 2026-10-28 | A4 | Hero offer = Free AI growth audit (30-min call → action plan) | Sarthak |
| 2026-10-28 | E2 | Fonts = school site fonts (Clash Display + Schibsted Grotesk) | Sarthak |
| 2026-10-28 | copy | Say "take manual work off your team", never "manpower reduction" | Sarthak |
| 2026-10-28 | C1 | Book-a-call button opens WhatsApp (prefilled) until the calendar link exists | Sarthak |
| 2026-10-28 | concept | Concept B "Three Lanes" (owner overrode the A recommendation) | Sarthak |
| 2026-10-28 | accent | Marigold #FFB224 | Sarthak |
| 2026-10-28 | hero | Headline: "Find out where AI fits your brand." | Sarthak |
| 2026-10-28 | gate | Direction + copy APPROVED; build via cloud Run B | Sarthak |
| 2026-10-28 | C37 | Lane checks confirmed: Store (product pages, checkout) · Ads (ad creative, tracking) · Workflows (order follow-up, support replies) | Sarthak |
| 2026-10-28 | DD decision 2 | "Add to your plan" taps = yes (picks go into the WhatsApp prefill) | Sarthak |
| 2026-10-28 | S2 | Human node / who joins the call = Rohit Khatri. Photo [needs client input]; monogram ring until then, never generated | Sarthak |
| 2026-10-28 | A8 | Host = Cloudflare Pages (static; Astro for SEO pages later). Overrides the Vercel default in IMPLEMENTATION.md | Sarthak |
| 2026-10-28 | round 2 | First priority: make it futuristic (generated stills + glow loop, kit glow behind the lanes) | Sarthak |
| 2026-10-31 | direction | Owner dropped the built site (concept B Three Lanes, round 2): "something which I do not like at all". Kept in git history. New references from the owner decide the next direction | Sarthak |
| 2026-10-28 | C3 | Email automation for booking confirmation, set up later | Sarthak |

## Open questions for the owner

(Mirrored into `source/missing.md` by `intake.js` and the analyst.)
