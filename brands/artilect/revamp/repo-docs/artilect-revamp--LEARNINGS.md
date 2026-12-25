# Learnings from shipped brands

Read before starting a brand. Add to it at stage 9.

## Results so far

| Brand | Category | Concept (hinge) | Home | Collection | Product | Notes |
|---|---|---|---|---|---|---|
| Kritika Khurana Jewels | Demi-fine jewellery, ₹950–₹11,450 | **Two Skies**: Luna vs Solaris collections, silver vs gold photos | 34 | 32 | 32 | Home needed a manual extra fix round (29 → 34) |
| Underneat | Lingerie and shapewear, ₹399–₹3,475 | **Nine to Nine**: "your 9 AM commute and your 9 PM plan" (their own line) | 33 | 33 | 34 | Run A + Run B in the cloud, then a local polish pass |

Every page passed the fact check. Desktop Lighthouse on the Underneat preview: performance 98–99, accessibility 96–100. Mobile performance: 73–78 (target 85).

## What worked (keep doing it)

1. **The concept comes from a hinge in the brand's own data.** Both concepts were argued from catalogue splits, photo palettes and the brand's own sentences, each with a source file. Both survived owner review: only details changed (the KK hero portraits; three owner decisions on Underneat).
2. **`missing.md` + the fact-checker.** Visible `[needs client input]` placeholders beat invented copy. The fact-checker caught real errors (a product-name mix-up, payment wording), and the critic flagged wording that drifted from the source ("Low/Mid" vs "Light/Medium" compression).
3. **Critic rubric at 32/40, no dimension below 3, max 2 fix rounds.** This stopped endless polishing. Pages land at 32–34.
4. **Run A and Run B with an owner gate in between.** The expensive build never starts on an unapproved concept.
5. **Sections mirror Shopify OS 2.0** (`render` + `mount`, with a `Shopify port:` comment). `SHOPIFY-IMPLEMENTATION.md` maps them directly (Underneat: about 29 dev-days).
6. **Pick pages from the data.** Choose the collection that represents the brand, and the product with the most photos or reviews (Underneat's bodysuit: 41 photos, 2,708 reviews).

## What went wrong, and the fix now in the engine

| Problem | Brand | Fix |
|---|---|---|
| Crawler found no menu: the theme had no `<header>` tag (the menu was in a Shopify section; `<header>` was a cart drawer) | Underneat | `page.js` tries Shopify section ids, then header, then `role=banner` |
| A 129-article blog used up the page cap, so no product pages were fetched | Underneat | Products are fetched before articles; articles capped at 20 |
| Materials, care and returns live only in product page HTML, not `products.json` | Underneat | 12 product pages are fetched; the builder reads `content/products__*.md` |
| ₹0 catalogue items (gifts, memberships) skew counts and price ranges | Underneat | Added by hand to `missing.md`; exclude them in curation |
| Screenshots failed in the cloud: Chromium download blocked | Underneat | `engine/tools/launch.js` falls back to a preinstalled Chromium |
| Cloud runs committed to `claude/*` branches | Underneat | Briefs say push to `main`; otherwise fast-forward locally |
| The default `gh` account could not see the repos | both | gh active account must own the repo |
| `Agent isolation: remote` ran locally and did not use cloud credits | Underneat | Launch cloud runs from claude.ai/code |
| Two brands shared one repo for a while (a branch of kk-revamp) | Underneat | `new-brand.js`: one folder + one private repo per brand, with guards |
| Owner disliked the KK hero portraits but loved the eclipse motion; a rework swapped the motion out too | KK | Change one thing at a time. Ask whether feedback is about the content or the motion before redesigning |
| A non-Shopify store (Next.js, Mosaic Wellness platform) crawled as "generic": 0 products, empty header nav, 11 media | Only What's Needed | `crawl/nextdata.js` reads `__NEXT_DATA__` from pages already fetched: products (price, rating, reviews, units sold, highlights, gallery), product grids as collections, header menu, every home widget image and video. `/product/` (singular) now counts as a product page |
| Platform templates carry another brand's fields (hair gummies, alopecia, ashwagandha tags) | Only What's Needed | The adapter keeps only fields the storefront shows. Note any leftovers in `missing.md` |
| `new-client.js` hard-coded Shopify live paths | Only What's Needed | Live paths come from the crawl's `source_url` |
| Lighthouse with the Playwright Chromium fails on macOS ("waiting for dynamic debugging port") | Only What's Needed | Use system Chrome: `CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npx lighthouse@12.8.2 …` |

## Open engine work (highest value first)

0. **Benchmarks travel with each brand** (Sarkar Run B): `new-brand.js` skipped all media, so `library/benchmarks/kk/` reached the cloud as a README only and the critics had no KK bar. It now copies benchmark images.
0. **Added `engine/tools/cutout.js`** (Sarkar): background removal for studio shots on white (flood fill from the borders, `--threshold 150` removes the floor shadow). Use it for product cut-outs before the cloud run, because `source/assets/originals/` is gitignored and the cloud can't see it.

1. **Mobile performance (73–78).** LCP render delay is 69–90 % of LCP because sections render client-side, plus render-blocking Google Fonts. Next: prerender sections into the HTML at build time (Vite SSR of `render()`), self-host and preload fonts, and set responsive `sizes` on rail images.
2. **Founder and people photos.** Identify only from verifiable sources (Underneat's founder photo was found by its live filename). Always mark it "client to confirm".
3. **Versions.** Tag each owner-review round (`v1`, `v2`) and keep a per-version preview URL (not built yet).
4. **Hosted private preview link** for the pitch (password, `noindex`), not built yet.

## Why Underneat felt weaker than KK (fixed in the engine, 2026-10-26)

Both scored 32–34/40, but Sarthak judged the Underneat output less impressive. The process had drifted from KK's:

| | KK | Underneat | Fix now in the engine |
|---|---|---|---|
| Research | 13 **award-level futuristic** sites (Awwwards SOTD and others), live-checked | 13 category leaders, **no verified awards**, live fetches blocked in the cloud | Researcher must find ≥ 8 award or feature sites, live-checked; category leaders go in a separate UX table |
| Research verdict | Futuristic moves: chapters, kinetic type, transitions | "Clarity, not spectacle"; no video, no WebGL | That verdict isn't allowed alone; the brand needs both |
| Rubric dimension 2 | "**Futuristic feel**: ahead of the research references" | Renamed to "Concept feel" during generalisation | Restored as "Futuristic feel", with the KK benchmark and a "category-leader clone" auto-fail |
| Where stages 3–5 ran | Locally, with Sarthak | Cloud Run A, unattended | Stages 3–5 run locally; the cloud runs only the build (Run B) |
| Quality reference | Its own research | None | `library/benchmarks/kk/` screenshots are read by the art director, motion director and critic |
| Hero moment | Scroll-driven eclipse that flips the whole site | Colour shift from cream to cocoa | The art director must deliver a scroll-driven transformation, not a fade or a colour change |

## 2026-10-28 · Mobile motion parity becomes a gate
- Owner rule: all motion must give the same feel on mobile, in every project. Seen on the bootcamp page: the desktop pinned stage became a 240 px sticky strip on phones, where scenes were unreadable and long kinetic words collided with the day index.
- Added `library/motion/MOBILE-PARITY.md` (translate-don't-delete table, phone budgets) and `engine/tools/motion-parity.js` (desktop vs 4×-slowed phone: per-section DOM + pixel motion, long frames, load CLS, overflow, reduced-motion visibility; filmstrip + JSON; exit 1 on FAIL). Wired into motion director (phone translation per moment), builder (both variants in one pass, run the tool), critic (hard gate, `mobileParity` in the loop schema), rubric and WORKFLOW.
- Tool notes: CLS is measured on load only (scripted scrolls are not user input and inflate CLS). A CSS-only animation fires few DOM events, so sections are also compared by pixel change.

## 2026-10-31 · Reverse-engineered references (The AiPreneurs)
- Owner rejected a Development Engine build and named moments on nine agency sites. Added `engine/tools/ref-capture.js`: stack signatures, computed design data, served JS/CSS, wheel-scroll filmstrips at 1440 and 390, `--virtual` for scroll-jacked pages. One teardown agent per site, with measured values.
- Stack signatures are a hint only: several were false positives, so teardowns must verify at runtime.
- Measuring beat reading: Exo Ape's hero is a still and its galaxy a 1.08 MB video; LeftClick's founders have no motion; Darkroom's band has no phone version. Owner impressions of "how it works" need checking before they enter a brief.
- The rejected build scored 34/40 and Lighthouse 98 yet looked weak: the motion gate proves smoothness, not visible impact. Motion plan now carries a large-area check (audit W-6). Worth a rubric row.
- A new revamp from an unhosted build has no crawl: source facts are carried in by hand; `new-client.js` still needs placeholder collection and product arguments on service sites.
- AI video: start frame only for moving clouds or water. Seedance 2.5 with identical start and end frames froze the scene, and the 7,900 credits were lost. Test a cheap model first, and render an 8 s draft before any expensive run.

## 2026-10-31 · Artilect homepage (notes for stage 9, not yet in the engine)
- Service studios: the futuristic moment and the service explanation can be the same element. One real project moving plan → render → built explained all three services in the first 2.3 phone screens.
- Search the client's own PDF before designing. The company profile held the plan and render that matched a built photo batch; the site had labelled those photos only "Completed Project".
- A hue mask that darkens will catch light spill on ceilings and tables, and three grading passes could not fix the shapes it drew. Limit darkening to hand-placed rectangles, and only desaturate elsewhere.
- `new-client.js` assumes a Vite preview. An existing Next.js site needs the client folder made by hand, and `motion-parity.js --out` with a running server.
- `.next/cache/images` keeps serving old plates after a file swap.
- Hand-back wording matters: two critic rounds passed "fixed" items that only a pixel measurement caught (the x≈260 edge had two separate causes).

## 2026-10-31 · v1 rejected at -1/10 after scoring 32/40 (notes for stage 9)
- A rubric written from the direction marks the direction's own failures as success. Keep a gate that compares against the old page and a premium set by eye, written before the concept.
- Measure on-screen image brightness. "Downgraded" was literal: L .07 to .29 against .38 to .58.
- Do not grade or darken client photos. Choosing better images beat every grading pass.
- Use a fresh critic each round; the resumed one anchored on earlier scores.
- `sizes` on full-bleed images with tall crops under-serves phones by 2×, so measure served against painted pixels.
- `motion-parity.js` cannot see CSS scroll-driven animation; a start/end probe missed a mid-range bug that only the fallback comparison caught.
