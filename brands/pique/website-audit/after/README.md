# After (stage 7)

Pique V3 preview, build `82eba30`, owner-approved 2026-11-16.

- `first-screens-390.jpg`: first phone screen, CreatorFlow · Inrō · Pique (390 × 844).
- Every section at 1440 / 390 / 375, reduced motion, states and flows: `../v3-page/` (re-run `node clients/pique/audit/v3-page/shoot.mjs --lh`).
- Lighthouse mobile: `../v3-page/lighthouse-mobile.json` (99 / 100 / 100, LCP 1.8 s, 140 KiB).
- Scroll-through videos: `node clients/pique/audit/v3-page/scroll-video.mjs` (webm, not committed).
- Hero: `../v3-hero-a/`; blind test frames: `../v3-hero-clarity/`.
- Comparison: `../report/BEFORE-AFTER.md`.
