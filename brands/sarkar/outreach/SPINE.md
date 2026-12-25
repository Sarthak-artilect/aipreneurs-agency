# Sarkar: pitch spine (written 2026-11-29)

Preview shown: the build after the product-manager pass of 26 Nov (commit a1cfc05), hosted at https://sarkar-revamp-preview.vercel.app (October prices still on it). The "just arrived" launch row is NOT built: never claim it. No price appears anywhere in this spine on purpose. Paths below are inside `clients/sarkar/`. Probe files are in `audit/sell-probe/`, taken 2026-11-26.

## 1. Channel
not known. Build upright, phone-first (7 short pages). Ask Sarthak where it will be opened.

## 2. The founder
- Public face and co-founder: **Bhuvan Bam**, first name **Bhuvan**. Source: `source/content/collections__perfume-gift-sets.md` ("an Indian fragrance brand co-founded by Bhuvan Bam") and `source/content/blogs__parfum__sarkar-perfume-by-bhuvan-bam-presence-redefined.md` ("his deliberate move from performer to founder"; the same page names co-founders Neel Gogia and Jag Chima of iPlix, and his manager Rohit Raj).
- Open: the person who reads a cold pitch may be the iPlix team, not Bhuvan. `[needs: who actually receives this, from Sarthak]`. Address Bhuvan only if Sarthak confirms.

## 3. The hook ("I really liked ...")
"I really liked **the line on your Orion page: 'It smells like citrus, lavender and early wins.'**" Source: `source/content/products__orion.md` (also visible in `audit/sell-probe/product-live.jpg`, tile 2). Second option: the four chess-piece bottles (Throne, Regal, Noble, Orion) and the duo names such as The King's Move (`source/content/collections__shop-all.md`).

## 4. The five-second lines (what a founder says)
| Page | Says after five seconds |
|---|---|
| 1 Cover | "They rebuilt my Home, Shop All and Orion pages, and there are my bottles." |
| 2 Hook | "Three things on my store cost me sales on phones, and they say they are fixed." |
| 3 Proof | "They measured it on my live store and I can see where a shopper stops." |
| 4a Fix 1 (Home, first screen) | "My home page now shows the parfums and prices at once." |
| 4b Fix 2 (Orion) | "My Orion page is there at once, with price and button." |
| 4c Fix 3 (Home, the long scroll) | "There is something to buy every screen now." |
| 5 Ask | "I will open the Home page on my phone." |

