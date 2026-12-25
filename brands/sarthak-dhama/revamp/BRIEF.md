# Sarthak Dhama: brief

> Status: filled 2026-11-29 from the owner's `/revamp new` message, his four answers of the same day, and his content files. For a **new site** this file is the fact source: nothing is crawled, so nothing is known unless it is written here or sits in `clients/sarthak-dhama/intake/`.
> Rows marked ★ block the build until they are `have` or carry a recorded decision. Everything else may ship as a visible `[needs client input]` placeholder. **No ★ row is open.**
> **What this site is:** the portfolio and services site of Sarthak Dhama, AI consultant. One page, in the section order of the reference (heynesh.com), with his own copy, pictures, colours, type and code. It is **not** `sarthak-work-site` (his status dashboard) and it is **not** an edit of `01_Projects/Portfolio` (V2, local, not deployed): both are left alone.

**Have?** legend: `have` (answer or file below) · `assumed` (a guess, listed at the end for the owner) · `placeholder` (ships as a visible gap) · `later` (owner sends it before go-live) · `need` (not asked yet)

**Where the content lives (copied read-only from `../Portfolio` on 2026-11-29):**

| File in `clients/sarthak-dhama/intake/` | What it is |
|---|---|
| `content/site.ts` | `person`, `positioning`, `hero`, `about` (lead, paragraphs, the four blocks, toolkit), `audit`, `method`, `contact` |
| `content/projects.ts` | The 14 projects, in page order, each with its status stamp, problem, built, role, note and links |
| `content/services.ts` | Six services with promise, who, builds, not included, flow, experience line, FAQ and safeguards |
| `newsletter.md` | Service 6 (Newsletter): facts from the newsletter folder and draft copy, `assumed` |
| `timeline.md` | The dated rows of his CV, and what may and may not be shown |
| `portrait/` | `portrait-hero.jpg` (800 × 1000), `portrait-hero-large.jpg` (1200 × 1500), `portrait-hero.mp4` (864 × 1080, 5 s, a moving portrait) |
| `work/` | `aipreneurs-home-full.jpg` and `opus-edge-home-full.jpg` (real full-page captures) · `stop-02…05.jpg` (**illustrations**, always captioned "Illustration, not a screenshot") |
| `lab/` | Six pictures for the creative lab (**illustrations**, always captioned as such) |
| `v2-look/` | Three screenshots of Portfolio V2. One input for the art director, not the answer |
| `content/portfolio-needs-owner-input.md` | Questions still open from the Portfolio project |

## A. The idea and the offer

