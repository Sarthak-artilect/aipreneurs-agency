# Traffic and landing: what a paid or social click is owed

Knowledge file for the PM agent. Read it before deciding how a page is structured. Every number carries a source id (table at the end). `house rule` marks the engine's own judgement. Researched 2026-11-26.

**How to read the grades**
- **A** = controlled test on real traffic, or field data from millions of sessions. **B** = usability study or benchmark with a stated sample. **C** = qualitative study, expert guidance, or vendor data.
- Most scrolling and motion research is desktop and US/EU. India facts are in `INDIA-D2C.md`.
- Nothing here proves a lift for one brand. It sets the default. A test on the brand's own traffic overrides it.

## 1. Attention and scrolling

| # | Fact | Grade | Source |
|---|---|---|---|
| 1.1 | 57% of page-viewing time is spent in the first screen, 74% in the first two, 81% in the first three. In 2010 the first screen had 80%. Desktop eye tracking, 120 people, 130,000+ fixations | B | S1 |
| 1.2 | The 100 px just above the fold were viewed 102% more than the 100 px just below. "Users do scroll, but only if what's above the fold is promising enough" | B | S2 |
| 1.3 | The first 10 seconds decide stay or leave. Leaving stays likely for the next 20 s and flattens after about 30 s. Basis: 2 billion+ page dwell times (Microsoft Research) | A | S3 |
| 1.4 | Phones are 70% of visits. Scroll rate (how far down a page visitors get): 45.2% on phones, 50.5% on desktop. Time per session: 2:20 on phones, 4:46 on desktop. Conversion: 2% on phones, 3.4% on desktop (retail 2% vs 3.7%). 99 billion sessions, 6,500 sites | A | S4 |
| 1.5 | 1 in 3 visits now starts on a product page, and 61% of those visits bounce | A | S4 |
| 1.6 | Paid channels were 39% of traffic in 2024. Businesses that leaned harder on paid social saw bounce +9.2%, page views −8.7%, conversion −10.6% | A | S5 |
| 1.7 | Sites that raised pages per session by 10% or more saw +5.4% conversion on average (a correlation) | A | S5 |
| 1.8 | 457 Shopify stores, 90 days to 21 Nov 2026: median "not engaged" sessions (under 10 s, one page, no order) 43%; median conversion 1.3%, best 20% reach 2.8%; phones are 65% of sessions | B | S6 |

**Not found:** bounce rate by traffic source as absolute numbers, scroll depth by traffic source, and time-to-first-interaction benchmarks. Dynamic Yield's public benchmark pages no longer load (see "not read").

| IF | THEN |
|---|---|
| The page is a landing page for an ad | Plan it as if screens 1 and 2 are the whole page (1.1, 1.4) |
| Something must be seen by most visitors | It goes in screen 1. Screen 3 and below is for visitors who are already interested |
| Screen 1 ends on a clean edge with white space | Let the next section peek in, so the page does not look finished (S1 "false floor") |
| A section exists only to impress | It goes below the first product with a price, never above it (1.2, 1.5) |

## 2. Speed and conversion

