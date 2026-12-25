# Development workflow

Brief → strategy → research → direction + motion + copy → owner gate → build loop → launch pack → go-live. Every site runs in **its own folder and its own private repo**, created by stage 0. Run the stages in order; don't skip the owner gate.

| # | Stage | Where | Who / what | Output | Done when |
|---|---|---|---|---|---|
| 0 | **Intake** | Development-Engine | `node engine/tools/new-site.js "<Brand>" [--url https://existing.com] --repo` | `01_Projects/<slug>-site/` with engine, agents, library, `clients/<slug>/BRIEF.md`, `clients/<slug>/intake/` drop folder, `ENGINE.json`; private repo `Sarthak-artilect/<slug>-site` | Repo pushed |
| 1 | **Brief** | site folder, local, with the owner | Owner drops what exists into `clients/<slug>/intake/` (logo, brand kit, photos, `products.csv`, docs). Optional: `npm run import -- <url> --slug <slug>` pulls an existing site or store into `clients/<slug>/import/`. `node engine/tools/intake.js <slug>` normalises everything into `source/` and lists what is missing. `/develop <slug>` asks **only the missing required rows** of `BRIEF.md`, in short option sets. Then `dev-brief-analyst` writes `source/brand.json`, `source/content/*.md`, `missing.md` | `BRIEF.md` (status `complete`), `source/`, `contact-sheet.jpg` if products exist | Every required row in `BRIEF.md` is `have`, or has a recorded decision (`placeholder`, `generate`, `later`) |
| 2 | **Scaffold** | site folder, local | Decide the sitemap from the brief: the primary action, the offer, the pages the funnel needs (usually 3–5 to build now, the rest listed). `node engine/tools/new-client.js <slug> --pages home,about,services,contact --primary-action lead` | `client.json`, `CLOUD-BRIEF.md`, `strategy/`, `design/` templates, `MEASUREMENT.md`, preview scaffold | `npm run build -- <slug>` and `snap.js` pass |
| 3 | **Conversion strategy** | local, agent | `dev-conversion-strategist` | `strategy/CONVERSION-PLAN.md`: funnel, page jobs, objections → proof, CTA ladder, above-the-fold spec, events + KPIs | Every page has a primary action, the proof it needs, and the objections it must answer |
| 4 | **Research** | local (parallel with 3); live checks required | `dev-researcher` (starts from `library/research/` if the category exists) | `research/<category>-references.md`: award-level references **and** a conversion benchmark table; set in `client.json` | 10–13 verified references, pattern-fit table, CRO benchmark table |
| 5 | **Direction + motion + copy** | local, with Sarthak | `dev-art-director` → `dev-motion-director` → `dev-copywriter` (workflow `dev-direction` runs 3–5) | `design/DESIGN-DIRECTION.md` (draft, every section has a funnel job), `design/COPY.md` (draft), rubric rows 1–2 | Concept argued from the brief's own hinge; every moment has a technique, cost, reduced-motion state and a **phone translation** (`library/motion/MOBILE-PARITY.md`); every claim in COPY traces to `source/` |
| ⏸ | **Owner gate** | Sarthak (and the client, if the site is for one) | Read direction + copy + conversion plan | Status `approved` with decisions recorded (hero headline chosen, logo decision, CTA wording), or change notes | Approved |
| 6 | **Build loop** | cloud Run B (or local) | workflow `dev-loop`: foundation, then per page `dev-builder` → `dev-critic` ∥ `dev-fact-checker` ∥ `dev-conversion-reviewer` → fix (max 2 rounds) | `preview/src/sections/*`, scores per round in commit messages | Each page ≥ 32/40 with no dimension < 3, facts pass, CRO ≥ 16/20 with no blocker failed, **mobile parity PASS** (`engine/tools/motion-parity.js`) |
| 7 | **Launch pack** | cloud Run B | Lighthouse on the build, `snap.js`, staging deploy (Vercel, `noindex`) | `audit/after/`, `audit/lighthouse/`, `PRESENTATION.md` (client-facing walkthrough), `IMPLEMENTATION.md` (platform port or static deploy), `MEASUREMENT.md` (final event map), `LAUNCH-CHECKLIST.md` | Committed; staging URL in `HANDOFF.md` |
| 8 | **Client review, refine, go-live** | local | `/dev-page <slug> <page> "instruction"`; tag versions `v1`, `v2`; then run `LAUNCH-CHECKLIST.md` (domain, analytics events live, forms tested, `noindex` removed, legal pages) | Targeted section changes, one commit each; the site live | Client happy; checklist all ticked |
| 9 | **Feed back to the engine** | Development-Engine | Copy research to `library/research/<category>.md`, direction to `library/directions/`, add the site to `library/patterns/brands.json`, run `catalog-sections.js`, add conversion lessons to `library/conversion/PATTERNS.md`, generic helpers to the starter, lessons to `LEARNINGS.md` | Engine commit | Next site starts ahead |

