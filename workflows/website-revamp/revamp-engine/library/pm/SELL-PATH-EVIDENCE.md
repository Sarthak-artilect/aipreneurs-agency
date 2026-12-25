# Sell-path evidence: what to quote when a designer wants a longer animated opening

One page for the PM agent. Twenty facts, strongest first, each read at its source on 2026-11-26. Full context and the gate numbers are in `TRAFFIC-AND-LANDING.md` (same `S` ids).

**Strength:** **A** = controlled test on real traffic, or field data from millions of sessions · **B** = study or benchmark with a stated sample · **C** = qualitative usability study, sample not stated.

**How to use it:** quote the figure, the source and the year. Never round up, never add "studies show". If a fact is old or not from India, say so.

## The facts, strongest first

| # | Fact | Strength | Source, year | URL |
|---|---|---|---|---|
| 1 | A 0.1 s faster phone site raised retail conversion 8.4% and spend per order 9.2% (37 brands, 30 million sessions) | A | S9 Deloitte, 55 and Google, data from late 2019 | https://web.dev/case-studies/milliseconds-make-millions |
| 2 | Phones are 70% of visits but convert at 2% against 3.4% on desktop, and phone visitors get 45.2% of the way down a page on average (99 billion sessions, 6,500 sites) | A | S4 Contentsquare, 2026 | https://contentsquare.com/guides/digital-experience-benchmark/engagement/ |
| 3 | 1 in 3 visits starts on a product page, and 61% of those visits bounce | A | S4 Contentsquare, 2026 | https://contentsquare.com/guides/digital-experience-benchmark/engagement/ |
| 4 | A/B test on paid-media traffic: a 31% better LCP gave 8% more sales and an 11% better cart-to-visit rate | A | S11 Vodafone on web.dev, 2021 | https://web.dev/case-studies/vodafone |
| 5 | A/B test, one month: the faster page converted 33.13% better and earned 53.37% more per visitor | A | S12 Rakuten 24 on web.dev, n.d. | https://web.dev/case-studies/rakuten |
| 6 | Businesses that leaned harder on paid social saw bounce rise 9.2% and conversion fall 10.6% (90 billion sessions) | A | S5 Contentsquare, 2025 | https://contentsquare.com/blog/2025-digital-experience-benchmarks/ |
| 7 | 53% of phone visits are abandoned if the page takes longer than 3 s (3,700 sites, March 2016). Old | A, old | S7, S8 Google, 2016 and 2017 | https://blog.google/products/admanager/the-need-for-mobile-speed/ |
| 8 | "the first 10 seconds of the page visit are critical" for staying or leaving; the value must be clear within them (2 billion+ dwell times, Microsoft Research) | A | S3 Nielsen Norman Group, 2011 | https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/ |
| 9 | Only 48% of phone pages pass Core Web Vitals. The largest element is an image on 76% of phone pages, and about 17% of pages lazy-load it | A | S17 HTTP Archive Web Almanac 2025, 2026 | https://almanac.httparchive.org/en/2025/performance |
| 10 | India: phones are 84.21% of web traffic and 94.84% of those phones run Android (October 2026) | A | S19 StatCounter, 2026 | https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/india |
| 11 | 57% of viewing time goes to the first screen, 74% to the first two, 81% to the first three (120 people, eye tracking, desktop) | B | S1 Nielsen Norman Group, 2018 | https://www.nngroup.com/articles/scrolling-and-attention/ |
| 12 | The 100 px above the fold were viewed 102% more than the 100 px below. "Users do scroll, but only if what's above the fold is promising enough" | B | S2 Nielsen Norman Group, 2015 | https://www.nngroup.com/articles/page-fold-manifesto/ |
| 13 | A sticky buy button that opens a drawer raised phone orders 5.2% (98% significance, 3,000+ orders per arm, one store). A sticky bar that only scrolled back up made no significant difference | B | S39 Growth Rock, 2019 | https://growthrock.co/sticky-add-to-cart-button-example/ |
| 14 | A product with five reviews is 270% more likely to be bought than one with none | B | S33 Spiegel Research Center, 2017 | https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales |
| 15 | 64% of test users looked for shipping cost on the product page before adding to cart | B | S35 Baymard Institute, 2017 | https://baymard.com/blog/show-shipping-costs-on-product-pages |
| 16 | 46% of home page carousels have UX faults, and auto-rotation "should be avoided on mobile sites" | B | S28 Baymard Institute, 2019, updated 2025 | https://baymard.com/blog/homepage-carousel |
| 17 | India's phone network at the 75th percentile is 6.2 Mbps down, 85 ms. A page that must be usable in 3 s can weigh about 2.0 MiB with 0.3 MiB of JavaScript; the median phone page weighs 2.6 MiB | B | S18 Alex Russell, 2025 | https://infrequently.org/2025/11/performance-inequality-gap-2026/ |
| 18 | Scroll-jacking: "The majority of our study participants were at least mildly disoriented", it was worse on phones, and it "leads to more user pain than benefits". Advice: avoid on mobile, below the fold only, keep it short | C | S23 Nielsen Norman Group, 2023 | https://www.nngroup.com/articles/scrolljacking-101/ |
| 19 | Content that fades in on scroll: slow fades made users assume "there was nothing else to be found on the page"; over 500 ms is too slow; pages with several fading images "often failed to load all the images"; heading: "Avoid Scroll Fading on Mobile" | C | S24 Nielsen Norman Group, 2023 | https://www.nngroup.com/articles/scroll-fading-101/ |
| 20 | Parallax: users scrolled into "blank screens" before effects finished and "aren't 'wowed'". An 86-person experiment found no gain over a plain page except "fun" | C, B | S26 Nielsen Norman Group, 2019; S31 Purdue, 2013 | https://www.nngroup.com/articles/parallax-usability/ |

