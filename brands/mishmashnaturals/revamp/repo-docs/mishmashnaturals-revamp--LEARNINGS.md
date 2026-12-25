# Learnings from shipped brands

Read before starting a brand. Add to it at stage 9.

## Results so far

| Brand | Category | Concept (hinge) | Home | Collection | Product | Notes |
|---|---|---|---|---|---|---|
| Kritika Khurana Jewels | Demi-fine jewellery, ₹950–₹11,450 | **Two Skies**: Luna vs Solaris collections, silver vs gold photos | 34 | 32 | 32 | Home needed a manual extra fix round (29 → 34) |
| Underneat | Lingerie and shapewear, ₹399–₹3,475 | **Nine to Nine**: "your 9 AM commute and your 9 PM plan" (their own line) | 33 | 33 | 34 | Run A + Run B in the cloud, then a local polish pass |
| Only What's Needed | Protein powders | **Front of Pack**: the pouch's printed label becomes the site | 35 | 33 | 33 | V1 scored 32 / 32 / 32 and the owner rated it 5/10; V2 added the conversion layer (CRO 20 / 19 / 18 out of 20) |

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

## 2026-11-14 · One reference per scroll (The AiPreneurs, hero test D)
- After three concept tests were rejected, the owner named one live site per scroll (cover, 3D toy, growing film frame) and it moved at once. Ask for "one site per scroll" before proposing concepts.
- `ref-capture.js` misses what such a brief needs: timed preloaders (frames every 250 ms for 10 s), pointer sweeps, clicks, a held press, and per-step element measurements (rect, transform, clip-path of the moving element). A one-off `fine-capture.mjs` did this (brand repo, `research/reverse/`). Open engine work: fold it in as `ref-capture --fine`.
- Measured mechanics beat impressions again: the "orbiting lines" were three 2D curves pinned to the object, the orange glow was reflected point lights with no bloom, the "blast" was one explode amount that stays open while held, and the growing video was `scale(.4) translateY(-100px)` → 1 over 500 px inside a 200 vh sticky container.
- REA `inspect_web_event_listeners` returns the whole script text inline (568 k characters for one canvas). Read the saved result file with jq or python, never in the conversation. It settled one fact a code read only inferred: the reference's blast is mouse-only.
- Static test pages can use three.js with no bundler: copy `three.module.js` + `three.core.js` and the bloom add-ons into `vendor/`, map `three` and `three/addons/` with an import map. With EffectComposer the clear colour is not colour-managed: use black.
- A CSS `display` rule beats the `hidden` attribute: a fallback marked `hidden` drew over the WebGL stage until `[hidden] { display: none }` was added.
- Playwright `recordVideo` with a size larger than the viewport pads the frame instead of scaling it: record at viewport size, or crop with ffmpeg.
- The motion gate passed a WebGL stage with bloom at 4× CPU slowdown (0 % long frames): a three.js hero is within the phone budget when pixel ratio is capped at 1.5 and the loop stops off-screen.

