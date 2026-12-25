# Learnings from shipped brands

Read before starting a brand. Add to it at stage 9.

## Results so far

| Brand | Category | Concept (hinge) | Home | Collection | Product | Notes |
|---|---|---|---|---|---|---|
| Kritika Khurana Jewels | Demi-fine jewellery, ₹950–₹11,450 | **Two Skies**: Luna vs Solaris collections, silver vs gold photos | 34 | 32 | 32 | Home needed a manual extra fix round (29 → 34) |
| Underneat | Lingerie and shapewear, ₹399–₹3,475 | **Nine to Nine**: "your 9 AM commute and your 9 PM plan" (their own line) | 33 | 33 | 34 | Run A + Run B in the cloud, then a local polish pass |
| Only What's Needed | Protein powders | **Front of Pack**: the pouch's printed label becomes the site | 35 | 33 | 33 | V1 scored 32 / 32 / 32 and the owner rated it 5/10; V2 added the conversion layer (CRO 20 / 19 / 18 out of 20) |

**Read the 2026-11-26 entry below before trusting these scores:** all eleven previews were re-measured on the sell path, and a design or CRO score says nothing about how far a visitor scrolls before they can buy (`library/pm/evidence/`).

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
- **Build loop (home, collection), 2026-11-22.** Things worth carrying into the starter:
  - **GSAP and CSS `translate`.** GSAP writes `translate: none` on every element it transforms, so a CSS `translate` lift on a GSAP-driven element never shows. Callout maths that counted the lift then aimed 15–40 px off the part. Lift with GSAP `y`, never with the CSS property.
  - **Hydration order.**
    - LCP 3.1 s → 2.0 s by painting the prerendered still and loading GSAP afterwards (`lib/motion-core.js` + `<body data-hydrate="idle">` + `whenIdle()`).
    - Hydrate the footer before `await whenIdle()`, or a sign-up form can submit natively (email in the URL) while the page chunk loads.
  - **"Nothing moves at rest" needs ScrollTrigger parked.** Its rAF keep-alive and 250 ms sync interval run forever, and GSAP's public `ticker.sleep()` does not cover them. Silwer's `lib/motion.js` `calmWhenIdle` parks both 1 s after the last input, found by behaviour; `scripts/calm-check.mjs` asserts 0 frames at rest and that the timed opening still finishes. Candidate starter helper and gate.
  - **One filled CTA per screen** has to hold inside the bag drawer too. The empty bag and the size step make Checkout an outline.
  - **Callout capsules over cut-outs:**
    - keep an `anchor: toe|mid|heel` per row;
    - store aims as source px in one table;
    - run a script check that every aim is ≥ 6 px inside solid alpha (`parts-edges.mjs`).
    Eyeballed coordinates landed in the transparent gaps under lace loops and inside concave rims.
  - **`toggleAttribute('aria-disabled', x)`** writes `aria-disabled=""`. Screen readers read that as enabled, and a `=== 'true'` guard lets the click through. Write `"true"` or remove the attribute.
  - **Mask recolouring:** a CSS mask or blend over product photos changed the shoe colours (caught by the critic). Product photos stay untouched; dim the ground, not the product.

