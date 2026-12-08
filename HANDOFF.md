# Session Handoff — Aipreneurs Agency
> Last updated: 2026-12-08 14:45 local · Handed off by /handoff
> Resume with: `/syncup` in this directory

<!-- resume-card v1 -->
**Project:** Aipreneurs Agency (`aipreneurs-agency`) · **Updated:** 2026-12-08 14:45 +05:30 · **Snapshot:** snap-20261208T091426Z-026949
**Task:** turn this folder into the agency hub: brand map, decks, ChatGPT context · **Workstream:** agency operations
**Verified state:** `brands/` maps 18 brands (13 outreach, 5 direct) + 7 decks; `AGENCY.md` written; GPT Bridge export `ask`. No brand's final site is approved by Rohit.
**Next 3:** 1. Paste `gpt/CHATGPT_CONTEXT.md` into ChatGPT, save its brief in `gpt/` 2. `/gpt import <file>` 3. Pick the first 1-on-1 brand
**Blockers:** none
**Decisions pending (owner):** first brand for 1-on-1 · Artilect Designs group (outreach vs own) · what the agency's own site becomes
**Key files:** `AGENCY.md`, `brands/BRANDS.md`, `gpt/CHATGPT_CONTEXT.md`
**Verification:** `registry.py validate` ok (7 entries) · `gpt-bridge.py status` registered, policy ask
**More:** see "## State right now" below
<!-- /resume-card -->

## What this work is about
The agency now runs from this folder. Until 2026-12-08 every brand was revamped with the same `/revamp` recipe and pitched by cold email; Rohit's verdict is that the sites look fancy but do not sell. The new way: one brand at a time, 1-on-1, sell first; think with ChatGPT (`/gpt`), build with Claude.

## State right now
- Done this session:
  - Project renamed to Aipreneurs Agency (labels, then folder and repo; see Environment).
  - `brands/BRANDS.md` + `brands/<slug>/BRAND.md` for 18 brands: group, website, what they sell (home meta from the crawl), preview, code folder/repo/last commit, site structure (pages from `client.json`), last handoff's next steps (verbatim), empty 1-on-1 plan.
  - Decks copied, dated: Kritika Khurana Jewels (3), Only What's Needed (3), Sarkar (1, draft not for sending).
  - `AGENCY.md`: what the agency is, how we won work, the problem, the new way, open questions for ChatGPT.
  - `CLAUDE.md` and `README.md` rewritten for the agency hub.
  - Registry: entry `aipreneurs-agency` in `00_System/projects.json`, export `ask`, real brand names and websites allowed (owner, 2026-12-08).
  - `/gpt` full context export: `gpt/CHATGPT_CONTEXT.md`.
- In progress: nothing half-done.
- Not started: any 1-on-1 brand work; moving brand code folders in (decided per brand at its 1-on-1).

## Key decisions made (and why)
- Brands are **mapped, not moved** (owner pick A): ~150 uncommitted changes sit across 11 brand repos and every brand runs tools through `../Revamp-Engine`; moving them would break running work.
- "Blick" in the owner's note = **Pique** (owner). Direct, not cold email: Viralfind, Pique, Rohit's site, Sarthak's sites. Everything else was cold outreach.
- ChatGPT context carries **actual brand names, websites and context** (owner). Contact details stay masked.
- The site's visitor-facing brand stays "The AiPreneurs" (owner, earlier this session).

## Files touched
- New: `AGENCY.md`, `brands/` (BRANDS.md, 18 BRAND.md, 7 PDFs), `gpt/` (bridge output).
- Changed: `CLAUDE.md`, `README.md`, `HANDOFF.md`, `package.json`, `clients/the-aipreneurs/client.json` (name only).
- Outside the repo: `00_System/projects.json` (new entry), Claude memory folder copied to the new path.

## Environment / setup notes
- Rename (last step of this session): folder → `01_Projects/aipreneurs-agency`, repo → `Sarthak-artilect/aipreneurs-agency`, registry `path` updated. Reopen VS Code at the new folder. `/develop` only finds `*-site` folders; resume with `/syncup`.
- gh: active account may be `sarthakd07`; push with `gh auth token --user Sarthak-artilect` via a one-off credential helper instead of switching accounts.
- Brand card generator was a session script (not kept); cards are plain markdown, edit them by hand.

## Next steps (ordered)
1. Owner reviews `gpt/CHATGPT_CONTEXT.md`, pastes it into ChatGPT, saves the returned brief in `gpt/`.
2. `/gpt import gpt/<brief>.md` → owner approves or rejects each item.
3. First 1-on-1 brand: fill `brands/<slug>/BRAND.md` → "1-on-1 plan", then work in that brand's folder.