## Side track: SEO-PAGES

When a site needs search pages (service, service × city, answer pages), run the SEO-PAGES track (S0–S9) from `library/seo/SEO-PAGES.md` in parallel with stages 3–5. Gate S6 blocks thin pages, doorway pages and invented facts.

## Commands

| Command | Use |
|---|---|
| `/develop "<Brand>"` or `/develop <https://existing.com>` | Start a new site (stages 0–2 locally, including the brief interview, then stages 3–5 with the owner, then prints the Run B launch steps) |
| `/develop <slug>` | Resume a site: loads its HANDOFF, works out the stage, continues |
| `/develop` | Engine status: sites, stages, library |
| `/dev-page <slug> <page> ["instruction"]` | One page through build → critique + fact-check + conversion review → fix |
| workflows `dev-direction`, `dev-loop` | Stages 3–5 and 6, inside the site folder |

## The two intake modes

| Owner has | What happens |
|---|---|
| **Everything** (brand kit, audience, voice, assets, products, policies, proof) | Drop it in `clients/<slug>/intake/`, run `intake.js`, the analyst normalises it. No questions, except decisions only the owner can make (primary action, pages, hero headline) |
| **Nothing, or parts** | `intake.js` lists the gaps; `/develop <slug>` asks the missing **required** rows of `BRIEF.md` in short option sets (3–4 per turn, with an "I'll send it later" option that becomes a placeholder). Optional rows are never asked unprompted; they go to `missing.md` |

Required rows (the site cannot be designed without them): business and offer, primary action, audience and where they come from, logo or a wordmark decision, at least the hero imagery or a decision to shoot or generate, prices or "price on request", the policies the ask depends on (shipping, returns, booking, refund), contact paths.

## Why stages 3–5 run locally
The cheap stages decide the quality: the conversion plan, the references and the concept. They need the owner's taste and live web access. Spend the cloud credits on stage 6–7 (Run B), the expensive build. (Same lesson as the Revamp Engine: the one brand whose direction ran unattended in the cloud came out tidier but weaker.)

## Cloud runs (Sarthak's credits)
- Only sessions started at **claude.ai/code** use the cloud credits. An `Agent` with `isolation: remote` started from a local session ran on the Mac instead.
- open the site repo, branch `main`, and paste the Run B prompt from `clients/<slug>/CLOUD-BRIEF.md`.
- Cloud runs can land on a `claude/*` branch. Fast-forward `main` locally after the run.

## Non-negotiables
- **Facts only from `source/`** (brief answers, dropped files, optional import). Missing facts are visible `[needs client input]` placeholders. No invented reviews, ratings, numbers, press logos, "as seen in", stock counts, countdowns or testimonials. Proof is quoted verbatim with its source.
- **Copy traces to source.** `design/COPY.md` is written by the copywriter in the brand's voice, but every factual claim cites a `source/` file; tone is ours, facts are theirs.
- **Conversion is a judge, not a vibe.** One primary action per page, value proposition above the fold, proof within one scroll of every ask, objections answered where they arise, events wired on every primary CTA and form. The conversion reviewer runs on every page in every round.
- **The concept comes from the brand's own brief**, never from the last site. The library teaches structure, technique and quality level; palette, type, copy and imagery are always the brand's own.
- **Phones first, with mobile motion parity.** Every animation gets a phone version with the same feel, built in the same pass and gated by `engine/tools/motion-parity.js` (`library/motion/MOBILE-PARITY.md`). One hero moment per page, reduced motion respected, no horizontal overflow at 390 px, primary CTA reachable without scrolling.
- **Staging is private and `noindex`** until the launch checklist is ticked. A preview build is not a store: cart, checkout, payments and inventory belong to the platform port (`IMPLEMENTATION.md`).
- **Polite importing.** Sequential, 500 ms delay, robots.txt respected, no cart, checkout or account actions.
- **Repos.** One private repo per site, never a branch of another site's repo. No client files in Development-Engine.
