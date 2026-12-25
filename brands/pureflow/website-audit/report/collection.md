# PureFlow: collection page audit (`/collections/frontpage`)

Audited 2026-11-15 · live site, read-only · judged at 390 × 844 first, then 1440.

**Evidence keys:** `B/` = `audit/before/` · `L/` = `audit/lighthouse/` · `P/` = `audit/cro-probe/` · `S/` = `source/`. **M** = measured (probe or Lighthouse) · **I** = inferred from a screenshot.
**Lighthouse:** single runs; every run warned "page loaded too slowly to finish". Read scores as ± 5.
**IDs:** issues carry a hyphen (`C-1`); must-have elements do not (`C1`).

## At a glance

| | Value | Evidence |
|---|---|---|
| CRO score | **12 / 20** | table below |
| ★ items below 1 | 1, 5, 9 (each 0.5) | table below |
| Headline on a phone | "Collection: Home page" at 229 px. The visible words are "Home page" | M · `P/collection-live.json` → `phone.h1` · I · `B/collection-mobile.png` |
| First price | 672 px, inside the first screen | M · `phone.price.y` |
| First card button | "Choose options" at about 711–758 px, inside the first screen | I · `B/collection-mobile.png` (the probe does not match this label) |
| First "Add to cart" | 1,438 px = 1.7 screens (the Deep Sleep Mask, card 5) | M · `phone.buyCta.y`, `phone.screensToBuy` |
| Sticky bar · pop-up | none · none | M · `phone.sticky`, `phone.overlay` |
| Page length on a phone | 2,957 px = 3.5 screens | M · `phone.pageHeight` |
| Mobile Lighthouse | Perf 42 · LCP 4.2 s · TBT 480 ms · CLS 0.363 | M · `L/live-collection-mobile.json` |

**Probe note.** The probe reports "first CTA at 1,438 px" because it looks for "Add to cart" and most cards say "Choose options". The first row's button is in the first screen (read from the screenshot). Do not quote 1,438 px as "the first button".

## Purpose

| The page's job | What the visitor must do |
|---|---|
| Show the whole range (9 products) and make the three families clear: breathing, sleep, kids | Find their product in one scan |
| Help choose between look-alike products (Pro, classic and Junior strips) | Tap into a product, or add directly |

## Content and voice

| Works | Evidence |
|---|---|
| One-line description: "Discover PureFlow essentials designed to help you breathe better, sleep deeper and recover stronger." | `S/collections.json` |
| Product count shown ("9 products") | `S/content/collections__frontpage.md` |

| Does not work | Evidence |
|---|---|
| The page is titled "Home page": Shopify's default `frontpage` collection is used as the shop | M · probe; `S/collections.json` |
| The description never names the category (strips, tape, pillows) | `S/collections.json` |
| Three products read almost alike: "PUREFLOW PRO NASAL STRIPS", "PUREFLOW NASAL STRIPS", "PUREFLOW JUNIOR NASAL STRIPS". Nothing says how they differ | `S/content/collections__frontpage.md` |
| All-caps names; no line on what each product does | `B/collection-mobile.png` |

## Visual design

| Aspect | Finding | Evidence |
|---|---|---|
| Grid | 2 columns on phones, 4 on desktop; clean and calm | `B/collection-mobile.png`, `B/collection-desktop.png` |
| Images | Mixed worlds in one grid: cyan packshots, a lifestyle pillow shot, a dark mask render, a white lotion bottle, a navy gift box. Products sit small inside large squares | `B/collection-desktop.png` |
| Hierarchy | Name, struck price, price, button: equal weight on every card; nothing marks the hero product | `B/collection-mobile.png` |
| Header stack | Sale bar, header and Shark Tank ticker use 229 px before the title on a phone | M · `phone.h1.y` |
| Desktop | The 9th card sits alone on row 3; filter controls are 22 px tall | I · `B/collection-desktop.png` · M · `desktop.smallTargets` |
| Loading | The whole grid jumps down after first paint (CLS 0.363 phone, 0.264 desktop) | M · `L/` `layout-shifts` (`main#MainContent` 0.320) |

## UX and conversion

