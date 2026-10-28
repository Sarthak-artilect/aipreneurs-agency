# The AiPreneurs — Brief

> Status: draft, 2026-10-28. Rows marked ★ are **required**: each must be `have`, or carry a recorded decision, before stage 2. Everything here is a fact source: `dev-brief-analyst` turns it into `source/`. Answer in the owner's own words; the copywriter needs them.
> Existing site: none (new site). Drop files into `clients/the-aipreneurs/intake/`, then run `node engine/tools/intake.js the-aipreneurs`.

**Have?** legend: `have` (answer or file below) · `placeholder` (ship with a visible `[needs client input]`) · `generate` (we create it and mark it provisional) · `later` (owner sends it before go-live) · `need` (not discussed yet)

## A. Business and offer

| # | ★ | Need | Why it matters | Have? | Answer / file |
|---|---|---|---|---|---|
| A1 | ★ | What the business sells, in one line (products / services / both) | page types, funnel | need | |
| A2 | ★ | Category and market (city, country, online only) | research category, benchmarks, locale, currency | need | |
| A3 | ★ | The offer list: name, price (or "from" / "on request"), one-line description, image file names. Use `intake/products.csv` for more than about 8 items | cards, item pages, pricing | need | |
| A4 | | Hero offer: the one thing most visitors should buy or book first, and why | hero, primary CTA | need | |
| A5 | | Price tier against competitors (budget / mid / premium / luxury) | design tier, reference tier | need | |
| A6 | | Bundles, plans, packages, minimum order | pricing section | need | |
| A7 | ★ | Policies the ask depends on: shipping, returns, refunds, cancellation, booking, warranty, delivery times (verbatim, or the file) | trust next to the CTA; the fact-checker needs the exact words | need | |
| A8 | | Platform for the final site (Shopify / static on Vercel / Webflow / WordPress / Next) and payment or booking tools | `IMPLEMENTATION.md` | need | |

## B. Audience

| # | ★ | Need | Why it matters | Have? | Answer / file |
|---|---|---|---|---|---|
| B1 | ★ | Who buys (age, city, situation), in the owner's words | voice, imagery, framing | need | |
| B2 | ★ | Where they come from (Instagram / ads / Google / referrals / WhatsApp / events) and on which device | landing pages, above-the-fold spec | need | |
| B3 | ★ | What they already believe or doubt before they arrive (top 3 objections) | objections → proof map | need | |
| B4 | | What they compare you with (competitors, alternatives, doing nothing) | positioning | need | |
| B5 | | Three real customer sentences (DMs, reviews, calls), verbatim with source | proof, copy | need | |

## C. Goal and conversion

| # | ★ | Need | Why it matters | Have? | Answer / file |
|---|---|---|---|---|---|
| C1 | ★ | Primary action: buy / lead form / book / WhatsApp / call / download / subscribe | every page's job | need | |
| C2 | | Secondary action | fallback path | need | |
| C3 | ★ | What happens after the action (who replies, how fast, on which channel) | success state, trust | need | |
| C4 | | KPI and current numbers if any (visits, enquiries, orders per month) | `MEASUREMENT.md` targets | need | |
| C5 | | Analytics in place (GA4 id, Meta pixel, Search Console) or none | `MEASUREMENT.md` | need | |
| C6 | | Lead magnet or first-order offer, if any | CTA ladder | need | |

## D. Voice and story

| # | ★ | Need | Why it matters | Have? | Answer / file |
|---|---|---|---|---|---|
| D1 | ★ | Founder or brand story in the owner's words (5–10 lines) | about section, the hinge | need | |
| D2 | ★ | Three lines you would say; three you would never say | voice guide | need | |
| D3 | | Tone words, pick 3: warm · direct · playful · premium · technical · calm · bold · witty · caring | type and copy | need | |
| D4 | | Existing copy that must stay (tagline, slogans, product names) | facts | need | |
| D5 | | Languages (English / Hindi / Hinglish / other) | copy, locale | need | |

## E. Brand assets

| # | ★ | Need | Why it matters | Have? | Answer / file |
|---|---|---|---|---|---|
| E1 | ★ | Logo files (SVG, or PNG on transparent), or the decision `generate` a typographic wordmark | header, favicon | need | |
| E2 | | Colours and fonts (brand kit), or "none, propose" | tokens | need | |
| E3 | ★ | Hero imagery: product, people or place photos, or the decision: shoot / generate / placeholders | the hero and the cards | need | |
| E4 | | Video (own footage only) | hero loop | need | |
| E5 | | Instagram handle and other socials | footer, proof | need | |
| E6 | | Sites you love and hate (3 each, with why) | research, direction | need | |

## F. Proof

| # | ★ | Need | Why it matters | Have? | Answer / file |
|---|---|---|---|---|---|
| F1 | | Reviews or testimonials with name and source (screenshots in `intake/proof/`) | proof near the ask | need | |
| F2 | | Numbers that are true and checkable (customers served, years, cities, rating with its platform) | proof bands | need | |
| F3 | | Press, awards, certifications, clients (with evidence files) | trust strip | need | |
| F4 | | Guarantees you really offer | risk reversal | need | |

## G. Pages and constraints

| # | ★ | Need | Why it matters | Have? | Answer / file |
|---|---|---|---|---|---|
| G1 | ★ | Pages needed now vs later (home, about, products or services, single item, pricing, contact, FAQ, blog, legal) | sitemap, `client.json` | need | |
| G2 | ★ | Contact paths: phone, WhatsApp number, email, address, hours (exact) | contact, footer, CTAs | need | |
| G3 | | Integrations: payments, booking, CRM, WhatsApp API, newsletter | `IMPLEMENTATION.md` | need | |
| G4 | | Deadline, budget band, domain and hosting status | `HANDOFF.md`, launch | need | |
| G5 | | Legal: company name and tax id for the footer; privacy and terms text, or `generate` provisional ones | legal pages | need | |
| G6 | | Accessibility or compliance requirements | rubric | need | |

## Decisions recorded

| Date | Row | Decision | By |
|---|---|---|---|

## Open questions for the owner

(Mirrored into `source/missing.md` by `intake.js` and the analyst.)