## Which fact answers which request

| The designer says | Answer with | The offer to make |
|---|---|---|
| "People will scroll, the story needs room first" | 11, 12, 2, 3 | The story goes after the first product with a price (gates G1, G3) |
| "The opening only takes two seconds" | 1, 7, 8 | The opening may play. Headline, price and button do not wait for it (G5) |
| "The pinned hero is the wow moment" | 18, 2 | One pinned moment, at most one screen long, below the first buy block (G4) |
| "The photos reveal as you scroll, it feels premium" | 19, 9 | A reveal of 400 ms or less, once, time-based, never tied to scroll position (G6) |
| "It is smooth on my phone" | 17, 10 | Test on a mid-range Android on a throttled connection |
| "A moving hero carousel shows more products" | 16 | A static hero and a product row the visitor swipes |
| "Buy buttons spoil the design" | 13, 3 | A slim sticky bar in the brand's own style |

## What this sheet cannot prove

| Gap | What to say instead |
|---|---|
| No controlled test was found that compares a long animated opening with a short one on the same store | Argue from 1, 7, 8 and 11: every part of the delay is measured, the pattern itself is not |
| No data-backed study of award-winning sites against conversion was found | Do not claim "award sites do not sell". Say the gates were not met, and show the measurement |
| The motion studies (18 to 20) are qualitative: they show what goes wrong, not how often | Quote the words, not a percentage |
| Facts 11 and 12 are desktop eye tracking; fact 7 is from 2016; most data is not from India | Say so when quoting. Fact 2 is the current phone-wide figure |
| No independent study was read for autoplay hero video, cart drawers or spin wheels | These are `house rule` in `TRAFFIC-AND-LANDING.md`. Do not cite a source for them |

## Sources

| id | Title | Publisher | Year | URL | Read at source? |
|---|---|---|---|---|---|
| S1 | Scrolling and Attention | Nielsen Norman Group | 2018 | https://www.nngroup.com/articles/scrolling-and-attention/ | yes |
| S2 | The Fold Manifesto | Nielsen Norman Group | 2015 | https://www.nngroup.com/articles/page-fold-manifesto/ | yes |
| S3 | How Long Do Users Stay on Web Pages? | Nielsen Norman Group | 2011 | https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/ | yes |
| S4 | 2026 Digital Experience Benchmark, engagement guide | Contentsquare | 2026 | https://contentsquare.com/guides/digital-experience-benchmark/engagement/ | yes, public page; full report gated |
| S5 | 2025 Digital Experience Benchmarks | Contentsquare | 2025 | https://contentsquare.com/blog/2025-digital-experience-benchmarks/ | yes |
| S7 | New Industry Benchmarks for Mobile Page Speed | Think with Google | 2017 | https://www.thinkwithgoogle.com/_qs/documents/57/mobile-page-speed-new-industry-benchmarks.pdf | yes, PDF |
| S8 | The need for mobile speed | Google Ad Manager blog | 2016 | https://blog.google/products/admanager/the-need-for-mobile-speed/ | yes |
| S9 | Milliseconds Make Millions | web.dev (Deloitte, 55, Google) | data 2019 | https://web.dev/case-studies/milliseconds-make-millions | yes |
| S11 | Vodafone: a 31% improvement in LCP increased sales by 8% | web.dev | 2021 | https://web.dev/case-studies/vodafone | yes |
| S12 | Rakuten 24 Core Web Vitals case study | web.dev | n.d. | https://web.dev/case-studies/rakuten | yes |
| S17 | Web Almanac 2025, Performance chapter | HTTP Archive | 2026 | https://almanac.httparchive.org/en/2025/performance | yes |
| S18 | The Performance Inequality Gap, 2026 | Alex Russell, infrequently.org | 2025 | https://infrequently.org/2025/11/performance-inequality-gap-2026/ | yes |
| S19 | Platform and mobile OS market share, India, October 2026 | StatCounter | 2026 | https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/india and https://gs.statcounter.com/os-market-share/mobile/india | yes |
| S23 | Scrolljacking 101 | Nielsen Norman Group | 2023 | https://www.nngroup.com/articles/scrolljacking-101/ | yes |
| S24 | Scroll Fading 101 | Nielsen Norman Group | 2023 | https://www.nngroup.com/articles/scroll-fading-101/ | yes |
| S26 | What Parallax Lacks | Nielsen Norman Group | 2019 | https://www.nngroup.com/articles/parallax-usability/ | yes |
| S28 | Homepage carousel requirements | Baymard Institute | 2019, updated 2025 | https://baymard.com/blog/homepage-carousel | yes |
| S31 | The effects of parallax scrolling on user experience and preference in web design | Purdue University thesis | 2013 | https://docs.lib.purdue.edu/cgttheses/27/ | abstract only |
| S33 | How Online Reviews Influence Sales | Spiegel Research Center, Northwestern | 2017 | https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales | summary page |
| S35 | Show shipping costs on product pages | Baymard Institute | 2017 | https://baymard.com/blog/show-shipping-costs-on-product-pages | yes |
| S39 | Sticky add to cart button example | Growth Rock | 2019, updated 2026 | https://growthrock.co/sticky-add-to-cart-button-example/ | yes |
