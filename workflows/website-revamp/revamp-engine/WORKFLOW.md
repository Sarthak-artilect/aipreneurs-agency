# Revamp workflow

The proven sequence from Kritika Khurana Jewels (KK) and Underneat, led since 2026-11-26 by a product manager (`revamp-pm`) who owns whether the site sells. Every brand runs it in **its own folder and its own private repo**, created by stage 0. Run the stages in order; don't skip the owner gate.

```
PM brief ──► team (auditor ∥ researcher ∥ specialists) ──► PM sell plan ──► pm-check
                                                              │  (asks the senior only when stuck)
owner gate ◄── PM sign-off ◄── motion director ◄── art director (designs inside the plan)
    │
    └──► build ──► critic ∥ fact-check ∥ CRO + sell-probe ──► fix ──► PM acceptance ──► pitch
```

| # | Stage | Where | Who / what | Output | Done when |
|---|---|---|---|---|---|
| 0 | **Intake** | Revamp-Engine | `node engine/tools/new-brand.js <url> --name "Brand" --repo` (a new site: `--new --name "Brand" --ref <competitor url>`, see "New site" below) | `01_Projects/<slug>-revamp/` (or `<slug>-site/`) with engine, agents, library, brand docs, `ENGINE.json`; private repo `Sarthak-artilect/<slug>-revamp` | Repo pushed |
| 1 | **Crawl + live baseline** | brand folder, local | `npm ci` · `node engine/crawl/index.js <url> --slug <slug>` · contact sheet · `shoot.js` before shots · Lighthouse live (mobile + desktop) | `source/` (pages, content, products, collections, navigation, tokens, assets, `missing.md`), `contact-sheet.jpg`, `audit/before/`, `audit/lighthouse/live-summary.md` | `missing.md` reviewed and hand notes added (₹0 items, ratings, conflicts) |
| 2 | **Scaffold** | brand folder, local | Pick pages from the data: the collection that best represents the brand, and the product with the strongest imagery or reviews. Then `node engine/tools/new-client.js <slug> --name --origin --collection --product` | `client.json`, `CLOUD-BRIEF.md` (fill its brand notes), `design/` templates (`SELL-PLAN.json`, direction, rubric, `CRO-SPEC.md`, `MEASUREMENT.md`), preview scaffold with the store shell (bag drawer, tracking, sticky bar) | `npm run build -- <slug>` and `snap.js` pass |
| 3 | **PM brief** | local, this session | `revamp-pm` (mode `brief`): `node engine/tools/sell-probe.js <slug> --live` · `cro-probe.js <slug> --live` · picks the category playbook (`library/pm/categories/`) and store type · answers the seven questions · diagnoses · staffs the team | `client.json` → `category` · `audit/sell-probe/*-live.json` + filmstrips · `design/SELL-PLAN.json` (category, shopper, diagnosis, hero products, team) | At least three problems, each with a measured number and a source; every team member has a task, one deliverable and acceptance checks |
| 4 | **Team: audit ∥ research** | local (in parallel); live checks required | The members the PM named. Usually `revamp-auditor` (page-by-page audit, sell path against the category's gate numbers, verified facts) and `revamp-researcher` (the category's best stores measured with `sell-probe.js --url`, then the award-level design references). A specialist only when the playbook raises a question nobody covers | `audit/report/<page>.md` + `SUMMARY.md` (keep-list, top 10 fixes, CRO score and sell-path numbers of the live site) · `design/CRO-SPEC.md` §1–4 · `research/<category>-references.md` (sell benchmark table first) | The PM accepts each deliverable against its checks (one correction round) |
| 5 | **Sell plan → direction → motion** | local, with Sarthak (as on KK) | `revamp-pm` (mode `plan`) writes every page in selling order from the playbook and runs `node engine/tools/pm-check.js <slug>` until PASS; asks `revamp-growth-lead` only when stuck. Then `revamp-art-director` → `revamp-motion-director` design **inside the plan**; `revamp-pm` (mode `signoff`) checks they kept it (workflow `revamp-direction` runs 3–5) | `design/SELL-PLAN.json` + rendered `SELL-PLAN.md` · `design/DESIGN-DIRECTION.md` (draft), rubric rows 1–2 · `design/CRO-SPEC.md` completed | `pm-check` PASS: first buyable product, lead-in, longest stretch with nothing to buy and pinned scroll all inside the category's numbers (page length is a guide: reported, never a gate) · concept argued from the brand's own data · every moment has a technique, cost, reduced-motion state, a **phone translation** and a sell-path cost · **every must-have element has a section** |
| ⏸ | **Owner gate** | Sarthak | Read `SELL-PLAN.md` first (who lands, what they meet and in which order), then the direction, the audit summary and the conversion spec | Status `approved` on the plan and the direction, with decisions recorded, or change notes | Approved |
| 6 | **Build loop** | cloud Run B (or local) | workflow `revamp-loop`: foundation (with the store shell), then per page `revamp-evidence` writes the page package (`engine/tools/page-package.js`) → `revamp-builder` (ends with `engine/tools/evidence.js run`) → `revamp-evidence` verifies the shared evidence against the current sources (a failed probe is the deterministic floor: a fix round, no reviewers) → `revamp-critic` ∥ `revamp-fact-checker` ∥ `revamp-cro-reviewer` (reuse the verified evidence, otherwise run `cro-probe` and `sell-probe` themselves) → fix grouped by section, conversion first (max 2 rounds, floor fixes included) → `revamp-pm` (mode `accept`, one correction round). `evidence: false` runs the loop as it was | `preview/src/sections/*`, scores per round in commit messages, `audit/sell-probe/<page>.json` + filmstrip, `audit/evidence/<page>.json`, `design/packages/<page>.md` | Each page ≥ 32/40, no dimension < 3, facts pass, **mobile parity PASS** (`engine/tools/motion-parity.js`), **CRO ≥ 17/20 with every ★ item met and no must-have missing** (`engine/tools/cro-probe.js`), **sell probe with no ✗** (`engine/tools/sell-probe.js`) and **the PM's acceptance** |
| 7 | **Pitch pack** | cloud Run B | Lighthouse on the preview, `snap.js` | `audit/report/BEFORE-AFTER.md` (Lighthouse, CRO score and sell-path numbers, live vs preview), `audit/after/`, `PITCH.md`, `SHOPIFY-IMPLEMENTATION.md` | Committed |
| 8 | **Owner review + refine** | local | `/revamp-page <slug> <page> "instruction"`; `/revamp-pm <slug>` for a sell-path audit or pass; `/revamp-cro <slug>` for a conversion pass; tag versions `v1`, `v2` | Targeted section changes, one commit each | Sarthak happy to send |
| 8b | **Outreach kit** | brand folder, local | `/revamp-outreach <slug>`: `revamp-pitch-writer` writes the spine and fills one brief (reading `library/pitch/`), `engine/tools/outreach.js` and `outreach-film.js` build, `revamp-pitch-critic` reviews | `outreach/`: `deck.pdf` + `deck.html` + 7 page images (and their phone-size copies), `SPINE.md`, `MEASURED.md`, `audit.html` (the detailed audit page), `video-script.md` + `storyboard.png` (60 s), `video/walkthrough-*.mp4`, `email.md`, `check.json` | Check says READY (no `[needs …]` gap, no promised lift, every claim sourced, film recorded) and Sarthak approves. **Hosting and sending are his actions** |
| 9 | **Feed back to the engine** | Revamp-Engine | Copy research to `library/research/<category>.md`, direction to `library/directions/`, the measured stores into the playbook's benchmark table (`library/pm/categories/<category>.md` §10), add the brand to `library/patterns/brands.json`, run `catalog-sections.js`, add generic helpers to the starter, add lessons to `LEARNINGS.md`. An owner review that contradicts a playbook goes into the playbook | Engine commit | Next brand starts ahead |

