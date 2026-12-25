# India D2C: what is specific to selling online in India

Knowledge file for the PM agent. Every row reads: fact (source) → what the page does about it → where on the page. Source ids `I…` are in the table at the end; `S…` ids point to `TRAFFIC-AND-LANDING.md`. `house rule` marks the engine's own judgement. Researched 2026-11-26.

**Three cautions before using any row**
- India has no official national figure for cash on delivery (COD) or return-to-origin (RTO). The numbers below come from the networks of checkout, logistics and marketplace companies. Samples differ, so read them as ranges.
- A page never shows COD, free shipping, a returns window, EMI, a certification or "Made in India" unless the brand's own source states it. A missing fact is a visible `[needs client input]`.
- The legal rows are a careful reading of the rule text, not legal advice. Rows marked "not sure" need the brand's or a lawyer's check.

## 1. Device, network, and social as the storefront

| Fact (source) | What the page does | Where |
|---|---|---|
| Phones are 84.21% of India's web traffic, and 94.84% of those phones run Android (October 2026) (I3) | Design and test at 390 px on a mid-range Android first. Desktop is the adaptation | Every page |
| India's network at the 75th percentile is 6.2 Mbps down, 2.1 Mbps up, 85 ms. The world baseline is 9 Mbps (I4) | Screen 1 is usable inside the 3 s budget (about 2.0 MiB with 0.3 MiB of JavaScript, S18). No video before the first product | Screen 1 |
| Nykaa: a 40% better LCP brought 28% more organic traffic from tier 2/3 cities (S13, company-reported) | Speed is how a store reaches smaller cities. Gate G5 is a hard gate | Every page |
| Only about 30% of India's internet users shop online (China 92%, US 74%). 290 to 300 million shoppers in 2025 (I1) | Many visitors have never bought from an unknown site. Say in one line each how ordering, paying, delivery and returns work | Under the buy button; FAQ |
| Gen Z is 40 to 45% of online shoppers and nearly half of the extra orders in 2025, and finds products through influencer-led social and video feeds (I1). 70% of Gen Z shoppers discover brands online (I2) | The landing screen matches the Instagram creative (`TRAFFIC-AND-LANDING.md` §3). The creator's clip sits in the product gallery | Product gallery; home proof strip |
| 91% of online adults in India chat with businesses every week (Kantar 2025, quoted by Meta) (I12) | A WhatsApp link with a prefilled message that names the product. Use the number the brand really answers | Product page under the buy block; footer; bag drawer |
| Share of clicks that open inside Instagram's in-app browser: no source read | `house rule`: assume it. No hover, no new tabs, and Back leaves the store, so the full buying path stays on one page | Product page |

## 2. Paying: COD, RTO, prepaid, UPI, credit, one-tap checkout