| # | Fact | Grade | Source |
|---|---|---|---|
| 2.1 | A 0.1 s faster phone site: retail conversion +8.4%, spend per order +9.2%, list-to-product +3.2%, product-to-basket +9.1%. Luxury product-to-basket +40.1% (from a small base). 37 brands, 30 million sessions, late 2019 | A | S9 |
| 2.2 | 53% of phone visits are abandoned if the page takes longer than 3 s (Google Analytics, 3,700 sites, March 2016). Old: quote it with its year | A, old | S7, S8 |
| 2.3 | Load time 1 s → 7 s: bounce probability +113%. Page elements 400 → 6,000: conversion probability −95% (Google model, 2017). For 70% of 900,000 landing pages the first screen took nearly 7 s to show on a 3G test connection | B, old | S7 |
| 2.4 | Vodafone A/B test on paid-media traffic: 31% better LCP gave +8% sales and +11% cart-to-visit rate | A | S11 |
| 2.5 | Rakuten 24 A/B test, one month: conversion +33.13%, revenue per visitor +53.37%, exit rate −35.12% | A | S12 |
| 2.6 | Lazada: 3× better LCP, +16.9% phone conversion. redBus: better INP, +7% sales. Nykaa: 40% better LCP, 28% more organic traffic from tier 2/3 cities. Company-reported | B | S13, S14 |
| 2.7 | Core Web Vitals "good": LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1, at the 75th percentile of visits | rule | S10 |
| 2.8 | Only 48% of phone pages pass all three. The LCP element is an image on 76% of phone pages, and about 17% of phone pages lazy-load it | A | S17 |
| 2.9 | "Never lazy-load your LCP image." An LCP image that is added by JavaScript, lazy-loaded by a script or set as a CSS background "is never optimal". An element hidden by other code adds render delay, which should stay under 10% of LCP time | rule | S15 |
| 2.10 | Test phone: Samsung Galaxy A24 4G class ($250 at launch). Network at the 75th percentile: world 9 Mbps down, 100 ms; India 6.2 Mbps down, 2.1 up, 85 ms. Budget for a 3 s first load: 2.0 MiB total with 0.3 MiB JavaScript, or 1.2 MiB when half is JavaScript. The median phone page is 2.6 MiB | B | S18 |
| 2.11 | India, October 2026: phones are 84.21% of web traffic, and 94.84% of phones run Android | A | S19 |

| IF | THEN |
|---|---|
| The largest thing in screen 1 is a photo or video poster | It is in the HTML, loads eagerly, and no script decides when it appears (2.9) |
| A design needs more than about 2 MiB before screen 1 is usable | Cut it or move it below the first product (2.10) |
| A designer asks "what is one more second worth" | Quote 2.1: a tenth of a second moved retail conversion 8.4% |

## 3. Message match: the ad's promise is on the landing screen

| Evidence | Source |
|---|---|
| Google Ads: "Keep messaging consistent from ad to landing page." "The speed at which your page loads can be the difference between someone bouncing or buying" | S20 |
| Google Merchant Center: the link goes to "a specific product detail page, not a category, search, or other generic page"; the advertised variant shows by default; price is shown and stays the same during load; no pop-up covers key information | S21 |
| NN/g: when the landing page lacks context for what the link promised, users "quickly decide that the page is not worth exploring any longer and simply leave" | S22 |
| No controlled multi-brand study was found for product page vs collection vs dedicated landing page. Agency sources disagree: one says landing page by default, one reports a test where the product page won. Both give no data | S50, S51 |

**Match check (all five, in screen 1):** same product · same picture or creator · same price and offer · same words as the ad headline · same proof (rating, "as seen in").

**Where the click lands** (`house rule`, except rows marked with a source)

| Ad type | Single hero product | Small range (≤ 20) | Wide catalogue |
|---|---|---|---|
| One-product creative | Product page | That product's page, variant pre-selected | That product's page, "more like this" under the buy block |
| Catalogue, Advantage+ or Shopping ad | Product page (S21) | Product page of the item shown (S21) | Product page of the item shown, never home (S21) |
| Creator reel showing one product | Product page with the creator clip in the gallery | Same | Same |
| Creator reel showing several products | Product page (bundle if one exists) | A collection of exactly those products | A collection of exactly those products |
| Brand film, no product named | Home (which is the product page) | Bestsellers collection, or home if products start by screen 2 | The category the film shows, or bestsellers |
| Offer ad (% off, bundle, sale) | Product page, offer at the price | Sale collection, offer in screen 1 | Collection filtered to the offer |
| Search: brand name | Home | Home | Home |
| Search: product or model name | Product page | Product page | Product page |
| Search: category words | Product page | Collection | Filtered collection |
| Listicle or advertorial | Only for a cold, problem-unaware audience, and only as a test | Rarely | No |

| IF | THEN |
|---|---|
| The ad names a price or an offer | The same number and words are in screen 1, at the price |
| The click is paid and lands on home | Home must pass the gates at the end of this file, or the ad should point elsewhere |
| Nobody knows which page wins | Test two options for 2 to 3 weeks with the ad held constant (S51) |

## 4. The product page as a landing page

1 in 3 visits starts here and 61% of them bounce (1.5), so the product page carries the home page's job too.

