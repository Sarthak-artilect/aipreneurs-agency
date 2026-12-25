# Design direction v3: Product first

> Status: approved by the owner 2026-11-30 (night) as the private review version for him and Rohit; built the same night; replaces v2 "Above the line, read beneath" (kept as `DESIGN-DIRECTION-v2.md`). Sell plan unchanged (`SELL-PLAN.json`).

## Why v3
The owner's review of v2.1: "looks like a wireframe", a 2.5× cover was a sliver, "usual views" and the messaging were unclear. Cause: the page showed a chart *about* Reels instead of the product that finds them. Sandcastles, Virlo and the owner's own V10.6 / V11 drafts all show the app.

## Concept
**The page is the product.** The hero's demo is the Viralfind window (Explore: search, niche filters, a feed of real Reel cards) beside the phone (Reel intelligence for the picked Reel). Every later section is a product surface or a plain promise. Nothing is drawn as a chart, a grid or a dashed instrument.

## Tone: the owner's drafts (V10.6, V11), light
| Token | Value | From |
|---|---|---|
| Type | Inter 400 to 800, self-hosted latin subset | drafts |
| Ink / muted / line | #10151d / #596577 / #dfe5f0 | V11 `:root` |
| Blue / tint / pale | #315eea / #eaf0ff / #f3f6fc | V11 |
| Navy band | #101b36 (cards inside stay white) | V11 `--dark`, V10.6 hero |
| Radii | 12 to 20 px; window 20, phone 36 | drafts |
| Shadows | soft blue (`#263e79` at 16 to 28 %) | V11 |
| Labels | Inter 12 px 700 upper case, blue eyebrows with a dot | drafts |
| The multiple | a blue badge `7.2×`, never a bar height or a crop | owner's complaint |

Headline kept word for word: **Go viral. Grow faster.** ("Grow faster." in blue, as V11). Sub-line in plain words: see which Reels are blowing up in your niche, understand why they work, make your own version. One definition, once, inside the product: *Outlier = this Reel's views ÷ what the creator normally gets.* "Usual views" is gone from the page; the word is "normally".

## Sections (sell plan order, sizes unchanged)
1. **Header**: white bar, hairline, lockup, three links, Get started.
2. **Hero + demo**: copy block; the window (01 · Discover) and the phone (02 · Understand). Desktop: side by side, window 1fr + phone 300 px. Phone: the window is a plain app card with a sideways feed; the intelligence is a card under it with the cover as a thumbnail. Tap a niche: the feed changes (fade, 120 + 260 ms). Tap a card: the phone reads it. Tabs: Hook / Structure / Adapt. "Make your version" opens the sign-up with the Reel's name.
3. **Why outliers** (`baseline`): a sort list, the product's own control: Outlier / Views. Plays once on entry (views, then outlier) with a FLIP.
4. **How it works**: three product screens in a zigzag (a feed slice, the intelligence card, the "Your version" brief). On phones the steps are swipe screens with dots.
5. **MCP**: navy band, white chat card, his ask and reply word for word.
6. **Promise**: the three doubts as white cards; from 900 px the "Same hook" pair beside them.
7. **Founder**: navy band, lessons open in place, white card with his own cover and one playbook line.
8. **Pricing**: the drafts' two cards, INR / USD switch, check lists, a three-item status row.
9. **FAQ, closing (navy), footer (white)**.

## Motion (calm, product-like; phone parity)
Feed cards arrive staggered (70 ms); niche and Reel changes crossfade; the phone's bars fill once; tabs fade in; steps, the chat card, the founder card and the plan cards rise 14 to 18 px once in view; prices roll on the switch; the sort list FLIPs. Nothing moves at rest. Reduced motion: no animation.

## Rules kept
Covers whole and credited by handle; "Captured 30 Nov 2026" once, in the footer; creators not affiliated; no GST figures; placeholders stay visible; no Sandcastles.

