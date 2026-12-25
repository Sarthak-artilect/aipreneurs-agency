# Sarthak.Work Revamp

Concept redesign of https://sarthak-work.vercel.app: crawl → audit → design direction → animated working preview → pitch. Private repo; the brand owns its images and copy.

Start or resume a session with `/revamp sarthak-work`. Workflow: `WORKFLOW.md`. Current state: `HANDOFF.md`.

```bash
npm ci && npx playwright install chromium
npm run dev -- sarthak-work                 # live preview
npm run build -- sarthak-work               # static build
node engine/tools/snap.js sarthak-work home # screenshots 1440 / 390 / 390 reduced-motion
```