| Screen | Must hold, in order | Why |
|---|---|---|
| 1 (0–844 px) | Photo of the advertised product and variant (about half the screen) · name · rating and count · price (MRP, selling price, % off) · the ad's offer · variant picker · Add to bag or Buy now · one delivery and returns line | S21; 64% look for shipping cost on the product page before adding (S35); 60% look for the returns policy there (S34) |
| 2 | Delivery date and pincode check · shipping cost or free-shipping threshold next to the buy block · three benefits · product video inside the gallery | 41% of sites still show no delivery date (S36); up to 27% miss free shipping shown only in a banner (S37); 41% of test users watched product videos, and they look for them in the gallery (S32) |
| 3 | Reviews with customer photos · what is in the box or how to use · bundle or "more like this" · buy button again | 5 reviews: purchase likelihood 270% higher than with none; higher-priced items gain most (+380% vs +190%); ratings of 4.0 to 4.7 sell best (S33) |
| Every screen after the button leaves | Sticky bar with price and one action | S39 |

62% of phone product pages are rated "mediocre or worse" (S34), so this is where a revamp can win.

## 5. Motion, video and conversion

**Motion that costs the sale**

| Pattern | What the evidence says | Grade | Rule |
|---|---|---|---|
| Auto-rotating hero carousel | Moving panels are read as ads and are missed; a test user never saw the main offer because it rotated every 5 s (S27). Baymard: 46% of home carousels have UX faults; "should be avoided on mobile sites"; static sections are the better trade (S28) | B | No auto-rotation on phones. One static hero, or slides the visitor swipes |
| Scroll-jacking and pinned sections | "The majority of our study participants were at least mildly disoriented"; long ones were read as a bug; worse on phones; "leads to more user pain than benefits". NN/g: avoid on mobile, only below the fold, keep short, no important text inside (S23) | C | Never in screen 1. Never on product or collection pages. Never holds price, button or needed text. Length capped by gate G4 |
| Content that fades or slides in on scroll | Slow fades made people conclude "there was nothing else to be found on the page". Fades over 500 ms are too slow; test 100 to 400 ms. "Avoid Scroll Fading on Mobile". Pages with several fading images "often failed to load all the images" (S24). "I hate that it has to load every single section" (S25) | C | Content is readable without waiting. Reveal ≤ 400 ms, once, time-based, never tied to scroll position |
| Product photos that wait for a scroll animation | Same as above, plus 2.9. Chrome starts loading lazy images 1,250 px before they enter the screen on 4G (2,500 px on slower links), so the wait is self-inflicted (S16) | rule | Product images use native loading and are never hidden by an animation library. Gate G6 |
| Preloaders and intro animations | No controlled test found. They add seconds where 0.1 s is worth 8.4% (2.1) and the first 10 s decide the visit (1.3). A delay over 1 s breaks the flow of thought (S30) | inference | None. An opening may play, but the headline, price and button never wait for it. Gate G5 |
| Parallax | People scrolled into "blank screens" before the effect finished (three near-empty phone screens on one Apple page); users "aren't 'wowed'" (S26). Experiment, 86 people: no gain except "fun" (S31) | B, C | Background decoration only. Never moves text, product or price |
| Autoplay hero video | No independent conversion study found; vendor tests point both ways. Autoplay video starts downloading at once, even off-screen (S48) | none | Poster image first, muted, short, never the reason screen 1 is late |

**Motion that helps the sale**

| Pattern | What the evidence says | Grade | Rule |
|---|---|---|---|
| Product video in the gallery | 41% of test users watched it; it helped them picture the product in their own life; 35% of sites hide it elsewhere (S32) | B | Video is a gallery slide with a play icon. Tap to play |
| Customer photos and reviews | Section 4, screen 3 (S33); 63% of sites do not let users browse reviewer photos (S34) | B | Review photos in a swipe row near the reviews |
| Feedback on a tap | 0.1 s feels instant (S30). UI motion should last 100 to 500 ms: "At 500ms, animations start to feel like a real drag" (S29) | C | Add-to-bag, picker and drawer respond in ≤ 300 ms |
| A sticky bar that follows the visitor | Section 6 | B | On every page, from the moment the main button leaves |
| Subtle reveal of secondary content | Subtle effects mostly go unnoticed and can lift how the brand is seen (S25) | C | Allowed below the first product, ≤ 400 ms, once |
| Being fast | 2.1, 2.4, 2.5 | A | The cheapest "animation" is a page that is already there |

