# SARKAR: audit summary
Live: https://www.sarkar.store · Pages: `/`, `/collections/shop-all`, `/products/orion` · 2026-10-26
Detail: `home.md` (H- issues, plus sitewide S- issues), `collection.md` (C-), `product.md` (P-).

## Founder summary
1. The bottles, the four mood lines and the photography are premium and distinctive. Keep them.
2. On a phone the site is slow: the home image appears after 13.1 s, the Orion page after 16.1 s (good is under 2.5 s).
3. The home page jumps while loading (layout shift 0.945; good is under 0.1).
4. A long scroll animation shows as a black screen. Prices first appear 84–94 % of the way down the home page.
5. The Orion page crashes on mobile ("Maximum call stack size exceeded"). Fix it first.
6. Reviews are real and plentiful (Orion: 4.0 · 967 reviews) but sit at the very bottom.
7. 65 hidden "pack-of" products repeat the four scents, and some sell the same pair at a higher price than the named duos.
8. The chess idea (the bottles are pieces, the duos are "moves") is the best story you have, and the site never tells it.
9. Six Google tags, eleven font files and a 25 MB video slow the site down.
10. There are three different support numbers, and the WhatsApp link lacks the country code.

## Top 10 fixes
| # | Fix | IDs | Sev | Impact | Effort |
|---|---|---|---|---|---|
| 1 | Fix the mobile JS crash on the product page ("Maximum call stack size exceeded"); add a cart smoke test | P-2 | Critical | ●●●●● | S–M |
| 2 | Get mobile LCP under 2.5 s (home 13.1 s, product 16.1 s, collection 5.8 s): heroes as WebP at the right size and preloaded; critical CSS inline; slider CSS/JS deferred. Most of the delay is render delay (about 8.1 s) | H-1, P-1, C-8 | Critical | ●●●●● | M |
| 3 | Reserve the height of the home hero slideshow (CLS 0.945, all from `#Slider-…slideshow_Wmrjbe`) | H-2 | Critical | ●●●● | S |
| 4 | Put "The Four" (price + ATC) right under the home hero. Replace the 600-frame `sarkar_final_scene#.png` scroll sequence (black void of 8,250 px on desktop and 3,580 px on mobile; 622 image requests) with a short video plus a reduced-motion poster | H-4, H-3 | High | ●●●●● | M |
| 5 | Show the verbatim "4.0 · 967 reviews" by the product title and on cards; restyle Judge.me (default teal) to match the brand | P-6, C-11 | High | ●●●● | S |
| 6 | Retire the 65 hidden pack-of-N SKUs (unpublish, or noindex + 301) and use one Build-Your-Set builder; set one price per pair | C-1, C-2 | High | ●●●● | M |
| 7 | Put a delivery/returns line at the ATC and a trust strip on home, quoting the policy pages verbatim | P-9, H-10 | Medium | ●●●● | S |
| 8 | Stop the 24.9 MB 1080p video auto-loading (the product page is 33 MB on desktop); fix the overflow at 1440 (page is 1,467 px wide); make the desktop buy box sticky; stop the mobile sticky bar covering the swatches | P-3, P-4, P-7, P-5 | High | ●●●● | S |
| 9 | Consolidate the six Google tags into one GTM container and one GA4 property; cut 11 font files (905 KiB) to 2 | S-1, S-2 | High | ●●● | S |
| 10 | Fix the three different support numbers and the `wa.me/9217175575` link (no country code); add H1s to home and collection; fix the wrong "from 1,499" meta (Noble and Regal are ₹1,399) | S-3, H-5, C-5, C-2 | High | ●●● | S |