## The product manager (every project)

Eleven brands shipped with design scores of 32–37 and CRO scores of 17–20, and the owner's verdict was still: they impress, they do not sell. Every brand got the same page recipe, the concept was written before anyone asked how this category buys, and no gate measured how far a thumb travels before a product can be bought. On one home page a visitor from an ad scrolled three screens with the page pinned on one product and met the first product grid on screen 7. The PM layer fixes the order of decisions: **who lands and how this category buys → the page structure and its numbers → the look inside it.**

| Piece | What it does | File |
|---|---|---|
| The PM's mind | How a D2C product manager decides: metric tree, seven questions, decision rules, briefs, when to ask a senior | `library/pm/PM-MINDSET.md` |
| Category playbooks | One per category: the shopper, what sells it, page blueprints in selling order, first screens, proof, objections, motion that helps or hurts. Pick with `library/pm/README.md` | `library/pm/categories/` |
| Gate numbers | The limits a page must meet, per page type and category | `library/pm/gates.json` |
| The sell plan | Per brand: category, shopper, diagnosis, every page's sections in order with screens, pinned scroll, motion level and an acceptance check; the team | `design/SELL-PLAN.json` → `SELL-PLAN.md` |
| Plan check | Fails a plan that breaks the numbers, before anything is designed. Renders the owner's view | `node engine/tools/pm-check.js <slug>` |
| Sell probe | Scrolls a 390 × 844 phone half a screen at a time and measures the built page: first product, 4th product, products in the first 3 screens, the longest stretch with nothing to buy, pinned scroll, pictures painted on arrival, first readable headline, and page length as a guide. `--live`, `--base <url>` and `--url` are read-only | `node engine/tools/sell-probe.js <slug> [page]` |
| Sell compare | Live site against the new store, number by number, re-judged with today's gate numbers from saved probe runs. The table for the PM audit, the owner gate and the pitch pack | `node engine/tools/sell-compare.js <slug>` |
| The team | The PM staffs it per brand (at most four), briefs each member with a deliverable and acceptance checks, and accepts or sends back | `team` in the plan |
| The senior | `revamp-growth-lead` answers one question when the PM is stuck: no playbook, a failing plan, a looser gate, conflicting evidence, an owner instruction against the playbook | `senior` in the plan |