## v4 (2026-11-30, night): the owner's section feedback
- **The demo is the app.** Seven screens from data (`preview/src/sections/hero/screens.js`): Explore, Inspiration, Watchlist, Swipe Files, Reel Intelligence, Creator Intelligence, Plan your week. Desktop: sidebar + screen in the window, the phone beside it shows Reel Intelligence for the picked Reel. Phones: one phone-app frame, the screens as a scrolling tab row (proposed for his "find a better mobile layout"). Tap a card: the cover flies into the intelligence screen, the multiple counts up.
- **New data:** `source/creators.json` (14 creators: followers, normal views, recent-Reel strip, titled Reels), `source/insights.json` (hook options, hook/story/CTA scores, recreate formats, creator strategies, content weeks), likes/comments/transcript/caption on each Reel in `samples.json`, `source/appmarks.json` (ChatGPT and Claude marks from his V11 draft).
- **New section after the hero:** Features, eight cards with real mini visuals (swipe rail on phones, 4 × 2 grid from 1100 px).
- **Why outliers:** three definitions (views, outlier, engagement) and a three-way sort.
- **Workflow:** four steps as tabs with one changing screen (auto-advances until touched) on desktop, a swipe rail on phones; the old way and the new way side by side, no strike-throughs.
- **Top 1%:** replaces the pattern section: a ranked dashboard (desktop frame + phone frame) and three plain points. The three doubts are FAQ items.
- **MCP:** the marks, a typed conversation (his ask, three real outliers with hook options, his reply).
- **Founder:** portrait and background from his own site. **Pricing:** Monthly / Yearly. **Footer:** facts as bullets. No "captured" label anywhere (private review version).

## v5 (2026-12-01): the owner's V13.5.1 look on v4's data
Rohit rejected v4 on six points (design/OWNER-REVIEW-2026-12-01.md). Sarthak chose to correct v4 first, then run a full `/revamp` on the corrected version. v5 keeps every v4 section, the real data and the seven-screen demo, and adopts his draft's system:
- **Aesthetics:** radial glow and ring arcs behind the hero; the product in a gradient frame (`#17284f → #0b1428`, 1 px `#304579` hairline, 65 px blue shadow); bands white / pale / navy gradient with glow and arcs; the founder's playbook as a navy gradient card.
- **Navigation bar:** a floating white card inside the page width (blur, hairline, shadow once scrolled past 24 px): lockup, five links (How it works, Product, Integrations, Learn, Pricing), one solid pill. Phones: lockup, the pill, a boxed menu button. The phone bar is gone; the header carries the action on every stop.
- **Scroll:** nothing scrolls inside the page. The phone-app frame stands at its content's height; the feed is a three-across grid; the features are a grid (four cards, then "Show all 8" on phones); the four workflow steps are numbered tabs with one changing screen on every size; no rails, no dots. Reveals stay (rise 14 to 18 px once); the demo's fly-in and count-up stay.
- **Messaging:** his outcome lines: "Don't follow the feed. Stand out in it." / "Better ideas. Stronger videos." / "Invest in your creative advantage." / "Frequently asked questions." / "Your next viral video starts here."; his hero sub-line; "Get early access →" everywhere; "Register interest →" on the plans. The mechanism (views, outlier, engagement) lives inside the outlier band's definitions and the product shots.
- **Components:** his layering (pale panel → white card → chip), pill buttons (solid blue, white with `#d9e1ef`), numbered step circles, the "flagship advantage" line computed from the config (2.4× credits, 3.3× creators), the integration line under the product (the marks, "See integration →"), the MCP connector graphic (Viralfind — MCP — ChatGPT, Claude) over the chat card, a hairline FAQ, a call-to-action band after the workflow.
- **Typography:** H1 `clamp(46px, 7.5vw, 108px)` weight 730 tracking −.055em; H2 `clamp(36px, 4.1vw, 60px)` weight 700 tracking −.055em; H3 25 px; lead 20 px; eyebrows 12 px at .09em; UI weights 550 / 650. Page width 1232 px like his `.wrap`.
Measured: desktop 10.2 screens, phone 14.2 (the rails were the phone's shortcut; one flow is longer and is the owner's ask). Gated 2026-12-01 02:40: critic 33/40 (pass 4), CRO 17.5/20, facts PASS, motion-parity PASS, suite all passed, Lighthouse phone 98.
