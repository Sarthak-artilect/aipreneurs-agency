# Sarthak Dhama: conversion spec

> Status: §1–4 filled 2026-11-29 (brief stage, no live site, no `--live` probe run). "In the new page" and §5 filled by the art director 2026-11-29 (`DESIGN-DIRECTION.md`, concept A recommended; the owner picks A, B or C at the gate). The builder builds every row; the CRO reviewer checks every row, every round.
> Paths below are relative to `clients/sarthak-dhama/`. Owner rules in `BRIEF.md` outrank the playbook. Rules: `library/conversion/PAGE-ESSENTIALS.md`, `PATTERNS.md`. Checklist: `engine/templates/CRO-CHECKLIST.md`. Playbook: `library/pm/categories/service-lead-gen.md`.
> This spec says **what** the page carries. **Where**, in which order and how large, is `design/SELL-PLAN.json`.

**Goal.** One landing page (`home`, type landing) that converts a referred founder on a phone into one tap: **Book a call** (WhatsApp, prefilled message), with **See work** as the second action.

**Hard rules**
- Facts come only from `intake/` and `BRIEF.md`. A missing fact is a visible `[needs client input]` tag and a line in §2.
- Nothing invented: no testimonials, logos, ratings, stats, prices, reply times, urgency.
- No number appears as site copy unless it is on the cleared list in §1.7.
- His city is never shown. No new names without asking.
- Illustrations are captioned "Illustration, not a screenshot". Real captures are captioned as captures.
- No form, so nothing collected. Private preview, `noindex`.

## 1. Verified facts to use

### 1.1 Positioning, audience, job

| Fact (verbatim) | Source file · field |
|---|---|
| "I build AI systems, websites and stores, and the automations that help brands and service businesses run better, from scope to launch." | `intake/content/site.ts` · `positioning` |
| Name Sarthak Dhama · title AI Consultant · handle @sarthakdhama.ai | `site.ts` · `person.name`, `person.title`, `person.handle` |
| Eyebrow: "AI Consultant · Hands-on builder" | `site.ts` · `hero.eyebrow` |
| "I'm an AI consultant. I help brand founders and leaders automate their operations and build the systems behind them." | `site.ts` · `about.lead` |
| "I scope the work and build it myself: AI systems, websites and stores, automations and internal tools. Most of it runs inside Green Soul, a D2C ergonomic furniture brand. The rest is for a small set of clients and my own projects." | `site.ts` · `about.paragraphs[0]` |
| "I would rather show you a working system than describe one, so everything on this site carries its real status." | `site.ts` · `about.paragraphs[1]` |
| Meta description: "Sarthak Dhama is an AI consultant who builds AI systems, websites and stores, and the automations that help brands and service businesses run better." | `site.ts` · `metaDescription` |
| Wordmark: "Sarthak Dhama" (typographic) | `BRIEF.md` · E1 |
| Tone: direct, calm, technical (assumed) | `BRIEF.md` · E3 |

### 1.2 "What you get": the four `about.blocks` (`site.ts` · `about.blocks[0..3]`)

| # | Name (verbatim) | Body (verbatim) |
|---|---|---|
| 1 | Who I work with | Brand founders, store operators and service-business owners who have a process that eats their team's time. Remote by default, with a written scope and async updates. |
| 2 | What I build myself | The storefront or site, the AI workflow, the automation between your tools, and the reporting on top. One person scopes it and builds it, so nothing is lost in a hand-off. |
| 3 | How a messy process becomes a system | I map how the work runs today, including the manual steps and the exceptions, then build the smallest version that runs for real and keep a person in the loop wherever a decision matters. |
| 4 | What you receive | A working build with its honest status, the logs and checks that show it running, a runbook, and a walkthrough so your team can run it without me. |

### 1.3 The 14 project stamps, in "live work first" order (`intake/content/projects.ts`)

Order rule: LIVE, IN USE PARTLY MANUAL, PILOT + PARTLY LIVE, IN BUILD, PROTOTYPE, CONCEPT; `projects.ts` order kept inside each group. **Note: `projects.ts` itself lists `artilect-studio-website` (IN BUILD) second, so the page order below differs from the file order. Counts are for the team, not site copy.** Stamp text is the `statuses` field; two statuses are joined with " + ". Qualifiers (PARTLY LIVE, IN USE, PARTLY MANUAL) are drawn dashed and never look like plain LIVE (`projects.ts` · `QUALIFIERS`).

