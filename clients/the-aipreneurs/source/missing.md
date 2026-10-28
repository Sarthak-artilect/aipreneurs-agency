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
| M7 | A8 / G4 | Platform + hosting, domain (email is @theaipreneurs.com; site domain not stated), deadline, budget band | IMPLEMENTATION.md open |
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
