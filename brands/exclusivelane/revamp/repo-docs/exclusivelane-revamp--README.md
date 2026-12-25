# ExclusiveLane Revamp

Concept redesign of https://exclusivelane.com: crawl → audit → design direction → animated working preview → pitch. Private repo; the brand owns its images and copy.

Start or resume a session with `/revamp exclusivelane`. Workflow: `WORKFLOW.md`. Current state: `HANDOFF.md`.

```bash
npm ci && npx playwright install chromium
npm run dev -- exclusivelane                 # live preview
npm run build -- exclusivelane               # static build
node engine/tools/snap.js exclusivelane home # screenshots 1440 / 390 / 390 reduced-motion
```
