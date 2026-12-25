# Port to the live dashboard

Do this only after the owner says go. The live page is what Rohit sees.

## Before

1. Run `/work` so the project steps match the repos. AIpreneurs.com and Brand revamps are behind.
2. Owner confirms the statuses in `data/projects/*.json`. They were judged from each project's HANDOFF, with his delegation.
3. Check the dates. If 1 Nov has passed, those rows show red as Past ETA.
4. Test on a real iPhone in Safari: scroll slowly, flick, tap a drawer mid-flight.

## Copy into `../sarthak-work-site`

| From `clients/sarthak-work/preview/gen/` | To |
|---|---|
| `tools/build.js` | `tools/build.js` |
| `tools/sections/` | `tools/sections/` |
| `data/site.json`: the `identity` block only | `data/site.json` |
| `health`, `waitingOn` per project | `data/projects/<id>.json` |

Do not copy `data/viewers.json` (placeholder token) or project wording that differs from the live repo. `lib.js` and `test-isolation.js` are identical in both repos, so they stay.

## Then

1. Add `build.js` and `sections/` inputs to the `/work` notes: `health`, `waitingOn`, `etaReason` are the owner's; `Motion:` in `CLAUDE.md` changes from "only the summary bar animates" to the Landing.
2. `node tools/test-isolation.js` with no edit.
3. `npm run ship`. It tests, builds, commits, pushes, deploys and checks the live page.
4. Open the real link on a phone.

Rollback: `git revert` the port commit, then `npm run ship`. Tokens stay the same, so links keep working.
