# The AiPreneurs — Conversion Plan

> Status: draft v1, 2026-10-28. Written by `dev-conversion-strategist` from `BRIEF.md` and `source/`, plus the owner instructions of 2026-10-28 (single page, free AI growth audit hero, WhatsApp stand-in for booking, team credentials only). The art director, copywriter, builder and conversion reviewer read this before `DESIGN-DIRECTION.md`. Facts come only from `source/`. Proof that does not exist is listed as a gap and shown as a visible `[needs client input]` slot. It is never implied.

## 1. The action and the number

| Item | Value | Source |
|---|---|---|
| **Primary action** | **Book a free call**: the Free AI growth audit, a 30-min call that reviews the store, ads and workflows. The visitor leaves with an action plan. | BRIEF C1, A4, A7 · `source/content/offer.md` |
| **Destination now** | Prefilled WhatsApp `https://wa.me/919667752043?text=…` (stand-in until the calendar link exists) | BRIEF Decisions C1 2026-10-28 · `client.json` `whatsapp` |
| **Destination later** | Calendar booking URL `[needs client input: booking link]`, swapped in one place (`client.json` / `brand.json` `booking_url`) | `source/missing.md` H1 |
| **What happens next** | Now: the owner replies in WhatsApp. Later: booking confirmation by email automation. Reply time `[needs client input]` | BRIEF C3 · `source/content/policies.md` |
| **Secondary action** | Email `tech@theaipreneurs.com` (for people who won't use WhatsApp). Once the calendar is live, "Ask a quick question on WhatsApp" becomes the secondary. | BRIEF C2, G2 |
| **KPI** | Primary action rate = `cta_primary_click` ÷ sessions (now). Later: `booking_completed` ÷ sessions | MEASUREMENT §1 |
| **Baseline** | none (new site, no analytics: BRIEF C4, C5 = need) | — |
| **90-day target** | **est.** 2–4 % of sessions click the primary CTA. **est.** 25–40 % of those clicks start a real WhatsApp conversation (owner logs this by hand). These are estimates for a cold, mostly paid, mobile audience and a free-call offer, not data. Reset after 4 weeks of real traffic. | strategist estimate |

## 2. Funnel

```
Instagram / LinkedIn / Meta + Google ads (phone)
   → / (single page): hero = Free AI growth audit
      → believes: "they can look at MY store, ads, workflows and tell me what AI fits"
         → taps "Book a free call" → WhatsApp opens, message prefilled → sends
            → owner replies → 30-min call → action plan → (later, if confirmed: pilot / sprint / retainer)
```

| Step | Visitor arrives from | State of mind (believes / doubts) | Lands on | Must do next | Drop-off risk |
|---|---|---|---|---|---|
| 1 | Instagram / LinkedIn post or bio link (organic) | Curious and half-trusting the person who posted. Doubts: "Will AI really work for our business?" | `/` hero | Read the offer in one glance, scroll or tap the CTA | Hero reads like hype or a school ad, not an agency |
| 2 | Meta / Google paid ad | Cold, sceptical, on a phone, 3 seconds of patience | `/` hero (UTM-tagged) | See "free · 30 min · action plan" and tap | Slow LCP. A heavy animated hero delays the headline. |
| 3 | Scrolled past the hero | "Who are these people? They're new. They list too many services." | Credentials → what the audit covers → how it works → services | Reach a repeat CTA within one scroll of each proof block | Proof slots are empty placeholders. The team block must carry the trust. |
| 4 | Tapped the CTA | "What am I committing to?" | WhatsApp, message prefilled | Press send | They have to type. Fix: the prefilled text is complete. They only add a brand name or URL. |
| 5 | Sent the WhatsApp message | Waiting | WhatsApp thread | Owner replies, a call slot is agreed | Slow reply. Reply time unknown (C3). |
| 6 | After the call | Has the action plan | (offline) | Accepts a build | Next-step packages not confirmed (A6). Not on the page. |

## 3. Page jobs

One page (`client.json`: `home` → `/`, `index.html`). Its job, then the job of each section in scroll order.

| Page | Visitor state on arrival | Must believe before acting | Primary CTA (label → target) | Secondary CTA | Proof needed on this page | Objections to answer here |
|---|---|---|---|---|---|---|
| Home `/` | Cold or warm, mobile, from social or ads | 1. The call is free, 30 min, and ends with a plan. 2. Real operators run it (Microsoft PM, ₹200 Cr+ D2C team). 3. They will say "not yet" if AI does not fit. | **Book a free call** → `wa.me/919667752043?text=<prefill>` (later → booking URL) | Email `tech@theaipreneurs.com` (later: WhatsApp question) | Team credentials (have) · portfolio or client proof (placeholder) · sample action plan (placeholder) | Will AI work for us · new agency, no proof · too many services · what it costs · will it replace my team |

### Section jobs (scroll order, 390 px first)

| # | Section | Job | CTA in section | Proof / content source |
|---|---|---|---|---|
| 0 | Header (sticky, slim) | Brand plus the action, always one tap away | `Book a free call` (small, solid) | logo `intake/brand/logo-primary-horizontal-*.svg` |
| 1 | Hero | Offer, audience, one proof, one action | **Primary** + micro-line under the button: "Free · 30 min · opens WhatsApp" | `offer.md` (A4), `proof.md` (credentials) |
| 2 | Credential strip | "Who's behind this" in one line, right under the hero | — | `proof.md`: "Rohit Khatri, Senior PM at Microsoft (Xbox)" · "Team from a ₹200 Cr+ D2C brand" |
| 3 | What the audit looks at | Answer "Will AI work for us?" by showing what gets reviewed: **store · ads · workflows → your action plan**. Includes the honest line: you leave with a plan even if the answer is "not yet". | **Primary** (repeat) | A4 · research `service-fit.md` §3 objection line (copywriter rewrites) |
| 4 | How it works (3 steps) | Lower the effort: 1. Message us 2. 30-min call 3. Your action plan. Reply time slot = `[needs client input]` | — | A7, C3 |
| 5 | Services: 5 pillars | Show breadth without overwhelming. Verbs, one line each, "also" items in small text, "Price on request". Each pillar points back to the audit, not to its own CTA. | Text link per pillar: "Start with the audit" (scrolls to the CTA, fires the same primary event) | `offer.md` pillar table |
| 6 | Work / proof | Visible proof slots, honest | — | All `[needs client input]` (F1 later, H4). Up to 4 slots reserved for the LIVE candidates in `proof.md` after the owner's proof pass. |
| 7 | Team | Faces and the two lines. This block carries trust until client proof exists. | **Primary** (repeat, after proof) | `story.md` credential table. Photos `[needs client input]`. |
| 8 | Human in the loop | Answer "will this replace my team": we take manual work off your team, and a person approves what matters | — | voice rule (research §3), owner copy decision |
| 9 | FAQ (5–6 Qs) | Objections in the audience's own words, short answers | Low-commitment WhatsApp question link in the last answer | §4 below |
| 10 | Final CTA band | The ask, once more, with the "what happens next" line | **Primary** + secondary (email) | A7, C3 |
| 11 | Footer | Contact, legal, services index | WhatsApp · email | G2. Services index: see §8 note. |
| — | Sticky bottom bar (phones) | Primary always reachable | **Primary** | Hidden while the hero CTA or the final band is on screen, and over the footer |

## 4. Objections → proof

| Objection (audience's words) | Where it arises | Proof we HAVE (source file) | Proof we LACK (→ `missing.md`) | Placement |
|---|---|---|---|---|
| **"Will AI really work for our business?"** (B3, verbatim, top) | Hero, ad click | The offer itself: a review of *their* store, ads and workflows, ending in a plan (`offer.md`, A4). The "not yet" honesty line (research §3). | Sample or redacted action plan · one case with the client's permission · client quotes (B5) | Hero sub · §3 · FAQ #1 |
| "You're new. Who has actually used you?" (B3 theme: new agency / proof) | After the hero | Rohit Khatri, Senior PM at Microsoft (Xbox) · "Team from a ₹200 Cr+ D2C brand" (`proof.md`, `story.md`) | Testimonials (F1) · OK to show LIVE portfolio work as agency work and name clients (H4, X5) · team photos | Credential strip · Team · Work slots |
| "You do everything, so are you good at anything?" (B3 theme: breadth) | Services | 5 verb pillars, grouped (`offer.md`). The audit picks ONE thing to start with. | Proof for Converse and Create: none LIVE (M10) | Services intro line · FAQ |
| "What will it cost?" (A3) | Services, FAQ | "Price on request". The call is free (A3, A7). | Which packages are real: audit / pilot / sprint / retainer (A6, M6) | Services footer line · FAQ |
| "Will this replace my people?" (owner copy decision, research rule) | Automate pillar, FAQ | Owner wording: "take manual work off your team". A person approves (research rule). | — | §8 human-in-the-loop · FAQ |
| "Is this the school selling me a course?" (sibling brand, D4) | Hero, footer | Owner: the school teaches, the agency sells services (`brand.json` relationship) | — | Hero copy reads as an agency. Optional footer line "Sister agency of The AiPreneurs School" (owner to confirm). |
| "What happens after I message?" (C3) | CTA tap | Free 30-min call, action plan (A7) | Reply time, cancellation / reschedule wording (M2, M3) | Under each primary CTA · How it works · final band |

## 5. CTA ladder

| Level | Wording (outcome, not verb) | Where | Style | Rule |
|---|---|---|---|---|
| Primary | **Book a free call** (micro-line: "Free AI growth audit · 30 min · opens WhatsApp"; drop "opens WhatsApp" once the calendar is live) | header · hero · after §3 · after Team · final band · sticky bar | solid, agency accent or glow-green, ≥ 48 px tall | One per screen. Same label everywhere. |
| Secondary | "Prefer email? tech@theaipreneurs.com" | final band · footer | ghost / text | Never the same weight as the primary |
| Low-commitment | "Not ready for a call? Ask one question on WhatsApp" (separate prefill) | last FAQ answer · footer | text link | Only below the fold, never next to the hero CTA |

Prefilled WhatsApp text (copywriter finalises, owner approves). Primary: "Hi AiPreneurs, I'd like the free AI growth audit (30-min call). Brand / website: ". Question link: "Hi AiPreneurs, quick question before booking: ". Keep each under about 120 characters, with no emoji.

## 6. Trust and risk reversal

| Item | Verbatim (source) | Placement |
|---|---|---|
| Booking | "free 30-minute call; visitor leaves with an action plan of what to fix/automate first" (`policies.md`, BRIEF A7) | Under every primary CTA (short form) and in How it works |
| Price | "Price on request." (`policies.md`) | Services footer, FAQ |
| After booking | "Booking confirmation via email automation, to be set up later by the owner." Reply time `[needs client input]` (`policies.md`) | Final band, How it works step 3 |
| Cancellation / reschedule | `[needs client input]` | Final band (only when supplied) |
| Guarantees | none (F4 need; D2 forbids "guaranteed") | nowhere |

Risk reversal without a guarantee is the offer itself: free, 30 minutes, a plan you keep, and an honest "not yet" if AI doesn't fit. All of it is within one scroll of every primary CTA.

## 7. Above the fold, per page (390 × 844, first)

| Page | What (offer) | For whom | Why you (one proof) | Next step (CTA) | Visual |
|---|---|---|---|---|---|
| Home `/` | "Free AI growth audit": a 30-min call on your store, ads and workflows; you leave with an action plan | D2C brands that want to grow (early and growing; X6), named in the sub | One line: "Rohit Khatri, Senior PM at Microsoft (Xbox) · team from a ₹200 Cr+ D2C brand" | **Book a free call** + micro-line | Generated, futuristic: three inputs (store · ads · workflows) flow into one "plan" artefact on a black to green glow field, in the kit colours plus the agency accent. LCP = the HTML headline plus a static poster frame. The animation (canvas/GSAP) starts after LCP, respects `prefers-reduced-motion`, and never moves the CTA. |

390 px stack, top to bottom, all visible without scrolling: header (wordmark + small CTA) → eyebrow "Free AI growth audit" → headline (≤ 8 words) → sub (≤ 22 words, names the audience and the plan) → primary button full-width → micro-line → credential line. The animated visual sits behind or under the text, never above the headline.

## 8. Forms and contact paths

| Item | Spec |
|---|---|
| Form on page | **None for now.** The WhatsApp prefill replaces the form (fewest steps on a phone). Revisit when the calendar is live: the booking tool collects name, email, brand URL and one qualifier ("What takes the most manual time?"). |
| Booking tool fields (later) | Required: name, email or WhatsApp, brand / website URL. Optional: "What takes the most manual time today?" and "How did you hear about us?" (Google / ChatGPT / Perplexity / Instagram / LinkedIn / Referral, from the SEO plan §6). Pass `utm_*` and `page_path` as hidden fields. |
| Privacy line | Under the final CTA: "We use your details only to reply about your call." Owner confirms. A privacy page is needed (see the sitemap gap). |
| Success state | Now: WhatsApp itself. Later: "Booked. You'll get a confirmation email from us. `[reply time: needs client input]`." |
| Who gets the lead | Owner's WhatsApp +91 96677 52043. Later, the calendar and the email automation (C3). |
| Link format | `https://wa.me/919667752043?text=<urlencoded prefill>`, built by `preview/src/lib/track.js` `whatsappLink()` from `client.json` `whatsapp`. Opens in a new tab with `rel="noopener"`. |
| Contact block | WhatsApp / phone +91 96677 52043 · tech@theaipreneurs.com · Gurugram, India (city only) · hours `[needs client input]` |
| Footer services index | The SEO plan (§2d) wants a footer list of the future `/services/*` pages. **Do not link pages that don't exist yet.** Until they ship, the five pillar names anchor to `#services`. Swap to real `<a href="/services/...">` links when each page goes live. |

## 9. Events and KPIs (seed for `MEASUREMENT.md`)

| Event | Fires when | Where (section) | Parameters |
|---|---|---|---|
| `cta_primary_click` | Any "Book a free call" button or link tapped | header · hero · audit · team · final · sticky · services text links | page, section, label, dest (`whatsapp` / `calendar`) |
| `whatsapp_click` | Low-commitment or footer WhatsApp link (NOT the primary, so nothing is counted twice) | faq · footer · contact | page, section |
| `email_click` | `mailto:` tapped | final · footer | page, section |
| `faq_open` | FAQ item expanded | faq | question_id |
| `scroll_75` | 75 % depth reached | page | page |
| `booking_completed` | Calendar embed confirms (later, via postMessage) | booking | source, utm_campaign |
| `lead_submit` | not used until a form or booking exists | — | form |
| `view_item` / `add_to_cart` | **not used** (service page, no catalogue) | — | — |

## 10. Don'ts for this site

| Never | Why / source |
|---|---|
| "Manpower reduction", "replace your team" | Owner copy decision 2026-10-28. Say "take manual work off your team". |
| ROAS, revenue or % promises, "guaranteed", "3x", "in 14 days" | BRIEF D2, research §1 hype row |
| Countdown, "limited slots", "only N audits this month" | No real deadline or capacity data (PATTERNS §9) |
| Any Rohit line other than "Senior PM at Microsoft (Xbox)" | `story.md`, missing X3. The old bio (startups, exit, brands, VP) is banned. |
| Naming the ₹200 Cr+ D2C brand, its logo or its assets | Owner: brand unnamed |
| Client names (Green Soul, etc.), logos, "trusted by", "as seen in", ratings, testimonials | No permission or evidence yet (F1, H4, X5) |
| Other agencies' numbers from the benchmark | `service-fit.md` header |
| School taglines, course language, "mentor" voice | BRIEF D4, `voice.md` |
| Two equal buttons in the hero, or "Learn more" | PATTERNS §1–2 |
| Animated hero that delays the headline or the CTA | PATTERNS §8, mobile performance ≥ 85 |
