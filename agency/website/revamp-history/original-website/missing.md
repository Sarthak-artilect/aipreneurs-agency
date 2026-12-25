# Missing facts — the-aipreneurs

> dev-brief-analyst, 2026-10-28. Merges intake.js gaps (`intake-gaps.md`) with the analyst pass. Anything here ships as a visible `[needs client input]` or waits for the owner. Never invented.
> Rows intake.js listed as High (B1, D1, D2, G2) are now answered in BRIEF; only their residual gaps remain below.

## High

| # | Row | Gap | Why it blocks | Placeholder now |
|---|---|---|---|---|
| H1 | G2 / C1 | **Booking link** ("link will share later") | The page's only primary action has no destination | CTA → `[needs client input: booking link]`; WhatsApp +91 96677 52043 as interim fallback only if owner agrees (see C2) |
| H2 | A4 | **Hero offer not owner-confirmed.** Research proposes "One workflow, automated — on your real data" + single-workflow pilot (research/service-fit.md §3) | Hero headline, sub and CTA framing depend on it | Use research hero as provisional, flagged |
| H3 | E2 | **Body font licence.** Neue Haas Grotesk files are TRIAL licences, not shippable; the files are also not in `intake/brand/fonts/` (only Clash Display, 6 weights) | Cannot ship trial fonts | Substitute proposed at stage 5, or owner buys licence |
| H4 | F3 / F1 | **Permission to show portfolio work as agency work** (all role lines read "Scoped and built by me.") and permission to **name clients** (Green Soul, AiPreneurs School, Amazon ads) | Decides whether the Work section has anything but placeholders | Proof slots = `[needs client input]` |

## Medium

