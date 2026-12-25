# Sarthak Dhama — cloud brief

Work runs in **two cloud sessions** on branch `main` of `Sarthak-artilect/sarthak-dhama-site`, with an owner approval between them. Launch each one from **claude.ai/code** (only those sessions use the cloud credits). Stages are defined in `WORKFLOW.md`.

## Already done locally (do not redo)

This is a **new site** (`ENGINE.json` → `mode: new`): there is no live site, no crawl of the brand, no collection and no product page. One page: **Home**.

| Done | Where |
|---|---|
| The brief: the fact source, every ★ row answered, the owner's rules, the section map and the 7 services | `clients/sarthak-dhama/BRIEF.md` |
| His content, copied read-only from `01_Projects/Portfolio` (copy, 14 projects, 6 services, portrait, work captures, labelled illustrations) | `clients/sarthak-dhama/intake/` |
| Timeline facts from his CV, and what may not be shown | `intake/timeline.md` |
| Service 6 (Newsletter): facts and draft copy | `intake/newsletter.md` |
| Reference teardown source: crawl, phone sell path, scroll capture of heynesh.com (structure only) | `clients/sarthak-dhama/reference/heynesh/` |
| Preview scaffold from `engine/starter/`, built and snapped once, `noindex` | `preview/`, page in `client.json` |
| Sell plan (the product manager's, checked by `pm-check.js`) | `design/SELL-PLAN.json` → `SELL-PLAN.md` |

Page (`client.json`): **Home** only. Service pages and case studies wait for a reason (`BRIEF.md` F1).

## Brand notes from the brief
- **What it is:** the portfolio and services site of Sarthak Dhama, AI consultant. Playbook `service-lead-gen`, page type `landing`. The one action is **Book a call** (a WhatsApp chat with a prefilled message; the number is a placeholder until he sends it), the second is **See work**.
- **Voice sources:** `intake/content/site.ts` (positioning, about, method, contact), `services.ts` (promise, builds, FAQ, safeguards), `projects.ts` (problem, built, role, note). Plain, short, the limits said out loud.
- **Proof:** the 14 projects with their status stamps. No testimonials, no client logos, no ratings, no hero stats. None may be invented.
- **Owner rules that outrank everything** (`BRIEF.md` → "Owner rules"): his city is never shown · no number until he clears it · every project and service keeps its real status · illustrations are captioned as illustrations · names exactly as in `projects.ts`, no new names · no prices, cards say "Scoped before priced".
- **The reference (heynesh.com):** follow its section order, pacing and interaction patterns; lift nothing. Every word, picture, colour, typeface and line of code is his own.
- **Pictures:** only from `intake/` or drawn in code. No paid image generation. `intake/work/stop-0N.jpg` and `intake/lab/*` are illustrations.
- **Private:** `noindex`, no public domain, nothing deployed without his OK.

## Cloud environment
- Repo `Sarthak-artilect/sarthak-dhama-site`, branch **`main`**. Cloud sessions may commit to a `claude/*` branch; tell the run to push to `main`, or fast-forward it locally afterwards.
- Setup script: `npm ci && npx playwright install --with-deps chromium`. If the Chromium download is blocked, the screenshot tools fall back to a preinstalled Chromium (`engine/tools/launch.js`, override with `PW_CHROMIUM_PATH`); the run can continue.
- There is no live site. Facts come only from `BRIEF.md` and `intake/`; do not fetch them from anywhere else.
- If a step is blocked, write `clients/sarthak-dhama/BLOCKERS.md` with the exact error, commit, push, and stop.

## Budget guards (both runs)
- At most 2 fix rounds per page, plus one correction round from the product manager. Never re-run a page that already passed.
- Agents run on the models in `engine/models.json` (profile `balanced` unless changed): do not override them in a run.
- No re-crawl, no new npm dependencies, no image or video generation unless the approved direction asks for it.
- Commit and push after every numbered task.

---

## Run A — stages 3–5: audit, research, direction + motion plan

> **Recommended: run stages 3–5 locally** (`/revamp sarthak-dhama`), as on KK. Cloud sessions often can't fetch live sites, and research then falls back to search snippets. Use this prompt only if the cloud session can reach the web.

```
You are on branch `main` of sarthak-dhama-site. Read CLAUDE.md, WORKFLOW.md, clients/sarthak-dhama/CLOUD-BRIEF.md and
clients/sarthak-dhama/client.json first, and follow the brief's budget guards.

Run the revamp-direction workflow with args { slug: "sarthak-dhama" }. If the Workflow tool is not available, run these
agents in order yourself, each with the task in .claude/workflows/revamp-direction.js: revamp-pm (mode brief), the team
it names (revamp-auditor and revamp-researcher, in parallel), revamp-pm (mode plan, until pm-check passes),
revamp-art-director, revamp-motion-director, revamp-pm (mode signoff). Commit and push to main after each.

Do not build preview sections. Finish with: the category and store type, the sell plan's first phone screen and
section order per page, the concept in 5 lines, the 2 rejected concepts, the live site's CRO score and sell-path
numbers per page, the 3 decisions the owner must make, and the committed files with hashes.
```

## Owner gate
Read `design/SELL-PLAN.md` first (who lands, what they meet and in which order), then `design/DESIGN-DIRECTION.md` (§0 has the three concepts side by side) and `design/CRO-SPEC.md`. Either set the status to `approved` in `SELL-PLAN.json` and on the direction's status line (recording the decisions), or write your changes at the top and re-run the product manager (plan), the art director and the motion director.

## Run B — stage 6 and the checks: build loop for the one page

```
You are on branch `main` of sarthak-dhama-site. clients/sarthak-dhama/design/SELL-PLAN.json and DESIGN-DIRECTION.md are approved. Read CLAUDE.md,
WORKFLOW.md, clients/sarthak-dhama/BRIEF.md (the fact source, with the owner's rules) and clients/sarthak-dhama/CLOUD-BRIEF.md first,
and follow the brief's budget guards.

B1. Run the revamp-loop workflow with args { slug: "sarthak-dhama", pages: ["home"], maxRounds: 2 }.
    If the Workflow tool is not available, run /revamp-page sarthak-dhama home. Commit and push with the design score,
    CRO score, sell-probe result and fact-check verdict in the message. The page is done only at design >= 32/40,
    CRO >= 17/20 with every star item met (item 19 is judged by hand: there is no bag on a landing page), sell probe with
    no failed check (page type landing, action "Book a call", visible inside the first 390 x 844 screen), mobile parity
    pass, facts pass against BRIEF.md and intake/, and the product manager's acceptance (revamp-pm, mode accept).
    One-page site: swap lib/motion.js for CSS and the Web Animations API unless the approved direction needs scrubbed scroll.

B2. Checks and shots (this is the owner's own site: no founder pitch, no Shopify implementation file):
    - rm -rf clients/sarthak-dhama/preview/dist && npm run build -- sarthak-dhama; serve it; run Lighthouse mobile three
      times and desktop once into clients/sarthak-dhama/audit/lighthouse/preview-*.json; write the numbers into
      clients/sarthak-dhama/audit/report/BUILD-REPORT.md with the sell-path numbers (node engine/tools/sell-probe.js
      sarthak-dhama) beside the plan's targets and the reference's (reference/heynesh/, research/).
    - node engine/tools/snap.js sarthak-dhama home -> copy the shots to clients/sarthak-dhama/audit/after/.
    - Confirm: noindex present, no city anywhere, no number outside BRIEF.md's cleared list, every stamp as in
      intake/content/projects.ts, every illustration captioned, nothing from the reference in the build.
    Commit and push. Deploy nothing.

Finish with: the design and CRO score per round, the sell-probe result and the product manager's verdict, the fact-check
verdict, open issues, and the committed files.
```