- **Who decides what.** The PM: what the visitor meets, in which order, how large, and what counts as done. The art director: how all of it looks. The motion director: how it moves, inside the plan's pinned-scroll and first-second budgets. Nobody reorders the plan quietly; a row that blocks a great concept is raised, not worked around.
- **A looser gate needs the senior.** The PM may tighten a number alone. Loosening one is recorded with the senior's answer, and `pm-check` fails without it.
- **The design bar stays.** Design ≥ 32/40 and the KK benchmark still apply. "Sell first" changes where the signature moment lives, not whether there is one.
- **Older brand folders** do not have the layer: `/revamp-pm <slug>` copies it in and audits.

## Models and credits (every project)

The engine does not depend on the session's model. Every agent is pinned to a tier in `engine/models.json`, and the judgement that used to live in a strong model's head lives in files and scripts: playbooks, gate numbers, `pm-check`, `sell-probe`, `cro-probe`, `motion-parity`, and a fixed output shape at every handoff.

| Profile | Decides (PM, senior, art, motion, critic) | Builds (builder, pitch writer) | Checks (auditor, researcher, CRO, facts) | Use |
|---|---|---|---|---|
| `max` | session model | session model | session model | Everything on whatever the session runs. Highest cost; results change with the session model |
| `quality` | opus | opus | sonnet | A build that keeps missing the design bar |
| **`balanced`** (default) | opus | sonnet | sonnet | The normal run |
| `lean` | sonnet | sonnet | haiku | Only Sonnet available, or a cheap first pass |

`node engine/tools/models.js` shows the current profile; `node engine/tools/models.js <profile>` switches it. What keeps a run cheap, in order of effect: the probes are scripts and cost no tokens; category research is done once and kept in the playbook, so a brand only measures and updates; a plan is checked in a second before a build spends anything; fix rounds are capped at two plus one PM correction; the team is capped at four and the senior at one question per stage.

## New site (no live site to revamp)

`/revamp new "<idea>" --ref <competitor url>` runs the same stages with these differences:

| Stage | What changes |
|---|---|
| 0 | `node engine/tools/new-brand.js --new --name "Brand" [--ref <url>,<url>] [--repo]` creates `01_Projects/<slug>-site/` with `clients/<slug>/BRIEF.md` and `reference/refs.json` |
| 1 | No crawl of the brand. Fill `BRIEF.md` (ask only the ★ rows that are missing, with short options). Each reference: `node engine/crawl/index.js <ref> --slug <slug> --out clients/<slug>/reference/<name> --max-pages 25 --no-images`, then `node engine/tools/sell-probe.js --url <name>-home=<ref> --out clients/<slug>/reference/<name>/sell-probe`. References teach structure, never the look |
| 2 | `node engine/tools/new-client.js <slug> --name "Brand" --pages home,pricing,feature=features/<x>` (any page set; the pages come from `library/pm/NEW-SITE.md` §4) |
| 3–5 | Workflow `revamp-direction` with `mode: "new"`. The PM reads the brief and the reference teardowns, picks `app-saas-landing`, `service-lead-gen`, `d2c-launch` or a store category, and plans the cold start: what counts as proof when there are no customers yet. The researcher does one teardown per reference |
| 6–7 | The same loop. Pages whose action is a sign-up or an enquiry are measured as `landing`: the action in the first screen, no long stretch without it. `lib/forms.js` in the starter handles forms |

