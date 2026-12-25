# Recode Studios Revamp

Concept redesign of https://shop.recodestudios.com: crawl → audit → design direction → animated working preview → pitch. Private repo; the brand owns its images and copy.

Start or resume a session with `/revamp recode`. Workflow: `WORKFLOW.md`. Current state: `HANDOFF.md`.

```bash
npm ci && npx playwright install chromium
npm run dev -- recode                 # live preview
npm run build -- recode               # static build
node engine/tools/snap.js recode home # screenshots 1440 / 390 / 390 reduced-motion
```
