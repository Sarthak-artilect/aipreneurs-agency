# PureFlow: audit summary

Pages audited 2026-11-15: home `/` (`home.md`) · collection `/collections/frontpage` (`collection.md`) · product `/products/pureflow-nasal-strips`, the Pro strips (`product.md`).
Evidence: `audit/before/*.png`, `audit/lighthouse/live-*.json`, `audit/cro-probe/*-live.json`, `source/`. Platform: Shopify, free Refresh theme.
**M** = measured (probe or Lighthouse) · **I** = inferred from a screenshot. Lighthouse scores are single runs: read them as ± 5.

## For the founder (plain English)

1. You have real pull: Shark Tank India, "5012 reviews" on the Pro strips, named doctors, and your own test on 36 people.
2. The site hides it. On a phone the home page opens with a photo of the Sharks. What you sell is in small body text, and "Shop Now" is cut off at the bottom of the screen. On a laptop the first screen has no headline and no button.
3. On the Pro strips page, Add to cart sits 1.7 screens down. Nothing follows the shopper down the next 18 screens.
4. The buy area asks four things at once (Subscribe, Add to cart, Buy it now, Claim Combo). Add to cart is the faintest of the four.
5. Pages are slow on a phone: the main picture takes about 11 to 15 seconds to show on the home and product pages (good is under 2.5). One app loads 159 country flags on every page.
6. Your shop page is titled "Home page". The menu has no Shop link, and "Nasal Strips" opens the older strip, not the Pro.
7. "47% more oxygen" disagrees with your own test (+38.5 % airflow). "CDSCO Approved" has no number. "#1" and "only" lines have no source. These are a risk, and easy to fix.
8. No button on the site has a line beside it about delivery time, shipping cost or returns.
9. The fixes are order, wording and loading. The proof, photos and products are already yours.

## Conversion baseline (live site)

| Page | CRO /20 | ★ items below 1 | Buy button on a phone | Sticky CTA | Pop-up in 8 s | Must-haves: missing · partial · have |
|---|---|---|---|---|---|---|
| Home | **10.5** | 1, 2, 5, 9, 11 (each 0.5) | No buy button found; first button "Shop Now" at 814 px, cut by the fold (M) | none (M) | none (M) | 5 · 5 · 1 |
| Collection | **12** | 1, 5, 9 (each 0.5) | First card's "Choose options" about 711–758 px (I); first "Add to cart" at 1,438 px (M) | none (M) | none (M) | 4 · 4 · 1 |
| Product | **8** | 1 (0.5), 2 (0), 9 (0.5), 11 (0) | **1,443 px = 1.7 screens down**; price at 875 px (M) | none (M) | none (M) | 6 · 9 · 4 |
| Shell (every page) | | | | | | 1 · 8 · 1 |

Ship bar for the new pages: ≥ 17 / 20 with every ★ item at 1.

**★ item 19** (bag flow) is scored 1 on all three pages from what the page shows: a cart drawer in the markup and Google, Meta and Clarity tags in the network log. The live cart was not used.
**★ item 9** (forms) is the lightest miss: one-field forms with a plain reason, but no consent line; success states were not tested.

### The three numbers a founder will feel (all measured on a 390 × 844 phone)

| # | Number | Probe field |
|---|---|---|
| 1 | On the Pro strips page, Add to cart sits **1.7 screens down** (1,443 px) | `audit/cro-probe/product-live.json` → `phone.screensToBuy`, `phone.buyCta.y` |
| 2 | No buy bar follows the shopper: **about 18 screens** of page lie below the button | same file → `phone.sticky` = null; (`phone.pageHeight` 16,713 − 1,443 − 49) ÷ 844 |
| 3 | On the home page the headline is the logo (no words), and the first button starts at **814 px of an 844 px screen** | `audit/cro-probe/home-live.json` → `phone.h1.text` = "", `phone.anyCta.y` |

Spare numbers: the shop page's headline reads "Home page" (`collection-live.json` → `phone.h1.text`) · the product price starts 31 px below the first screen (`phone.price.y` = 875) · phone LCP 14.6 s home, 11.5 s product (Lighthouse, ± 5).

## Top 10 fixes

