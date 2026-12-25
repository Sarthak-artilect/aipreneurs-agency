# Fonts

The agency site uses **Clash Display** (headlines) and **Schibsted Grotesk** (text).

- **Schibsted Grotesk** is under the SIL Open Font License and its files are in the repo.
- **Clash Display** comes from Fontshare (Indian Type Foundry). Its licence allows self-hosting on a site but not redistributing the font files, so they are **not in this public repo** (`.gitignore`). They were in older commits before 2026-12-25; those commits were not rewritten (see `CHANGELOG.md`).

To build the agency site locally: download Clash Display from https://www.fontshare.com/fonts/clash-display and place the files where the ignored paths expect them:

| Path | Files |
|---|---|
| `clients/the-aipreneurs/intake/brand/fonts/` | `ClashDisplay-{Extralight,Light,Regular,Medium,Semibold,Bold}.otf` |
| `clients/the-aipreneurs/preview/public/fonts/` and `clients/the-aipreneurs/design/hero-lab/shared/fonts/` | `clash-display-medium.woff2`, `clash-display-semibold.woff2` |

The deployed previews already carry the fonts, so nothing on the live links changes.
