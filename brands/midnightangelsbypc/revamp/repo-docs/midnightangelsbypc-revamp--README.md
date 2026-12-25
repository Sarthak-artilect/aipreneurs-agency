# MidNight Angels by PC Revamp

Concept redesign of https://midnightangelsbypc.com: crawl → audit → design direction → animated working preview → pitch. Private repo; the brand owns its images and copy.

Start or resume a session with `/revamp midnightangelsbypc`. Workflow: `WORKFLOW.md`. Current state: `HANDOFF.md`.

```bash
npm ci && npx playwright install chromium
npm run dev -- midnightangelsbypc                 # live preview
npm run build -- midnightangelsbypc               # static build
node engine/tools/snap.js midnightangelsbypc home # screenshots 1440 / 390 / 390 reduced-motion
```
