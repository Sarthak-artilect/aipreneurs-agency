# Handoff — Born Good Revamp

_Last updated: 2026-11-15 (stage 6 in progress). Resume with `/revamp borngood`._

## Where we are
**Direction approved; stage 6 running locally. All three pages ship-ready and the pitch pack is done (49f392d). Next: stage 8, Sarthak reviews the preview (`npm run dev -- borngood`), then pitch.**

| Page | Design /40 | CRO /20 | Parity | Facts | Rounds | State |
|---|---|---|---|---|---|---|
| Home | 33 (all ≥ 4) | 19.5, every ★ | pass | pass (after a direct photo-pack fix, 69b8abe) | 2 | ✅ ship-ready · Lighthouse mobile 94–95 on the preview (live 16) |
| Collection | 33 (all ≥ 4) | 20, every ★ | pass | pass (after direct fixes, 1269c76) | 2 | ✅ ship-ready · Lighthouse mobile 89 (live 25) |
| Product | 37 | 20, every ★ | pass | pass (after direct fixes, 66e31c5) | 2 | ✅ ship-ready · Lighthouse mobile 98, LCP 2.3 s (live 46) |

Open polish on home (not blocking): repeated room grid under the hero index, "computed" and "live store ↗" tags on cards look like dev notes, phone end-frame bottles small, trust strip uneven at 390, LCP 2.7–3.0 s (target 2.5).
Carried into the next builds: photo must match the pack sold (check every label); bag thumbnail per pack; header nav "↗" marks; one solid button per phone screen.

| Stage | State |
|---|---|
| 0 Intake (folder, repo, engine copy) | ✅ |
| 1 Crawl + live baseline | ✅ 55 products, 33 collections, 443 product images, 94 pages; Lighthouse mobile 16 / 25 / 46 |
| 2 Scaffold (pick pages, new-client) | ✅ builds, snap passes |
| 3 Audit + conversion baseline | ✅ live CRO 9 / 9 / 9.5 out of 20; Add to cart 1.2 / 1.5 / 1.4 phone screens down; numbers checked against the probe JSON and the 390 px shots |
| 4 Research | ✅ 13 award-level references + category UX benchmark |
| 5 Direction + motion plan | ✅ One Good Bottle |
| Owner gate: approve direction | ✅ approved 2026-11-15 |
| 6 Build loop · 7 Pitch pack | ✅ built locally; PITCH.md, SHOPIFY-IMPLEMENTATION.md (≈39.5 dev-days), audit/report/BEFORE-AFTER.md, audit/after/ |
| 8 Owner review + refine · 9 Feed back to the engine | |

## Pages
| Page | Live path | Why |
|---|---|---|
| Home | `/` | |
| Collection | `/collections/clothing-care-laundry-products` | First menu category, 10 products, holds the flagship and the founding range (laundry) |
| Product | `/products/fragrance-detergents` | 438 reviews and 23 photos (most on the site), first Best Sellers card, 2 fragrances × 9 pack sizes |

## Runbook for the rest of this run

Every agent prompt must start with the working-directory block, because a session opened in `Revamp-Engine` starts agents there:

> WORKING DIRECTORY: <workspace>/01_Projects/borngood-revamp. Your shell may start in a different folder: `cd` into borngood-revamp at the start of every Bash command and use absolute paths. Never write into Revamp-Engine or another brand folder. Commit only your own paths, end the message with `Co-Authored-By: Claude <noreply@anthropic.com>`, do not push.

Agents have no model in their definition, so they run on the session's model. To keep the concept work on the strongest model after a switch, pass `model: "fable"` on the art-director and motion-director calls (Sarthak's choice; default is the session model).

### Step 1 — when the auditor and researcher report (or on resume: check the files)
| Check | How | If it fails |
|---|---|---|
| Both committed | `git status` clean except their paths, `git log --oneline -5` | Commit their paths yourself |
| Audit files | `audit/report/{home,collection,product,SUMMARY}.md`, `audit/cro-probe/*-live.json` | Re-run `revamp-auditor` with the task in `.claude/workflows/revamp-direction.js` |
| CRO-SPEC | §1–3 filled, §4 "Live site" and "Facts" columns filled, every fact has a `source/` file | Send it back to the auditor with the empty rows named |
| Scores | Each live page has a score out of 20 and its ★ items failed | Same |
| Pitch numbers | Open the probe JSON and the 390 px before shot; the three phone numbers must match both | Correct the number in SUMMARY.md and CRO-SPEC §3 |
| Research | ≥ 8 award or feature sites, each live-checked; ≥ 3 Indian; category leaders in a separate table; verdict is not "clarity only" | Send it back to the researcher with what is missing |
| Push | `git push origin main`; a push over ~15 MB fails with HTTP 408 here, so push in smaller commits | |