| Fact (source) | What the page does | Where |
|---|---|---|
| COD is still about half of orders: about half of 18 crore festive 2025 orders on GoKwik's network (I8); prepaid was 41% of ClickPost's 2025 orders, up from 32% in 2024 (I5); on Meesho COD was 72% of shipped orders in April to September 2025, down from 76.95% in FY25 (I6, from Meesho's prospectus) | If the brand offers COD, say so before checkout | Product policy line (screen 1); bag drawer; footer payment marks |
| Why shoppers pick COD: caution about prepaying an unfamiliar brand, no card, and wanting to see the product first (I11). Razorpay also says businesses report 20 to 30% higher conversion with COD, without naming a source (I11) | "Cash on delivery available" is a trust line for an unknown brand, not only a payment option | Next to the buy button |
| COD is where returns come from: RTO 37.51% on COD against 5.28% on prepaid (ClickPost D2C network, FY2026); Meesho undelivered 24.15% against 3.61% (I5). COD was nearly 9 of every 10 rupees of undelivered shipment value (I8). One RTO costs about ₹350 on a ₹1,200 order (ClickPost model) (I5) | Nudge prepaid, do not hide COD. Show the prepaid benefit the brand really gives ("₹50 off on prepaid", "free shipping on prepaid") | At the price; bag drawer |
| Top RTO causes: COD refusal 28 to 38%, address failure 18 to 26%, buyer unreachable 14 to 20%, product not as expected 3 to 7% (ClickPost model) (I5) | Honest photos, size guide in cm, exact delivery date, pincode check | Product page |
| COD baskets with 3 or 4 items had RTO about a quarter lower than single-item baskets (I8) | Bundles and "complete the set" raise order value and lower returns | Under the buy block; bag drawer |
| UPI: over 90% of Gen Z digital payers prefer it (I2). On GoKwik's network in Diwali 2024, COD was 46% and UPI 44% (I9). Shoppers are moving from cash at the door to UPI at the door (I1) | UPI is the first payment mark. "Pay by UPI on delivery" only if the brand's courier supports it | Footer marks; bag drawer; policy line |
| Credit: preference for cards and pay-later rose from 3.49% to 6.9% in Diwali 2024; in electronics, credit cards +36% and pay-later +27% (I9) | "or ₹X a month" under the price, only for higher-priced items and only if the brand has EMI or pay-later | Under the price |
| One-tap checkouts (GoKwik, Razorpay Magic, Shopflo, Cashfree): only vendor claims found, no independent figure read. US data: forced account 18% and long checkout 17% of abandonments (S38) | "Buy now" goes straight to checkout. Name the brand's real checkout (OTP login, saved address) only if it exists | Product page; bag drawer |
| The Department of Consumer Affairs opened a probe in October 2025 into platforms charging extra for COD; the minister called it a dark pattern (I6, cited from Entrackr) | A COD fee, if any, is shown at the price and in the drawer, never first at the last step | Bag drawer; policy line |

## 3. Delivery, pincode, shipping cost, returns

| Fact (source) | What the page does | Where |
|---|---|---|
| Tier 3 places were 50.7% of festive 2025 orders and tier 2 another 24.8% (ClickPost) (I7). Couriers now reach about 100% of pincodes (BCG, cited in I7) | A pincode field that answers with a date ("Delivery by Tue, 2 Dec") and whether COD is available there | Product page, screen 2, under the buy block |
| Average delivery time is 2.5 days (BCG, cited); 2.83 days for festive 2025 shipments (ClickPost) (I7). Show a date, not a speed: 41% of sites still do not (S36) | "Dispatch in X, delivery in Y to Z days" from the brand's stated times | Product page |
| 80% say they abandon when their preferred delivery option is missing, and 81% would drop a purchase if returns fall short (Blue Dart and DHL survey of 1,000, stated intent, cited in I7) | Delivery and returns promise is visible before the add | One line in screen 1; detail in an accordion |
| Free-shipping threshold: no India D2C benchmark found. 64% look for shipping cost on the product page (S35); up to 27% miss it when it is only in a banner (S37); 40% abandon over extra costs (S38, US) | The brand's real threshold at the price, with progress in the drawer ("₹240 more for free shipping") | Announcement bar; price block; bag drawer |
| 68% of Indian returns are for faulty or not-as-described goods; 75% are collected from home (DHL 2026, cited in I7). A seller may not refuse to take back such goods (I15 r.7(4)) | The window, who pays, pickup or self-ship, exchange or refund, in plain words | Accordion and one-liner on the product page; footer link |

## 4. Price, offers, coupons, sale seasons

| Fact (source) | What the page does | Where |
|---|---|---|
| "Retail sale price" is the maximum price "inclusive of all taxes" (I16 r.2(m)); the pack must say so in Indian currency (r.6(1)(e)); nobody may sell above it (r.18(2)) | Selling price large, MRP struck through, % off, and the line "MRP incl. of all taxes" | Price block; cards show selling price and MRP |
| The total price must be shown as a single figure with its breakup: delivery, handling, tax (I15 r.7(1)(e)) | The drawer shows subtotal, shipping, any COD fee and the total. No fee appears for the first time at the last step | Bag drawer; price block |
| False urgency, basket sneaking, confirm shaming, drip pricing, bait and switch and nagging are named dark patterns (I17) | No invented countdown, no "only 2 left" without real stock, nothing pre-added to the bag, no shaming decline text | Every page |
| Coupon hunting: no India figure read. Baymard: keep the promo field collapsed; best is to apply the offer automatically (S47) | The best live coupon is shown and applied at the price ("Extra 10% off with WELCOME10, applied at checkout") | Price block; bag drawer |
| Bank and wallet offers: no source read | `house rule`: only offers the brand really runs, as one collapsed "Offers" row | Under the price |
| Diwali 2025, 25-day window, 150 million+ transactions: orders +24%, brand websites +33%, marketplaces +8%, quick commerce +120%; prepaid orders +26%, COD orders +22% (Unicommerce) (I10) | A festive layer the brand can switch on: bar, hero line, gift-ready bundle row, "delivered before" date | Announcement bar; hero; delivery line |
| Top 10% of shoppers were 38 to 55% of category GMV in festive 2025 (I8) | Returning-buyer path: reorder, bundle and "buy again" stay easy to reach | Home; bag drawer |

**Sale calendar** (common knowledge, not sourced; dates move every year, confirm with the brand)

| Window | Usual months | Page layer |
|---|---|---|
| Republic Day sales, Valentine's Day | late January, February | Offer bar, gifting row |
| Holi, summer and end-of-season sales | March, May to July | Sale collection |
| Raksha Bandhan, Independence Day sales, Onam, Ganesh Chaturthi | August, September | Gifting row, regional line |
| Navratri, Dussehra, Karwa Chauth, Dhanteras, Diwali | late September to early November | Full festive layer; I8 measured 22 Sep to 5 Nov in 2025 |
| Black Friday, wedding season, New Year sales | late November to February | Offer bar, occasion collections |

## 5. Trust signals for a first-time buyer of an unknown brand

| Fact (source) | What the page does | Where |
|---|---|---|
| Five reviews make purchase 270% more likely than none; a verified-buyer badge adds 15% to the odds (US data, 2017) (S33). No India figure read | Rating and count in screen 1. Reviews with customer photos. "Verified buyer" only when true | Product page screens 1 and 3 |
| A seller may not "falsely represent itself as a consumer and post reviews" (I15 r.7(2)) | Only real crawled reviews. Missing reviews are a placeholder, never invented | Reviews block |
| COD reassures a buyer who does not yet trust the brand (I11) | Row 2 of §2 | Next to the buy button |
| 91% chat with businesses weekly (I12) | WhatsApp support line with hours | Product page; footer |
| Legal name, address, customer care and grievance officer contact must be displayed (I15 r.4(2), r.4(4)) | A real address, phone and email. This is also the strongest "we exist" signal | Footer; contact page |
| 68% of Indian-language internet users found local-language content more reliable than English, and 88% were more likely to respond to a local-language ad (KPMG and Google, 2017: old) (I13) | Plain short English, no idioms. Hindi or regional lines only where the brand already uses them. Never machine-translate a claim | Headlines; buttons; policy lines |
| Founder face, "Made in India", certifications, marketplace presence: no measured India evidence read | `house rule`: use each one when it is true and in the source. Founder photo with two lines; city of making; licence and certificate numbers; "Also on Amazon / Nykaa / Myntra" with the rating | Home proof strip; product page below reviews; footer |
| Country of origin: required for imported goods (I16 r.6(1)(aa)) and for all goods a seller lists on a marketplace (I15 r.6(5)(d)) | "Country of origin: India" on every product (`house rule` for Indian-made goods on the brand's own store) | Product details |

## 6. Tier 1 against tier 2 and 3

| Fact (source) | What the page does | Where |
|---|---|---|
| Tier 2+ cities gave about half of the extra orders in 2025, yet only 25 to 30% of their internet users shop online (45 to 50% in metros and tier 1) (I1). Three in five new shoppers since 2020 are from tier 3 or smaller places (I2) | Write for a first-time buyer. Spell out the steps | Under the buy button; FAQ |
| Tier 2 and 3 were about 55% of Diwali 2025 orders, tier 2 growing fastest at +28% (I10). Tier 3 was about 43% of GoKwik's festive orders (I8) | Smaller cities are the main audience of an Indian D2C page, not an edge case | Every page |
| Prepaid share in 2025: metros 46%, tier 2 40%, tier 3+ 34.5% (I5). COD was 52% of tier 3 festive orders (I7) | The COD line matters most for tier 2/3 traffic | Policy line |
| RTO, all payment modes, 35.8 million orders in October and November 2025: metro 6.6%, tier 1 8.1%, tier 2 11.5%, tier 3+ 12.0%. COD-heavy brands: tier 3 pincodes 23.73% against metro 10.92% (I5) | Pincode check, exact date, clear address fields | Product page; checkout |
| Tier 2+ selling prices are in line with or only slightly below metro prices in electronics, appliances and general merchandise (I2) | Do not build a "cheaper-looking" page for small towns. Same product, clearer reassurance | Every page |

**One page for both** (`house rule`): a preview cannot split by city, so the screen 1 policy line carries the order **COD · delivery date · returns**, and the prepaid benefit sits at the price.

| | Metro and tier 1 | Tier 2 and 3 |
|---|---|---|
| Lead reassurance | Delivery date, prepaid benefit | COD, returns, real address, WhatsApp |
| Payment line | UPI and cards first | "COD available" and UPI |
| Words | Short | Simple, steps spelled out |

## 7. Legal lines an Indian store page needs

A brand selling its own goods on its own site is an "inventory e-commerce entity", which includes single-brand retailers (I15 r.3(1)(f)). I15 was read as the gazette text of 23 July 2020; later amendments were not checked.

| Requirement (rule) | What the page shows | Where | Sure? |
|---|---|---|---|
| Legal name, address of headquarters and branches, website name, and contact details of customer care and the grievance officer, "displayed prominently" (I15 r.4(2)) | Legal entity name, full address, email, phone | Footer; contact page | Read |
| Grievance officer's name, contact details and designation. Complaints acknowledged in 48 hours and resolved in one month (I15 r.4(4), r.4(5)) | "Grievance officer: name, designation, email, phone" | Contact or policy page, linked in the footer | Read |
| Accurate information on returns, refund, exchange, warranty, delivery and shipment, cost of return shipping, payment modes and grievance redress (I15 r.7(1)(a)) | Policy pages, and a short version on the product page | Accordion; footer | Read |
| Payment methods, their security, and any fees or charges payable (I15 r.7(1)(c)) | Payment marks; any COD or handling fee | Footer; bag drawer | Read |
| Total price in a single figure with breakup (I15 r.7(1)(e)) | §4 row 2 | Bag drawer | Read |
| Consent only by an explicit action, never a pre-ticked box (I15 r.4(9)) | Email and WhatsApp opt-ins start unticked. Nothing is pre-added | Forms; bag drawer | Read |
| No cancellation charge unless the store bears a similar charge when it cancels (I15 r.4(8)) | Cancellation wording | Policy page | Read |
| Imported goods: the importer's name and details (I15 r.4(6)) | "Imported by" line | Product details | Read |
| No refusing to take back or refund goods that are defective, not as described or late (I15 r.7(4)) | The returns policy cannot exclude these cases | Policy page | Read |
| Pre-packaged goods sold online: the site must display the pack declarations except month and year of manufacture: name and address of manufacturer, packer or importer; country of origin if imported; common name; net quantity; MRP inclusive of all taxes; dimensions where relevant; best before or use by where the product can spoil (I16 r.6(1), r.6(10)) | A "Product details" block with exactly these lines | Product page accordion | Read. Not sure whether a small seller that is not a company falls under the rule's definition of "e-commerce entity" (r.2(be)). Display anyway |
| Consumer complaint contact on the pack: name, address, phone, email (I16 r.6(2)) | "Consumer care" line | Product details; footer | Read. Not sure it must also be online. Display anyway |
| Unit sale price on pre-packaged goods: per gram under 1 kg, per kg above; same for ml and litre; per unit when sold by number (I16 r.6(11)) | "₹X per g / ml / unit" near the price | Price block | Read for packs. Not sure for the web page |
| Imported products: listings need a searchable and sortable country-of-origin filter, from 1 July 2026 (I16 r.6(10-A)) | A country-of-origin filter if the brand sells imported goods | Collection filters | Read in a law-firm consolidated copy. New: verify |
| Garments and hosiery sold loose: maker or brand owner's name and address, consumer care email and phone, size as S/M/L with cm, MRP inclusive of all taxes, and this "shall be displayed on e-commerce website" (I16 r.26(f)) | Size chart in cm; details block | Product page | Read |
| An advertisement that states the price must state the net quantity in the same font size (I16 r.31) | Price claims carry the quantity ("₹499 for 200 g") | Hero and offer banners | Read. Not sure a store banner counts as an advertisement |
| Dark patterns are prohibited for platforms, advertisers and sellers (notified 30 November 2023) (I17) | §4 row 3 | Every page | Summary read, gazette text not read |
| Sector rules: food licence number, cosmetics labelling, hallmarking for jewellery, AYUSH claims; GSTIN display; privacy notice under the data protection law | Show every licence and certificate number the brand has | Product details; footer | **Not read.** Raise as a client question |

## Sources

| id | Title | Publisher | Year | URL | Read at source? |
|---|---|---|---|---|---|
| I1 | How India Shops Online 2026 | Bain & Company with Flipkart | 2026 | https://www.bain.com/insights/how-india-shops-online-2026/ | yes, web page |
| I2 | How India Shops Online 2025 | Bain & Company with Flipkart | 2025 | https://www.bain.com/insights/how-india-shops-online-2025/ | yes, web page |
| I3 | Platform and mobile OS market share, India, October 2026 | StatCounter | 2026 | https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/india and https://gs.statcounter.com/os-market-share/mobile/india | yes |
| I4 | The Performance Inequality Gap, 2026 | Alex Russell, infrequently.org | 2025 | https://infrequently.org/2025/11/performance-inequality-gap-2026/ | yes |
| I5 | Ecommerce RTO statistics India | ClickPost, logistics vendor | 2026 | https://www.clickpost.ai/blog/ecommerce-rto-statistics-india | yes; Meesho figures are quoted from its prospectus, not read there |
| I6 | Cash on delivery statistics India | ClickPost, logistics vendor | 2026 | https://www.clickpost.ai/blog/cash-on-delivery-statistics-india | yes; cited figures not read at their origin |
| I7 | Delivery expectations statistics India | ClickPost, logistics vendor | 2026 | https://www.clickpost.ai/blog/delivery-expectations-statistics-india | yes; BCG, DHL and Blue Dart figures not read at their origin |
| I8 | GoKwik festive data (18 crore orders, 22 Sep to 5 Nov 2025) | CXOtoday, press write-up of GoKwik | 2026 | https://cxotoday.com/media-coverage/gokwik-leverages-its-festive-data-to-rank-revenue-opportunities-for-d2c-brands/ | press write-up only |
| I9 | Shopping on credit almost doubles this Diwali: GoKwik report | Indian Television, press write-up of GoKwik | 2024 | https://indiantelevision.com/news-headline/shopping-on-credit-almost-doubles-this-diwali-for-e-commerce-consumers-gokwik-report/ | press write-up only |
| I10 | E-commerce orders up 24% in the 2025 Diwali season (Unicommerce) | Social Samosa, press write-up of Unicommerce | 2025 | https://www.socialsamosa.com/report/e-commerce-up-24-qcom-120-diwali-10571867 | press write-up only |
| I11 | Cash on delivery: challenges and how to handle them | Razorpay, payments vendor | 2022, updated 2026 | https://razorpay.com/blog/cash-on-delivery/ | yes; several figures on the page carry no source |
| I12 | New tools to help businesses on WhatsApp (India) | Meta Newsroom | 2025 | https://about.fb.com/news/2025/09/bringing-new-tools-to-help-businesses-boost-engagement-customer-support-and-discoverability/ | yes; the Kantar report itself not read |
| I13 | Indian Languages: Defining India's Internet | KPMG in India and Google | 2017 | https://assets.kpmg.com/content/dam/kpmg/in/pdf/2017/04/Indian-languages-Defining-Indias-Internet.pdf | yes, PDF. Old |
| I15 | Consumer Protection (E-Commerce) Rules, 2020, G.S.R. 462(E) | Department of Consumer Affairs, gazette copy hosted by PRS India | 2020 | https://prsindia.org/files/bills_acts/bills_parliament/2021/Consumer%20Protection%20(E-Commerce)%20Rules,%202020.pdf | yes, gazette text. Amendments not checked |
| I16 | Legal Metrology (Packaged Commodities) Rules, 2011, as amended to 13 February 2026 | Consolidated copy hosted by Khaitan & Co | 2026 | https://www.khaitanco.com/sites/default/files/2026-03/Legal%20Metrology%20%28Packaged%20Commodities%29%20Rules%202011.pdf | yes, consolidated text from a law firm, not the official site |
| I17 | CCPA notifies Guidelines for Prevention and Regulation of Dark Patterns, 2023 | SCC Online | 2023 | https://www.scconline.com/blog/post/2023/12/04/ccpa-notifies-guidelines-for-prevention-and-regulation-of-dark-patterns-2023-legal-news/ | summary only; the gazette text not read |

**Not read (no number quoted from these)**

| Source | Why |
|---|---|
| GoKwik and Unicommerce original reports | Only press write-ups were reachable (I8, I9, I10) |
| Shiprocket, Redseer, Inc42 reports | No primary page with figures was reached |
| RBI and NPCI payment statistics | The NPCI statistics page returned no data to the fetcher |
| DHL E-Commerce India country report 2025; YouGov India delivery and returns report 2025 | Timed out; behind a form |
| Shopflo D2C checkout report (via YourStory) | 403 |
| Shopify India, Meta and Google India reports newer than 2017 on shopping behaviour | None found with figures |
| Meesho prospectus | Quoted through ClickPost only |
| FSSAI, cosmetics, hallmarking, AYUSH, GST and data protection rules; BIS standard on online reviews | Not read: nothing in this file may be taken as a statement of those rules |