## 2026-11-21 · Crawl fixes from ExclusiveLane (Shopify, handicrafts, 1,444 products)
- **The 200-page cap held no product or policy pages.** 118 `/pages/` (most of them empty PageFly or test pages) plus 81 of 547 collections filled it, so the 12 product pages and the policies were never fetched. On Shopify the fetch order is now home → policies → 12 products → pages → collections.
- **Downloading every image of a large catalogue would have meant 10,253 originals** (several GB, hours at 500 ms). Over `--gallery-max` (300) products, full galleries now go only to products linked from the home page plus `--gallery <handles>`; every other product gets its first image at 1200 px (`<handle>-1-w1200.*`, so a later gallery fetch still downloads the real original). ExclusiveLane: 1,636 images, 196 MB of web copies.
- **`--resume`** reuses `pages.json`, `products.json` and `collections.json` and runs only tokens, assets, gaps and summary. **`--resume --add-pages <url,…>`** fetches pages the first pass missed (policies, the product chosen at stage 2, a 5xx such as Silwer's) and merges them into `pages.json`. Use `--resume --gallery <handle>` after stage 2 to add the chosen product's gallery.
- **`cdn.shopify.com` answered 403 to Node's fetch** (curl with the same user agent got 200). The store's own `/cdn/shop/products|files/…` path serves the same file; after the first 403 the downloader switches to it.
- **`contact-sheet.js --collection a,b [--limit 240]`**: a sheet of 1,444 products is unreadable; build it from the collections that matter.
- Collections' `products.json` feeds hit 429 about one in three requests at 500 ms on this store; the 4 s retry always recovered. 547 feeds took ~10 minutes.
- Check after every big-catalogue crawl: `pages.json` has product and policy pages; `missing.md` → Info · Assets names the full-gallery products.

## 2026-11-26 · A product manager leads: structure by category, the sell path measured

- **Why.** Sarthak reviewed all eleven previews and said the fault is in the engine, not in any brand: "it is treating every brand as a same approach", the sites "look good, but something which can sell the product is not coming", "we need to act as a PM more". His examples: on Recode a visitor from a reel "needs to scroll down for 7 days to get an add to cart"; PureFlow's live page is "more conversion friendly" and in ours "the product images do not come" where products are listed; Only What's Needed is the structure he accepts. He also asked that the engine works the same if he loses the top model, spends fewer credits, and can build a new site from an idea and a competitor's site.
- **What was measured.** A new tool, `engine/tools/sell-probe.js`, scrolls a 390 × 844 phone half a screen at a time and records the product cards on screen (picture + price + a link or a buy control; cards waiting in a swipe rail count), buy buttons, sticky bars, whether each picture is painted (DOM state and pixels), and whether the screen moved at all (a pinned section eats scroll). All eleven hosted previews and their live sites, three pages each (66 pages), are in `library/pm/evidence/`.

| Finding (home pages, live → new) | Number |
|---|---|
| Length in phone screens, median | about 8.6 → 15.4 |
| Products a visitor meets in the first 3 screens, median | about 12 → 2 |
| Previews with fewer products early than the live site they replace | 9 of 11 |
| Previews that hold the scroll for a full screen or more | 7 of 11 (Recode 3, Sarkar 2.5, Born Good 2.2, Mishmash 1.7, Only What's Needed 1.5, Silwer 1, PureFlow 1) |
| New home pages that fail more of their category's gates than the live home page they replace | 7 of 11 (fewer on 3: Only What's Needed, Born Good, Recode) |
| Product pages with a working buy button in the first phone screen | live 1 of 11 → new 11 of 11 |

  The conversion layer of 15 Nov fixed the product page and nobody measured the road to it. Worst cases: Recode (one product for the first 3 screens, the 4th product 7.2 screens down, the hero holds 3 screens), Sarkar (collection page: the first product 4.7 screens down), Underneat and MidNight Angels (first product at 2.8 and 2.3 screens against 1.5 and 0.7 live). Only What's Needed, the one he accepts, is the only new home page that passes every gate: product, price and button in the first screen, the range on screen 2, and a sticky buy bar through the proof story. It is 17.7 screens long, and the category's best stores run from 5.5 to 19.4 screens, so **page length became a guide, not a gate**, and a small range may hold 1.5 screens of scroll when the buy button stays in view.
- **Root causes, all in the engine.** (1) One page recipe: `PAGE-ESSENTIALS.md` gave every brand the same eleven home sections; category changed a few product-page rows. (2) The concept came first: the art director's bar was "a signature, scroll-driven transformation on the home hero", the researcher had to find eight award sites and was told category leaders "teach conversion, not the look", and the rubric auto-failed "a tidy category-leader clone". (3) The gate measured presence, not distance: `cro-probe.js` passed a home page when any "Shop" button sat in the first screen. (4) No agent owned the outcome, and every agent ran on the session's model.
- **Now in the engine.**
  - `library/pm/`: `PM-MINDSET.md` (metric tree, 14 principles, seven questions, decision rules, the Revamp PXL score, the brief format, when to ask a senior, 17 anti-patterns; about 70 sources read at source), 12 category playbooks in `categories/` (each: shopper, what sells, page blueprints in selling order with screen budgets, first screens, proof ladder, objections, order-value levers, motion that helps or hurts, proposed limits, 5 to 8 stores checked live), `gates.json`, `TRAFFIC-AND-LANDING.md`, `SELL-PATH-EVIDENCE.md`, `INDIA-D2C.md`, `NEW-SITE.md`, `evidence/`.
  - Agents `revamp-pm` (modes brief, plan, signoff, accept, audit) and `revamp-growth-lead` (the senior). The PM staffs the team per brand, briefs each member with a deliverable and acceptance checks, and accepts or sends back. A looser gate needs the senior's recorded answer.
  - `design/SELL-PLAN.json` per brand (template in `engine/templates/`), checked by `engine/tools/pm-check.js` before anything is designed, rendered as `SELL-PLAN.md` for the owner.
  - `sell-probe.js`, `sell-compare.js` (live against new, re-judged with today's gates), `pm-gates.js` (one place for the numbers and the judging).
  - Workflows: `revamp-direction` is now PM brief → team → sell plan → art director and motion director inside the plan → PM sign-off; `revamp-loop` adds the sell gate and PM acceptance. Auditor, researcher, art director, motion director, builder, critic and CRO reviewer all read the plan. The researcher measures the category's stores before it looks at award sites.
  - `engine/models.json` + `engine/tools/models.js`: every agent pinned to a tier (default `balanced`: decisions on opus, building and checking on sonnet), so a run no longer depends on the session's model.
  - New-site mode: `new-brand.js --new`, `new-client.js --pages`, `engine/templates/BRIEF.md`, `lib/forms.js` in the starter, `landing` pages in the probe, `/revamp new`.
  - Commands: `/revamp-pm <slug> [audit | plan | pass]`; the global `/revamp` is PM-led.
- **Probe lessons (three wrong first versions, each caught by looking at the filmstrip).**
  - A price is often split over several text nodes ("₹" and "699" are separate nodes in React and many themes): match the smallest element whose whole text reads as money, not one text node.
  - Themes nest deeply: on a live Shopify collection the card was the 10th ancestor of its price. Climb until the size says it is no longer one card, not a fixed number of levels.
  - The starter marks links to unbuilt pages as `href="#" data-unbuilt="/products/x"`: a probe that looks only at `href` sees no product links in our own previews.
  - Cards waiting in a swipe rail are products the visitor can reach on that screen: count them, or a seven-card rail reads as two products.
  - A sticky bar is a way to buy only when it carries a real buy button. A sticky "Shop" bar is navigation.
  - Chrome sometimes never answers `browser.close()` when several probes run side by side: race it against a timer.
  - "Add to wishlist" starts like "Add to bag": the buy-button pattern needs a not-a-buy list (wishlist, compare, note, notify). A PM agent on the Sonnet tier caught this one from the filmstrip.
  - "Covered" must mean covered by a bar, a drawer or a dialog, and must be about the first-screen button itself, not any button on the page.
  - A probe result that looks wrong against the filmstrip is wrong until explained. Every surprising number in this audit was checked by eye before it was kept, and the PM agents were told to do the same: two of the eleven audits corrected a number that way.
  - On other people's sites the probe read priced product cards on 17 of 26 home pages. Some of the rest truly have none (Snitch's home page is category doors with no prices); some hide behind a pop-up or use markup it does not read. Check the filmstrip before quoting a benchmark.
- **Research lessons.** Six research agents ran in parallel (about 2.4 million tokens in all): done once, kept in the library. Shopify answered 429 to plain fetches from this machine half-way through, so most product pages in the playbooks are "not opened"; the probe uses a real browser and was not blocked. No India-specific conversion benchmark exists in anything readable: every gate number is a house rule reasoned from the sources and from live checks, and the files say so.
- **Not proven yet.** No brand has gone through the new workflows end to end. What ran: the PM's audit mode on all eleven brands on the Sonnet tier, and its brief and plan modes as a dry run on Recode on Sonnet and on Opus, all on desks (read-only copies of the brand folders). Both tiers passed `pm-check.js` on the first try with the same structure (hero that sells, then the bestseller grid, first thing to buy at screen 0.3, no held scroll, the same tightened limit); Sonnet used about 176,000 tokens and Opus about 315,000. The Sonnet plan is the worked example in `library/pm/examples/`. The new-site mode is tested to the scaffold and build. Agent types created in a session are not registered until the next session. No brand folder was changed: each needs `/revamp-pm <slug>`, which copies the layer in.
- **Open engine work.** A throttled run for `headlineByMs` (the probe is unthrottled, so 1.5 s here stands for about 2.5 s on a mid-range phone); desktop pass of the sell probe; a `subtypes` layer in `gates.json` (make-up asks for tighter numbers than the rest of beauty); the playbooks' `benchmarks` blocks need their product and collection URLs re-checked from another network; port the PM layer to the Development Engine or retire it.

## 2026-11-26 (evening) · First PM pass on four brands: PureFlow, Recode, MidNight Angels, Sarkar

- **Owner's call:** "Pick 4 Brands: PureFlow, Recode, MidNight Angels (fix hero mainly, else is fine), Sarkar. Go ahead."
- **Brand folders upgraded in place** with `upgrade-brand` logic: every engine-owned file copied from the engine, except files the brand had changed in its own commits (kept: MidNight's own `cro-probe.js` and `motion-parity.js`, which read the `tap` field; Recode's and MidNight's crawler fixes; Sarkar's old scaffold tools). `ENGINE.json` gained an `updates` entry listing what was kept. One commit per brand before any page work. Worth making a tool: `engine/tools/upgrade-brand.js`.
- **Every PM plan passed `pm-check.js` on the first try** (Opus). Two went to the senior, as designed:
  - MidNight: the owner's "else is fine" left a 2.5-screen stretch with nothing to buy lower on the page. The PM proposed loosening the gate; **the senior refused and found a third way**: the phone bar turns into the hero set's "Add to bag" from the offers band to the footer, so no section changes and no gate loosens.
  - PureFlow: playbook (one buy box alone in screen 2) against the owner and the live site (6 pictured products in 3 screens). The senior picked the pictured tiles, citing the review split (Pro strips 36 % of reviews, so the "one product carries the range" rule does not apply).
- **The PM found what the probe could not.** PureFlow's "pictures do not come" was a swipe rail whose off-screen cards sat at opacity 0 until swiped, then faded over about 1.3 s; the probe only scrolls down, so it reported 11 of 11 pictures on time. The probe now records rail cards hidden while they wait beside the screen (`images.railHidden`, a guide for now; the old PureFlow preview shows 3 of 3).
- **Probe fixes from the PMs' reading of the code:**
  - a buy button whose label ends in "Add +" and icon buttons whose words are only in `aria-label` are now read;
  - rail cards kept at opacity 0 beside the screen now count as products (one swipe away);
  - tall, narrow product pictures (bottle cut-outs about 72 × 180) now count: a picture is 6,400 px² with no side under 48 px, not 80 × 80. The Sarkar PM had asked for bigger picture boxes only to satisfy the tool; the lead dropped that request and fixed the tool. **Never design for the probe: when a page is right and the probe disagrees, fix the probe.**
- **`pm-check.js` learned sticky buy bars:** a page may declare `stickyBuyBar { from, to, action }`; the sections it covers count against the stretch with nothing to buy, as the probe already counts a bar with a real buy button.
- The "before" numbers were re-measured with the final probe so before → after uses one tool version.
- **Moving a picture grid up costs speed.** Recode home went from Lighthouse 99 to 85 when the bestsellers grid moved to screen 2: the cards loaded eagerly and one picture was 1000 × 1499 px (163 KB). Resizing it to 480 px wide (23 KB) and lazy-loading every card below the first row brought it back to 95. Rule for the builder: when a pass moves product pictures up, check every picture's real size against its box, keep the first row eager and the rest lazy, then re-run Lighthouse before you report.
- **Timed openings were invisible to `motion-parity.js`.** Once heroes stopped scrubbing on scroll, the tool compared resting frames only and passed a phone with no opening at all. It now films 8 frames, 300 ms apart, after load on both widths, and fails "the opening plays on the phone too" when the desktop opening changes ≥ 2 % of pixels and the phone's does not. Engine only so far; copy into brand folders on the next upgrade.
- **Pitch documents go stale with the build.** Recode's PITCH.md still described the scroll-driven Seven Swipes and a Lighthouse score from before the pass. After any pass that changes a page, the lead re-reads PITCH.md and BEFORE-AFTER.md for that page and retakes `audit/after/` shots before committing.
- **One report per agent result.** A builder whose last message was cut off sent no final report; the lead verified files, probes and frames directly instead of waiting. Do the same whenever a report is missing: the files and the probes are the truth.
- **The PM's accept caught what the builder's own checks passed.** Sarkar's collection had passed every probe, but it lost its prerendered first row: Lighthouse went from 99 to 88 and LCP from 2.1 to 3.4 s. The brief's "first row prerendered" line was never checked by the builder. Round 3 prerendered the header, filter bar and The Four, and moved the prerender to one page at a time: a shared module cache had baked home's `./img` paths into the collection HTML. Result: 94, LCP 2.52 s. Rule for the builder: verify every acceptance line in the brief, not only the probes.
- **Compare speed on one machine.** Sarkar's Orion page looked slower (97 / 2.0 s → 94 / 2.9 s), but the 97 came from a cloud run a month earlier. The last committed build, measured in a temporary git worktree on the same laptop, also scored 94 / 2.9 s. Before calling a speed drop a regression, build the old commit and run Lighthouse on the same machine.
- **When a builder touches shared files** (`main.js`, `vite.config.js`, base CSS), the lead re-probes the pages that were meant to stay unchanged, including the product page.
- **Plan status stays `draft` until the owner approves.** The PM's acceptance goes in `openQuestions` and the commit message, not in `status`.

## 2026-11-28 · bnbme (holiday homes, Dubai · Riyadh · Munich): the probes only knew shop money

- **What broke:** `/revamp-pm https://bnbmehomes.com/` with no brand folder. `sell-probe --url` scored the live home "0 products, 9.5 screens with nothing to buy" although stays with prices sit 1.5 screens down. Both probes read only ₹, Rs, INR, $, € and £, and a card counted only when it linked to `/products/` or `/product/`.
- **Fix (generic):** `sell-probe.js` and `cro-probe.js` read AED, SAR, QAR, OMR, KWD, BHD, USD, EUR, GBP, Dh/Dhs, د.إ and ﷼; `sell-probe.js` counts links to `/properties/`, `/property/` and `/rooms/` as product links and reads "Book now", "Reserve" and "Check availability" as the buy action. Re-measured: home 6 stays in 3 screens; the property page's bottom bar "AED 1,540 for 3 nights · Reserve" counts as a buy bar.
- **No playbook fits a stays site.** The visitor picks dates and a home, not a product; one card per row is normal on phones (Airbnb); the price depends on the dates; the buy action is Reserve in a bottom bar. The D2C gates (6 cards in 3 screens, buy button in flow in the first screen) misread it. Write `categories/holiday-stays.md` from `_TEMPLATE.md` before planning a stays brand.
- **The crawler found 0 products on a Next.js app-router site** (no `__NEXT_DATA__`, no Shopify feed): 144 pages, all typed "other". New `engine/crawl/jsonld.js` reads the page's own JSON-LD when there is no feed and no page data: `Product`, or a stay (`VacationRental`, `Accommodation`, `Apartment`, `Room`…) with price per night, currency, rooms, guests, pets, amenities, area, city, geo and photos (`stay` on each product row); listing pages become collections from their `ItemList`, with each card's badge, rating, review count and price label kept verbatim. For stays the shop-only gaps (shipping policy, materials, dimensions) are skipped, and stays with no price are flagged High.
- **A probe run that does not dismiss the cookie banner** sees the banner over the bottom quarter of every screen, and on bnbme over the Reserve bar. Report it as a first-visit finding; take the measurements behind it with the banner dismissed.
- **Stages 3–5 on a stays site (same day).** The PM used `gifting-home-decor` (mid-catalogue gates unchanged) as a stand-in. The senior approved it on four conditions:
  - the dates + guests + price + Reserve block counts as the buy block, inside 844 px, and never under the consent bar;
  - the dates are prefilled with the nights the price is for;
  - every price reads "AED X · 3 nights from <date>" and never says "total" until the owner settles the fees;
  - unpriced homes get a WhatsApp "ask for your dates" block placed below every priced section.

  The plan passed `pm-check` on the first try. The second PM sign-off still left 3 rows over size with no phone px stack, so the art director must write a px stack for every row, not only some. Carry this into `holiday-stays.md`.
- **Workflow agents did not know the brand folder.** In `revamp-loop` only the build step received the owner instruction, and in `revamp-direction` the sign-off, senior, team and motion steps did not. With the session in Revamp-Engine, the reviewers would have looked for `clients/<slug>` in the engine. Every agent in both workflows now gets the owner instruction, and it names the folder.
- **`sell-compare.js` crashed on a side file.** An agent saved `product-live-overlay.json` next to the probe results, and it has no `metrics`. The tool now reads only probe results.
- **Build loop, run locally (2026-11-28/29):** 46 agents, about 5.3 M subagent tokens, 8 h 50 min. Results: home 33.5/40, CRO 19, PM accepted; product 36/40, CRO 19.5; collection 29.5/40, CRO 18. Open engine work:
  - **A failed agent cost a whole round.** A network drop (ENOTFOUND) killed `critic:collection:r1` and `fix:collection:r2`. The loop logged "?/40" and went on, so the collection never got its second fix, and it ended below the bar. **Fixed:** `revamp-loop` now retries an agent once when it returns nothing (`run()` wraps every `agent()` call) before it moves on.
  - **The cro-probe misses stays actions.** Item 19★ looks for `[data-add]` and a dataLayer push; a stays page has neither (its actions are the dates pill, search and card taps). The CTA pattern at `cro-probe.js:93` also lacks "search", so the home's first-screen "Search 73 Dubai homes" read as no CTA. Teach both for stays.
  - **The cro-probe read 0 px consent overlap where the PM measured 40 px** (the bar over the row-2 price lines at 390×844). Check S7/P18 against the card price lines, not only against the buy button.
  - **A one-product preview of a catalogue cannot show the card → listing moment.** Every collection card linked out to the live site, so the signature never played, and "futuristic" scored 2. For catalogue sites, build the product template for the first-load homes, not one hand-picked page.

## 2026-11-23 · Outreach kit becomes stage 8b
- Why: the pitch pack ended at `PITCH.md` (or, on KK, a 21-slide growth-audit deck): right for a founder who is already listening, too long for one who has never heard of us. Sarthak brought a pitch plan (short deck, 45–60 s video, short email, one master of each) and then set the deck's shape himself.
- **The deck, 7 slides at most:** cover · quick observation · home · collection · product (one page of the redesign each, with the link to that page under the snapshots) · business impact · call to action. Everything longer goes on a **detailed audit page**, one web page per brand, linked from slide 2 ("if someone wants to read more about what is wrong with their site").
- **House look, not brand look.** The first build dressed the deck in each brand's colours and font. KK already had a deck in the agency's growth-audit template (Clash Display, Schibsted Grotesk, paper, ink, green), which Sarthak had asked to reuse exactly. The master deck now uses that template; the brand comes in through its pictures, logo and cover panel colour. Check for an existing house style before designing a new deliverable.
- Now in the engine:
  - `engine/templates/outreach/`: `outreach.json` (the per-brand brief), `agency.json` (agency block and the speaker's voice), `deck.css`, `audit.css`, `assets/` (fonts, logos), `README.md` (the rules).
  - `engine/tools/outreach.js`: `init`, build (deck as HTML, PDF and PNGs; `audit.html` with a phone screenshot; `video-script.md` with an ElevenLabs paste block; `storyboard.png`; `email.md`; `check.json`), `--status` across all brand folders.
  - `engine/tools/outreach-film.js`: `shots` (first screens of the preview at 2880 px) and `film` (walkthrough at 1920 × 1080, or 1080 × 1920 with `--phone`); `--url` works on a hosted preview.
  - `revamp-pitch-writer` agent and `/revamp-outreach <slug>`.
- **The voice is Rohit's, from his content project** (`PM-workspace/01_Projects/Rohit-Khatri-AI`): ElevenLabs "Rohit PVC", Eleven Multilingual v2, stability 40, similarity 75, style 30, speaker boost on; English only, no Hinglish; no contractions, numbers as words, 15 words a sentence at most; HeyGen photo avatar at the podcast desk. The voice ID is not stored in any project file. The check enforces the script rules.
- The check fails on lift wording ("increase your sales", "30 % more"), a claim with no source file, a slide that overflows, a change line over 72 characters, a script over its word budget, digits or contractions in a spoken line, and an audit page that scrolls sideways at 390 px.
- Built for KK from its vetted deck and audit, output outside `KK-revamp`: 7 slides, an 8-problem audit page, a 147-word script, both films at 20.2 s from the hosted preview.
- Caught by eye, not by the check: a slide headline said Luna has "a story" while the snapshot beside it showed the `[needs client input]` tag for that story. Compare every claim on a redesign slide with its picture.
- Technique notes:
  - The film uses Chrome's screencast (`Page.startScreencast`): JPEG frames with timestamps in real time, joined by ffmpeg at 30 fps. A 1440 × 810 viewport at scale 1.333 gives native 1080p. Scrolling is an eased `window.scrollTo`, which Lenis follows.
  - On a hosted preview lazy pictures arrived late: set every image to eager and wait for `decode()` before the camera moves. Do not warm up by scrolling, which uses up reveals that play once.
  - `filter: drop-shadow` on a photo made Chrome store it uncompressed in the PDF (8.5 MB → 2.5 MB with `box-shadow`). Size pictures for where they are shown: 1760 px for the deck, 960 px for the audit page.
  - Works on older brand folders without copying: `node ../Revamp-Engine/engine/tools/outreach.js <slug>`; `--out <dir>` keeps the output out of the brand folder.
- **Review round 2 (same day), from Sarthak looking at the KK deck:**
  - "Business impact looks congested, the points should be very clear": the four-column table of five rows became four cards, one point each, with today's number small and the new store's number large. A point with no number (trust lines near the price) moved to the audit page.
  - "Give it an audit for spacing": the build now fails on text under 18 px, a text block over four lines, and per-field character limits. Slide 2's details went from six lines to three or four. The bottom row of slides 3 to 5 has one fixed height, so the gap above it is the same on all three (28–29 px).
  - He wanted the audit link made, not left as a gap. The audit page went live as its own 0.6 MB site (`kk-revamp-audit.vercel.app`) with `audit-export`. Redeploying the 41 MB store preview to add `/audit/` was blocked by the permission layer, and the separate site is the better shape anyway: it changes without touching the preview link.
  - The second collection built for a brand is linked on the collection slide (`pages[].also`).
- **Review round 3 (same day):**
  - "Universal intro and ending, the middle based on the brand's situation, 60 s": the video's opening and ending moved out of the brief into `agency.json` → `video.intro` / `video.outro`. They carry no brand, founder or figure (the check fails if they name one), so they are made once and reused for every brand. The brief holds only `video.situation` (starts with the founder's first name, over their live store) and `video.newStore` (over the film). For KK that is 443 characters of voice per brand; the to-camera clip is not made again.
  - Sarthak asked to be left off the deck: `agency.json` → `people` lists Rohit only (slide 7 and the foot of the audit page). The email sender is still Sarthak.
  - A person's name is a link to their public profile wherever the deck or audit page prints it (`people[].link`, Rohit's Instagram), underlined in green so it reads as a link in a PDF.