(Lead's shape is cover, hook, proof, one fix page per problem, ask. Gains sit on each fix page.)

## 5. Thread table (three problems, on a phone, live store today, fixed in the current preview)

Why these three: the live Shop All is already strong on a phone (first parfum 0.6 screens down, 12 products in the first three screens: `collection-live.json` metrics.firstProduct.screens, metrics.cards.first3), so Shop All has no row. It is listed as "also rebuilt". Two rows are on Home because that is where the live store loses the shopper first.

### Row 1: Home opens on a film, not a product
| Cell | Content |
|---|---|
| Measured fact | Live home: no readable headline in the first 6 s (`home-live.json` checks "first second", metrics.intro.headline = null); first product with a price is 1.4 screens down (`home-live.json` metrics.firstProduct.screens = 1.4; the first screen holds a sale film, no price: metrics.firstScreen.price = null) |
| Consequence (9 words max) | **Opens on a sale film. No price in sight.** (8) |
| Proof line | 1.4 screens down to the first price (7) |
| Business (12 max) | A shopper who came to buy meets a film, not a parfum. (11) |
| Red tag (6 max) | No price in sight (4) |
| Fix in preview (7 max) | Four parfums and prices on screen one (7). Page: Home |
| Gain | First parfum with a price: 1.4 → 0.5 screens. `home-live.json` metrics.firstProduct.screens → `home.json` metrics.firstProduct.screens (THRONE, 0.5; cards.first1 = 4) |
| Picture "today" | `audit/sell-probe/home-live.jpg`, tile "3 s" (or "screen 1"): black Black Friday film, a "Live now" button, no product card or price. Crop that tile (strip is 2004 px wide, ten tiles of about 200 px). Better: capture a clean 390 x 844 frame of live Home at 3 s (`sell-probe.js sarkar --live` frames) |
| Picture "new" | Preview Home, top of page at 390 wide: `audit/sell-probe/home.jpg` tile "screen 1" (four parfums with prices and Add to Cart). Fresh capture: hosted preview, top of page |
| Claim levels | Consequence B (picture shows it: film, no price). Business C |

### Row 2: Orion opens on an empty white page
| Cell | Content |
|---|---|
| Measured fact | Live Orion: only the header at 1 s and 3 s; headline and first picture arrive at 3.8 s (`product-live.json` metrics.intro.headlineMs = 3837, imageMs = 3837; check "first second" fails at 1.5 s) |
| Consequence | **Opens on an empty white page.** (6) |
| Proof line | First picture after 3.8 seconds (5) |
| Business | A shopper who taps through to Orion waits on white before seeing it. (12) |
| Red tag | Empty white page first (4) |
| Fix in preview | Orion, price and button show at once (7). Page: Orion |
| Gain | First picture: 3.8 s → 0.3 s. `product-live.json` metrics.intro.imageMs 3837 → `product.json` metrics.intro.imageMs 265 (headline 60 ms). CAUTION below |
| Picture "today" | `audit/sell-probe/product-live.jpg`, tile "3 s" (x about 200 to 395): header and bag icon on a blank white page. Tile "1 s" is identical |
| Picture "new" | `audit/sell-probe/product.jpg`, tile "1 s" or "screen 1": Orion bottle, name, price, Add to Cart, already drawn. Fresh capture: hosted preview Orion, top of page |
| Claim levels | Consequence B (blank page pictured). Business C |

CAUTION on the gain: the live figure was read over the internet, the preview figure on the laptop (localhost, no network). That is not like for like. Before the number goes on a slide, run `sell-probe.js sarkar --url https://sarkar-revamp-preview.vercel.app` for the hosted preview, or fall back to the phone-speed test from the same tool on both (`audit/lighthouse/live-product-mobile.json` 16.1 s main content, 26 Oct, against `audit/lighthouse/pm-accept-r3-2026-11-26/` for the preview, same Lighthouse settings; Orion 2.9 s on this laptop per HANDOFF.md). Do not print "3.8 → 0.3" unchecked.

### Row 3: Home scroll with nothing to buy
| Cell | Content |
|---|---|
| Measured fact | Live home: 4.5 screens in a row with no product, no buy button and no sticky bar, screens 3.5 to 8 (`home-live.json` metrics.longestNoSell.screens = 4.5, check "longest stretch with nothing to buy"; limit 1.5). The header "Buy Now" is not sticky (metrics.stickyBuyBar = false) |
| Consequence | **Long scroll of pictures with nothing to buy.** (8) |
| Proof line | 4.5 screens with nothing to buy (6) |
| Business | A shopper scrolling to choose finds nothing to add to the cart. (11) |
| Red tag | Scrolls on, nothing to buy (5) |
| Fix in preview | A way to buy within every screen (7). Page: Home |
| Gain | Longest stretch with nothing to buy: 4.5 → 1.0 screens. `home-live.json` metrics.longestNoSell.screens → `home.json` metrics.longestNoSell.screens (from screen 4 to 5) |
| Picture "today" | `audit/sell-probe/home-live.jpg`, tiles "screen 5" to "screen 8" (red tiles, x about 1205 to 2004): Orion, Noble, Regal photo chapters with only "Explore" links, then a portrait. Crop to two of them |
| Picture "new" | `audit/sell-probe/home.jpg` tiles "screen 3" to "screen 5": Add to Cart on screens 3 and 4, then one dark picture. Fresh capture: hosted preview Home, scrolled to the "Which piece are you?" and "The five moves" sections |
| Claim levels | Consequence B (picture shows links, not buy buttons; do not write "no buttons"). Business C |

Reserve row (not used): live home has only 2 products on the whole page (`home-live.json` metrics.cards.total = 2; check "fewer than 4 products on the page"). Not used because those two are the new launch, which the preview does not show yet, so "2 → 4" would compare different products.

Also rebuilt, no problem row: Shop All (opens on The Four with the filters; first parfum 2.2 → 0.7 screens against a live store that is already 0.6, so no gain claimed).

## 6. Stake line and hook headline
- Headline: **3 things costing Sarkar sales on mobile** (swap-test alternative: "3 things between a phone shopper and your Throne"). 
- Stake (level C, no figure): **This is where a phone shopper stops looking.**
- Way out line: "All three are already fixed in your preview."

## 7. The ask
Open **Home** on a phone: https://sarkar-revamp-preview.vercel.app (the page that fixes two of the three). Question: **"Which of the three would you fix first?"**

## 8. What still needs the founder (visible in the preview; call it a concept)
From `preview/src/lib/data.js` PITCH_NOTES and sections:
1. Final wording of the Shop All heading.
2. Review totals (Throne, Regal, Noble, Orion): the live widget prints none; ours are sums of star counts.
3. Which support number to show: the footer and refund page list two different numbers.
4. The free 7 ml gift offer: whether to show it, and its terms (the testers sit at zero price).
5. Names of the three note tiers (the notes picture says one thing, the page another).
6. Bottle colour names.
7. Shop All brand copy for search (an empty "needs client input" slot).
8. The photographs and words of Bhuvan used on Home are marked "client to confirm" in `design/DESIGN-DIRECTION.md`.
9. The new launch (Gambit, Crest, The Alter Ego) is not on the preview yet (approved plan, built after the sale). The Alter Ego price differs between live pages (3,599 vs 3,999): `HANDOFF.md`; goes to the founder.

## 9. Assets
- Logo: `source/assets/web/brand/logo-1.webp`
- Cover photographs (their own, white studio): `source/assets/web/products/throne-1.webp`, `source/assets/web/products/orion-1.webp` (alternates `regal-1.webp`, `noble-1.webp`). Throne-3 and Orion-3 are Bhuvan persona photos: avoid until the likeness is confirmed.
- Light ground: **#F2F0EC** (ivory), from `design/DESIGN-DIRECTION.md` line 80 (stone #E4DED6 as second).
- Page labels for the founder: **Home**, **Shop All**, **Orion**.

## 10. Gaps and stale documents
| Gap | Who closes it |
|---|---|
| Channel not known | Sarthak |
| Who receives it (Bhuvan or the iPlix team), name from a public profile | Sarthak |
| Preview still shows October prices; live is on Black Friday prices (about 20 percent off). The founder will see different prices. Also the live Home film in row 1 and the live Home layout are Black Friday ones: recapture the "today" pictures if the pitch goes after the sale | Sarthak decides: wait, or pitch with prices called a concept; hosting step: re-crawl and redeploy |
| Hosted-vs-local timing in row 2 | Lead: run the probe against the hosted preview |
| Clean single-frame phone captures of live Home (3 s) and live Orion (3 s); existing pictures are tiles from a strip | Lead (`sell-probe.js --live`) |
| Audit link, video link, deck link | hosting step |
| Founder contact details | founder's public profile |
| Preview has no launch row, so a founder who knows his live home will notice | Built in the post-sale pass |

Stale or disagreeing documents (the probe wins):
- `audit/report/BEFORE-AFTER.md`: the Oct score tables (LCP 13.1 → 2.4 s etc.) predate the PM pass; only its 26 Nov update block matches. It also gives live Orion as 16.1 s (simulated slow phone, 26 Oct) while the probe reads 3.8 s: different tools, do not mix.
- `audit/report/SUMMARY.md`, `home.md`, `collection.md`, `product.md`: written on the 26 Oct crawl (October prices, the scroll-played home film that no longer exists).
- `PITCH.md`: Oct prices and the old home; the lead should not reuse its lines.
- `design/SELL-PLAN.md` and `DESIGN-DIRECTION.md` quote October prices as history (`HANDOFF.md`).
- `source/missing.md` "no About page" is a false positive (`/pages/know-sarkar` is the story; `HANDOFF.md`).

---

## Lead's revision, 29 Nov 2026 (after re-measuring the live store the same day)

The spine above was drafted by the pitch writer from the 26 Nov probe files. The live store had changed by 29 Nov, so the thread was rebuilt from that day's measurements (`MEASURED.md`). What changed and why:

| Row in the draft | What the 29 Nov measurement showed | In the deck |
|---|---|---|
| 1. "Opens on a sale film. No price in sight." | The first screen is now a still sale banner; the first price is 1.1 screens down (was 1.4) | Kept as a problem, reworded: "Opens on a banner. No parfum, no price." Gain measured as parfums to buy on screen one: none → four |
| 2. Orion "opens on an empty white page", 3.8 s → 0.3 s | Name readable at 2.3 s live and 0.5 s on the hosted preview, but the preview has no apps or tracking, so it is not a fair pair. Orion's live first screen already has price and an Add to cart bar | Dropped. Replaced by a problem that is like for like: Orion's 1,193 reviews start 4.8 screens down; the preview puts the rating beside the price |
| 3. "Long scroll of pictures with nothing to buy", 4.5 → 1.0 screens | Confirmed: 4.5 screens, the four signature parfums with "Explore" and no price | Kept, named by what is on screen: "Throne, Orion, Noble, Regal: no price, only Explore." |

Thread as built: 1 Home (banner) · 2 Home (the four without a price) · 3 Orion (reviews). Shop All fixes none of the three and is a link on the last page.


## Second revision, after the pitch review (29 Nov)

The critic scored the first build 14 of 20. The thread as it stands now: 1 Home (Throne, Orion, Noble, Regal: no price, only Explore) · 2 Orion (reviews far below the price) · 3 Orion (never says when it will arrive). The first-screen banner is no longer a problem in the deck. Ruled-out wordings are listed at the end of `MEASURED.md`.

The last page asks the founder to open **Orion**, not Home: in this thread Orion carries two of the three fixes.
