# Sarthak.Work

Private work dashboards at https://sarthak-work.vercel.app. One page per viewer, each holding only that viewer's projects. Refresh with `/work`.

- **Who reads it:** directors and clients, often on a phone. Quick, visual, no long text. No percentages that aren't computed from real steps.
- **Facts:** only from Sarthak's words or the project's own repo and HANDOFF. Never invent progress, ETAs or claims. Credibility lines keep their exact wording: "Team from a ₹200 Cr+ D2C brand", "Senior PM at Microsoft (Xbox)".
- **Isolation is the rule that cannot break:** a project appears only if the viewer's `projects` list names it. `tools/build.js` writes separate pages, never shared data or client-side filters. `tools/test-isolation.js` runs on every ship; never bypass it.
- **The link is the key:** `<id>-<token>`. Never put tokens or viewer names on the root page. `node tools/view.js rotate <id>` replaces a leaked link.
- **Owner fields:** `health` (On track, At risk, Off track), `waitingOn`, `etaReason` are optional, set per project by Sarthak, never derived. Identity lives in `data/site.json`.
- **Sections:** render functions in `tools/sections/`. Built in the private `sarthak-work-revamp` repo.
- **Data:** `data/projects/<id>.json` (edit by hand), `data/viewers.json` (who sees what), `data/activity.json` (written by `refresh.js`).
- **Ship:** `npm run ship` runs refresh, isolation test, build, commit + push to `Sarthak-artilect/sarthak-work-site`, `vercel deploy --prod` (team articlect), then checks the live page carries the new stamp.
- **Accounts:** gh account Sarthak-artilect, never AIPRENEURS07.
- **Motion:** the Landing (step tiles fly from the board to the calendar on scroll) is the one signature moment, with a phone version, plus a needle, tile stand-up and a `now` breath. Motion must carry data. Rerun `engine/tools/motion-parity.js` from Development-Engine if motion is added. Screenshots: `node tools/shot.mjs` (needs Development-Engine's playwright and installed Chrome).