- **Review round 4 (same day):** the first shared opening ("Hi, Rohit here… we studied your store") was rejected: "No no… something like this, to build more trust and credibility". A cold founder needs to know who is speaking before what we did. The opening now leads with who Rohit is (founder, what the agency does, Microsoft, two startups; Sarthak then dropped "with one successful exit"), then one bridge sentence into the store. It costs time, so the beats became 19 · 13 · 18 · 10 s (51 · 35 · 49 · 27 words) and the film 18 s (6 s a page). The credentials are Sarthak's wording; Rohit's own files disagree on the number of startups, so `video.intro` is on the `_confirm` list and prints on every build until he confirms. Slide 7's title became "Founder, The AiPreneurs" to match what the video says.
- **Review round 5 (24 Nov): the video is made in the content engine.** Sarthak asked for a prompt for Rohit's content engine that takes the script through ElevenLabs (API, with timestamps), HeyGen (through Claude in Chrome) and an edit. The KK kit lived only in a temporary folder, so the inputs went to a durable pack: `PM-workspace/01_Projects/Rohit-Khatri-AI/Video Production/Pitch-Videos/kritika-khurana-jewels/` with `PROMPT.md`, and the shared opening and ending in `Pitch-Videos/_shared/`. The film tool gained `from` (start lower down) and `--each` (one clip per page) so each page lands on its own sentence. Measuring the hosted preview found `[needs client input]` tags inside planned shots (Luna's sits on the same line as its intro); the shot list starts below them and the LUNA wordmark comes from a cropped still. Sarthak also dropped "with one successful exit" from the opening.
- **Review round 6 (24 Nov): the deck becomes problem → implication → solution → benefit, in plain words.** Sarthak: version 3 was "technical, not readable, not understandable for a non-technical founder"; the problem must be very clear first, then its impact on the business, then the solution. The deck is now 6 slides: cover · 01 the problem (three live phone screens, figure in red, plain title) · 02 what it means for your business (one row per problem: what we found → what a shopper does → what it costs you) · 03 the solution (home, collection and product side by side, "Open Medusa →" links) · 04 the benefit (today in red, new store in green) · call to action. New brief fields: `deck` (the four headlines) and `observations[].shopper` / `.cost`. The check now fails on technical terms on slides 1 to 5 (px, MB, page weight, hero, sticky, SEO, CTA, UX…); figures are in a founder's units ("2 screens", not "1,504 px"), and page weight and speed scores stay on the audit page. Benefit cards share row lines (CSS subgrid), so a wrapping label no longer staggers them. `shots` accepts `at: { desktop, phone }`: Luna's phone shot now starts at 330 px, because from the grid selector a sliver of the `[needs client input]` box showed under the nav. What made the old deck technical: units (px, MB), tool words (sticky bar, page weight), and figures with no meaning for a shopper (an 844 px screen).
- Not done yet: hosting for the deck and film; the voice and avatar step (paid: pitch the cost first); a founder-name lookup (only `source/` is read); per-page scroll targets in the film so it dwells on each signature moment. `agency.json` still needs the agency website, and Rohit's and Sarthak's titles confirmed.