| Area | Finding | Evidence |
|---|---|---|
| How people get here | Only from the home page's "View all". The menu has no shop link. `/collections/all` ("Products") shows the same grid and is linked from every page | `S/pages.json` (1 inbound link vs 42) |
| Filters | Availability and Price only. Counts read "In stock (8) · Out of stock (2)" for 9 products. No type filter | `S/content/collections__frontpage.md` |
| Sort | Featured, best selling, price, date, A–Z: works, but is more than 9 products need | `S/content/collections__frontpage.md` |
| Cards | Image, name, compare-at and price, one button. No rating (counts exist: 5012, 4412, 1204…), no pack line, no per-strip price, no differentiator | `B/collection-mobile.png`; `S/content/products__*.md` |
| Path to cart | "Choose options" on 6 cards, "Add to cart" on 2, "Sold out" on 1 (Recovery Body Lotion) | `S/content/collections__frontpage.md` |
| Trust | No shipping, delivery, returns or payment line. Proof is the Shark Tank ticker and press logos at the bottom | `B/collection-mobile.png` |
| Help choosing | None. A 5-question quiz exists at `/pages/fix-your-breathing-quiz` and no page links to it | `S/pages.json`; `S/content/pages__fix-your-breathing-quiz.md` |
| Bundles | Shark Sleep Bundle (₹1,699, compare-at ₹3,499) sits as an ordinary card; the Holy Combo collection is not linked | `S/products.json`; `S/collections.json` |
| End of page | Press logos → "Available in" flags → newsletter → footer. No next step | `B/collection-mobile.png` |
| Mobile basics | No overflow, no pop-up, all tap targets ≥ 44 px on the phone: good | M · `P/collection-live.json` |

## Technical SEO

| Item | Finding | Evidence |
|---|---|---|
| Title | "PureFlow Sleep, Breathing & Recovery Essentials" (47 chars): good, keep | `S/pages.json` |
| Meta description | 147 chars, names the products: good, keep | `S/pages.json` |
| H1 | "Collection: Home page": wrong, and at odds with the title | `S/pages.json` |
| URL | `/collections/frontpage`: a default handle with no keyword | `S/collections.json` |
| Duplicate | `/collections/all` lists the same 9 products with the title "Products – PureFlow", no meta description, and 42 inbound links | `S/pages.json` |
| Canonical | Self | `S/pages.json` |
| OG image | Generic store image | `S/pages.json` |
| Alt text | 7 of 32 images have none | `S/pages.json` |
| Structured data | CollectionPage, BreadcrumbList, Organization. No item list with ratings | `S/pages.json` |
| Headings | Filter and cart labels are H2 ("Filter:", "Sort by:", "9 products" twice) | `S/pages.json` |

## Performance (Lighthouse 12.8.2, ± 5)

| Metric | Mobile | Desktop | Good |
|---|---|---|---|
| Performance | 42 | 55 | ≥ 85 |
| LCP | 4.2 s | 2.9 s | ≤ 2.5 s |
| FCP | 2.9 s | 1.7 s | ≤ 1.8 s |
| TBT | 480 ms | 10 ms | ≤ 200 ms |
| CLS | 0.363 | 0.264 | ≤ 0.1 |
| Speed Index | 13.8 s | 6.9 s | ≤ 3.4 s |
| Requests · weight | 543 · 4.3 MB | 440 · 3.6 MB | |

| Cause | Number | Audit ID |
|---|---|---|
| Main content block shifts after first paint | 0.320 of 0.363 | `layout-shifts` |
| Country flags from the currency converter app | 164 of 543 requests | `network-requests` (`flagcdn.com`) |
| Third-party blocking: Meta 466 ms, Google tags 267 ms, Clarity 64 ms | 820 ms | `third-party-summary` |
| Unused JavaScript | 732 KiB | `unused-javascript` |
| Images larger than their slot | 1,001 KiB across 29 images | `uses-responsive-images` |
| Server response | 900 ms (mobile run), 1,090 ms (desktop run) | `server-response-time` |
| Images with the wrong aspect ratio | 3 | `image-aspect-ratio` |
| Console errors | 2 (currency converter CORS, `shop.app` frame blocked) | `errors-in-console` |

## Conversion baseline: 20-point checklist