**Awwwards against conversion:** no study with data was found. The write-ups are opinion. Use the rows above instead.

## 6. Buy controls

| Control | What the evidence says | Grade | Rule |
|---|---|---|---|
| Sticky add-to-cart | One supplement store. Desktop: sticky buy box +7.9% orders (99% significance, about 2,000 orders per arm). Phone: a sticky button that opens a drawer with name, price and button +5.2% orders (98%); a sticky bar that only scrolls up to the button: no significant change (3,000+ orders per arm). The author says it does not always win (S39) | B, one store | Sticky bar adds, or opens the picker. It never just scrolls |
| Quick view from the grid | Keeps people in the list for visual products; only 50% of such sites have it. Baymard rates an add button inside the quick view above add buttons on every card. On phones some users took it for the product page (S41) | B | Phone: a sheet with price, sizes, 2 or 3 photos and a link to the full page; the grid stays visible behind; Back closes it |
| One-tap add on the card | No measured lift found | none | Only when the product has no variant. Otherwise open the sheet (`house rule`) |
| Cart drawer or cart page | No independent study read. Vendor tests seen only in search results, mixed by device | none | Drawer on add, cart page still reachable (`house rule`) |
| Express checkout | Shopify-commissioned study: Shop Pay up to 50% better conversion than guest checkout, and its presence alone +5% lower-funnel conversion. Firm and method not published (S40). Reasons to abandon: forced account 18%, long checkout 17%, too few payment methods 9% (S38) | C, B | Show the one-tap options the brand really has. India: see `INDIA-D2C.md` |
| Cost before checkout | 40% abandon over extra costs; 12% could not see the total up front (S38); 64% look for shipping cost on the product page (S35) | B | Shipping cost or free threshold at the price and in the drawer |
| Coupon field | Baymard: the promo field "should always be collapsed or hidden behind a link"; best is auto-apply (S47) | C | Offer applied automatically and shown at the price |

## 7. Pop-ups, spin wheels and discount capture on first load

| Evidence | Grade | Source |
|---|---|---|
| A pop-up before the content loads interrupts before any value is seen. On email requests: "It really annoys me when stuff like that pops up before I've done anything else on the website" | C | S42 |
| Survey, 452 US adults: modal ads are one of the two most disliked formats on phones | B | S43 |
| Home page testing: pop-ups and overlays drew the strongest complaints | B | S46 |
| Google: intrusive pop-ups "make it hard for Google and other search engines to understand your content"; use a banner that takes "only a small fraction of the screen" | rule | S44 |
| Pop-up vendor, about 1 billion displays, sign-ups not orders: on landing 4.72%; after two page views 9.84%; shown at once 4.16% vs after 11 to 15 s 6.45%; spin-to-win 29.99% vs 4.04% for plain pop-ups | C, vendor | S45 |
| No study was read that measures what spin wheels do to orders, margin or returns | none | |

| IF | THEN |
|---|---|
| First page of the session, or under 10 s on the page | No modal of any kind (legal consent excepted) |
| The brand has a welcome offer | It is in the announcement bar and at the price, not behind a form |
| Email or WhatsApp capture is wanted | After the second page view, or after an add to bag, as a bottom banner that is easy to close (`house rule` from S42, S45) |
| A spin wheel or countdown is requested | Not in a preview. Timers only for a real deadline. India treats false urgency as a dark pattern (`INDIA-D2C.md`) |

## 8. The first 5 seconds, the first 3 screens

| By | Single hero product | Small range | Mid and wide catalogue | Basis |
|---|---|---|---|---|
| 1 s | Something real is painted: header, text, colour. No blank screen, no loader | Same | Same | S30 |
| 2.5 s | Product photo, name, what it is, price, button | Headline with category and audience, a product photo, Shop button with a price or count | Headline, category tiles or search, Shop button | S10, S3 |
| 5 s, no scroll | Visitor can say what it is, who it is for, what it costs and how to buy. One proof line. The ad's offer in the ad's words | Same, and the advertised product is visible if the ad showed one | Same | S3, S22 |
| End of screen 1 | Button and one delivery or returns line. Next section peeks in | Shop button. Top of the first product row peeks in | Category tiles. Top of the first product row peeks in | S1 |
| End of screen 2 | Three benefits, rating, buy again | 2+ product cards with price | 4+ product cards, bestsellers first | G1, G2 |
| End of screen 3 | Reviews with photos, offer or bundle, buy again | 4+ cards, proof strip, offer | 6 to 8+ cards, proof strip, more categories | G2 |

