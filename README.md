# Aipreneurs Agency Site

New website for Aipreneurs Agency: brief → conversion plan → research → direction + copy → working animated site → launch. Private repo; the brand owns its images and copy.

Start or resume a session with `/develop the-aipreneurs`. Workflow: `WORKFLOW.md`. Current state: `HANDOFF.md`. Brief: `clients/the-aipreneurs/BRIEF.md`.

```bash
npm ci && npx playwright install chromium
node engine/tools/intake.js the-aipreneurs    # after dropping files into clients/the-aipreneurs/intake/
npm run dev -- the-aipreneurs                 # live preview
npm run build -- the-aipreneurs               # static build
node engine/tools/snap.js the-aipreneurs home # screenshots 1440 / 390 / 390 reduced-motion
```
