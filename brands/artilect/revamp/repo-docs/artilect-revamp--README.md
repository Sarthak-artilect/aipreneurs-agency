# Artilect Designs Revamp

Concept redesign of https://artilect-website.vercel.app: crawl → audit → design direction → animated working preview → pitch. Private repo; the brand owns its images and copy.

Start or resume a session with `/revamp artilect`. Workflow: `WORKFLOW.md`. Current state: `HANDOFF.md`.

```bash
npm ci && npx playwright install chromium
npm run dev -- artilect                 # live preview
npm run build -- artilect               # static build
node engine/tools/snap.js artilect home # screenshots 1440 / 390 / 390 reduced-motion
```