| # | ★ | Item | Score | Evidence |
|---|---|---|---|---|
| 1 | ★ | 5-second test | 0.5 | The probe passes it (H1 with text in the first screen, M), but the headline reads "Home page". Product names and prices are in the first screen |
| 2 | ★ | One primary action | 1 | One button per card, equal weight; nothing competes |
| 3 | | CTA first screen, then sticky | 1 | First card's button is in the first screen (I); buttons repeat on every row; no sticky bar (M) on a 3.5-screen page |
| 4 | | CTA wording | 0.5 | "Choose options", "Add to cart": no price or pack on the button |
| 5 | ★ | Proof near every ask | 0.5 | Shark Tank ticker and badges on packshots; no rating on any card although counts exist |
| 6 | | Objections answered | 0 | Nothing on which strip to pick, delivery or returns |
| 7 | | Price before the ask | 0.5 | Price above every button; no per-strip price where packs differ |
| 8 | | Risk reversal | 0 | None |
| 9 | ★ | Forms minimal and honest | 0.5 | Newsletter: one field, no consent line; success state not tested |
| 10 | | Contact paths | 0.5 | Menu and footer links only |
| 11 | ★ | Nothing invented | 1 | Prices, compare-at and "Sold out" match `S/products.json` |
| 12 | | Navigation short | 0.5 | 5 links, search, bag; no shop link; this page is not in the menu |
| 13 | | Cards sell | 0.5 | Image, name, price, button; no rating, variant line or differentiator |
| 14 | | Product essentials | 1 | Awarded (not a product page) |
| 15 | | Speed | 0 | Mobile 42, LCP 4.2 s, CLS 0.363 (M) |
| 16 | | Thumb zone | 1 | 0 phone targets under 44 px (M) |
| 17 | | Findability | 0.5 | Search, filter and sort exist; no shop-by-type for strips, tape, sleep |
| 18 | | No dead ends | 0.5 | Ends on logos and a newsletter; the sold-out card offers nothing else |
| 19 | ★ | Bag flow and measurement | 1 | Cart drawer markup and tags present. Judged from the page; the cart was not used |
| 20 | | Funnel accessibility | 1 | A11y 96; one contrast failure on a label outside the buying path |
| | | **Total** | **12** | |

### Must-have elements (`PAGE-ESSENTIALS.md`)

| ID | Element | Status | Note |
|---|---|---|---|
| C1 | H1, count, description | ◐ partial | Count and description exist; H1 says "Home page" |
| C2 | Filters and sort | ◐ partial | Availability and price only; no type |
| C3 | Product cards | ◐ partial | No rating, variant line, per-unit price or differentiator |
| C4 | First card in the first phone screen | ✅ have | Price at 672 px (M); button about 711–758 px (I) |
| C5 | Trust strip | ✗ missing | |
| C6 | Help choosing | ✗ missing | The quiz exists but is orphaned |
| C7 | Bundles | ◐ partial | Bundle shown as a plain card; no computed saving |
| C8 | Next step | ✗ missing | |
| C9 | Recently viewed | ✗ missing | |

## Issues

| ID | Severity | Issue | Evidence | Fix |
|---|---|---|---|---|
| C-1 | Critical | The shop page's headline is "Home page" | M · `P/collection-live.json` (`phone.h1.text`) | A real "Shop all" collection: H1 that names the range, the count, one line with the category words |
| C-2 | High | Cards do not help anyone choose: three strips look the same; no rating, pack or per-strip price | `S/content/collections__frontpage.md`; `B/collection-mobile.png` | One differentiator per card in the brand’s own words (Pro: "redesigned shape, enhanced springs" · Junior: "kids aged 5 to 13"), the review count the store shows, "from ₹ per strip" computed from listed prices |
| C-3 | High | The page jumps while loading: CLS 0.363 phone, 0.264 desktop; perf 42 (± 5) | M · `L/` `layout-shifts` | Reserve the height of the bars above the grid; width and height on every image; defer apps and tags |
| C-4 | High | No trust facts and no product-level proof on the page | `B/collection-mobile.png` | Trust strip under the title, verbatim policy facts; rating on cards |
| C-5 | Medium | Filters do not match the range: availability and price for 9 products; counts add to 10 | `S/content/collections__frontpage.md` | Three type chips with counts (Breathing · Sleep · Kids) and the sort; drop the drawer |
| C-6 | Medium | No help choosing; the quiz is orphaned | `S/pages.json` | Compare row for the three strips; link the quiz from here and from home |
| C-7 | Medium | Bundle and combo are hidden in plain sight | `S/products.json`; `S/collections.json` | Bundle card with what is inside and the saving computed from listed prices |
| C-8 | Medium | The page ends without a next step; the sold-out card is a dead end | `B/collection-mobile.png` | End on the closing CTA or the sibling collection; "Sold out" links to a similar product |
| C-9 | Medium | Not in the menu, and duplicated by `/collections/all` | `S/pages.json`; `S/navigation.json` | One shop page in the menu; canonical or redirect the other |
| C-10 | Low | Uneven card images; 7 of 32 without alt; 3 with the wrong aspect ratio | `B/collection-desktop.png`; `S/pages.json`; M · `L/` `image-aspect-ratio` | One image treatment per product on a shared baseline; descriptive alt |
| C-11 | Low | Desktop: lone 9th card; 22 px filter targets | I · `B/collection-desktop.png`; M · probe | 3-column grid or a bundle tile to fill the row; 44 px controls |
| C-12 | Low | Generic OG image; headings used for filter labels | `S/pages.json` | Range image for sharing; labels as text, not H2 |