| # | Fix | Cites | Impact | Effort |
|---|---|---|---|---|
| 1 | Product page: title, rating, price, pack and Add to cart inside the first phone screen, plus a sticky buy bar | P-1, P-14 | ●●●●● | ●● |
| 2 | One primary button: solid "Add to cart · price"; subscription as a choice in the pack picker; cross-sell lower and unticked | P-4 | ●●●●● | ● |
| 3 | Home hero in live text: what it is, who it is for, Shark Tank as the proof line, one CTA in the first screen, on desktop too | H-1, H-3 | ●●●●● | ●● |
| 4 | Claims: replace "47% more oxygen" with the test's numbers and limits; source or drop "CDSCO Approved", "#1", "only", "trusted by millions"; no "Fix Now" on medical conditions | P-2, P-8, H-4, H-8, S-1 | ●●●●● | ● (needs the client) |
| 5 | Speed: defer tags and apps, stop the flag requests, first gallery image in the HTML, reserve heights | H-2, C-3, P-3, S-2 | ●●●●● | ●●● |
| 6 | Trust facts beside every ask: processed in 1–2 business days, delivery in 2–10, payment marks, the honest returns rule, WhatsApp | H-5, C-4, P-5 | ●●●● | ● |
| 7 | A real "Shop all" page and menu: H1, type chips, a Shop link, "Nasal Strips" pointing to the Pro | C-1, C-5, C-9, H-7 | ●●●● | ● |
| 8 | Cards that help choose: review count, one differentiator, per-strip price; a compare row for the three strips; link the quiz | C-2, C-6, H-10 | ●●●● | ●● |
| 9 | Honest pack maths and one safety block: per-strip price on every pack, one wear-time figure, "who should not use it" on the product page | P-6, P-7 | ●●● | ● |
| 10 | Right proof in the right place: Pro strips reviews on home, the 36-person test beside the claim, a shorter product page in a buying order | H-6, P-9 | ●●● | ●● |

Impact ● small → ●●●●● large, judged from the evidence; no traffic, conversion or revenue data was available. Effort ● hours → ●●● days.

## Sitewide issues