| Row | Stamp (verbatim) | `slug` | `client` · `title` | `projects.ts` position | Link / picture |
|---|---|---|---|---|---|
| 01 | LIVE | aipreneurs-school-shopify-store | AiPreneurs School · Shopify store with its own section system | 1 | `links.live` theaipreneurs.school · real capture `intake/work/aipreneurs-home-full.jpg` |
| 02 | LIVE | green-soul-support-operation | Green Soul · A support operation built around the ticket | 3 | none · note: "Paused once for a warehouse-sync failure; live again." |
| 03 | LIVE | green-soul-attribution-checks | Green Soul · Checking attribution against the underlying orders | 5 | none |
| 04 | LIVE | amazon-ads-recommendations | Amazon ads · Amazon ads recommendations with human approval | 6 | none |
| 05 | IN USE, PARTLY MANUAL | rohit-khatri-ai-content-production | Rohit Khatri AI · AI content production for founders | 7 | none |
| 06 | PILOT + PARTLY LIVE | green-soul-voice-and-support-agents | Green Soul · AI agents for support and cart recovery | 8 | none |
| 07 | IN BUILD | artilect-studio-website | Artilect, Dubai · Studio website | 2 | none · note "In build. Not launched yet." |
| 08 | IN BUILD | artilect-client-approvals | Artilect, Dubai · Client approvals with a recorded decision trail | 4 | none · note "In build. The portal is not live yet." |
| 09 | IN BUILD | artilect-rendering-with-input-gates | Artilect, Dubai · Plain-English rendering with input gates | 9 | none · note "In build. Not in use at the studio yet." |
| 10 | PROTOTYPE | claude-to-cad-bridge | AI tooling · Claude-to-CAD bridge | 10 | none (illustration `work/stop-05.jpg` only if captioned) |
| 11 | PROTOTYPE | opus-edge-brand-to-store-theme | Opus Edge · Brand strategy to store theme | 11 | `links.preview` opusedge.in · real capture `intake/work/opus-edge-home-full.jpg` · note "A preview store. Its photos are stock and its products, prices and reviews are samples." |
| 12 | PROTOTYPE | shopify-theme-rebuild | Shopify theme · A Shopify theme rebuilt under a deadline | 12 | none |
| 13 | PROTOTYPE | urbanfiling-services-website | UrbanFiling · Services website | 13 | none |
| 14 | CONCEPT | green-soul-website-revamp | Green Soul · Website revamp | 14 | none · role: "Scoped and drafted by me. Proposed, not yet commissioned." |

Each row's `problem`, `built`, `role` and `note` are used verbatim from `projects.ts`; the row-number ordinals 01–14 are cleared. Pictures: `intake/work/stop-02…05.jpg` and all six `intake/lab/*.jpg` are illustrations (caption "Illustration, not a screenshot"). The creative lab (`lab`, `labSection`) is not in the owner's section order and is left out of the page unless the owner asks.

### 1.4 The 7 services, in order, with status lines (`BRIEF.md` · D2)

| # | Card name (owner's words) | Status line (verbatim, `BRIEF.md` D2) | Copy source | Does the status match the projects on file? |
|---|---|---|---|---|
| 1 | AI content for founders | In use, partly manual | `services.ts` · `ai-content-production` | Yes: project 05 is IN USE, PARTLY MANUAL |
| 2 | Websites and Shopify | 1 live, others in build or prototype | `services.ts` · `website-and-shopify-development` | Mostly: 1 LIVE (01), IN BUILD (07), PROTOTYPE (11, 12, 13). **Project 14 is a CONCEPT and the line does not name it** (owner question Q6) |
| 3 | WhatsApp, Instagram and voice agents | Pilot, partly live | `services.ts` · `ai-voice-and-support-agents` | Yes: project 06 is PILOT + PARTLY LIVE |
| 4 | AI tool kits for teams | In build | `services.ts` · `ai-tools-for-teams` | Partly: 08 and 09 are IN BUILD, **10 (CAD bridge) is a PROTOTYPE** (Q6) |
| 5 | Dashboards and analytics | Live | `services.ts` · `data-analytics-and-reporting` | Yes: 03 and 04 are LIVE |
| 6 | Newsletter | Pilot: 12 drafted, 3 sent, paused since August | `intake/newsletter.md` (draft copy, `assumed`) | Owner's line used. **`newsletter.md` log lists 4 sent, not 3** (Q2) |
| 7 | Ops and workflow automation | Live | `services.ts` · `business-process-automation` | Yes: 02 is LIVE (08 is IN BUILD but is mapped to service 4 in `projects.ts`) |

Card name differs from `services.ts` · `name` on purpose: the owner's names win (`BRIEF.md` D2). Every card says "Scoped before priced" (`BRIEF.md` A6). `site.ts` · `servicesSection.also` ("Fractional product and tech") is not one of the 7 and is not shown. Card promise/who/builds/not-included/flow lines come from the `services.ts` entry named above, verbatim; services 1–5 and 7 map to `services.ts`, service 6 to `newsletter.md` "Draft copy" table.

### 1.5 Safeguards, verbatim (`services.ts` · `safeguards`; shown under the action and on each card)