Facts come only from `BRIEF.md` and `intake/`. A new product has no proof yet and the site says so honestly: no invented customers, counts, reviews or logos.

## Mobile motion parity (every project)
Most visitors are on a phone, so every animation must give the same feel there. The rules, the desktop → phone translation table and the budgets are in `library/motion/MOBILE-PARITY.md`. The motion plan gives each moment a phone translation, the builder builds both variants in one pass, and the critic runs `node engine/tools/motion-parity.js <slug> <page>` as a hard gate. Run it again on the real store or dev-theme URL before launch (`--out <dir> page=<url>`).

## Conversion (every project)
A revamp is pitched as a store that converts, not only as a concept. On Only What's Needed the first build scored 32/40 and Lighthouse 90+, and the owner still rated it 5/10: the price and the button were below the first phone screen and the bag was a toast. The conversion layer is now part of every stage:

| Stage | What happens | File |
|---|---|---|
| 3 Audit | The live site is measured and scored out of 20; every must-have page element is marked have / partial / missing | `design/CRO-SPEC.md` §1–4, `audit/cro-probe/` |
| 5 Direction | Every must-have gets a section; the first phone screen of each page is specified | `design/CRO-SPEC.md` §4–5, `DESIGN-DIRECTION.md` §5 |
| 6 Build | The starter ships a working bag drawer, event tracking and a sticky phone bar; the CRO reviewer scores every round | `engine/templates/CRO-CHECKLIST.md` |
| 7 Pitch | Live score vs preview score, with the measured numbers | `BEFORE-AFTER.md`, `PITCH.md` |

- **The 20-point checklist:** `engine/templates/CRO-CHECKLIST.md`. Ship bar: ≥ 17/20, every ★ item met.
- **What each page must carry** (home, collection, product, shell, category add-ons): `library/conversion/PAGE-ESSENTIALS.md`.
- **The UI/UX rules and the never-list:** `library/conversion/PATTERNS.md`.
- **The gate tool:** `node engine/tools/cro-probe.js <slug> [page]` measures the preview (headline, price and button against the first phone screen, sticky bar, bag flow, tap targets, events). `--live` measures the live site read-only; `--url name=<url>` measures a dev theme before launch.
- Conversion fixes never change the approved concept, and never invent proof.

## Outreach (every pitched brand)
`PITCH.md` is the long document for a founder who is already talking to us. The outreach kit is what a founder who has never heard of us receives first. It has one fixed shape, and only the brief (`clients/<slug>/outreach/outreach.json`) changes per brand:

| Piece | Shape | Built from |
|---|---|---|
| Deck | 7 upright pages (1080 × 1350) read alone on a phone: cover · the hook (three problems as consequences, the stake, the way out) · the proof (what we measured, what it means for the business) · one fix page per problem (today beside the preview, with its gain) · the ask (one step, one question). About 390 words | Three problems measured on the live store on the day, photographed at the moment they happen; the hosted preview measured the same way. House look |
| Audit page | One web page, read on a phone, linked from slides 3 and 6 (the technical detail lives here) | The problems that cost the most orders, why, and what the new store does about each; today → new store; links to the new pages |
| Video | 60 s, 4 beats: the opening (same for every brand) · their store today · the new store on screen · the ending (same for every brand) | A script in the speaker's own voice rules with word budgets, a storyboard, and an 18 s walkthrough filmed from the preview (16:9, and 9:16 with `--phone`) |
| Email | 3 subject lines and a body under 160 words | The hook, one measured sentence, four links |
| Check | READY or NOT READY | Gaps, missing sources, promised lifts, overflowing slides, word budgets |