## What to keep
| # | Keep | Evidence |
|---|---|---|
| 1 | The chess-piece bottles and their colour code: Throne black, Noble burgundy, Regal amber, Orion blue | `source/contact-sheet.jpg` |
| 2 | The mood triplets: "ABSOLUTE. DARK. UNRIVALLED." / "INFINITE. COLD. AMBITIOUS." / "SILENT. SHARP. DISCIPLINED." / "ANCIENT. LIQUID. EMPIRE." | `content/home.md` |
| 3 | The editorial scene for each scent: rock, sea, red smoke, fluted glass | `audit/before/home-desktop.png` |
| 4 | The chess-move duo names: The King's Move, The Endgame, The Upper Hand, The Absolute Shift, The Clean Slate | `content/collections__shop-all.md` |
| 5 | The founder's own words, quoted exactly: the `/pages/know-sarkar` text signed "- BHUVAN BAM"; "Power isn't inherited. It's built."; "The One & Only" | `content/pages__know-sarkar.md` |
| 6 | The notes-in-ice still lifes and the top/heart/base structure | `audit/before/product-desktop.png` |
| 7 | The honest product FAQs: "25% oil concentration", wear time "up to 8" / "up to 10" hours | `content/products__*.md` |
| 8 | The full review distribution, with negative reviews and customer photos left visible | `content/products__orion.md` |
| 9 | The product title/meta pattern and the Product + Breadcrumb schema | `pages.json` |
| 10 | The curated 12-item shop-all, with quick Add to Cart on each card | `audit/before/collection-desktop.png` |
| 11 | The bundle-builder idea at `/pages/pack-of-2` | `content/pages__pack-of-2.md` |
| 12 | The legal block (manufacturer, MRP, shelf life) | `content/products__*.md` |
| 13 | The Unbounded typeface and the black/white palette, in fewer weights | `current-tokens.json` |
| 14 | Low blocking time (TBT 30–90 ms): don't add heavy JS | `audit/lighthouse/live-summary.md` |

## The chess bottles and the catalogue: verdict
| Question | Finding |
|---|---|
| Are the chess bottles used well? | As objects, yes. As a story, no: there's no board and no explanation, all four share a king silhouette, the duo "moves" are never explained, and the hero is a card-game ("ताश") campaign (H-6) |
| Does the 65-SKU sprawl hurt shopping? | Not on the grid (all are tagged hideProduct). It does hurt trust, SEO and operations: the pages are public and indexable with Product schema, the group photos don't show what's in each pack, the handle `pack-of-4` is titled "Pack of 2 (Noble & Orion)", and the same pair has two prices: Clean Slate ₹2,199 vs pack-of-4 ₹2,399; Endgame ₹2,199 vs pack-of-7 ₹2,399; Absolute Shift / King's Move / Upper Hand ₹2,999 vs hidden pairs ₹3,399. The Upper Hand's compare-at price is ₹3,889, against ₹3,998 on the other Throne duos (C-1, C-2) |

## Benchmark (each site fetched once, 2026-10-26; Bella Vita returned HTTP 429, so it wasn't used)
| Dimension | Bombay Perfumery (India) | Le Labo | Byredo | Sarkar today |
|---|---|---|---|---|
| Organising idea | Gender + type: "Floral", "Spicy", "Citrus", "Gourmand", "Woody", "Oriental" | Ingredient+number names; filter "By Format" | By format; "Fragrance Finder" | 12 cards, no filter; conflicting family chips |
| Trial entry | none seen | "DISCOVERY SET Classic Collection" 3 x 7 ml, most prominent | "Discovery Set", "Free samples of your choice", "TRY IT FIRST" | ₹0 7 ml testers not explained; the Legacy Set (4 × 20 ml) is the closest thing |
| Story device | "Indian at heart, modern in their aesthetic", "a rich legacy of 30 years" | "Personalize Your Creation", "MANIFESTO", "CITY EXCLUSIVE COLLECTION" | Campaign worlds, "Gift Guide", "Byproduct™" | Chess + mood triplets: the strongest raw material, but unstructured |
| Service visibility | Footer policies, phone + hours | "Same-Day Delivery", "Return & Refund", "Refill Program", B Corp | Bar: "FREE SHIPPING", "30 DAYS FREE RETURNS", "Secure payments" | Footer only; the strict no-refund policy isn't explained at the ATC |

Patterns to borrow (never copies): a service bar (Byredo); the Legacy Set as the front door, "the full board" (Le Labo's discovery set); scent-type navigation (Bombay Perfumery); a "Which piece are you?" chooser (Byredo's Fragrance Finder).

## Open points for the client
- **₹0 testers:** the "Gift on the house" card on the Orion page appears to offer a free 7 ml parfum on orders above ₹1,999. The client should confirm.
- **Product pages do state an average:** Orion's says "4.0 · 967 reviews", so that average may be quoted.
- **"Eau de Parfum" vs "parfum at 25% oil":** the live site uses both wordings (S-4). The client must pick one.
- **Noble's notes conflict across pages:** the shop-all copy says "leather", which isn't in Noble's notes on its product page; Noble is tagged "CITRUS" on shop-all but "FRESH · WOODY · AROMATIC" on home.