## Gate numbers (proposed)

Phone at 390 × 844. One screen = 844 px. Product card = photo + name + price + a way to buy or open. The sticky bar does not count toward G1 to G3.

| Gate | Single hero product | Small range ≤ 20 | Mid 20–200 | Wide 200+ | Basis |
|---|---|---|---|---|---|
| G1 First product with price and buy control, home page | Screen 1 (≤ 844 px) | Card fully inside screen 2 (≤ 1,688 px) | Card fully inside screen 2 | Card fully inside screen 2, category tiles start by screen 2 | `house rule` from S1, S2, S4, S46 |
| G2 Product cards in the first 3 screens (≤ 2,532 px) | 1 product, in-flow buy button 2+ times | 4+ | 6+ | 8+, and 4+ category tiles | `house rule` from S1, S46 |
| G3 Longest stretch with no product, price or in-flow buy button | 2.0 screens | 1.5 screens | 1.5 screens | 1.0 screen | `house rule` from S1, S4 |
| G4 Scroll-pinned distance, whole home page | ≤ 1.5 screens in total, ≤ 1.0 per pin, none before the first buy block | ≤ 1.0, none before the first product card | ≤ 1.0, none before the first card | 0 | `house rule` from S23 |
| G4b Scroll-pinned distance, product and collection pages | 0 | 0 | 0 | 0 | `house rule` from S23, S4 |
| G5 Headline and main button visible and tappable | ≤ 2.5 s | ≤ 2.5 s | ≤ 2.5 s | ≤ 2.5 s | S10; no intro may hold them: S3, S29 |
| G6 Grid product photos painted after the card enters the screen | ≤ 400 ms | ≤ 300 ms | ≤ 300 ms | ≤ 200 ms | `house rule` from S24, S30, S16, S28 |
| G7 Modal pop-up on the first page | none | none | none | none | S42, S43, S21 |

**Reasoning**
- **G1, G2:** the first two screens hold 74% of viewing time and the first three 81% (desktop, S1); phone visitors reach 45.2% of a page on average (S4); 61% of product-page landings bounce (S4). A store that has not shown a product with a price by the end of screen 2 has spent most of the attention it will get. Wide catalogues also owe the visitor their range: Baymard asks for at least 40% of product types on the home page (S46).
- **G3:** attention falls with every screen, so a story section longer than 1 to 2 screens with nothing to buy is read by few and sells to none. The single hero product gets more room because the whole page is about one thing.
- **G4:** NN/g found scroll-jacking disorients most users, is worse on phones and should sit below the fold and stay short (S23). One screen of pinned travel is about one or two swipes. Wide catalogues get none: their visitors are scanning.
- **G5:** 2.5 s is Google's "good" LCP line (S10). Measure in the engine's throttled phone run, from navigation start to the moment both elements are at 90%+ opacity in their final place. Entrance motion on these two elements: ≤ 400 ms and starting at first paint.
- **G6:** a fade over 500 ms is "too slow" and 100 to 400 ms is the test range (S24); 0.1 s feels instant and 1 s breaks flow (S30). Images in screen 1 get no entrance animation at all. Below it, the reveal is time-based and never tied to scroll position. Faster limits for bigger grids because visitors scan them faster.
- **G5 and G6 are the same for a fast and a slow phone:** test on the slow one (2.10).

## Sources