| # | Row | Gap | Placeholder now |
|---|---|---|---|
| M1 | C2 | Secondary action (WhatsApp chat? email?) | WhatsApp link offered as option only |
| M2 | C3 | Reply time / who replies after booking | `[needs client input]` |
| M3 | A7 | Call cancellation / reschedule wording (verbatim) | `[needs client input]` |
| M4 | D2 | Three lines the owner WOULD say | Copywriter drafts, marked provisional |
| M5 | G5 | Company legal name, tax id (GSTIN), privacy + terms (or `generate` provisional) | `[needs client input]` in footer |
| M6 | A6 | Which packages are real: paid audit / pilot / fixed-scope sprint / retainer (research §5 funnel Call → Audit → Pilot/Sprint → Retainer) | Show only "Free call → plan"; rest flagged |
| M7 | A8 / G4 | Platform + hosting, domain (email is @theaipreneurs.com; site domain not stated; owner question: confirm site domain = theaipreneurs.com, used by the noindex preview in canonical, og:url and JSON-LD), deadline, budget band | IMPLEMENTATION.md open |
| M8 | E5 | Instagram, LinkedIn and other socials (B2 says traffic comes from Instagram/LinkedIn) | Footer socials `[needs client input]` |
| M9 | C5 | Analytics: GA4 id, Meta pixel, Google Ads tag, Search Console (paid Meta/Google traffic per B2) | MEASUREMENT.md placeholders |
| M10 | Proof | No testimonials, reviews, client logos, numbers (F1 later). Converse (#2 pillar) and Create (#5) have **no LIVE proof** at all | Proof slots placeholders |
| M11 | G3 | Booking tool (Calendly / Cal.com / Google), CRM, email automation tool for the confirmation (C3) | — |

## Low

| # | Row | Gap |
|---|---|---|
| L1 | D5 | Languages (English only, or Hindi/Hinglish too) |
| L2 | B5 | Three real customer sentences, verbatim with source |
| L3 | F4 | Guarantees really offered (none assumed; D2 forbids "guaranteed") |
| L4 | C4 | KPI targets / current numbers |
| L5 | E4 | Own video footage (none; imagery is generated, E3) |
| L6 | E6 | Sites loved / hated |
| L7 | G6 | Accessibility / compliance requirements |
| L8 | G2 | Business hours for WhatsApp/phone; street address (only "Gurugram, India" given) |
| L9 | E2 | Agency accent colour (owner decision: propose at stage 5); exact hex of the parent "bright glow-green" if ever needed as flat colour (parent-brand-taps.md) |
| L10 | E1 | Confirm which `logo-secondary-lockup-*` / `logo-vertical-*` files carry "School" (SVG text is outlined; not machine-checkable) so only the »» AiPreneurs wordmark is used |
| L11 | brand | Tagline: none (parent taglines are not reused, D4) |

## Conflicts (quote both)

| # | Between | Side A | Side B | Analyst handling |
|---|---|---|---|---|
| X1 | BRIEF F3 vs F1 / owner | F3: "Proof = Sarthak's portfolio projects, LIVE ones only (owner decision)." | Owner: "we'll be doing the proofs later on"; Decision F1: "Proofs later; services kept as researched" | No project used as proof yet; LIVE ones listed below as candidates |
| X2 | BRIEF E2 vs parent-brand-taps.md | E2: "Neue Haas Grotesk (TAPS files are TRIAL licences, not shippable…)" | parent-brand-taps.md: "Confirmed from designer deliverables (2026-07-15 … `commercial-rights-confirmation.pdf` on file)" | Treat as NOT shippable until the owner shows a licence covering the agency site |
| X3 | Owner vs analyst note (Rohit) | Owner: "rohit is from microsoft — that is the main thing and rest we can play with" | Notes for the analyst: "use only the TAPS-verified line 'Senior PM at Microsoft (Xbox)'" | Restrictive rule wins: exact line only, nothing "played with" |
| X4 | Owner vs research framing | Owner: "workflow automations, manpower reduction" | research/service-fit.md: 'no "replace your team", always show the human-in-the-loop step' | Owner to pick framing (see Q4) |
| X5 | Owner disclosure vs portfolio names | Owner: "marketing assets we won't disclose but to build trust we can mention" (re the ₹200 Cr+ D2C brand) | Portfolio candidates name clients (e.g. "Green Soul") | Do not name any client until owner confirms the names do not disclose the unnamed brand |
| X6 | BRIEF B1 vs D1 | B1: "Can be all, whoever needs the services" | D1: "help brands which are early stage and want to grow" | Hero speaks to early/growing D2C; others served lower down, unless owner says otherwise |
| X7 | Voice: "we" vs "me" | Agency: "we are a team of professionals" (owner) | Portfolio role lines: "Scoped and built by me." | Copy uses "we"; portfolio lines are not copied |

## Candidate proof for the owner's proof pass (LIVE only, from intake/docs/portfolio-projects.ts.txt)

| Pillar | Exact title | Client | Status |
|---|---|---|---|
| Automate | A support operation built around the ticket | Green Soul | LIVE ("Paused once for a warehouse-sync failure; live again.") |
| Build | Shopify store with its own section system | AiPreneurs School (sister brand) | LIVE — https://www.theaipreneurs.school/ |
| Grow | Checking attribution against the underlying orders | Green Soul | LIVE |
| Grow | Amazon ads recommendations with human approval | Amazon ads | LIVE |
| Create? | The carousel engine (lab item) | Rohit Khatri AI pipeline | LIVE stamp, lab item — owner to decide |
| — | The document engine (lab item) | — | LIVE stamp, lab item |

## Info

- Never invented: reviews, ratings, numbers, press, results and client names appear only with a source file or a BRIEF answer.
- Agency benchmark numbers in research/service-fit.md are other agencies' claims; never reused as ours.

## Resolved 2026-10-28 (owner, after analyst pass)
- H2 Hero offer → **Free AI growth audit** (30-min call reviews store, ads, workflows → action plan). Overrides the research's one-workflow pilot as the lead; the pilot stays as the step after the audit.
- H3 Body font → the school site's live fonts: **Clash Display + Schibsted Grotesk** (woff2 in intake/brand/fonts). Neue Haas not used.
- "Manpower reduction" → write **"take manual work off your team"**.
- H1 Booking link → **WhatsApp prefilled link** for now (wa.me/919667752043); swap when the calendar link arrives.

## Added by dev-conversion-strategist, 2026-10-28 (client questions from the proof map)

| # | Priority | Question for the owner | Why (CONVERSION-PLAN ref) | Placeholder now |
|---|---|---|---|---|
| S1 | High | **Sample action plan.** Can we show one redacted or sample plan, plus what it contains (format, how many items, delivered on the call or after, and when)? | Strongest answer to "Will AI really work for our business?" when there are no client results (§4 row 1) | `[needs client input: sample action plan]` |
| S2 | High | **Team photos.** Real photos of Rohit Khatri and Sarthak, with their OK to be shown by name. Who joins the call? | The Team block carries all trust until client proof exists (§3 #7). Generated faces are not allowed. | Initials or monogram tiles, `[needs client input: photo]` |
| S3 | High | **Privacy page.** Provisional text we generate, or yours? (Meta and Google ads point here, and pixels need it.) | Sitemap gap; privacy line under the CTA (§8) | `[needs client input]` footer link |
| S4 | Medium | Approve the prefilled WhatsApp texts (primary and "quick question") | §5 | Draft wording in CONVERSION-PLAN §5 |
| S5 | Medium | May the footer say "Sister agency of The AiPreneurs School"? Yes / No | Separates the agency from the school (§4) | Line omitted |
| S6 | Medium | WhatsApp reply time and hours (e.g. "within 1 working day"). Exact words only. | "What happens next" under every CTA (§6). Same as M2 and L8. | `[needs client input]` |
| S7 | Low | Calls held per week you can handle, and the ad budget band | KPI targets (MEASUREMENT §1) | estimates only |

## Generated media r2 (2026-10-28, owner: "make it futuristic") — all provisional

| Asset | File | Model | Prompt summary | Status |
|---|---|---|---|---|
| G2 Automate | `preview/public/img/chapter-g2-automate.webp` (+ master in `source/assets/generated/`) | Nano Banana Pro (Magnific) | Glass lane of identical blank tiles, mint rails, two side filaments, empty marigold ring at lane end; green glow from below | provisional |
| G3 Converse | `chapter-g3-converse.webp` | Nano Banana Pro | Blank glass message bubbles along one curving light thread, marigold ring node where a person takes over | provisional |
| G4 Build | `chapter-g4-build.webp` | Nano Banana Pro | Glass storefront grid of blank panels on a lane of light, low three-quarter angle, no orange | provisional |
| G5 Grow | `chapter-g5-grow.webp` | Nano Banana Pro | Three green light strands braiding into one rising line, no axes/values | provisional |
| G6 Create | `chapter-g6-create.webp` | Nano Banana Pro | Row of blank glass frames multiplying along a lane, depth of field | provisional |
| G7 OG base | `og-base.webp` (1200×630, no logo/text; wordmark placed in code centre-left) | Nano Banana Pro | Three mint lanes curving into one marigold node over green glow, left side empty | provisional |
| H1 Hero field | `hero-field.webp` 1600×1000, `hero-field-m.webp` 780×975 | Nano Banana Pro | Near-black field, green glow rising from bottom, hair-thin vertical filaments, mostly empty | provisional |
| V1 Glow breath | `preview/public/video/glow-breath.mp4` | Kling 2.5 (image-to-video, start = end frame = H1 field) | §4.11 V1 prompt, locked camera, 5 s (Kling offers 5/10 s, not 6 s) | provisional |

## Added 2026-10-31 (revamp)
| # | Gap | Status |
|---|---|---|
| R1 | Rohit: "three-time founder" is owner-stated 2026-10-31 and on the TAPS verifiable list. "Helps grow brands" has no number behind it; keep it unquantified | usable, no numbers |
| R2 | Rohit's Instagram handle/URL and follower count; TEDx and UNESCO details | [needs client input] |
| R3 | Team names and photos beyond Rohit and Sarthak | [needs client input] |
| R4 | Case studies: which LIVE portfolio projects may be named (H4 still open) | [needs client input] |
| R5 | Rohit photo: `source/assets/owner/rohit.jpg` is 640 px on green; a white-background version needs a high-res original | owner to supply; can be cut out meanwhile, upscale only with Nano Banana Pro |

## Answered 2026-10-31
R2 Rohit's Instagram: https://www.instagram.com/rohitkhatri.ai/ (follower count not supplied, do not state one). R3 team: no names or photos for now, use "Team from a ₹200 Cr+ D2C brand". Demo build: free. H1 calendar link: owner supplies later, WhatsApp until then. M5 legal name and GSTIN: still open.
M5 update: legal name THEAIPRENEURS (owner, 2026-10-31). Suffix such as Pvt Ltd and GSTIN not supplied.

## Pitch build, 2026-10-31 (home fix round 1): open items kept here, not in the DOM
| # | Item | Pitch build now |
|---|---|---|
| P1 | Reply time after the WhatsApp message (M2, S6) | Clause removed from the closing call: "Tap the button and WhatsApp opens with the message ready." |
| P2 | Privacy line under the closing CTA: draft "We use your details only to reply about your call." (COPY-r2 C34, S3) | Not rendered. Owner to sign off the exact words; re-check once ad pixels are added, because pixels would make it untrue |
| P3 | Privacy and terms pages (S3, M5) | Footer shows plain "Privacy" and "Terms" links to /contact/ until the pages exist |
| P4 | Reel as the agency's own spec work (H4) | Label uses the source caption verbatim: "Short films made end to end with AI tools." with the SPEC WORK stamp. Owner to confirm it may be shown as agency work |

## Owner review, 2026-10-31: new open items
| # | Item | Now |
|---|---|---|
| P5 | Microsoft logo behind the Rohit line (owner request). Using it can read as Microsoft endorsing the agency; Rohit's role is true, the logo is the risk. Check Microsoft's trademark rules before launch | Shown in the private preview only. To remove: delete `.statement__ms` |
| P6 | Hero headings for steps 2 and 3: "See it working before you decide." and "Stay three steps ahead." | Draft, owner to approve |
| P7 | "We train them" is new (owner, 2026-10-31). FAQ "Is this The School?" changed from "we don't teach it" to "train your team on it if you want" | Owner to approve the FAQ wording |
| P8 | Work panels are diagrams of how each system runs, not screenshots. Real screenshots of plates 1-3 would be stronger, if the client allows | Diagrams, no numbers |
| P9 | Rohit's line: "Senior PM at Microsoft", Xbox removed everywhere (owner, 2026-10-31) | Done |
| P10 | Reel recut to perfume, a new invented sneaker (1080p, Seedance 2.0) and headphones; drink and skincare shots dropped | Done |
| P11 | New Already running panel: chatbot and AI calling, built to the client requirement (owner, 2026-10-31). Marked "Built for you", not "Live", until a live system exists to point to | Owner to confirm |
| P12 | Stakewise panel uses a real screen with all client data masked (products, campaigns, money). Copy says "AI intelligence" at the owner's request; the project notes also call the engine rule-based | Owner to confirm the wording |
| P13 | Stakewise build pipeline has an open defect (Amazon Agent HANDOFF). The panel uses the UI only | No action here |
| P14 | Build now promises apps, custom products and internal tools to the client's requirement; Automate adds operational work (owner, 2026-10-31). Reel carries no Concept label, by owner request | Done |
| P15 | **Green version only (owner, 2026-11-23): Rohit's Microsoft role is past work.** His own brief (`rohitkhatri-revamp/clients/rohitkhatri/source/founder-context.md`, 2026-11-14): "Microsoft is part of his professional history, not his current employment." Wording now: "Previously Xbox Commerce at Microsoft"; the Microsoft logo is removed from the Today story. P9 still describes the orange version | Done on green; Rohit to confirm (his Instagram bio and the School site still say current) |
| P16 | Green "Who you work with" block (owner, 2026-11-23): "Founder, The AiPreneurs"; path "Startups, one exit · Product leadership, Upscalio · Xbox Commerce, Microsoft"; the quote "I was building long before AI showed up." and three belief lines taken from his site's review build; LinkedIn link | Rohit to confirm the quote and belief lines under his name, "one exit", and his titles at Upscalio and the agency. "12+ years" is not used |
| P17 | Green team roles ("Shopify and web builds", "Automation and AI agents", "Growth and analytics", "AI content and video") are the page's own service groups, not job titles (owner chose roles only, no names) | Owner to supply real roles, or confirm these |
| P18 | Green, owner page audit 2026-11-23: P16's belief lines and P17's role chips are REMOVED (owner: "not going with the flow"). In their place three proofs: "82K+ people follow his daily AI insights on Instagram" (instagram.com/rohitkhatri.ai showed 82.5K followers on 2026-11-23; "daily AI insights" is the owner's wording), "Weekly: FindMeAI, his AI newsletter", "₹200 Cr+ D2C brand our development and automation team already works with" (owner's wording of the team line) | Owner to confirm "weekly": findmeai.io did not resolve on 2026-11-23 and the last send recorded in PM-workspace is 5 Aug 2026. No link to it is shown |
| P19 | Green: role line is now "Founder, The AiPreneurs · 12+ years in technology" (owner 2026-11-23). Rohit's own brief marks "12+ years" as unverified | Rohit to confirm |
| P20 | Green Today story rewritten in the owner's words (2026-11-23): "You've seen the AI hype, and what it can do." / "But your team still isn't using it." / "Talk to us. We train your team, or build the workflows for them." / "Rohit Khatri, previously Microsoft Xbox. With a development and automation team already working with a ₹200 Cr+ D2C brand." Payoff: "Make your team AiPreneurs." | Owner wording; the Rohit line supersedes "previously Xbox Commerce at Microsoft" in that one place |
| P21 | Green School pitch under the payoff (owner asked to "pitch the AiPreneurs School program"): "Our School teaches them AI. Our agency builds it for them." + link to theaipreneurs.school. This is the first place the agency page points at the School (S5 had left the "sister" line out) | Draft: owner to approve the wording |
| P22 | Green hero: the sentence under the headline is gone; its four services are the row at the foot of the hero ("Shopify development", "Conversion-focused UI/UX", "Ecommerce branding", "Performance optimization"). These are the owner's words and are still not in `content/offer.md` | Owner to confirm they belong in the offer |
| P23 | Green, same day: the Rohit line in the Today story is shown as three lines ("Rohit Khatri" / "Previously Microsoft Xbox" / "With a development and automation team already working with a ₹200 Cr+ D2C brand.") for readability; the wording is P20's | Done |
| P24 | Green Rohit moment (owner, third note 2026-11-23): "The person behind The AiPreneurs."; pills "Previously Microsoft Xbox", "2+ startups", "1 exit"; "With our team, already working with a ₹200 Cr+ D2C brand." "2+ startups, 1 exit" is the owner's wording; Rohit's brief says "multiple startups, including a venture that achieved an exit", the School site says "three-time founder" | Rohit to confirm the count and the exit |