## Open questions
- Which brand goes first 1-on-1, and the order after it.
- Artilect Designs: cold outreach or own/partner? (filed under outreach by the owner's rule)
- What the agency's own site becomes (built concept dropped 2026-10-31; a green Revamp version waits for a verdict).

## Agency site (Development Engine) — history
## State
| Stage | Status |
|---|---|
| 0 Intake | ✅ repo Sarthak-artilect/the-aipreneurs-site (private) |
| 1 Brief | ✅ BRIEF.md complete; source/ by dev-brief-analyst; missing.md |
| 2 Scaffold | ✅ single page `home`, primary action book (WhatsApp stand-in) |
| 3–5 | ✅ CONVERSION-PLAN, research (service-fit, seo-aeo-geo-plan, ai-services-agency-references), DESIGN-DIRECTION r2 + COPY r2 |
| Owner gate | ✅ approved 2026-10-28: concept B Three Lanes · marigold #FFB224 · H1 "Find out where AI fits your brand." · lane checks confirmed · add-to-plan ON · human node = Rohit |
| 6 Build loop | ✅ home launch-ready: r0 critic 31/40 · CRO 18/20 (★#5) · facts pass → r1 critic 34/40 · CRO 20/20 · facts pass. Then hand fixes: law-6 node before card, chapter heads unlinked |
| 7 Launch pack | ✅ Lighthouse preview mobile 95 / desktop 100 (audit/lighthouse/SUMMARY.md) · audit/after/ shots · PRESENTATION.md · IMPLEMENTATION.md · MEASUREMENT §2 final · LAUNCH-CHECKLIST partly ticked. **No staging URL yet** (no Vercel access in the cloud run) |

## Owner still owes
Calendar booking link · Rohit (and team) photos · sample action plan · reply time · privacy/legal (name, GSTIN) · proof pass (which LIVE portfolio projects, client naming) · socials.

## Open issues (from the last review round, not yet fixed)
| Sev | Issue | Fix |
|---|---|---|
| MED | Only hero + Three Lanes are prerendered; header and every section after are client-rendered (SEO, mobile TBT 230 ms) | Prerender all sections in vite.config.js like three-lanes |
| MED | Three Lanes, 390 px: stage caption H2 sits under the sticky ask bar during the drop | Fade `.lanes__cap` in at dropEnd on phones, or hold the sticky bar until the stage sticks |
| MED | Three Lanes, 1440 px: left caption scrolls under the header pill at the end of the hold | Desktop exit `hold.to(cap, {opacity:0, y:-16}, 0.92)` |
| MED | Chapter checks lack a visible tap affordance; chapter animation sets "reviewing" by itself | 44 px rows, ring → mint "in your plan", drop the auto "reviewing" in chapters |
| LOW | Hero lanes end state shows all six "found" words at once | Show the word only on the active check, or move all to "in your plan" |
| LOW | a11y `heading-order`: plan card h3 before the section h2 | Reorder or make the card title a `p` |
| — | robots.txt, sitemap.xml, 404, OG image G7, GTM + consent | Production step 2–3 in IMPLEMENTATION.md |

## Later tracks
- Generated stills/loops from the DD shot list: produce LOCALLY (Magnific / Nano Banana), not in the cloud run.
- SEO-PAGES side track (22 phase-1 pages, Astro on Cloudflare): research/seo-aeo-geo-plan.md + engine library/seo/SEO-PAGES.md.

## Gotchas
- source/collections.json must be an array with product_handles (analyst wrote an object once; fixed).
- Engine workflows use relative paths: run them from this folder, never from Development-Engine.
- After Run B, fast-forward main locally from any claude/* branch.

## Round 2 (2026-10-28, local)
- Run B (cloud): home passed r1 — critic 34/40, CRO 20/20, facts pass; launch pack written (head f6302bf).
- Owner: host = **Cloudflare Pages**; round 2 = make it futuristic.
- Media r2 (Magnific, 1,375 credits, 20,060 left): 5 chapter stills + hero field + OG base (Nano Banana Pro), glow loop 5 s (Kling 2.5). Commit 3c9af58.
- Wired (6b08605) → review: critic 32/40 (2 HIGH), CRO 20/20, facts pass → fix round (2f91ce3): plan glow contained, hero alive at first paint, picks on all 11 CTAs, CTA handover, Rohit named on the call. Lighthouse mobile 98 / desktop 100, LCP = H1. Fix round NOT re-scored (max 2 rounds reached).
- Next options: Cloudflare staging (noindex) · SEO-PAGES phase 1 · owner confirms promise lines C19/C20/C21/C34/C35 + sends sample plan, photos, calendar link.