| # | ★ | Need | Why it matters | Have? | Answer / file |
|---|---|---|---|---|---|
| A1 | ★ | What it is, in one line | page types, playbook | have | "I build AI systems, websites and stores, and the automations that help brands and service businesses run better, from scope to launch." (`positioning`, `site.ts`). A service: playbook `service-lead-gen` (the owner's choice) |
| A2 | ★ | Who it is for | first screen, proof | have | "Brand founders, store operators and service-business owners who have a process that eats their team's time." (`about.blocks[0]`) |
| A3 | ★ | The job it does | headline, section order | have | "I help brand founders and leaders automate their operations and build the systems behind them." (`about.lead`). The visitor's side, in the site's own words: the `pains` lists in `services.ts` ("Every new landing page needs a developer", "An order is raised in one tool and tracked in another", "You post in bursts, then stop for weeks") |
| A4 | ★ | What they use today instead | positioning | assumed | The team does it by hand between tools; or an agency or several freelancers, with a hand-off between the person who scopes and the person who builds; or nothing yet. Inferred from `services.ts` → `pains` and `about.blocks[1]`; the owner has not said it |
| A4b | ★ | What it has that the alternative does not | the one difference in the first screen | have | (1) "One person scopes it and builds it, so nothing is lost in a hand-off." (2) "Everything on this site carries its real status." (3) "A runbook, and a walkthrough so your team can run it without me." (`about.blocks`, `about.paragraphs`) |
| A5 | ★ | The one action, and where the button leads | every page's job, the gate numbers | have | **Book a call.** The button opens a **WhatsApp chat with a prefilled message** (owner, 2026-11-29). The WhatsApp number is not supplied yet: see F2. Second action: **See work** (scrolls to Selected work) |
| A6 | ★ | The offer and the price | pricing, button wording | have | **No prices on the service cards** (owner, 2026-11-29). Every card says "Scoped before priced". The FAQ line is verbatim from `services.ts`: "Builds are scoped before they are priced. You see the written scope first and decide from there." A first step exists and is fixed in scope, not in price: the workflow audit (`audit` in `site.ts`) |
| A7 | | What happens after the action | success state, trust | placeholder | `contact.body`: "I reply by email, and I work with clients remotely." **No reply time is on file: none is promised** until the owner gives one (`[reply time needed]`) |
| A8 | | What is built today and what is not | what the site may show | have | Portfolio V2 exists locally in `../Portfolio` and is not deployed. This run is a new build in this folder; that folder is never edited |

## B. Proof that exists today

| # | ★ | Need | Why it matters | Have? | Answer / file |
|---|---|---|---|---|---|
| B1 | ★ | Real work, with checkable status | proof ladder | have | The 14 projects in `projects.ts`, each with its stamp: 4 LIVE · 1 IN USE, PARTLY MANUAL · 1 PILOT + PARTLY LIVE · 3 IN BUILD · 4 PROTOTYPE · 1 CONCEPT. Live work comes first; every row keeps its stamp. Counts are for the team's use, **not** site copy |
| B2 | | Who is behind it | founder proof | have | `person` in `site.ts` (Sarthak Dhama, AI Consultant, `@sarthakdhama.ai`), `about`, and `intake/portrait/` |
| B3 | | The work shown working | the first screen, the work rows | have | Real captures: `work/aipreneurs-home-full.jpg` (the live store, theaipreneurs.school) and `work/opus-edge-home-full.jpg` (a preview store: "its photos are stock and its products, prices and reviews are samples"). Everything else in `work/` and `lab/` is an illustration and is labelled as one |
| B4 | | Testimonials, reviews, press | proof near the action | have | **None.** The reference's testimonial slider is left out. Never invent one |
| B5 | | Guarantees and promises really offered | risk reversal under the button | have | The `safeguards` lists in `services.ts`, verbatim (for example "Your live store is not changed until you approve the launch", "You keep ownership of the theme, the code and every account", "A person approves any step where a decision matters"). No refund or time guarantee exists: none is written |

## C. Traffic and audience

| # | ★ | Need | Why it matters | Have? | Answer / file |
|---|---|---|---|---|---|
| C1 | ★ | Where visitors come from first, and the device | where a click lands | assumed | Referrals from a partner's outreach, and links shared on LinkedIn and WhatsApp. Phone first. (The owner wrote this and marked it assumed) |
| C2 | | The top three doubts | objections → answers | assumed | (1) "Is this real or a demo?" → the status stamp on every project and service. (2) "What will it cost?" → scoped before priced, a written scope first. (3) "Can my team run it after he leaves, and who owns it?" → runbook, walkthrough, your accounts. From the FAQs in `services.ts` |
| C3 | | Three real sentences from the audience | copy, headline | placeholder | None on file. Nothing is quoted |

## D. Reference site (learn the structure, never copy)

| URL | What it is | What to take, and what not |
|---|---|---|
| https://heynesh.com/ | A freelance developer's one-page portfolio | **Follow its section order, pacing and interaction patterns closely** (owner). **Everything a visitor reads or sees is the owner's own:** copy, pictures, colours, type, code. Lift nothing. Crawl and phone filmstrip: `reference/heynesh/` |

### D1. Section map (the owner's own table)

| Reference section | This site |
|---|---|
| Hero: portrait, headline, intro, two stats, two buttons | His portrait, his positioning line, **Book a call** and **See work**. **Stats only if he clears a number: none is cleared, so no stats** |
| Client logo strip | **Left out** (no logos cleared) |
| Year-by-year timeline | **Included** (owner, 2026-11-29): "My path", only from `intake/timeline.md` |
| Selected work: numbered rows with tags | From `projects.ts`, live work first, every row keeps its status stamp |
| "What you get" | From the four `about.blocks` in `site.ts` |
| Services with prices: three cards | His 7 services (D2), no prices |
| Testimonial slider | **Left out.** None on file |
| FAQ accordion | From the FAQs in `services.ts` |
| Footer: email with a copy button | The same, plus the call link |

### D2. The 7 services, in this order

| # | Card name (owner's words) | Source copy | Status to show (owner's words) |
|---|---|---|---|
| 1 | AI content for founders | `services.ts` → `ai-content-production` | In use, partly manual |
| 2 | Websites and Shopify | `services.ts` → `website-and-shopify-development` | 1 live, others in build or prototype |
| 3 | WhatsApp, Instagram and voice agents | `services.ts` → `ai-voice-and-support-agents` | Pilot, partly live |
| 4 | AI tool kits for teams | `services.ts` → `ai-tools-for-teams` | In build |
| 5 | Dashboards and analytics | `services.ts` → `data-analytics-and-reporting` | Live |
| 6 | Newsletter | `intake/newsletter.md` (drafted, `assumed`) | Pilot: 12 drafted, 3 sent, paused since August |
| 7 | Ops and workflow automation | `services.ts` → `business-process-automation` | Live |

## E. Brand

| # | ★ | Need | Why it matters | Have? | Answer / file |
|---|---|---|---|---|---|
| E1 | ★ | Name and logo | header, favicon | have | A typographic wordmark: "Sarthak Dhama" |
| E2 | | Colours and fonts | tokens | have | **The art director proposes three concepts** (owner, 2026-11-29). Portfolio V2 (`intake/v2-look/`) is one input, not the answer. The reference's own look (its colours, its giant wordmark behind the portrait, its type) is never the answer |
| E3 | | Tone | type and copy | assumed | direct · calm · technical. Read from his copy: short plain sentences, no hype, the limits said out loud |
| E4 | | Lines he would say, and never say | voice | have | Says: "I would rather show you a working system than describe one." · "Everything on this site carries its real status." · "It is not a fully automatic system, and I will not sell it as one." Never: promises about reach, followers, revenue or exact attribution; "fully automatic"; any uncleared number |

## F. Pages and constraints

| # | ★ | Need | Why it matters | Have? | Answer / file |
|---|---|---|---|---|---|
| F1 | ★ | Pages now, and later | `client.json` | assumed | **Now: one page (`home`)**, as the reference is one page and `library/pm/NEW-SITE.md` §4 gives a personal brand one page. Later, when there is a reason: a page per service (the copy exists in `services.ts`), case studies (four exist in `projects.ts`), a privacy page |
| F2 | ★ | Contact paths, exact | contact, footer, buttons | have | Email: `workwithsarthakdhama@gmail.com` (`person.email`), shown with a copy button. **WhatsApp number: `placeholder`** (he chose WhatsApp and has not sent the number; the CV carries a phone number that he has not confirmed for this). Until it arrives, Book a call is built as a WhatsApp link marked `[WhatsApp number needed]` and email stays the working route. The number is used inside the link only and is not printed as text unless he says so. No address: he works remotely and **his city is never shown** |
| F3 | | Where it lives, and the tools behind the action | implementation notes | have | A **private preview with `noindex`**. No public domain without his OK. WhatsApp click-to-chat; no form, so no data is collected on the page |
| F4 | | Legal | legal pages | assumed | Footer name "Sarthak Dhama". No privacy page in version 1: the page collects nothing. Provisional |
| F5 | | Deadline | handoff | placeholder | None given |

## Owner rules (carried over from the Portfolio project; they outrank the playbook)

| Rule | Detail |
|---|---|
| His city is never shown | Not in the hero, the timeline, the footer, the structured data or an image caption. "Remote" is the word. A client's place written in `projects.ts` (for example "Artilect, Dubai") is the client's and stays as written |
| No number appears until he clears it | **Cleared so far:** "12 drafted, 3 sent" and "1 live" inside the service status lines; the years of the timeline; the row numbers 01–14 and 1–7 (ordinals). **Not cleared:** project counts, years of experience, money, volumes, percentages, team sizes, reply times. No hero stats |
| Every project and service shows its real status | The stamps are those in `projects.ts` and D2. A status is never upgraded for effect. `PARTLY LIVE` and `IN USE, PARTLY MANUAL` never look like plain `LIVE` |
| Illustrations are labelled as illustrations | Every picture from `work/stop-0N.jpg` and `lab/` carries a visible caption. Real captures are captioned as captures |
| Client and employer names | Exactly as written in `projects.ts`. **Ask before adding a new name** (school, university, tools, the newsletter's own name) |
| No testimonials, no client logo strip | Until he supplies and clears them |
| No paid image generation, no public domain | Without his OK. Pictures come from `intake/` or are drawn in code |
| One addition to the service-lead-gen gates | **Book a call is visible on the first phone screen (390 × 844)** |

## Decisions recorded

| Date | Row | Decision | By |
|---|---|---|---|
| 2026-11-29 | A5 / F2 | Book a call opens WhatsApp. Number to follow | Sarthak |
| 2026-11-29 | A6 | No prices on the service cards: "Scoped before priced" | Sarthak |
| 2026-11-29 | D1 | The timeline is included, built only from his CV (`intake/timeline.md`) | Sarthak |
| 2026-11-29 | E2 | The art director proposes three concepts | Sarthak |
| 2026-11-29 | D1 | No testimonial slider, no logo strip, no hero stats | Sarthak (in the brief message) |
| 2026-11-29 | F3 | Private preview, `noindex`; no public domain and no paid image generation without his OK | Sarthak |
| 2026-11-29 | — | Playbook `service-lead-gen`, its gates as they are, plus: Book a call on the first phone screen | Sarthak |

## Assumptions the plan rests on

| # | Row | Assumed | To confirm |
|---|---|---|---|
| 1 | A4 | What visitors use today: manual work between tools, or an agency with hand-offs | Owner |
| 2 | C1 | Traffic: a partner's outreach, LinkedIn and WhatsApp links, phone first | Owner marked it assumed himself |
| 3 | C2 | The three doubts, read from the FAQs | Owner |
| 4 | E3 | Tone: direct · calm · technical | Owner |
| 5 | F1 | One page now; service pages and case studies later | Owner, at the gate |
| 6 | F4 | No privacy page in version 1 | Owner |
| 7 | D2 #6 | The Newsletter card's copy (`intake/newsletter.md`) | Owner reads the draft |

## Open questions for the owner (short options at the gate)

| # | Question | Shown until he answers |
|---|---|---|
| 1 | The WhatsApp number for Book a call: the one on the CV, or another? | `[WhatsApp number needed]`; email works |
| 2 | Newsletter status: his line says 3 sent; the newsletter's own log lists 4 sent issues | His line: "3 sent" |
| 3 | Timeline: may the university (and the school) be named? Is the Green Soul job title shown? | Degree without the institution; Green Soul without the title |
| 4 | A reply time under the button ("I reply within …")? | No reply promise |
| 5 | May the newsletter be named? | "a weekly AI newsletter for Rohit Khatri AI" |