- **How to think comes before the mechanics: `library/pitch/`** (the pitch brain). The writer writes from the founder's chair: consequence first with the measurement as proof, headlines that are claims about this brand, money on the problem slide, before and after on a phone, one thread, one ask, the shape set by the channel. `revamp-pitch-critic` then reviews the built slides as a stranger against `library/pitch/RUBRIC.md` (17 of 20, every ★ at 2) before Sarthak sees them. The build check says the deck is correct; the rubric says a founder will care. Both must pass.
- The agency block (name, people, contact, closing line) and the speaker's voice (tool, settings, language, script rules) are one file for every brand: `engine/templates/outreach/agency.json`.
- The rules are in `engine/templates/outreach/README.md`: think first (`library/pitch/`), measure on the day, a gain needs both sides, seven upright pages for a phone, sell the storefront and not a website, no promised numbers, gaps stay visible, paid media is pitched with its cost first, and the engine never sends or publishes anything.
- The audit page is hosted as its own small site, `<slug>-revamp-audit.vercel.app`, exported with `node engine/tools/outreach.js <slug> audit-export --to <dir>`. Hosting needs Sarthak's yes; the store preview is never redeployed for it.
- Every build checks the page as a phone shows it: nothing under 33 px on the 1080 px page (12 px on a phone), no text block over four lines, a word budget per page. A point that does not fit moves to the audit page.
- `node engine/tools/outreach.js --status` in the engine root lists every brand's kit: ready, gaps, sent, reply, meeting.

## Commands

| Command | Use |
|---|---|
| `/revamp <url>` | Start a new brand (stages 0–2 locally, then the PM-led stages 3–5) |
| `/revamp new "<idea>" [--ref <url>]` | Start a new site from an idea and reference sites (no live site) |
| `/revamp-pm <slug> [audit \| plan \| pass]` | Product-manager pass: measure the sell path live vs preview, audit against the category playbook, write the sell plan, fix the preview to it. The look stays |
| `/revamp <slug>` | Resume a brand: loads its HANDOFF, works out the stage, continues |
| `/revamp` | Engine status: brands, stages, library |
| `/revamp-page <slug> <page> ["instruction"]` | One page through build → critique + fact-check + conversion review → fix |
| `/revamp-cro <slug> [page \| all] ["instruction"]` | Conversion pass on an existing preview: measure, score /20, add missing must-haves, fix; the design stays |
| `/revamp-outreach <slug> [deck \| film \| email \| status]` | Outreach kit from a finished preview: brief → upright 7-page deck, audit page, video script + storyboard + walkthrough film, email, send check. Nothing is sent |
| workflows `revamp-direction`, `revamp-loop` | Stages 3–5 (PM brief → team → sell plan → direction → motion → PM sign-off) and 6 (build loop → PM acceptance), inside the brand folder |

## Why stages 3–5 run locally
KK was researched and directed locally, and set the bar. Underneat ran stages 3–5 in the cloud and came out tidier but less striking: the cloud blocked live fetches, so research fell back to search snippets and category leaders, and nobody pushed the concept towards a signature moment. Stages 3–5 are cheap, and they decide the quality, so run them here. Spend the cloud credits on stage 6–7 (Run B), the expensive build.

## Cloud runs (Sarthak's credits)
- Only sessions started at **claude.ai/code** use the cloud credits. An `Agent` with `isolation: remote` started from a local session ran on the Mac instead.
- Open the brand repo, branch `main`, setup script `npm ci && npx playwright install --with-deps chromium`, and paste the Run A or Run B prompt from `clients/<slug>/CLOUD-BRIEF.md`.
- Cloud runs can land on a `claude/*` branch. Fast-forward `main` locally after the run.

## Non-negotiables
- **Facts only from `source/`.** Missing facts are visible `[needs client input]` placeholders. No invented reviews, ratings, materials, stats, testimonials or mythology. Live ratings are quoted only verbatim.
- **The concept comes from the brand**, never from the last brand. The library teaches structure and technique; palette, type, copy and imagery are always the brand's own.
- **A store that converts.** Price and the buy button sit in the first phone screen of the product page, the bag works, trust sits next to every ask, and nothing is invented to create urgency (`library/conversion/PATTERNS.md` §5).
- **Structure by category, look by brand.** The page order and its numbers come from the category playbook through the PM's sell plan; the concept, palette, type and motion come from the brand. Neither is copied from the last brand.
- **The sell path is measured.** No page ships with a ✗ from `sell-probe.js`, at any design score. The new store never fails a gate the live site passes, and where it is clearly behind the live site on a number (`node engine/tools/sell-compare.js <slug>`), the PM says why or fixes it.
- **Phones first.** One hero moment per page, reduced motion respected, no horizontal overflow at 390 px.
- **Polite crawling.** Sequential, 500 ms delay, robots.txt respected. No cart, checkout or account actions.
- **Previews are private and `noindex`.** A preview is not a store; cart, checkout and inventory belong to delivery.
- **Repos.** One private repo per brand, never a branch of another brand's repo. KK-revamp is never modified by brand work.