This is the first brand through the new auditor and conversion prompts. If CRO-SPEC or the probe is wrong because of the prompt or the tool (not the site), fix it in `Revamp-Engine` as well and add a line to its `LEARNINGS.md`.

### Step 2 — art director (`revamp-art-director`)
Prompt, after the working-directory block:

> Client slug: borngood. Write clients/borngood/design/DESIGN-DIRECTION.md (all 7 parts, status draft) and rubric rows 1–2. Give every must-have row in clients/borngood/design/CRO-SPEC.md a section and fill its section 5 (first phone screen per page). The audit and research are done (clients/borngood/audit/report/SUMMARY.md, research file in client.json).
> Read before writing: clients/borngood/source/contact-sheet.jpg, the brand images in clients/borngood/source/assets/web/brand/, library/benchmarks/kk/ (the quality bar), clients/borngood/CLOUD-BRIEF.md and the hand notes at the end of clients/borngood/source/missing.md.
> Weigh 3 concepts, each argued from a hinge in the brand's own data with its source file, then pick one. Hinges already visible in the data (use, combine or beat them; do not treat them as the answer): (1) every product is the same cream bottle and only the label colour changes with the job: blue laundry, pink floor and bath, yellow kitchen, lilac toilet and hand wash, red repellents; the live site is a white template that never uses this system; (2) "We suggest buying our bottle only ONCE" and the refill pouches (content/pages__caring.md); (3) the home heading "toxins out, goodness in"; (4) the tagline "Have A Clean Day!" and the lower-case headings; (5) the wave band at the foot of every label.
> The hero must be a scroll-driven transformation with a phone translation, not a fade or a colour change alone.
> Owner taste from earlier projects: bright, never dark; the opening plays by itself, nothing else moves at rest, effects only under the pointer or on scroll; headlines are a confident "we" promise with concrete products and credentials, not pain-led; text readable on phones and laptops first (14 px minimum).
> Facts: only from clients/borngood/source/. Do not name the TV show behind the "AS SEEN ON TV" badge, do not state a star average unless the audit captured it verbatim, quote only the announcement-bar offers.
> Return: the 3 concepts as a table (name, hinge + source file, hero moment, why it fits a phone, main risk), which one you chose and why, and the 3 decisions the owner must make.

### Step 3 — motion director (`revamp-motion-director`)
> Client slug: borngood. Complete §3 and §4 of clients/borngood/design/DESIGN-DIRECTION.md with the motion plan and performance budget. Keep the status line as draft. Every moment needs a technique, a cost, a reduced-motion state and a phone translation (library/motion/MOBILE-PARITY.md), and must pass the large-area check. Nothing loops at rest. Return the signature moments as a table: desktop, phone, tool, cost.

### Step 4 — check the direction before showing it
| Must be true | Where to look |
|---|---|
| Concept argued from `source/` files, not from the references | DESIGN-DIRECTION §1 |
| Not a category-leader clone; ahead of the research references | §1–2 against `research/` |
| Hero is a scroll-driven transformation, with a phone version of the same feel | §3 |
| Bright palette taken from the packs | §2 tokens against the contact sheet |
| Every must-have element has a section; price and buy button are in the first phone screen of the product page | CRO-SPEC §4–5 |
| No invented facts, ratings, offers or show name | grep the direction for numbers and check each against `source/` |

Fix by sending the named gap back to the same agent. Then commit and push.

### Step 5 — owner gate (Sarthak)
Show, visual-first and short:
1. The 3 concepts as one table, with the recommended one marked, and short options to choose (approve the pick / pick another / change something).
2. One table of the live conversion baseline: CRO score per page, the three measured phone numbers, the must-haves missing.
3. The 3 owner decisions as option choices.

A long version goes in an artifact page, not in chat. Do not start any build before he approves.

### Step 6 — after approval
1. Set the status line of DESIGN-DIRECTION.md to `approved` and record his decisions. Commit, push.
2. Give the Run B launch steps: claude.ai/code, repo `Sarthak-artilect/borngood-revamp`, branch `main`, setup script `npm ci && npx playwright install --with-deps chromium`, the Run B prompt block from `clients/borngood/CLOUD-BRIEF.md`. Or offer to run the build here.
3. Update this file and the memory note `borngood-revamp`.

