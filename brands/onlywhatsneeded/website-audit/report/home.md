# Home `/`: audit

Live: https://onlywhatsneeded.in/ · Screens: `audit/before/home-desktop.png`, `home-mobile.png`, `home-mobile-reduced.png` · Lighthouse: `audit/lighthouse/live-home-{mobile,desktop}.json` · Data: `source/pages.json` (url `/`), `source/content/home.md`, `source/navigation.json`

Platform: a Next.js commerce storefront (Mosaic Wellness), built from widgets. Widget outline from `pages.json` → `sections`:

```
MEDIA_BACKGROUND_WITH_CTA   hero (yeast launch image + "Order Now")
PRODUCT_CARD_GRID           "Our Products" (6 cards)
MEDIA_SLIDER                "Why Only What's Needed is different?" (4 tiles)
CALL_TO_ACTION x2           (no visible output in the screenshots)
MEDIA_SLIDER                "How Plant Protein was built with you"
CALL_TO_ACTION              "View Plant Protein Cocoa"
MEDIA_SLIDER                "Others hide the process..." (factory video, 0:49)
BANNER                      GMP-certified partner facility
BANNER                      "Ready to try the protein that has Only What's Needed?"  (title not rendered)
CALL_TO_ACTION              "Learn more"
```

## Purpose
Turn a visitor who heard of Food Pharmer (often from Instagram) into a buyer of the right protein. They need to answer three questions fast: *what do you sell*, *why should I trust it*, and *which one is mine*. The brand's answer (co-created by vote, 7 tests on every batch, results public) is strong, but on the page it mostly lives inside images.

## Content and voice

| Area | Verdict | Evidence |
|---|---|---|
| Voice | Strong and distinctive: plain, anti-marketing, monospace "lab report" tone ("Proof Over Promises.", "Nothing to hide.") | `home-desktop.png` slider tiles |
| Hero message | The real headline ("From yeast in bread to protein in your scoop. Every batch tested, every report public.") is **baked into the image**. The only HTML text is "Food meets democracy.\n Made together with Only What's Needed.", with a literal `\n` and not visible in the screenshots | `content/home.md`; Lighthouse `layout-shifts` node `div.banner-content` |
| Story depth | Co-creation is shown with a real number ("255,036 people voted for this.") and real vote screens, all as images | `home-desktop.png`, `home-mobile.png` |
| Word count | 146 words of crawlable text on the most important page | `pages.json` `word_count` |
| Closing message | The "Ready to try..." banner has a title in the data but nothing visible renders; the page ends on "Learn more" (about the factory), not a buy prompt | `pages.json` sections vs `home-desktop.png` bottom |

## Visual design

| Area | Verdict | Evidence |
|---|---|---|
| Brand fit | Monospace headings + pastel pouches + founder photography feel honest and specific. Keep. | `home-desktop.png` |
| Hierarchy | No H1-level text moment; section titles are all the same size; long gaps of white between sliders | `home-desktop.png` |
| Hero (mobile) | The black "Order Now" pill sits over the middle of the image, covering the pack and the founder's arm | `home-mobile.png` top |
| Header (mobile) | The logo block is ~110 px tall; with the app bar, the hero starts ~170 px down a 844 px screen | `home-mobile.png` |
| Product grid | Cards are generic platform cards: same pack shot style, titles truncate ("Concentrate \| 1Kg Pac..."), star with no count | `home-desktop.png`, `home-mobile.png` |
| Desktop width | Content sits in a ~1060 px column; the footer is a narrow mobile-style column at 1440 px | `home-desktop.png` footer |
| Sliders | Three horizontal sliders in a row, each cut off at the right edge with no arrows or count; on mobile only one tile is visible | `home-mobile.png` |

## UX and conversion

