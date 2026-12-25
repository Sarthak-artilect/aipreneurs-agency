# Collection — audit (live `/collections/best-lipsticks`, "Recode Lipsticks")

Evidence: `source/pages.json` (collection record), `source/content/collections__best-lipsticks.md`, `source/products.json` (23 products in `best-lipsticks`), `audit/before/collection-desktop.png`, `collection-mobile.png`. No Lighthouse run on this URL; performance notes rely on the shared theme (see `home.md` H-1).

## Purpose
Help someone who wants "a lipstick" choose a **format** (bullet, crayon, liquid, gloss, liner, mini set), then a **shade**, then add to bag. 23 products, ₹99–₹999, 21 in stock (`products.json`).

## Content and voice
| What | Verdict | Evidence |
|---|---|---|
| Intro | None. No line on what makes Recode lips different (finish, wear, price). | `pages.json` word_count 1,243 is card text |
| Collection name | "Recode Lipsticks" on page, "Best Lipsticks in India" in title, handle `best-lipsticks`: three names for one shelf. | `pages.json` |
| Shade personality | Names like "Pink Era Activated", "Red Flag Energy", weekday shades "Sunday → Saturday" (Velvet Vibes) are invisible here. True Stay shades (Cherry Rush, Spiced Scarlet, Mauve Muse) are buried after "3.5G-". | `products.json` options/titles |
| Titles | Inventory-style: "Recode True Stay Lipstick 3.5G- 01 Cherry Rush"; "Made in Germany Matte Lip Liner Smacker with Smudge Proof Formula -1.20 G". | `pages.json` H3s |

## Visual design
- Product photography is the strongest asset on the site: bullet + swatch smear on white, consistent across True Stay. (`collection-desktop.png` ~1,600–3,000 px)
- A 14-circle "Shop Across Our Exclusive Collection" block sits above the grid; on desktop the first product starts around 1,600 px down, below a blank band. (`collection-desktop.png`)
- Cards repeat "RECODE STUDIOS", "(Inclusive of all taxes)" and a full-width mint Quick Add on every tile: lots of chrome around small product images.
- Lower rows render faint/blank in the capture (same reveal-on-scroll issue as home). (`collection-desktop.png` lower third)

## UX and conversion
| Area | Finding | Evidence |
|---|---|---|
| Wayfinding | Breadcrumb present (good). 14 category circles repeat the header menu before any lipstick. | `collection-desktop.png` |
| Filters | Only Availability and Price. No filter by format, finish (matte/gloss), or shade family, the ways people shop lips. | `collection-desktop.png` sidebar |
| Shade choice | 8 True Stay shades are 8 separate cards; Velvet Vibes' 15 shades hide behind one card. No swatch dots on any card. | `products.json` (True Stay 1 variant each; Velvet Vibes 15) |
| Mobile titles | Clamp to 2 lines: "Recode True Stay Lipstick 3.5G- 01…": the shade name, the one thing that differs, is cut off. | `collection-mobile.png` |
| Social proof | Ratings appear on some cards only (e.g. Let Me Gloss You: 29 reviews in the capture); none on True Stay. | `collection-desktop.png` |
| Video | Mobile has a shoppable video strip (creator clips with price) above the grid. Good, but chat avatar and WhatsApp button sit on top of it. Desktop shows an empty gap instead. | `collection-mobile.png` top; `collection-desktop.png` ~1,100 px |
| Stock | 2 products unavailable in data (Silky Matte 2.0 Mini x10, Gloss Fix); filter shows "Out of stock (3)". Sold-out items mixed into "Featured" order. | `products.json`; `collection-desktop.png` |
| Paging | "1–20 of 23" then Load More for 3 items. | `collection-desktop.png` |

## Technical SEO
| Check | Status | Evidence |
|---|---|---|
| Title | "Best Lipsticks in India - Long Lasting Matte Lipsticks": keyword-led, no brand name. | `pages.json` |
| Meta | "Want to buy a Mini lipstick but don't know which one is best?... Waterproof & smudge proof." Claims applied to the whole shelf (includes glosses). | `pages.json` |
| H1 | None. First H2 is "Shop Across Our Exclusive Collection". | `pages.json` h1 [] |
| OG image | Sitewide 2021 default over `http://`. | `pages.json` og_image |
| Alt | 14 of 54 images missing alt. | `pages.json` |
| Schema | None: no CollectionPage/ItemList, no BreadcrumbList despite a visible breadcrumb. | `pages.json` structured_data [] |
| Duplicates | Near-duplicate products (Clay Matte 2 ML x10 and Clay Matte 2.0 2 ML x10; 10 vs 5 Silky Matte minis) compete for the same queries. | `products.json` |

## Performance
No URL-level report. Same theme and 36 third-party vendors as home (mobile perf 11, TBT 5,070 ms: `live-home-mobile.report.json`); 54 images on this page. Expect similar or worse on mobile. Re-run Lighthouse on this URL in Stage 7 for a like-for-like before/after.

## Issues
| ID | Sev | Issue | Evidence | Fix |
|---|---|---|---|---|
| C-1 | High | Products start ~1,600 px down on desktop, behind 14 category circles and a blank band. | `collection-desktop.png` | Title + one-line intro + format chips, grid in the first viewport. Move category circles to a compact rail or drop them. |
| C-2 | High | No format/finish/shade-family filters for a lips shelf. | `collection-desktop.png` | Chips: Bullet · Crayon · Liquid · Gloss · Liner · Mini sets; finish Matte / Gloss. Built from existing titles/tags; no new claims. |
| C-3 | High | Shade name truncated on mobile cards; no swatch dots. | `collection-mobile.png` | Card title = line + shade ("True Stay · Cherry Rush"), drop "3.5G-" and vendor; add swatch dots where the product has shade variants. |
| C-4 | Medium | 8 True Stay shades as 8 cards vs Velvet Vibes 15 shades in one card. Inconsistent shopping model. | `products.json` | In the preview, group True Stay as one card with 8 swatches linking to each shade URL; recommend merging to variants on the store. |
| C-5 | Medium | No H1, no intro copy, three names for one shelf. | `pages.json` | H1 "Lipsticks" (or client's choice) + 2 lines in their voice; align title, H1 and nav label. |
| C-6 | Medium | No ItemList / BreadcrumbList schema; 14 images without alt. | `pages.json` | Add both schemas; alt = product + shade. |
| C-7 | Medium | Ratings shown inconsistently; none on the hero line (True Stay). | `collection-desktop.png` | Keep the Judge.me star widget on every card that has reviews; no stars where there are none (never placeholder stars). |
| C-8 | Low | Sold-out items mixed into Featured order; Load More for 3 items. | `products.json`; screenshot | Sort sold-out last; show all 23 on one page. |
| C-9 | Low | Floating chat + WhatsApp cover the shoppable video on mobile. | `collection-mobile.png` | One floating element, bottom corner, clear of content (see H-7). |
