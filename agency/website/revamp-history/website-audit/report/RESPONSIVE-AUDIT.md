# Responsive audit, 2026-10-31

Tested in Chrome's phone mode at 320x568, 360x740, 375x667, 390x664, 390x844, 430x932, 768x1024, 1024x768 and 844x390 (phone sideways). Safari's engine could not be downloaded, so iPhone Safari itself is not tested.

| # | Severity | Where | Size | Problem | Fix |
|---|---|---|---|---|---|
| 1 | High | Audit screen | Phones under 700 px tall | Button covered "Your workflows" and hid the action plan line | Tighter type, more space above the button |
| 2 | High | Work panels | Phone sideways | Panels capped at 251 px, content cut off | No height cap or stacking on short screens |
| 3 | High | Five ways | Phone sideways | Service text cut off | One full screen per service |
| 4 | High | Film | Tall phones | Sides of the film cropped, bottle cut | Whole frame shown |
| 5 | Medium | Film | Phones | "Made with AI" never fully readable | Words hold before they split |
| 6 | Medium | Film | Tablets, sideways | "with AI" started off screen | Smaller starting gap |
| 7 | Medium | Hero | Phones | Headline on bright towers | Stronger dark gradient |
| 8 | Medium | Audit screen | Tablets | Ember label on ember logo | Label is black |
| 9 | Medium | Audit screen | Phone sideways | Label collided with Ahead tag | Tag steps aside |
| 10 | Medium | Work panels | Tablets | Diagrams squeezed | Copy above the window |
| 11 | Medium | Stakewise | Phones | Screen too small to read | Shown larger, side rail cropped |
| 12 | Medium | All links | Touch screens | Under 44 px tall | 44 px minimum |
| 13 | Low | Rohit | 390 px and up | Name close to the edge | Slightly smaller |
| 14 | Low | Support panel | All | 12 px labels | 14 px |
| 15 | Low | Hero | Phone sideways | Small line next to the headline | Hidden on that view |
| 16 | Low | Film | Phones | Play covered by the Book bar | Moved up (done earlier) |

No horizontal scroll, page errors or layout jumps at any size.

# Responsive audit, 2026-11-14 (home page with the new hero)

Built site, real Chrome. Phones 320x568, 360x640, 360x740, 375x667, 390x664, 390x844, 414x896, 430x932; laptops 1280x620, 1280x720, 1366x768, 1440x760, 1440x900, 1470x840, 1536x730, 1728x1000, 1920x1080. Whole page walked in steps of 0.8 screens after the opening (`audit/tools/responsive-site.mjs`); every text that is on top at that moment is measured. The hero alone also passes 20 sizes in `design/hero-tests/tools/layout-d.mjs`.

| Check | Result |
|---|---|
| Sideways scroll | none at any size |
| Page errors | none |
| Text under 14 px | none |
| Phone tap targets under 44 px | none |
| Text off the screen edge | only the "Made with AI" words, which split off screen by design |
| Text on text | none that is real: hits were the process section's large stage numbers (decorative, behind the cards) and content passing under the fixed header bars while scrolling |

| # | Severity | Where | Size | Problem | Fix |
|---|---|---|---|---|---|
| 1 | High | After the film | All | A near-white screen between the film and "Today" (the story was built to follow the old hero's white frame) | The sunset starts more than half up, over night instead of white |
| 2 | Low | Site header | Phones, on scroll up | The logo and Menu sit over section text, the header has no backdrop | Not changed (existing design); a backdrop is a one-line change if wanted |

Not checked: a real phone, real Safari, tablets.