| Service | Safeguards |
|---|---|
| Websites and Shopify | Your live store is not changed until you approve the launch. · I work through a staff or collaborator account, never your owner login. · You keep ownership of the theme, the code and every account. |
| AI content for founders | Nothing is published without your approval. · Voice and avatar likeness are used only with the person's consent. · I point out where a platform asks for AI-generated content to be labelled. The labelling decision stays with you. |
| Agents (WhatsApp, Instagram, voice) | A person is always reachable from any conversation. · Recordings and transcripts stay in your accounts. None are shown on this site. · The agent answers only from information you have approved. |
| AI tool kits for teams | A person reviews the result before it is used. · The tool runs on accounts you own. · Every output is versioned and can be traced to its request. |
| Ops and workflow automation | A person approves any step where a decision matters. · I use scoped access to each system, not owner logins. · An audit makes no changes to your live systems. |
| Dashboards and analytics | A person approves every recommendation. · The warehouse runs on accounts you own. · Sources are connected with read access wherever that is enough. |
| Newsletter (`newsletter.md`, assumed) | Nothing is sent without your approval · Every claim is traced to a source · The list and the sending account stay yours |

No refund, guarantee or time promise exists: none is written (`BRIEF.md` B5).

### 1.6 Contact, timeline, first step

| Fact | Source file · field |
|---|---|
| Email: workwithsarthakdhama@gmail.com, with a copy button | `site.ts` · `person.email`; `BRIEF.md` F2 |
| Book a call = WhatsApp chat with a prefilled message naming the service; number pending (placeholder `[WhatsApp number needed]`); email is the working route; the number is used inside the link and not printed | `BRIEF.md` A5, F2 |
| "Tell me what you want built." / "Say what your team does by hand today, or what you want AI to take over, and which tools it touches. I reply by email, and I work with clients remotely." | `site.ts` · `contact.headline`, `contact.body` |
| Reply time: none promised | `BRIEF.md` A7 |
| First step (fixed scope, not fixed price): "Workflow audit and build roadmap. Fixed scope: one team and one main workflow. You get a map of how it runs today, the manual steps, and a ranked list of what to automate first. No changes to your live systems." CTA text in file: "Ask about an audit" | `site.ts` · `audit.title`, `audit.body`, `audit.cta`. It is not one of the 7 (Q7) |
| Method (Map, Build, Verify, Hand over) | `site.ts` · `method` (copy usable, no numbers) |

**"My path" rows `timeline.md` allows** (`intake/timeline.md`, "Dated rows" table; nothing else is added; years are cleared):

| When | Row text allowed | Held back until the owner answers |
|---|---|---|
| 2018 – 2020 | "Senior Secondary (PCM)" | School name (new name). Row is optional; PM may leave it out (Q3) |
| 2020 – 2023 | "Bachelor's in Computer Science" | University name (new name) (Q3) |
| 2023 – mid 2024 | **No entry. The gap is never filled** | n/a |
| June 2024 – present | "Green Soul" plus what he built there (support operation, attribution checks, voice and support agents, website revamp concept: stamps as in §1.3) | Job title (site title is "AI Consultant"); no title until he answers (Q3). Write "Green Soul", not "Green Soul Ergonomics" |
| 2026 – present | "Independent builds for a small set of clients and my own projects" | Whether "outside work hours" is said |

Not used from the CV: every figure, his city, the phone number, the personal email, tool or vendor names outside `site.ts` · `about.toolkit`, the "fully automated" line, certifications (`timeline.md`, "NOT to be used").

### 1.7 Cleared numbers, and what is never shown

| Cleared (may appear as text) | Source |
|---|---|
| "12 drafted, 3 sent" (in the Newsletter status line) · "1 live" (in the Websites and Shopify status line) | `BRIEF.md` Owner rules, D2 |
| The years of the timeline (2018, 2020, 2023, 2024, 2026) | `BRIEF.md` Owner rules; `timeline.md` |
| Row ordinals 01–14 and 1–7 | `BRIEF.md` Owner rules |

| Never shown | Why |
|---|---|
| His city | Owner rule. "Remote" is the word. A client's place in `projects.ts` ("Artilect, Dubai") stays as written |
| Project counts (the 4 / 1 / 1 / 3 / 4 / 1 split, "14 projects", "7 services" as text), years of experience, money, volumes, percentages, team sizes, reply times, subscriber or open rates | Not cleared (`BRIEF.md`). `site.ts` · `featuredWork.range` "Five stops" is a count and is not used |
| Hero stats, prices, "from" prices | Owner decisions A6, D1 |
| Testimonials, client logo strip, star ratings | None on file (`BRIEF.md` B4) |
| New names: the school, the university, the newsletter's own name, email or image platforms, the advertiser | Ask first. Newsletter is "a weekly AI newsletter for Rohit Khatri AI" |
| The reference's look, words, giant wordmark behind the portrait, yellow, type, code | Lift nothing (`BRIEF.md` D) |

### 1.8 Pictures that exist