## Approved 2026-11-15 (owner gate passed)
Sarthak chose 1A 2a 3a 4B: concept **One Good Bottle** (Wave Wash hero), H1 "we make every cleaner in your home plant-based.", the two live-site offers tagged "as on the live site", and **build locally** (not cloud Run B). Recorded in the status block of `design/DESIGN-DIRECTION.md` (commit 89cc138).

**Stage 6 runs locally, by hand, following `.claude/workflows/revamp-loop.js`:** foundation (revamp-builder) → per page, in order home → collection → product: build → critic ∥ fact-checker ∥ cro-reviewer → fix (max 2 rounds). Gates: design ≥ 32/40, no dimension < 3, motion parity pass, facts pass, CRO ≥ 17/20 with every ★ met and no must-have missing. Every agent prompt starts with the working-directory block above. Push after each page. Then stage 7 (pitch pack) per Run B B2 in `CLOUD-BRIEF.md`.

## Audit result (stage 3, done)
| | Home | Clothing Care | Product |
|---|---|---|---|
| Live CRO score / 20 | 9 | 9 | 9.5 |
| ★ items failed | 1, 2, 11 | 1, 2, 11 | 1, 5, 11 |
| First Add to cart on a phone | 1.2 screens (992 px) | 1.5 screens (1,244 px) | 1.4 screens (1,204 px) |

- Step 1 of the runbook is done for the audit: files present, CRO-SPEC §1–4 filled, the three numbers match `audit/cro-probe/*-live.json` and `audit/report/evidence/*-phone-first-screen.jpg`. Only the research check remains.
- The auditor could not write `SUMMARY.md` (its Write was refused for report files); the orchestrating session saved the auditor's text unchanged. If that happens again, save the returned text yourself.
- The audit corrected two hand notes: free shipping above Rs. 299 and COD are stated in the FAQ, and the founder (Mohit Belani) is named in a 2021 blog post. `source/missing.md` is fixed.
- Item 19 (bag flow) was scored as met from what the page shows; the cart was never used. Say so when quoting the scores.
- Design input from the audit: white text on the brand green `#00b189` is 2.74:1, so buttons need a darker green or dark text.

## Decisions made
- Collection = Clothing Care, product = Fragrance Liquid Laundry Detergent (reasons above).
- Preview quotes only the announcement-bar offers; the other offer pages conflict (`source/missing.md`).
- The TV show behind the "AS SEEN ON TV" badge is never named in the preview: no page text names it.

## Gotchas
- **Menu collections are empty in Shopify's JSON feed.** A custom section fills their pages. `collections.json` rows with `products_source: "page"` were read from the page HTML. The crawler now does this by itself (`engine/crawl/index.js`, `templateProductHandles`).
- **The HTML parser dropped the header section** (XHTML doctype, malformed markup). `page.js` now falls back to the raw header section, as it already did for the footer.
- 3 main-menu links return 404; `hand-wash` showed no product cards. Both are audit findings to confirm by eye.
- The star average on product pages is rendered by Judge.me client-side and is not in `source/`.
- Lighthouse on macOS needs system Chrome: `CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npx lighthouse@12.8.2 …`.
- `ENGINE.json` says `9f46c1f`, but the folder was copied from the engine's uncommitted working tree, so it has the conversion layer (CRO checklist, probe, store shell).
- In `Revamp-Engine`, this run's crawler fixes in `engine/crawl/http.js` and `index.js` and its `LEARNINGS.md` section are uncommitted (`page.js` went in with `e7c2fa5`). Committing the engine is Sarthak's call.

## Stage 7 result (2026-11-16)
| Page | Lighthouse mobile live → preview | LCP | CRO live → preview | First Add on a phone |
|---|---|---|---|---|
| Home | 16 → 95.5 | 6.9 → 2.7 s | 9 → 19.5 | 992 → 761 px |
| Clothing Care | 25 → 95 | 13.9 → 2.8 s | 9 → 20 | 1,244 → 752 px |
| Product | 46 → 98 | 3.9 → 2.3 s | 9.5 → 20 | 1,204 → 737 px |
Local runs (built preview served from the laptop), not a hosted URL. Home/collection LCP above 2.5 s: motion code + catalogue load before first paint (engine work: split gsap and the catalogue out of main.js). No hosted private preview link yet.
Open client questions: CRO-SPEC §2 (offers, TV badge, arrival time, COD fee, certificates, founder photo, trial-pack limit…).