| ID | Severity | Issue | Evidence | Fix |
|---|---|---|---|---|
| S-1 | High | Claims the site cannot back up as shown: "47% more oxygen" (against its own test), "CDSCO Approved" (no number), "INDIA'S #1 NASAL STRIPS", "INDIA'S #1 MOUTH TAPE", "ASIA'S ONLY PRO NASAL STRIPS", "India's Only Sleep & Recovery Brand", "trusted by millions" (the mouth tape page says "80,000+ satisfied users") | `source/content/products__*.md`, `home.md`, the 36-person test article | Each claim gets a source from the client or is left out. Quote the test with its limits |
| S-2 | High | App and tag load on every page: 7–8 app extensions, Google tags 523 KB, Meta 269 KB, Clarity, Bing; 159–164 flag images per page; 400–557 requests | M · `audit/lighthouse/live-*.json` (`network-requests`, `third-party-summary`) | App audit; one Google tag; load reviews, reels, referral and currency tools on demand |
| S-3 | Medium | No About page, no founder, no company name, address or GSTIN | `source/missing.md`; `source/navigation.json` | Founder block and legal identity `[needs client input]` |
| S-4 | Medium | Orphan pages: the breathing quiz, "Best Nasal Strips in India (2026)", "5 Reasons", the Deep Sleep Collection have no inbound link from any crawled page | `source/pages.json` (`internal_links`) | Link the quiz from home and shop; link articles from product pages |
| S-5 | Medium | `/products/purerest-by-pureflow` is linked from 4 pages and is not in the catalogue (status not verified) | `source/pages.json` | Point the links to `/products/pureflow-mouth-tape` |
| S-6 | Medium | Policy gaps and conflicts: refund time is "7-10 business days" and "up to 28 days"; the home meta description says "Free shipping across India" while the policy says charges are shown at checkout; COD appears on one product page | `source/content/policies__*.md`; `source/pages.json` | The client confirms one answer each |
| S-7 | Low | H1 problems: none on home and the quiz; 15 on Terms of service, 3 on Refund policy, 2 on the Junior strips page. 11 pages have no meta description | `source/pages.json` | One H1 per page; write the missing descriptions |
| S-8 | Low | Campaign collections stay public: "Apple Watch Giveaway", "Whoop Giveaway", "Thanks!" | `source/collections.json` | Unpublish or noindex after each campaign |
| S-9 | Info | Lighthouse SEO 92: the only failure is `robots-txt` (16 "unknown directive" lines for Shopify's `Content-Signal`). No action | `audit/lighthouse/live-home-mobile.json` | None |

### Shell elements on the live site (every page)

| ID | Element | Status | Note |
|---|---|---|---|
| S1 | Announcement bar | ◐ partial | One message, a discount code: "Shark Sale - Use code SHARK5". No shipping or returns promise |
| S2 | Header | ◐ partial | Logo, search, bag. Account icon on desktop only. Menu behind a hamburger at every width; 5 links, no shop link |
| S3 | Bag drawer | ◐ partial | Drawer markup on every page ("Your cart", "Estimated total"); no policy line in it. Not used |
| S4 | Search | ✅ have | Header icon. Not used |
| S5 | Contact path | ◐ partial | "Contact Us" opens a policy page with WhatsApp +91-7009562473; no WhatsApp button on pages |
| S6 | Footer | ◐ partial | Policy links, Instagram, blog. No contact details, payment marks or company identity |
| S7 | Sticky phone bar | ✗ missing | `phone.sticky` = null on all three pages (M) |
| S8 | Page title and description | ◐ partial | Titles are specific. Home has no text H1; the shop H1 is "Home page"; the home description is 260 chars with a shipping claim the policy does not make |
| S9 | Events | ◐ partial | Google, Meta, Clarity and Bing tags load. Per-button events not verified |
| S10 | Honest links | ◐ partial | One stray product link on 4 pages; hidden "Add your product video URL" text in the Pro page |

## What to keep (the redesign must preserve these)

| Keep | Why | Where |
|---|---|---|
| "As Seen on Shark Tank India", Season 5, as the brand's own badge | The strongest recognition the brand has. Do not state an outcome | `source/content/home.md`; packshots in `source/assets/` |
| Black, white and bright cyan, with the cyan packshot world | Recognisable from the packs; cyan works as a bright surface | `audit/before/collection-desktop.png`; `source/current-tokens.json` (`#00e0e6`) |
| The symptom finder idea ("Find Relief for What's Holding You Back") and the 5-question quiz | A ready "which one is mine?" path. Labels need the compliance pass | `source/content/home.md`; `source/content/pages__fix-your-breathing-quiz.md` |
| Pack tiles with a picture and a price per pack; colour swatches | Clear, visual and fast | `audit/before/product-mobile.png` y ≈ 1,030–1,310 |
| "Subscribe and Save Extra 15%" | A real offer with stated cancel terms | `source/content/products__pureflow-nasal-strips.md`; `policies__refund-policy.md` |
| Review counts quoted exactly as shown ("5012 reviews"), photo reviews, the question box | Real social proof at scale | `source/content/products__*.md`; `audit/before/product-mobile.png` |
| The 36-person test, with its stated limits | Rare honesty in this category; stronger than a bare percentage | `source/content/blogs__news__we-tested-our-nasal-strips-on-36-people-here-s-what-we-found.md` |
| Named doctors and experts, verbatim | Authority for a health product (consent to confirm) | `source/content/home.md` |
| The comparison tables as a format (Pro vs other strips, Pro vs magnetic) | Answers "why this one" | `source/content/products__pureflow-nasal-strips.md` |
| How to use · When to wear · Material used · Age restrictions | The right questions, in plain words | same file |
| The "Is This Safe?" page: its voice ("Will It Save My Marriage? MAYBE...") and its disclaimers, verbatim | Human, and honest about who should not use it | `source/content/pages__faq.md` |
| Customer reels ("PUREFLOW IN ACTION"), athlete photos, the day and night slider | Real use, not stock | `audit/before/product-mobile.png` y ≈ 6,000–8,400 |
| Payment chips beside the button (UPI, VISA, MasterCard) | Answers "can I pay my way" at the right moment | `audit/before/product-mobile.png` y ≈ 1,410 |
| The Junior page's newer blocks: "Peel · Place · Breathe", use cases, per-pack savings | Shows where the brand is already heading | `source/content/products__pureflow-junior-nasal-strips.md` |
| No pop-up in the first 8 seconds; no sideways scroll; 49 px main buttons | Measured strengths | `audit/cro-probe/*-live.json` |
| Specific page titles and the collection's meta description | Already good for search | `source/pages.json` |

## Benchmark (home pages via WebFetch, 2026-11-15)

| | Intake Breathing (US) | Hostage Tape (US) | The Sleep Company (India) | PureFlow today |
|---|---|---|---|---|
| Category | Magnetic nasal dilator | Mouth tape, nose strips | Grid mattresses and pillows | Nasal strips, mouth tape, sleep |
| Hero headline | "Magnetic Nasal Breathing System" | "Stop Snoring. Start Sleeping. Stay Married." | "The Future of Comfort." | The logo is the H1; "As Seen on Shark Tank India" is an H2 |
| Number in the first screen | "★★★★★ 4.5 Excellent · 1,000,000+ customers" | "78.9% less snoring. 84.6% better sleep." · "150,367 Better Sleepers" | "8/10 Consumers Experienced Back Pain Relief" | None in live text |
| Risk reversal up top | "90-day Risk-free Trial" | "30-Night Money-Back Promise" | "100 Nights Free Trial" | None. Returns need a sealed pack within 5 days |
| Menu | Shop · Why Intake · How It Works · Reviews | Mouth Tape · Nose Strips · FAQ · Reviews | 10 categories + Track Order, Stores | Home · Nasal Strips · Mouth Tape · Contact Us · Is This Safe? |
| How it proves the claim | "SleepScore Labs independent study" figures; a comparison with nasal strips | Study summary with its caveat; comparison table | "What Sets SmartGRID Apart?" in 6 points | 36-person test exists, on a blog page only the blog index links |
| Packs and offer | One Starter Kit | 1, 3 and 6 month packs, "Most Popular", "Subscribe & Save", "Edit or Cancel Anytime" | Category tiles, "Bundle & Save" | Pack tiles and Subscribe and Save: already on par |
| FAQ on the page | 5 questions | 10 questions | 9 questions | None on home |
| Contact | Help, provider finder | "We're here 24/7" | Email, phone and hours in the footer | A policy page with a WhatsApp number |

| Take from them | Where PureFlow is already ahead |
|---|---|
| An outcome headline in live text with one tested number beside it | Shark Tank India recognition none of the three can match in India |
| A named promise beside the button. PureFlow has no trial, so use the honest facts it does have: dispatch time, delivery window, WhatsApp, the pillow's 1-year warranty | A symptom finder and a quiz for choosing |
| A menu built on intent: Shop, How it works, Reviews, Is it safe | Named doctors with photos |
| Rating and count in the first screen | Photo reviews at volume |
| A short FAQ on the page that sells | A test published with its limits |

Honesty notes on the benchmarks: Intake shows 4.5 in the hero and "4.4 · 2,109 reviews" lower down; Hostage Tape showed "Sold out" and "Ships by the next business day" on the same page; The Sleep Company states "225+ Stores" and "190+ stores". Strong sites slip on consistency too. Intake's product page returned HTTP 429 and is not described here.

## Evidence notes

| Topic | Note |
|---|---|
| Measured vs inferred | Positions from the probe JSON are measured. Positions read from `audit/before/*.png` are marked I and sit about 20–40 px lower than the probe's, because that capture had a taller top |
| Probe limits | It matches "Add to cart", not "Choose options", so it found no buy button on the phone home page and reported the 5th card on the collection. Its price text "Rs.999" is the struck compare-at price; the position is right |
| Product page length | `product-mobile.png` repeats the top of the page from about y 16,380 and has no footer (Chrome's capture limit). The screenshot run read the page as 20,523 px; the probe measured 16,713 px = 19.8 screens. Use "about 20 screens" |
| Real phones | The probe's 844 px screen has no browser bars. Real visitors see less |
| Live actions | No cart, checkout, account or form was used. Bag flow, search and form success states are judged from markup only |
| Corrections to earlier notes | Listed in `source/missing.md` under "Audit notes" |
| Spot checks by the lead session | Probe fields for the three pitch numbers, the 159 flag requests (`flagcdn.com` in the Lighthouse network log), the single SEO failure, the stray product link on 4 pages and the buy-block order were re-read against the JSON and the before shots on 2026-11-15 |