## 2026-11-14 · Audit on the owner's real screens (The AiPreneurs, hero test D second pass)
- The first pass passed the motion gate and every 1440 x 900 @1x frame check, yet ran at 6 to 38 fps on the owner's 4K monitor and 19 to 31 fps on his MacBook Air during interaction. The gate runs at device scale 1: it cannot see a retina or 4K cost. Open engine work: `motion-parity.js` needs a desktop pass at @2x on 1470 x 840 and 1920 x 1080, with a pointer sweep and a held press, and should fail under 50 fps.
- Three causes, all invisible at 1x: canvas `shadowBlur` on a full-screen 2D canvas (use wider, fainter strokes instead, and redraw only while something changes); a WebGL target that follows the screen (give it a pixel budget, about 3 MP on desktop and 1.4 MP on phones, not a device-pixel-ratio cap); `EffectComposer.addPass` sizes a pass by the pixel ratio twice when the composer was built on its own render target (call `composer.setSize(w, h)` after adding the passes).
- A quality ladder needs the display's own rhythm: one owner monitor runs at 30 Hz, where a 60 fps assumption would have stepped the scene down for nothing. Take the frame time from frames in which the heavy scene is not drawing (25th percentile), and judge against 1.45 x that.
- `gl.finish()` returns at once in Chrome, so it cannot time the GPU. Headroom test that works: draw each 3D frame N times (`?stress=3`) and watch the frame rate.
- An audit tool that passes when the 3D stage failed to start is worse than none: the reading audit said "ok" over the no-WebGL fallback until it was made to require the stage. Capture console warnings, not only errors.
- Owner taste, confirmed twice now: an opening should play by itself, not wait for a scroll; nothing should animate on its own around the hero object, only under the pointer; the inner logo must read as the real logo (real stroke weight, brand colour, facing the viewer), not as a lighting effect.
- Layout rule that removed every collision at once: measure the words, then frame the 3D object inside the room they leave free, instead of placing both by percentages.
- `npx playwright install <browser>` garbage-collects browsers of other Playwright installs on the machine (it removed a skill's Chromium build). Set `PLAYWRIGHT_SKIP_BROWSER_GC=1`. On Node 26 the unpack step hangs at 0 % CPU: unzip the downloaded archive by hand into the cache folder and add an empty `INSTALLATION_COMPLETE`.
- Same owner, next round: when a spoken brief can be read two ways ("the line goes up", "remove the lines"), build the likelier reading and put the other behind a URL switch (`?headline=swap`, `?lines=0`) so one link settles it. A hero object that breaks apart should be one solid mesh at rest and swap to its shards only while they move; shell and inner logo must come from the same outline.

## 2026-11-15 · Conversion becomes a gate (from Only What's Needed and KK)
- Why: OWN V1 scored 32/40 on every page with Lighthouse 90+, and the owner rated it 5/10. On a phone the product page showed the price at 849 px and the button at 1,417 px (screen: 844 px), home had no "Shop all" for 13,500 px, and the bag was a toast. The rubric measured craft, not the buying path. KK needed the same second pass (owner request: "CRO optimized, layer of PM, high CVR, pitch as a business"). After it: OWN CRO 14 → 18–20, KK 18–19 out of 20, and both were accepted.
- Now in the engine, so the first build does what those second passes did:
  - `engine/templates/CRO-CHECKLIST.md`: the 20 points used on both brands (★ = must pass; ship bar ≥ 17/20).
  - `library/conversion/PAGE-ESSENTIALS.md`: what every home, collection and product page must carry (shell 10, home 11, collection 9, product 19, plus category add-ons). `library/conversion/PATTERNS.md`: the UI/UX rules, proof and objection tables, the never-list, and where the proven sections live.
  - `design/CRO-SPEC.md` per brand (template in `engine/templates/`): verified facts, gaps, live baseline, every must-have marked on the live site and placed in the new page, and the first phone screen of each page. The auditor starts it; the art director completes it.
  - `revamp-cro-reviewer` agent, in parallel with the critic and the fact-checker; `revamp-loop` and `/revamp-page` gate on it. `/revamp-cro <slug>` runs the pass on an existing preview.
  - `engine/tools/cro-probe.js`: measures headline, price and buy button against the first phone screen, sticky bar, bag flow, tap targets, events and placeholders. `--live` and `--url` are read-only (no clicks on a live cart) and give the audit its pitch numbers.
  - Starter: `lib/bag.js` (working mock bag drawer), `lib/track.js` (`data-track` → `dataLayer`), `lib/sticky-bar.js`, `[data-add]` buttons, trust strip and drawer styles in `base.css`, `design/MEASUREMENT.md`.
- Tested: the starter builds and passes the probe (bag opens with line item, quantity, subtotal, checkout; event pushed). The probe agrees with KK's accepted preview (all checks pass) and runs on a live Shopify home page.
- Kept as is: design bar 32/40 with no dimension below 3; page order home → collection → product. OWN V2 aimed for 34 and was accepted at 33 on two pages.
- Not done yet: OWN's research, direction and helpers (prerender plugin, store card, stamp) are not in the library; `catalog-sections.js` has not been re-run. Brand folders created before this date (for example `recode-revamp`, engine 9f46c1f) do not have the layer: copy it in on request.
- Probe limits: positions come from text patterns (currency, "Add to bag / cart", "Buy now"), so an unusual label can be missed; read the JSON before quoting a number in a pitch.

## 2026-11-15 · Crawl fixes from Recode Studios (Shopify, cosmetics)
- The theme wrote `<Style>` (capital S) in a custom-liquid section. node-html-parser closes raw-text elements case-sensitively, so every page body was read as CSS: no headings, no `main`, empty nav, 4 brand media, 65k "words" on the home page. `page.js` now exports `normalizeHtml` (lower-cases style/script/noscript/template/textarea/title tags) and `extractPage`, `brandMedia`, `extractTokens` use it. Check: if home `word_count` is in the tens of thousands, the parse is broken.
- The menu lived only in `<header-drawer>` inside an unnamed header-group section: header nav now falls back to `header-drawer`, then `nav`. Footer nav falls back to the raw `…__footer` section slice.
- The gap checks for "material" and "dimensions" are jewellery rules and fire on every cosmetics product. Open engine work: category-aware gap checks (cosmetics: ingredients, finish, skin type, net quantity).
- A 1 GB asset crawl makes ~180 MB of web images: one `git push` of that hangs up. Push the product web images in commits of ~100–400 files.
- Pick the product page from availability too: the most-photographed product (Lip Smacker, 67 photos) was in the store's "Sold out Product" collection.

## 2026-11-15 · Crawl fixes from Born Good (Shopify, home cleaners)
- The header menu came back empty: with an XHTML doctype and malformed markup the parser dropped the whole `shopify-section-header` section. Header nav now falls back to the raw header section slice (`shopify-section-header"`, then `…__header"`), as the footer already did. Check after every crawl: `navigation.json` header is not empty.
- 19 of 33 collections had 0 products, including every collection in the main menu. They are empty in Shopify (`/collections/<handle>/products.json` returns `[]`) and a custom theme section fills the page. `page.js` now exports `templateProductHandles` (product links inside the page's own sections, not the header, footer or drawers) and `index.js` uses it for collections with an empty feed; those rows carry `products_source: "page"`. Check: a menu collection with 0 products is a crawl gap until its page is looked at.
- `products.json` feeds can answer 429 `local_rate_limited`, which read as "no products". `http.js` now retries a 429 three times (4, 8, 16 s, or `Retry-After`).
- A 43 MB first commit (web images, before shots, Lighthouse JSON) failed to push twice with HTTP 408. Pushing it as 8 commits of 5–15 MB worked.
- The menu itself can be an audit finding: 3 main-menu links returned 404. A cheap check for the crawler: menu links to `/products/<handle>` that are not in `products.json`.
- `e7c2fa5` (Recode session) also carried this session's `page.js` change; `http.js` and `index.js` are still uncommitted.

## 2026-11-21 · Silwer (Shopify, men's walking shoes 40+)
- The material and dimension gaps fired on all 5 products although every product page lists its materials and specs (mesh, EVA, TPR; 25 mm stack, 310 g): they live in the page HTML, not the feed. `index.js` now reads each fetched product page's text for these checks, with a wider material list (textiles, footwear, cosmetics); on the page only a number with a unit counts as a dimension, since every page says "size".
- One product page answered 503 mid-crawl. A one-off refetch with `Http` + `extractPage` filled it. Open engine work: retry 5xx once at the end of the crawl.
- A subagent could not write `audit/report/SUMMARY.md`: the harness blocks subagents from writing files with that name. The auditor returned the text and the lead session saved it. Open engine work: tell the auditor to return SUMMARY as text, or rename the file.
- `shoot.js` reported no overflow while the home screenshot at 390 came out 637 px wide: an off-screen carousel card widened `body` inside `overflow-x: hidden`. The page did not scroll sideways; the real overflow was elsewhere (a 396 px size picker that clipped size 11). The probe also counted the price as "in the first screen" while a fixed buy bar covered it. Check covered elements, not only positions.
- `design/OWNER-BRIEF.md` (first written for PureFlow) carries the owner's standing rules and the claims table into every agent; worth making an engine template.