| Area | Verdict | Evidence |
|---|---|---|
| Path to cart | Good: "ADD" on every card, hero "Order Now" | `home-desktop.png` |
| Choosing | No "which protein is for me" help (whey vs isolate vs plant vs yeast); cards show no protein/scoop difference beyond the title, no "lactose" or "vegan" cue | `content/home.md` card text |
| Proof | The 7 tests appear only as a sticker in the hero image and a slider tile. The clickable `TEST_RESULTS` widget (the brand's best asset) is on the PDP but not on home | `pages.json` product sections vs home sections |
| Social proof | Ratings shown (★4.1 to ★4.6, Shaker ★3.0) without review counts; the 1,396-review pool and "units sold" labels are not used on home | `content/home.md`, `products.json` |
| Shipping, returns, payment | Nothing above the footer. The real policy facts (cancel any time before delivery; replacement within 7 days for wrong, missing or damaged items) are not surfaced | `content/refunds-policy.md`, `content/pages__faqs.md` |
| App push | Top bar "Use OWN Wallet and save 5% · Download App" is the first thing on every page | `home-mobile.png` |
| Navigation | 8 top-level items, two of them engagement games ("For you", "Why are whey prices increasing?"). Useful content but it competes with "Shop" | `navigation.json` |
| Shaker card | The ★3.0 shaker sits in the main product grid next to the proteins | `home-desktop.png` |

## Technical SEO

| Check | Result | Evidence |
|---|---|---|
| Title | "Only What's Needed - by Food Pharmer": brand only, no category keyword (protein powder) | `pages.json` |
| Meta description | Good and specific ("India's first clean and transparent food brand built with the people...") | `pages.json` |
| OG image | **Missing** (`og_image: null`); shares on WhatsApp/Instagram DMs show no picture | `pages.json` |
| Canonical | `https://onlywhatsneeded.in` (no trailing slash, matches) | `pages.json` |
| H1 | **None** on the page | `pages.json` `h1: []` |
| Headings | 4 H2s only | `pages.json` |
| Alt text | 0 of 23 missing; hero alt is "yeast cocoa launch" (weak, and the headline is in the image) | `pages.json`; Lighthouse LCP node |
| Structured data | `Organization` only. No `WebSite`, no `ItemList` for the grid | `pages.json` |
| Link names | Footer logo link has no accessible name | Lighthouse `link-name` (`a.website-section-name`) |

## Performance (Lighthouse 12.8.2)

| Metric | Mobile | Desktop |
|---|---|---|
| Performance score | 64 | n/a (NO_LCP, twice) |
| LCP | **10.4 s** (hero banner image; load time 7.3 s) | none detected |
| TBT | 430 ms | n/a |
| CLS | 0.006 | 0.029 |
| Time to interactive | 17.1 s | n/a |
| Page weight | 2,829 KiB (scripts 1,657 KiB, images 1,007 KiB) | 3,647 KiB (incl. 607 KiB video) |
| Third-party main-thread block | 730 ms (GTM 527 KiB, Facebook, Mixpanel, New Relic) | n/a |
| Console errors | none flagged | none flagged |

Key audits: `lcp-lazy-loaded` **fails** (hero `<img ... loading="lazy">`); `uses-responsive-images` 476 KiB; `unused-javascript` 546 KiB; `meta-viewport` fails (`user-scalable=no, maximum-scale=1.0`, tag present twice); `color-contrast` fails on the footer copyright and Terms link.

Desktop NO_LCP: the desktop hero is painted in a way Lighthouse can't measure as a largest paint (background media / client-side banner); the 607 KiB media request on desktop only (`resource-summary`) points to the factory video loading eagerly.

## Issues

| ID | Severity | Issue | Evidence | Fix |
|---|---|---|---|---|
| H-1 | **Critical** | Mobile LCP 10.4 s; the hero image is lazy-loaded | `live-home-mobile.json` `largest-contentful-paint`, `lcp-lazy-loaded` | In `MEDIA_BACKGROUND_WITH_CTA`, render the first banner image eagerly with `fetchpriority="high"`, a `<link rel=preload>`, and a correctly sized AVIF/WebP from the `i.mscwlns.co` transform (`?tr=w-...`) |
| H-2 | High | Desktop NO_LCP: hero not measurable, likely background/client-painted | `live-home-desktop.json` (no LCP); `live-summary.md` | Server-render the hero as a real `<img>` (not CSS background or video poster); load the factory video only on tap or when in view (`preload="none"`) |
| H-3 | High | Headline and proof live inside the hero image; no H1; HTML text is hidden and contains a literal `\n` | `content/home.md`; `pages.json` `h1: []`; `home-desktop.png` | Rebuild the hero as live text over a clean founder/pack photo: H1 "Food meets democracy." (or the yeast line), sub-line "Every batch tested. Every result public." Fix the `\n` in the banner copy |
| H-4 | High | The 7-test proof isn't interactive on home; trust relies on a sticker | `pages.json` sections (no `TEST_RESULTS` on home) | Add the `TEST_RESULTS` widget (7 tests, links to reports) directly under the product grid, or a custom "batch report" strip linking `/pages/testing-proof` |
| H-5 | High | No help choosing between whey concentrate, isolate, plant, yeast | `content/home.md` cards; `navigation.json` | Add a "Which protein is mine?" row (4 tiles: concentrate / isolate / plant / yeast, with protein per scoop from the product names and one plain line each). Custom component or a `MEDIA_SLIDER` with links |
| H-6 | Medium | Shipping, cancellation and replacement facts are invisible on home | `content/refunds-policy.md`, `content/pages__faqs.md` | Add a slim trust row (cancel any time before delivery · replacement within 7 days for wrong/missing/damaged · UPI and EMI). Delivery time and free-shipping threshold **[needs client input]** |
| H-7 | Medium | Mobile hero CTA covers the product; header logo eats ~110 px | `home-mobile.png` | Move "Order Now" below the image (or bottom-left with a scrim); shrink the mobile logo to ~40 px height |
| H-8 | Medium | Product cards truncate the pack size and show stars with no count | `home-mobile.png`; `products.json` `review_count` | Custom card: two-line title without truncation, "★4.5 · 1,396 reviews" verbatim, protein/scoop chip, pack size chip |
| H-9 | Medium | Three edge-cut sliders in a row; no controls; one tile visible on mobile | `home-mobile.png` | Turn "Why different" into a static 2x2 grid; keep one slider (co-creation) with visible progress and arrows |
| H-10 | Medium | Missing OG image | `pages.json` `og_image: null` | Set an OG image (1200x630 founder + packs) in the page SEO config |
| H-11 | Medium | Pinch-zoom disabled, viewport tag duplicated | Lighthouse `meta-viewport` | Single `<meta name="viewport" content="width=device-width, initial-scale=1">` in the platform `_document` |
| H-12 | Medium | ~730 ms third-party blocking and 546 KiB unused JS | `third-party-summary`, `unused-javascript` | Load GTM, Facebook pixel, Mixpanel and New Relic after interaction or idle (Partytown or `next/script` `strategy="lazyOnload"`) |
| H-13 | Low | Page ends on "Learn more" (factory); "Ready to try" banner title doesn't render | `pages.json` sections; `home-desktop.png` | Make the last `BANNER` a visible closing CTA to the bestseller (`/product/whey-protein-2`) |
| H-14 | Low | Title has no category keyword | `pages.json` title | "Only What's Needed by Food Pharmer: Tested Protein Powder, Every Batch Public" (client to approve) |
| H-15 | Low | Footer contrast fails; footer logo link has no name; "Follow us on Instagram" appears twice | `color-contrast`, `link-name`; `home-mobile.png` footer | Darken footer grey text to ≥4.5:1; add `aria-label="Only What's Needed home"`; remove the duplicate text link |
| H-16 | Low | ★3.0 shaker shown in the main protein grid | `home-desktop.png`; `products.json` | Move the shaker to an "Add a shaker" upsell or a bundle card |
