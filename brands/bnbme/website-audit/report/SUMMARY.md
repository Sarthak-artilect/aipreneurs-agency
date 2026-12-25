# bnbme: audit summary

Scope: the live home, `/stays/dubai` and the Palm Jumeirah 1BR page (`client.json`), 2026-11-28. Stand-in category `gifting-home-decor`, mid-catalogue gates, read for holiday-home stays. Detail: `home.md`, `collection.md`, `product.md`, `design/CRO-SPEC.md`.

## For the founder (plain English)
1. The live site is fast (Lighthouse 96 to 98 on a phone) and looks premium. Keep that.
2. Its proof is real: "4.8 from 1,270 guest reviews", DTCM licensed, a person on WhatsApp at any hour.
3. On a phone, the home page's first screen asks for place, dates and bedrooms. That works.
4. The home page then goes 7 screens with nothing a guest can book.
5. On the Palm Jumeirah page the price is 3.4 screens down. On a first visit the cookie banner also sits on top of the Reserve bar.
6. The collection shows prices for "the next three nights", not the guest's dates, and no dates field.
7. The site says three different things about what the price includes. This needs the owner's answer before any price line is written.
8. Cancellation (free until five days before check-in) is clear but sits almost 7 screens down.
9. 51 of 109 homes show no price, including five well-reviewed Dubai homes.
10. London is promised in the headline area, title and meta, and has no homes.

## Top 10 fixes (impact · effort)
| # | Fix | Impact | Effort | Report ID |
|---|---|---|---|---|
| 1 | Price for the dates, dates and guests, Reserve inside the first 844 px | Very high | Medium | P-2 |
| 2 | Consent as a slim bar that never covers the Reserve bar | Very high | Low | P-1, H-4 |
| 3 | Dates and guests bar on the collection that reprices every card | Very high | Medium | C-1 |
| 4 | Settle the fee wording, then one line under the price | High | Low (owner answer first) | P-3 |
| 5 | Cancellation line and "25% now" under Reserve | High | Low | P-4, P-5 |
| 6 | Priced Dubai rails by area between the home page's proof blocks | High | Medium | H-1 |
| 7 | 6 or more homes in 3 screens on the collection (denser cards) | High | Medium | C-2 |
| 8 | H1 that names holiday homes and Dubai; London off until it has homes | High | Low | H-2 |
| 9 | Handle unpriced homes: label, WhatsApp action, place below priced ones | Medium | Low | C-3, H-5 |
| 10 | Bedrooms and price filters with counts (after the Filter sheet is read) | Medium | Medium | C-4 |

## What to keep (the redesign must not be worse on any of these)
| Keep | Number or fact | Source |
|---|---|---|
| Search form in the first screen of home | Search button at 578 px; headline readable in 946 ms | `audit/sell-probe/product-live-overlay.json`, `audit/sell-probe/home-live.json` |
| First priced home on home | 1.5 screens (limit 1.7); price line at 1,424 px | `audit/sell-probe/home-live.json`, `audit/cro-probe/home-live.json` |
| Homes in the first 3 screens on home | 6 (limit 6); 4th at 1.5 (limit 3) | `audit/sell-probe/home-live.json` |
| First card on the collection | 0.6 screens (limit 0.8); price at 732 px | `audit/sell-probe/collection-live.json`, `audit/cro-probe/collection-live.json` |
| No scroll pinning, pictures painted on arrival | 0 pinned screens, 0 late or never on all three pages | `audit/sell-probe/*-live.json` |
| Headline readable | 946 / 675 / 923 ms (limit 1,500) | `audit/sell-probe/*-live.json` |
| Speed | Lighthouse mobile 98 / 97 / 96; CLS 0 | `audit/lighthouse/live-summary.md` |
| Product-page proof beside the title | "4.71 · 69 reviews" at est. 245 px; verbatim reviews with host replies | `source/content/properties__1-bedroom-apartment-palm-jumeirah-dubai-c6fbb.md` |
| Self check-in card in the first screen of the product page | est. 690 px | `audit/sell-probe/product-live-first-screen-no-cookie.png` |
| Trust strip content | "4.8 from 1,270 guest reviews", "DTCM licensed, every home registered", "A person on WhatsApp, any hour", "Best price booked direct, no platform fee" | `source/content/home.md` |
| Voice | "Hoteliers, not landlords", "A person, in minutes" | `source/content/home.md` |
| Two rates and the 25% rule, quoted verbatim | Refundable and non-refundable | `source/content/cancellation-policy.md` |
| No account needed; manage booking by reference | | `source/content/faq.md`, `source/content/booking.md` |
| Area pages (14) and breadcrumbs, JSON-LD (VacationRental) | | `source/pages.json` |

The new store fails none of the gates the live site passes: home first home, 6 homes in 3 screens, 4th by screen 3, headline time, no pinning, pictures; collection first card.

## Benchmark
Not measured here. The three-site benchmark (at least two Dubai operators and one global brand) belongs to `revamp-researcher`: `research/holiday-homes-references.md`, with the sell-probe runs in `research/sell-benchmarks/`. No competitor number is quoted in this audit.

## The conversion baseline
| Page | CRO /20 | ★ failed | Missing · partial | Number a founder will feel |
|---|---|---|---|---|
| Home | 12 | 1, 9, 11, 19 | 4 · 13 of 21 | 7 screens with nothing to book (screens 2.5 to 9.5) |
| Collection | 12 | 1, 5, 19 | 5 · 11 of 19 | 5 homes in 3 screens (gate 6); no dates field |
| Product | 11.5 | 1, 19 | 4 · 14 of 29 | Price 3.4 screens down (2,847 px); Reserve covered by the banner on a first visit |

All three are below the ship bar of 17 / 20 with every ★ item met, which is the room for the redesign. Item 19 (booking flow measured) scores 0.5 everywhere because no `data-track` hooks were found and the booking step was not opened.
