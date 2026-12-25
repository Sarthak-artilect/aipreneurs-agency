# Viralfind Revamp

Concept redesign of https://viralfind-preview.vercel.app: crawl → audit → design direction → animated working preview → pitch. Private repo; the brand owns its images and copy.

Start or resume a session with `/revamp viralfind`. Workflow: `WORKFLOW.md`. Current state: `HANDOFF.md`.

```bash
npm ci && npx playwright install chromium
npm run dev -- viralfind                 # live preview
npm run build -- viralfind               # static build
node engine/tools/snap.js viralfind home # screenshots 1440 / 390 / 390 reduced-motion
```
