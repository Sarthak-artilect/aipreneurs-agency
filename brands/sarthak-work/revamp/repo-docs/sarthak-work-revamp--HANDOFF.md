# Handoff — Sarthak.Work Revamp

_Last updated: 2026-10-31_

## Where we are
**Live since 2 Nov 2026.** Ported to `sarthak-work-site` and deployed to production. Live page matches the local build byte for byte. Critic 34/40 (before identity went in), facts pass, 53/53 gates. Not done: real iPhone test, `/work` text refresh, critic and fact-checker rerun after identity.

## Next steps
1. Owner sets new dates: 3 rows show Past ETA on the live page since 2 Nov.
2. Test on a real iPhone in Safari. Refresh step text with `/work`.
3. Stage 9.

## Decisions made
- 2026-10-31: revamp lives in its own repo; `sarthak-work-site` stays read-only until the port.
- One page per viewer. No web requests beyond the document. Font, if kept, inlined.
- Motion plan cut split-flap, count-up and sweep: they carry no data or show false mid-values.

- 2026-10-31: identity from Portfolio (AI Consultant, portrait), email workwithsarthakdhama@gmail.com. Statuses judged from HANDOFFs at owner's request; rohitkhatri.ai left blank, no project folder.
- Budgets raised for identity and statuses: see `audit/report/BEFORE-AFTER.md`.

## Gotchas
- Vercel Hobby blocks a deploy unless the HEAD commit author is `sarthak-artilect` / sarthak@artilect.ai. Older CLIs showed this as UNKNOWN or `fetch failed`. `sarthak-work-site` now has that repo-local git identity. `vercel inspect` gives the reason.
- **Never add a real token to this repo.** `preview/gen/data/viewers.json` uses `previewtoken0`.
- "Senior PM at Microsoft (Xbox)" describes Rohit, not Sarthak. Never lift it into a masthead.
- `gates.mjs` impact gate uses tile travel in page coordinates. Viewport pixel change is not a valid gate: a static page scored 56.5%.
- Lighthouse mobile LCP on v1 varies 1.1–1.2 s; §4's 1.1 s line is a target, the gate is 1.3 s.
- The approval page holds real client data, so it stays a local file.

## For stage 9
Copy to the engine: `engine/tools/content-parity.js`, the pattern of `gates.mjs` (date clock, fixtures), the impact-gate lesson, `library/research/client-dashboards.md`, a data-page track that skips Vite and GSAP.
