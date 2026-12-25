# Sarkar Revamp

Concept redesign of https://www.sarkar.store: crawl → audit → design direction → animated working preview → pitch. Private repo; the brand owns its images and copy.

Start or resume a session with `/revamp sarkar`. Workflow: `WORKFLOW.md`. Current state: `HANDOFF.md`.

```bash
npm ci && npx playwright install chromium
npm run dev -- sarkar                 # live preview
npm run build -- sarkar               # static build
node engine/tools/snap.js sarkar home # screenshots 1440 / 390 / 390 reduced-motion
```
