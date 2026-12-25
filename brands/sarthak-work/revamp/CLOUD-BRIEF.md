# Sarthak.Work — cloud brief

Work runs in **two cloud sessions** on branch `main` of `Sarthak-artilect/sarthak-work-revamp`, with an owner approval between them. Launch each one from **claude.ai/code** (only those sessions use the cloud credits). Stages are defined in `WORKFLOW.md`.

## Already done locally (do not redo)

| Done | Where |
|---|---|
| Baseline from generator data (no crawl: private token URLs) | `source/`, `audit/before/`, `audit/lighthouse/` |
| Audit, research, direction, motion plan | `audit/report/`, `research/`, `design/` |
| Loop, gates, token-free generator copy | `LOOP.md`, `tools/gates.mjs`, `preview/gen/` |

## Notes
- Private client data. Real wording, placeholder token. Never add a real token.
- Viewer today: Rohit Khatri, 5 projects, 27 steps.

## Cloud environment
- Repo `Sarthak-artilect/sarthak-work-revamp`, branch **`main`**. Cloud sessions may commit to a `claude/*` branch; tell the run to push to `main`, or fast-forward it locally afterwards.
- Setup script: `npm ci && npx playwright install --with-deps chromium`. If the Chromium download is blocked, the screenshot tools fall back to a preinstalled Chromium (`engine/tools/launch.js`, override with `PW_CHROMIUM_PATH`); the run can continue.
- Do not crawl the live site again; everything is in `source/`.
- If a step is blocked, write `clients/sarthak-work/BLOCKERS.md` with the exact error, commit, push, and stop.

## Budget guards (both runs)
- At most 2 fix rounds per page. Never re-run a page that already passed.
- No re-crawl, no new npm dependencies, no image or video generation unless the approved direction asks for it.
- Commit and push after every numbered task.

---

## Owner gate
Read `design/gate/` or `design/DESIGN-DIRECTION.md` and `audit/report/SUMMARY.md`. Either set the status line to `approved` (recording the decisions), or write your changes at the top and re-run the art director and motion director.

## Run B — stages 6–7: build loop and pack

Sarthak.Work replaces the template here: no Vite, no GSAP, no Shopify. See `LOOP.md`.

```
You are on branch `main` of sarthak-work-revamp. clients/sarthak-work/design/DESIGN-DIRECTION.md is approved.
Read CLAUDE.md, WORKFLOW.md, clients/sarthak-work/LOOP.md and clients/sarthak-work/BRIEF.md first, and follow the
budget guards. Run the workflow `sarthak-work-loop` with args { maxRounds: 2 }. Push to main after every slice.

Do not touch the sarthak-work-site repo and do not deploy anything.

Finish with: score per round, gate count, words before a tap, open issues, committed files.
```
