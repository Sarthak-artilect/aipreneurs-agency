# Revamp Engine

Internal tool for the website revamp business: **brand URL → crawl and assets → brand read → redesigned working preview → refine → pitch → deliver.**

Pilot brand: **Kritika Khurana Jewels** (`clients/kritika-khurana-jewels/`). The original pilot brief is in `PROMPT.md`.

## Status

| Step | State |
|---|---|
| 1–2 URL intake, crawl, assets | ✅ `engine/crawl` works; pilot crawled |
| 3 Brand read | ✅ pilot: `design/DESIGN-DIRECTION.md` (Two Skies) |
| 4–5 Design direction + references | ✅ `research/futuristic-jewellery-references.md`, rubric |
| 6 Working preview | ✅ pilot: Home, Luna collection, Medusa PDP (34 / 32 / 32 of 40) |
| 7 Refine + versions | ✅ loop set up: `/revamp-page`, `revamp-loop` workflow |
| 8 Delivery (Shopify port) | separate track |

## Crawl a site

```bash
npm install
node engine/crawl/index.js https://brand.com --slug brand-name
# options: --max-pages 200  --delay 500  --no-images
```

The crawler goes one request at a time with a 500 ms delay and obeys robots.txt. It never touches cart actions, checkout or accounts.

On Shopify it reads the public JSON endpoints (`/products.json`, `/collections.json`). On other platforms it falls back to sitemap plus HTML.

## Output: `clients/<slug>/source/`

| File | What it holds |
|---|---|
| `crawl-summary.json` | Counts, catalogue overview, gaps |
| `pages.json` / `pages.csv` | Every fetched page: type, title, meta, H1, headings, CTAs, alt-text gaps, structured data |
| `content/*.md` | Clean page text, each with its source URL |
| `navigation.json` | Header and footer menus |
| `products.json` / `collections.json` | Normalised catalogue with source URLs |
| `current-tokens.json` | Current colours, fonts, spacing and button variables from the live CSS |
| `assets/manifest.json` | Every image and video with its source URL, product and dimensions |
| `assets/web/` | WebP copies, long edge 2000 px or less (committed) |
| `assets/originals/` | Full-resolution files and videos (local only, git-ignored) |
| `missing.md` | What the crawl could **not** establish. Downstream steps must never invent these facts. |

## Rules

- Never invent product facts, claims, reviews or testimonials. Missing facts become visible placeholders.
- Every fact keeps its source URL.
- This repo stays private, because the client owns its images and copy.
- A preview is not a store: cart, checkout and inventory belong to the delivery track.

## New client, start to finish

```bash
node engine/crawl/index.js https://brand.com --slug brand          # 1. crawl -> clients/brand/source/
node engine/tools/contact-sheet.js clients/brand/source              # 2. product contact sheet
node engine/tools/new-client.js brand --name "Brand" --origin https://brand.com \
  --collection <handle> --product <handle>                          # 3. client.json + design templates + preview scaffold
#  4. write research/<category>-references.md, set "research" in client.json
#  5. fill clients/brand/design/DESIGN-DIRECTION.md + RUBRIC.md, get owner approval
#  6. run the revamp-loop workflow { slug: "brand" }  (or /revamp-page brand home)
```

| Piece | File |
|---|---|
| Per-client config: name, live origin, research file, pages (HTML file, preview route, live path) | `clients/<slug>/client.json` |
| Preview starter: generic shell, data loader, motion helpers, base styles, page stubs | `engine/starter/preview/` |
| Direction and rubric templates | `engine/templates/` |
| Worked example | `clients/kritika-khurana-jewels/` |

## Agent loop

| Piece | File |
|---|---|
| Builder | `.claude/agents/revamp-builder.md` |
| Critic, read-only, scores out of 40 | `.claude/agents/revamp-critic.md` |
| Fact checker, read-only | `.claude/agents/revamp-fact-checker.md` |
| Full loop: foundation, then build → critique + fact-check → fix per page | `.claude/workflows/revamp-loop.js` |
| One page by hand | `/revamp-page <slug> <page> ["instruction"]` |

Tools used by the loop:
```bash
npm run dev -- <slug>                            # live preview
npm run build -- <slug>                          # static build to clients/<slug>/preview/dist
node engine/tools/snap.js <slug> home            # build, serve, screenshot 1440, 390 and 390 reduced-motion
node engine/tools/shoot.js <outDir> name=https://url    # screenshot any URL
node engine/tools/hero-states.js <url> <outPrefix>      # viewport shots at several scroll positions
node engine/tools/contact-sheet.js clients/<slug>/source
```

## Live concept preview (Vercel)

| Page | URL |
|---|---|
| Home | https://kk-revamp-preview.vercel.app/ |
| Luna collection | https://kk-revamp-preview.vercel.app/collections/luna/ |
| Medusa product | https://kk-revamp-preview.vercel.app/products/medusa/ |

Vercel project `articlect/kk-revamp-preview`. Search engines are blocked with a noindex meta tag and an `X-Robots-Tag` header from `preview/public/vercel.json`. To redeploy, copy the build to a frozen folder first. A rebuild during an upload would otherwise mix two builds, because the build empties `dist/` and also deletes the `.vercel` link:
```bash
npm run build -- kritika-khurana-jewels
D=$(mktemp -d) && cp -R clients/kritika-khurana-jewels/preview/dist/. "$D"/ && cd "$D" \
  && vercel link --yes --project kk-revamp-preview && vercel deploy --prod --yes && rm -f .env.local
```
The preview now has 39 pages: home, `/collections/luna/`, `/collections/solaris/` and `/products/<handle>/` for all 36 pieces. The first upload is about 40 MB, so allow time on a slow connection.