| id | Title | Publisher | Year | URL | Read at source? |
|---|---|---|---|---|---|
| S1 | Scrolling and Attention | Nielsen Norman Group | 2018 | https://www.nngroup.com/articles/scrolling-and-attention/ | yes |
| S2 | The Fold Manifesto | Nielsen Norman Group | 2015 | https://www.nngroup.com/articles/page-fold-manifesto/ | yes |
| S3 | How Long Do Users Stay on Web Pages? | Nielsen Norman Group | 2011 | https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/ | yes |
| S4 | 2026 Digital Experience Benchmark, engagement guide | Contentsquare | 2026 | https://contentsquare.com/guides/digital-experience-benchmark/engagement/ | yes, public page; full report gated |
| S5 | 2025 Digital Experience Benchmarks | Contentsquare | 2025 | https://contentsquare.com/blog/2025-digital-experience-benchmarks/ | yes |
| S6 | Shopify benchmarks: bounce rate, conversion rate | Littledata | 2026 | https://www.littledata.io/average/bounce-rate-from-facebook and https://www.littledata.io/average/mobile-conversion-rate | yes; both pages show all-store figures, not a channel or device split |
| S7 | Find Out How You Stack Up to New Industry Benchmarks for Mobile Page Speed | Think with Google | 2017 | https://www.thinkwithgoogle.com/_qs/documents/57/mobile-page-speed-new-industry-benchmarks.pdf | yes, PDF |
| S8 | The need for mobile speed | Google Ad Manager blog | 2016 | https://blog.google/products/admanager/the-need-for-mobile-speed/ | yes |
| S9 | Milliseconds Make Millions (Deloitte, 55, Google) | web.dev | data 2019 | https://web.dev/case-studies/milliseconds-make-millions | yes |
| S10 | Web Vitals | web.dev | 2024 | https://web.dev/articles/vitals | yes |
| S11 | Vodafone: a 31% improvement in LCP increased sales by 8% | web.dev | 2021 | https://web.dev/case-studies/vodafone | yes |
| S12 | Rakuten 24 Core Web Vitals case study | web.dev | n.d. | https://web.dev/case-studies/rakuten | yes |
| S13 | The business impact of Core Web Vitals | web.dev | n.d. | https://web.dev/case-studies/vitals-business-impact | yes |
| S14 | Why does speed matter? | web.dev | n.d. | https://web.dev/articles/why-speed-matters | yes |
| S15 | Optimize Largest Contentful Paint | web.dev | 2025 | https://web.dev/articles/optimize-lcp | yes |
| S16 | Browser-level image lazy loading for the web | web.dev | n.d. | https://web.dev/articles/browser-level-image-lazy-loading | yes |
| S17 | Web Almanac 2025, Performance chapter | HTTP Archive | 2026 | https://almanac.httparchive.org/en/2025/performance | yes |
| S18 | The Performance Inequality Gap, 2026 | Alex Russell, infrequently.org | 2025 | https://infrequently.org/2025/11/performance-inequality-gap-2026/ | yes |
| S19 | Desktop vs mobile vs tablet, and mobile OS share, India, Oct 2026 | StatCounter | 2026 | https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/india and https://gs.statcounter.com/os-market-share/mobile/india | yes |
| S20 | 5 ways to use Quality Score to improve your performance | Google Ads Help | n.d. | https://support.google.com/google-ads/answer/6167130 | yes |
| S21 | Landing page requirements | Google Merchant Center Help | n.d. | https://support.google.com/merchants/answer/4752265 | yes |
| S22 | Information Scent | Nielsen Norman Group | 2020 | https://www.nngroup.com/articles/information-scent/ | yes |
| S23 | Scrolljacking 101 | Nielsen Norman Group | 2023 | https://www.nngroup.com/articles/scrolljacking-101/ | yes |
| S24 | Scroll Fading 101 | Nielsen Norman Group | 2023 | https://www.nngroup.com/articles/scroll-fading-101/ | yes |
| S25 | Scroll-Triggered Text Animations Delay Users | Nielsen Norman Group | 2017 | https://www.nngroup.com/articles/scroll-animations/ | yes |
| S26 | What Parallax Lacks | Nielsen Norman Group | 2019 | https://www.nngroup.com/articles/parallax-usability/ | yes |
| S27 | Auto-Forwarding Carousels and Accordions Annoy Users | Nielsen Norman Group | 2013 | https://www.nngroup.com/articles/auto-forwarding/ | yes |
| S28 | Homepage carousel requirements | Baymard Institute | 2019, updated 2025 | https://baymard.com/blog/homepage-carousel | yes |
| S29 | Executing UX Animations: Duration and Motion Characteristics | Nielsen Norman Group | 2020 | https://www.nngroup.com/articles/animation-duration/ | yes |
| S30 | Response Times: The 3 Important Limits | Nielsen Norman Group | 1993, web note 2014 | https://www.nngroup.com/articles/response-times-3-important-limits/ | yes |
| S31 | The effects of parallax scrolling on user experience and preference in web design (thesis abstract) | Purdue University | 2013 | https://docs.lib.purdue.edu/cgttheses/27/ | abstract only |
| S32 | Embedding product page videos | Baymard Institute | 2019 | https://baymard.com/blog/embedding-product-page-videos | yes |
| S33 | How Online Reviews Influence Sales | Spiegel Research Center, Northwestern | 2017 | https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales | summary page |
| S34 | The current state of product page UX | Baymard Institute | 2023, updated 2026 | https://baymard.com/research-articles/current-state-ecommerce-product-page-ux | yes |
| S35 | Show shipping costs on product pages | Baymard Institute | 2017 | https://baymard.com/blog/show-shipping-costs-on-product-pages | yes |
| S36 | Use "Delivery Date" not "Shipping Speed" | Baymard Institute | 2023 | https://baymard.com/blog/shipping-speed-vs-delivery-date | yes |
| S37 | Avoid banner-only free shipping | Baymard Institute | 2017 | https://baymard.com/blog/avoid-banners-only-free-shipping | yes |
| S38 | 50 cart abandonment rate statistics | Baymard Institute | 2026 | https://baymard.com/lists/cart-abandonment-rate | yes |
| S39 | Sticky add to cart button example | Growth Rock | 2019, updated 2026 | https://growthrock.co/sticky-add-to-cart-button-example/ | yes |
| S40 | Shopify Checkout (Shop Pay study) | Shopify, vendor | 2023 | https://www.shopify.com/enterprise/blog/shopify-checkout | yes |
| S41 | Provide "Quick Views" for visually driven products | Baymard Institute | 2022 | https://baymard.com/blog/mobile-desktop-quick-views | yes |
| S42 | Popups: 10 Problematic Trends and Alternatives | Nielsen Norman Group | 2019 | https://www.nngroup.com/articles/popups/ | yes |
| S43 | The Most Hated Online Advertising Techniques | Nielsen Norman Group | 2017 | https://www.nngroup.com/articles/most-hated-advertising-techniques/ | yes |
| S44 | Avoid intrusive interstitials and dialogs | Google Search Central | n.d. | https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials | yes |
| S45 | Popup statistics, based on 1B displays | Wisepops, vendor | 2025 | https://wisepops.com/blog/popup-stats | yes |
| S46 | E-commerce homepage UX | Baymard Institute | 2021 | https://baymard.com/blog/ecommerce-homepage-ux | yes |
| S47 | Checkout usability: "Apply" buttons and promo fields | Baymard Institute | 2012, updated 2025 | https://baymard.com/blog/checkout-usability-apply-buttons | yes |
| S48 | Video performance | web.dev | n.d. | https://web.dev/learn/performance/video-performance | yes |
| S50 | Landing page vs product page | The Good, agency opinion | 2026 | https://thegood.com/insights/landing-page-vs-product-page/ | yes, no data in it |
| S51 | Where should I send paid traffic? | Intelligems, vendor | 2025 | https://www.intelligems.io/resources/blog/where-should-i-send-paid-traffic | yes, no data in it |

**Not read (no number quoted from these)**

| Source | Why |
|---|---|
| Dynamic Yield e-commerce benchmarks (conversion, add-to-cart by device) | The pages now redirect to a Mastercard product page |
| Contentsquare full benchmark report PDF | Behind a form |
| Google "bounce +32% from 1 s to 3 s" page | Redirects; seen only in search results |
| Journal of Usability Studies parallax paper (2015) | 404; the Purdue thesis abstract was used instead |
| Baymard premium guidelines (sticky bars, autoplay, in-list add to cart) | Paywalled |
| Cart drawer vs cart page tests; hero video tests | Vendor case studies seen only in search results |
| Meta guidance on landing pages for Advantage+ ads; Unbounce on message match | Pages not found |
| Ookla speed data for India | Fetch blocked; S18's India figure used instead |