| File | Use | Caption |
|---|---|---|
| `intake/portrait/portrait-hero.jpg` (800 × 1000), `portrait-hero-large.jpg` (1200 × 1500), `portrait-hero.mp4` (864 × 1080, 5 s) | Hero, "My path" | Real photo |
| `intake/work/aipreneurs-home-full.jpg`, `opus-edge-home-full.jpg` | Work rows 01 and 11 | Real captures; Opus Edge also "preview store, stock photos, sample products" |
| `intake/work/stop-02…05.jpg`, `intake/lab/*.jpg` | Optional | "Illustration, not a screenshot" |

### 1.9 FAQ inventory (every question, verbatim)

Doubt codes (from `BRIEF.md` C2 and playbook §6): **REAL** "Is this real or a demo?" (C2-1) · **COST** "What will it cost?" (C2-2) · **OWN** "Can my team run it after he leaves, and who owns it?" (C2-3) · **FIT** "Do you do exactly what I need?" · **WHO** "Who will actually do it?" · **SAFE** "What if it goes wrong?" · **LIGHT** "I only have a quick question / I am not ready to talk." Answers are taken verbatim from the same file at build time.

| # | Question (verbatim) | Service · file | Doubt |
|---|---|---|---|
| 1 | Do you rebuild existing themes or only start new ones? | Websites · `services.ts` | FIT |
| 2 | Can my team add pages after you leave? | Websites · `services.ts` | OWN |
| 3 | Do you design it or only code it? | Websites · `services.ts` | FIT, WHO |
| 4 | Should this be Shopify or a custom site? | Websites · `services.ts` | FIT, LIGHT |
| 5 | How is a build priced? | Websites · `services.ts` | COST |
| 6 | Is it fully automatic? | AI content · `services.ts` | REAL, SAFE |
| 7 | Will it sound like me? | AI content · `services.ts` | FIT, SAFE |
| 8 | Do I have to be on camera? | AI content · `services.ts` | FIT, LIGHT |
| 9 | Who owns the content and the accounts? | AI content · `services.ts` | OWN |
| 10 | Can it make carousels as well as video? | AI content · `services.ts` | FIT |
| 11 | What happens when the agent does not know the answer? | Agents · `services.ts` | SAFE |
| 12 | Will customers know they are talking to an AI? | Agents · `services.ts` | SAFE |
| 13 | Can it change an order or take a payment? | Agents · `services.ts` | SAFE, FIT |
| 14 | Does it replace my support team? | Agents · `services.ts` | FIT, SAFE |
| 15 | How do you test it before real customers reach it? | Agents · `services.ts` | REAL, SAFE |
| 16 | We are not technical. Can we run it ourselves? | AI tool kits · `services.ts` | OWN |
| 17 | What is an input gate? | AI tool kits · `services.ts` | FIT |
| 18 | Is a prototype the same as a finished tool? | AI tool kits · `services.ts` | REAL |
| 19 | Can it connect to software we already use? | AI tool kits · `services.ts` | FIT |
| 20 | Where does our data go? | AI tool kits · `services.ts` | SAFE, OWN |
| 21 | What happens when a step fails? | Ops · `services.ts` | SAFE, REAL |
| 22 | Do we have to change the tools we use? | Ops · `services.ts` | FIT |
| 23 | Can you tell us what to automate before we commit to a build? | Ops · `services.ts` | COST, LIGHT |
| 24 | Who looks after it once it is live? | Ops · `services.ts` | OWN |
| 25 | Is this only for e-commerce? | Ops · `services.ts` | FIT, REAL |
| 26 | Why do my channel reports not match my orders? | Analytics · `services.ts` | FIT |
| 27 | Does this replace my analytics or ads dashboards? | Analytics · `services.ts` | FIT |
| 28 | Will it tell us what to do? | Analytics · `services.ts` | SAFE |
| 29 | Where is the data stored? | Analytics · `services.ts` | OWN, SAFE |
| 30 | Is the newsletter fully automatic? | Newsletter · `intake/newsletter.md` (assumed) | REAL, SAFE |
| 31 | How do you stop it from inventing facts? | Newsletter · `intake/newsletter.md` (assumed) | SAFE |
| 32 | Who owns the list and the account? | Newsletter · `intake/newsletter.md` (assumed) | OWN |

Coverage: COST 2 questions only (5, 23) and 5 is the one the owner's rule names, so it leads; REAL and OWN are well covered; WHO has one weak match (3), so "Who will actually do it?" is answered by the four `about.blocks` and the portrait, not the FAQ. The FAQ section is an accordion: the art director picks the order (a short list first, rest behind "more"). The count of questions is never printed. Note: a few answers (14, 20, 21) refer to a "main example" or the person's own pilot; all are verbatim and carry real status.

## 2. Not available: placeholders and owner questions

Every row ships as a visible `[needs client input]` tag (at most one placeholder line per component above the footer). Also add to `missing.md` before the build (that file lives outside this task's write scope; the PM adds it).

| # | Missing | Shown until answered | Owner question (short options) |
|---|---|---|---|
| Q1 | WhatsApp number for Book a call | `[WhatsApp number needed]` on the button's note; email with copy button works | The CV number / another number |
| Q2 | Newsletter "3 sent" vs the folder's log listing 4 | His line "3 sent" | 3 / 4 |
| Q3 | Timeline: may the university and the school be named; may the Green Soul job title be shown; is "outside work hours" said | Degree and school row without names; "Green Soul" without a title | Name both / name none / name the university only |
| Q4 | Reply time under the button | No reply promise. Slot reads `[reply time needed]` only in the review build, not as a promise | "Within a day" / another / none |
| Q5 | May the newsletter be named | "a weekly AI newsletter for Rohit Khatri AI" | Yes (name) / no |
| Q6 | Status lines of Websites and Shopify (does not name the CONCEPT) and AI tool kits (its CAD bridge is a PROTOTYPE) | Owner's wording as written | Keep / change to match |
| Q7 | The workflow audit as a visible first step (it is in `site.ts`, not among the 7) | Not shown until he says | Show under the services / skip |
| Q8 | Prefilled WhatsApp message wording. Proposed, `assumed`: "Hi Sarthak, I saw your site and would like to talk about [service]." | The proposed line | Keep / rewrite |
| Q9 | Testimonials | Section left out. Never invented | Send quotes later / none |
| Q10 | Client logos | Strip left out | Send cleared logos / none |
| Q11 | Hero stats | None shown | Clear a number / none |
| Q12 | Prices | "Scoped before priced" on every card | Unchanged (decided) |
| Q13 | Is the page's opening proof line "live work" named (the AiPreneurs School store has a public link) | Proof line from `projects.ts` row 01 | Confirm |
| Q14 | Social links (handle @sarthakdhama.ai exists, no URL on file) | Handle as text only, no link | Send URL / skip |

## 3. Baseline: what the reference and Portfolio V2 do on a phone

There is no live site, so there is no 20-point score of a live page and no `--live` run. The baselines are the reference and V2, from files already captured. 390 × 844 phone.

| | Reference heynesh.com | Portfolio V2 (his earlier build, not deployed) |
|---|---|---|
| First phone screen | Header: wordmark, yellow "Book a Call" pill, menu icon; portrait with giant wordmark behind; "7+ years" stat; H1 "Webflow, Applied Differently." at y 491 px (`reference/heynesh/cro-probe/heynesh-home.json` · `phone.h1`; `sell-probe/heynesh-home.jpg` screen 1) | Header: wordmark and MENU; H1 "I BUILD THE SYSTEMS BEHIND THE BUSINESS." above the portrait; eyebrow, positioning line, dark "See featured work" button at about y 686 px; two text links "Discuss a build", "How I work" at about y 737 px; no WhatsApp, no Book a call (`intake/v2-look/hero-390.png`, read by eye, not measured) |
| The action | "Book a Call" pill sits in the header on every screen of the filmstrip (`sell-probe/heynesh-home.jpg`, screens 1 to 8). `sell-probe` read it at 351 ms (`metrics.intro.cta`) | "See featured work" is the primary; the contact action is a text link, "Discuss a build" (`hero-390.png`) |
| Page length | 12.9 screens (`sell-probe/heynesh-home.json` · `metrics.lengthScreens`); 12.3 screens, 10402 px (`cro-probe/heynesh-home.json` · `phone.screens`) | 24263 px, 28.7 screens (`intake/v2-look/home-390-full.png`, 24263 / 844). Against the playbook limit of ≤ 10 (§9) |
| Longest stretch with no contact control | Probe: 11.5 screens (`sell-probe` · `longestNoSell`). **Probe miss:** the header pill is fixed on every screen of the filmstrip, so the true stretch is near 0 | Not probed; the header carries MENU only, so no contact control follows the reader (`home-390-full.png`) |
| Probe misses | Both probes counted no "Book a Call": `sell-probe` check "no button matching "Book a Call" found" while `metrics.intro.cta` is "Book a Call"; `cro-probe` "no CTA found" and "no sticky CTA on the phone after the first screen" while the filmstrip shows the pill. Likely cause: the pill is a link, not a `<button>`. **Fix the build so a probe can find it: a real `<a>` or `<button>` with the text "Book a call"** | n/a |
| Headline readable | `sell-probe` "no readable headline in the first 6 s" (limit 1500 ms) though the H1 is in `cro-probe` at y 491: a probe miss on a heavy intro, not a design pass | Not measured |
| Pinned scroll | 0 screens (`sell-probe` · `pinnedScreens`) | Not measured |
| Tap targets under 44 px | 16 on the phone, all slider dots, e.g. 37 × 4 and 19 × 4 at y 9255 (`cro-probe` · `phone.smallTargets`); 8 on desktop | Not measured; the two text links look under 44 px tall in `hero-390.png` (to be measured on the build) |
| Pop-up in 8 s, sticky CTA, events | No overlay; no sticky bar found by probe; 0 tracked events (`cro-probe` · `phone.overlay`, `sticky`, `tracked`) | Not measured |
| Price | "$3,000" at y 5770 (about 6.8 screens down) (`cro-probe` · `phone.price`); this site shows none | None |
| Page weight | Video 67193 kB (about 67 MB), JS 495 kB, images 655 kB (`capture/report.json` · `weight`). This page's preview must stay light | n/a |

**What this means for the new page.** Keep from the reference: a contact pill in the header from the first second, a portrait first, a phone length near the limit. Fix from V2: Book a call is the primary and sits in the first screen, not a text link at 737 px. Avoid from both: a page longer than ≤ 10 screens (reference 12.9, V2 28.7) and tap targets under 44 px.

**Three numbers a founder will feel**
1. V2 on a phone is 28.7 screens long; the limit is ≤ 10 (`intake/v2-look/home-390-full.png`).
2. V2's first screen has no way to contact him: "Discuss a build" is a text link at about 737 px (`hero-390.png`). The new page must carry Book a call inside the first 844 px.
3. The reference's phone page is 12.9 screens, with 16 tap targets under 44 px (`sell-probe`, `cro-probe`): the thing being followed is already over the limit and must not be copied for length.

## 4. Must-have elements

Status: ✅ have · ◐ partial · ✗ missing. "Live site" for a new site means the closest baseline (reference, V2). "Applies" or "dropped" with a reason. **In the new page** is left for the art director.

### Every page
| ID | Element | Live site | Facts (source file) | Applies? | In the new page (section) |
|---|---|---|---|---|---|
| S1 | Announcement bar | ✗ both | Nothing to announce: no shipping, returns or offer; no reply time is promised (`BRIEF.md` A7) | **Dropped:** nothing true to carry | None (dropped: nothing true to carry) |
| S2 | Header: search, account, bag | Reference ◐ (wordmark, Book a Call pill, menu); V2 ◐ (wordmark, MENU) | Wordmark "Sarthak Dhama" (`BRIEF.md` E1); Book a call (A5) | **Applies, trimmed:** wordmark + Book a call pill + a short menu (≤ 7). Search, account, bag dropped: nothing to search, no account, no bag | `header`: wordmark (Archivo, expanded), an outline "Book a call" key (44 px target; outline so the hero button is the one solid in screen 1), Menu sheet with 6 anchors (My path · Work · What you get · Services · FAQ · Contact). 56 px on phones |
| S3 | Bag drawer | ✗ | n/a | **Dropped:** nothing is bought on the page | None (dropped) |
| S4 | Search | ✗ | n/a | **Dropped:** one page; the menu anchors suffice | None (dropped) |
| S5 | Contact path | Reference ◐; V2 ◐ (text link) | WhatsApp prefilled message naming the service (number pending, Q1, Q8); email `person.email` with copy button; no phone printed (`BRIEF.md` F2) | **Applies** | Every "Book a call" (header, `hero`, each `services` card, bottom bar, `contact-footer`) is a real `<a>` from `lib/wa.js`: `wa.me/<number>?text=` naming the service once the number arrives; until then a `mailto:` to `person.email` with the subject "Book a call: [service]" (a `wa.me` link with no number opens a share sheet, so it is never shipped) and a `[WhatsApp number needed]` tag under the hero button. Email + Copy in the bar and `contact-footer` |
| S6 | Footer: policies, contact, payment marks | Reference ✅ (email, copy button); V2 ◐ | Email + copy button, call link, "Sarthak Dhama"; no privacy page in v1, nothing is collected (`BRIEF.md` F4) | **Applies, trimmed:** contact + name + remote. Policies and payment marks dropped. "Open questions" block (§2) in the review build only | `contact-footer`: Book a call, the email as live text with a Copy key (stamps "Copied", `aria-live`), "Sarthak Dhama · Remote"; review build only: one collapsed "Open questions" row |
| S7 | Sticky phone bar | Reference ◐ (header pill stays on screen); V2 ✗ | Book a call (`BRIEF.md` A5); gate: longest stretch with no contact control is 0 (playbook §9) | **Applies:** pill in the header counts only if it is a real link the probe can find; add a bar once the hero's button leaves the screen; hidden over the footer | Bottom bar (`mountBar`): "Copy email" (outline) + "Book a call" (solid), 64 px, from the moment the hero button leaves (my-path to faq); the header key hides while it shows; the bar hides over `contact-footer` |
| S8 | Page title and description | Reference ✅ (specific title and description, `capture/report.json`) | Description: `site.ts` · `metaDescription`; title from `person` + `person.title`; OG image from the portrait; one H1; `noindex` (`BRIEF.md` F3); no city | **Applies** | Page head: "Sarthak Dhama · AI Consultant", `metaDescription`, OG cropped from `portrait-hero-large.jpg`, one H1 (the positioning line), `noindex,nofollow`, JSON-LD Person with no address |
| S9 | Events | Reference ✗ (0 tracked) | `design/MEASUREMENT.md`: `data-track` on Book a call, See work, email copy, the sticky bar | **Applies** | Event list in DESIGN-DIRECTION §7 (`home_hero_book`, `home_hero_seework`, `home_row_service`, `home_card_book`, `home_bar_book`, `home_bar_copy`, `home_footer_book`, `home_footer_copy` and the rest); builder updates `MEASUREMENT.md` |
| S10 | Honest links | n/a | Live link: theaipreneurs.school (row 01). Preview link: opusedge.in (row 11, marked "preview store"). No other project has a link; no service page exists | **Applies:** no dead links; marked before the tap | `hero` proof ticket and `selected-work` rows 01 and 11: "↗" plus a visually-hidden "leaves this page"; row 11 also "preview store". No other outbound link |

### Home
| ID | Element | Live site | Facts (source file) | Applies? | In the new page (section) |
|---|---|---|---|---|---|
| H1 | Hero: product, category in live text, CTA, proof | Reference ◐ (headline "Webflow, Applied Differently." names the tool, not the buyer; stat "7+ years"); V2 ◐ (H1 is a slogan; the positioning line below names the services) | Positioning line (§1.1) names the services in live text; audience from `about.blocks[0]`; portrait (§1.8); proof line from row 01 (LIVE, theaipreneurs.school); **no stat**; Book a call + See work (A5) | **Applies**, Book a call visible in 390 × 844 | `hero`: H1 = positioning line (y 314–524), portrait 184 × 230 at the right, LIVE proof ticket beside it, "Book a call" solid + "See work" outline (y 540–592). See §5 |
| H2 | Trust strip under the hero | Reference ◐ (client logos, stat); V2 ✗ | No logos or numbers. Replace with the safeguards strip under the action (§1.5) and the stamp legend | **Applies, changed:** safeguards, not logos or counts | No strip under the hero (screen 1 is full: the plan's service row sits there). Safeguards: three verbatim under Book a call in `contact-footer`, and each service's own three inside its opened card. Stamp legend: the status rung strip in `selected-work` |
| H3 | Shop by category, "which one is mine?" | Reference ✅ (three service cards); V2 ◐ ("What I build" list) | The 7 service cards (§1.4), each stamped and "Scoped before priced" | **Applies, as the services section** | `service-row` (7 anchor links in screen 1) and `services` (7 scope sheets, status line in the stamp grammar, "Scoped before priced", own Book a call) |
| H4 | Product rail with quick add | n/a | The numbered Selected work rows (§1.3) take this place | **Dropped as a product rail; replaced by Selected work** (nothing to add to a bag) | Replaced by `selected-work` (14 numbered rows, tag links to the service card) |
| H5 | What makes it different | Reference ✅ ("What You Get?"); V2 ◐ (About blocks) | The four blocks (§1.2) | **Applies** ("What you get") | `what-you-get`: four scope clauses, verbatim, a tick drawn on each |
| H6 | Proof block | Reference ◐ (testimonials, logos); V2 ◐ (stamped project cards) | Stamped rows (§1.3), two real captures (§1.8), illustrations captioned. No reviews, no ratings (§1.7) | **Applies** (Selected work) | `selected-work` (the signature, The Live Line): LIVE rows 01–04 on the lit navy band, the rest on paper in the stamp grammar; captures in rows 01 and 11 (top crop closed, full page on open) |
| H7 | Offers that exist | Reference ✅ (priced cards) | No prices. The workflow audit as a fixed-scope first step (§1.6) only if Q7 says yes | **Applies conditionally** (Q7) | Only if Q7 = show: one line under the `services` heading with "Ask about an audit" (`site.ts` audit.cta) opening the same chat prefilled "Workflow audit" (+0.15 screen). Until then: the FAQ answer "Can you tell us what to automate…" |
| H8 | Founder or story | Reference ✅ (timeline); V2 ◐ | Portrait; `about.lead`; "My path" rows (§1.6) with the held-back names (Q3) | **Applies** (hero + My path) | `hero` portrait + `my-path` (3 dated rows on the wire, Green Soul's four stamped work links) |
| H9 | FAQ | Reference ✅ (accordion) | The inventory in §1.9, answers verbatim | **Applies** (accordion) | `faq`: 8 questions, "How is a build priced?" first, native accordion, no scroll jump |
| H10 | Email or WhatsApp capture | Reference ✗ | The WhatsApp link (S5). No form, no field, no consent line: nothing is collected (`BRIEF.md` F3) | **Applies as the WhatsApp link only; email capture dropped** | Book a call links only (S5); no form anywhere |
| H11 | Closing CTA | Reference ✅ (footer email) | `contact.headline` "Tell me what you want built."; Book a call; email copy button; safeguards under the action | **Applies** | `contact-footer`: headline + body verbatim, Book a call solid, three safeguards, email + Copy, all inside one 844 px screen |

Not in the owner's section map and left out: testimonials slider, client logos, hero stats (`BRIEF.md` D1).

### Category add-ons (service-lead-gen, `library/pm/categories/service-lead-gen.md` §2, §6, §9)

| Element | Live site | Facts (source file) | In the new page (section) |
|---|---|---|---|
| Reply promise beside the action | ✗ both | **None on file** (`BRIEF.md` A7). Placeholder `[reply time needed]` (Q4); never a made-up time. `contact.body`: "I reply by email, and I work with clients remotely." | `contact-footer`: `contact.body` verbatim beside Book a call; no time anywhere. `[reply time needed]` only inside the review-build "Open questions" row |
| Prefilled WhatsApp message that names the service | ✗ | Proposed text (Q8); each service card's action fills its own service name; the hero names none. Number pending (Q1) | Every Book a call via `lib/wa.js`: cards name their service; header, hero, bar and closing block say "a build". Email fallback carries the same name in the subject |
| Email with a copy button | Reference ✅ (footer) | `person.email` | Bottom bar ("Copy email") and `contact-footer` (live text + Copy key, "Copied" confirmation) |
| Safeguards under the action | ✗ | §1.5, verbatim; the hero shows the three most useful for a first visit | `contact-footer` under Book a call (three verbatim) and each opened `services` card (its own three). **Not in the hero:** screen 1 holds the plan's service row instead (no room inside 844 px) |
| Status stamp on every project and service; legend for qualifiers (dashed) | ✗ | §1.3, §1.4 | Stamp grammar (DESIGN-DIRECTION §1): `hero` proof, `my-path` links, all 14 `selected-work` rows, all 7 `services` status lines. Legend: the status rung strip in `selected-work` |
| Illustration captions | ✗ | "Illustration, not a screenshot" (`site.ts` · `featuredWork.diagramNote`) | Opened `services` cards 1, 3, 4, 7 (if Q11 = use) and the code-drawn flows in opened rows / the desktop monitor |
| "Scoped before priced" on every card; FAQ "How is a build priced?" | ✗ | `BRIEF.md` A6; `services.ts` | Every `services` sheet's actions row; `faq` row 1 |
| Sticky contact bar once the first button leaves the screen | ◐ reference | S7 | Bottom bar (S7) |
| Gate check for the PM: first service card ≤ 2.5 screens and first proof ≤ 1.5 screens (playbook §9) while the owner's order puts services after Work. **Open for `SELL-PLAN.json`** | n/a | Playbook §9; `BRIEF.md` D1 | Settled in `SELL-PLAN.json` (senior's pick A): first proof at screen 0.2 (the LIVE ticket), all 7 services linked from screen 1 (`service-row`), first service card at ≈ 4.2 screens (≈ 3,538 px, gate 3,700) |
| `noindex` and private preview | n/a | `BRIEF.md` F3 | Page head + `X-Robots-Tag` on the preview host |

## 5. First phone screen (390 × 844), per page

Filled by the art director, 2026-11-29, from `SELL-PLAN.md` (home, first phone screen) in concept A "Real Status" (the layout holds for B and C; only the look changes). Sketch: `DESIGN-DIRECTION.md` §5.

| Page | What (live text) | For whom | Proof | Primary CTA (wording) | What must be inside 844 px |
|---|---|---|---|---|---|
| Home | Eyebrow "AI Consultant · Hands-on builder"; H1 = the positioning line verbatim, its service nouns ("AI systems", "websites and stores", "the automations") set heavier | "brands and service businesses", inside the H1 | LIVE stamp · "AiPreneurs School" · "Shopify store with its own section system" · "theaipreneurs.school ↗", in a ticket beside the portrait. No stats, logos or reviews | **"Book a call"** (the one solid button; header key is an outline) · "See work" (secondary) | Header 0–56 (wordmark, Book a call key, Menu) · portrait 68–298 · proof ticket 170–298 · H1 314–524 (top ≤ 600) · Book a call + See work 540–592 (bottom ≤ 672) · `[WhatsApp number needed]` 598–618 · the 7 service links 634–810 (≤ 176 px; if the H1 wraps to 7 lines the row moves to 844–900, above My path). At 375 × 667 the header key keeps Book a call in view |

## 6. Ship bar

Design rubric ≥ 32/40 with no dimension below 3 · **CRO ≥ 17/20 with every ★ item met** (item 19 "bag flow" is read as "every primary CTA, WhatsApp link and email copy carries `data-track`") · phone motion gate PASS · fact check pass · at most one placeholder line per component above the footer · Lighthouse mobile ≥ 85 · Book a call inside the first 844 px, as a real link a probe can find.
