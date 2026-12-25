# Storyboard: Show Your Work (draft, 2026-11-05)

> One row per scene, phone (390 × 844) designed first. "Screens" = phone viewport heights of scroll. Character poses: `CHARACTER.md` §6. Tokens and copy rules: `DESIGN-DIRECTION.md`. Placeholders stay visible as `[… — needs client input]`.
> Grammar of every scene: **sketch → ink → colour → alive**.

## Home (`/`): about 13 phone screens

| # | Scene (chapter · tint) | Visitor sees (1440) | Scroll action | Character pose | Phone version (390) | Transition to next |
|---|---|---|---|---|---|---|
| 1 | **Arrive** · 00 THINK · volt `#FFF01F` | Graph-paper volt. "Rohit Khatri" in a hairline pencil cut on 2 lines at left; the credential line in ink beneath; a pencil-sketched full-figure Rohit at centre-right with construction circles; four wireframe X-boxes in an arc; Caveat margin notes. Speech bubble "1 of 3 · Scroll to finish the drawing." | None yet. Idle: pencil guides shimmer once (0.8 s) | Sketch state: standing 3/4, eyes closed | Name at top (17 vw, 2 lines), credentials, sketch in the bottom 55 %, X-boxes hidden below the fold. H1 painted at first frame (LCP) | Scroll starts the pin |
| 2 | **Ink** · 00 THINK | Ink wipes the name left → right (clip over the pencil cut); the ink line traces his outline from the hair wave down | Scrub 0 → 45 % of the pin | Being inked; eyes still closed | Same; the pin is 1.6 screens in total | Continuous |
| 3 | **Colour + alive** · 00 THINK | Flat colour floods him from the left; pencil guides erase; the glasses glint; he blinks, opens his eyes, looks at you and pushes his glasses up | Scrub 45 → 75 % | Alive: closed smile, glasses push-up | Same beats; a margin note "done." in Caveat | Continuous |
| 4 | **Worlds fill in** · 00 THINK | The four X-boxes ink in turn and flood with their world tints: School (mint), Agency (blush), Content (volt-on-ink), Dharma (mist). Each gets a name, one line and one action | Scrub 75 → 100 %; then unpin | Turns toward the doors; pointing hand | 2×2 doors fill the second screen; the host docks bottom-right (bust) | `--bg` scrubs volt → paper as BUILD's first card enters |
| 5 | **The Stamp** · 01 BUILD · paper `#FAFAF5` | A drafting table runs across the page; 4 pencil cards (3 ventures [needs client input] + "Senior Product Manager at Microsoft" ✅). Each one inks as it reaches centre, then a red SHIPPED stamp lands | Pinned 2 screens; one card per ~0.5 screen | Walks along the table; stamps with the right hand; focused brows | Vertical stack; each card plays its scene at ≥ 50 % in view (`playInView`); the host steps to centre for each stamp | The last stamp leaves an ink ring; `--bg` → sky |
| 6 | **The Hype Filter** · 02 LEARN · sky `#CFE4FF` | Turning-point paragraph centred [needs Rohit's OK]. Around it float the banned words (game-changer, revolutionary, supercharge, level up, "the secret to"); an ink strike draws through each. Then the closing line in display ink: "No hype. No income promises. No fake testimonials. No fake scarcity." | Scrub 2 screens; strikes are tied to progress | Arms folded → hand on chin; left brow rises on each strike | The words form a single column above the paragraph, the strikes are full width, the brow beat stays | The struck words fall away; `--bg` → soft volt |
| 7 | **Worlds today** · 03 SHARE · soft volt `#FFF8B8` (each band takes its world tint) | Four wide bands alternating left/right: what it is, who it is for, one action, its status. The host holds each world's prop | Each band inks in from the left as it enters; the tint shifts per band | Holds book / wrench / mic / lamp; open smile | Full-width bands; the host as a bust beside each band title; no pin | "All four worlds →" link; flows on |
| 8 | **Creator** · 03 SHARE | Reel slots ×6 [needs client input] in a rail; links to Instagram / YouTube / newsletter (no numbers) | Desktop rail with arrows; cards tilt 2° at centre | Mic prop, talk-a mouth | Native snap rail, 1.2 cards visible, dot progress | `--bg` → mint |
| 9 | **Workshop teaser** · 04 OPEN · mint `#C6F2D6` | A mini pegboard with 3 tools (open syllabus ✅, quiz ✅, Claude Code setup [link needed]). Each lifts off its painted outline. "Most AI knowledge is free." (credited to the school's manifesto) | Each tool lifts as it enters (small) | Reaches up and takes a tool down | Snap rail of 3; each tool lifts as it snaps in | "Open the workshop →"; `--bg` → mist |
| 10 | **Un-inking** · 05 BEYOND · mist `#E4E0F5` | One centred line [The Dharma Code + personal detail — needs client input]. Colour slowly drains back to pencil around him; the page goes quiet | Scrub 1.5 screens at 1.5× slower per beat | Cross-legged, eyes closed, slow breathe | Same; the host above the line; the slow pacing kept | Pencil lines dissolve; the proof row inks in |
| 11 | **Proof** · paper | Four quiet text items: TEDx speaker · UNESCO awardee · Senior PM at Microsoft · three-time founder (✅), with "→ watch" slots [needs details] | Fade-up | Docked (bust), neutral | 2×2 | `--bg` → volt |
| 12 | **Repeat** · 06 REPEAT · volt | Graph paper returns. The host holds a pencil out toward four intent buttons: Learn · Build · Collaborate · Talk. Newsletter link. "Start over ↺" | Short pin (0.8 screen): the pencil offer, then the buttons ink in | Standing, warm smile, pencil offered | 4 full-width buttons in the thumb zone; the host above them | Footer; "Start over" scrolls to the top and replays a 1 s Inking |

## Worlds (`/collections/worlds/`): about 6 phone screens

| # | Scene | Visitor sees (1440) | Scroll action | Character pose | Phone version (390) | Transition |
|---|---|---|---|---|---|---|
| 1 | **Lobby** · paper | H1 "Four worlds. One builder." and intent chips; a building cross-section with a lift floor indicator 1–4 | — | In the lift car, doors open, hand on the rail | Title, chips in a snap row; the lift car fills the lower half | Scroll closes the doors |
| 2 | **Floor 1: School** · mint | Doors open (clip-path) on the School room: ✅ live mentor-led cohorts, AI Foundations ₹1,999, 14-day refund, no hype. "Go to the school →" | Pinned beat 0.9 screen: car descends, doors open | Smiles as the doors open | 1 screen per floor; the car stays centred and the floors slide past; the world card sits under the doors | Doors close, the car descends |
| 3 | **Floor 2: Agency** · blush | [Agency name, services, 2–3 results — needs client input] | Same | Holds the wrench | Same | Same |
| 4 | **Floor 3: Content** · volt | rohitkhatri.ai content and experiments [channels — needs input] | Same | Mic, talk mouth | Same | Same |
| 5 | **Floor 4: Dharma Code** · mist | [needs input]; the room is quieter (slower doors) | Slower beat | Calm, eyes half closed | Same | Exit to the index |
| 6 | **Index + chooser** · paper | "Everything I have built" list (✅ only; 📄 as `[confirm]`), "Which world is for you", fast-travel doors | Fade-up | Bust in the footer | Card list, accordion, stacked doors | View Transition "doors close" on outbound links |

## Open Workshop (`/products/open-workshop/`): about 5 phone screens

| # | Scene | Visitor sees (1440) | Scroll action | Character pose | Phone version (390) | Transition |
|---|---|---|---|---|---|---|
| 1 | **Workbench** · mint | H1 "Open Workshop." The manifesto line credited to the school; the host at a full pegboard; type tags with real counts | — | Reaching up to the board | Title, then the host, then type chips in a snap row | Scroll begins the lifts |
| 2 | **The Shadow Board** · mint | A 4-column pegboard; each tool lifts off its painted outline as it reaches centre and flips into a card (title, type, one line). Verified tools first: open syllabus, quiz, facts page; then the Claude Code / AI video / coding-template slots [links needed] | Per-row scrub (desktop); hover lifts 6 px | Takes a tool down, then sits on the bench | 2-column board; each tool lifts and flips when ≥ 50 % in view; tap opens it | — |
| 3 | **Tool sheet** | A side sheet opens in place (`#tool/<slug>`): what it is, what you need, the link (disabled until confirmed), licence | Click or tap | Holds the chosen tool | Bottom sheet at 88 %; swipe down to close; back button closes | Closing leaves the outline with a "taken" tick |
| 4 | **How I use these** · paper | First-person notes per tool [needs Rohit's words], with honest limits | Fade-up | Bust, talk mouth | Stacked | — |
| 5 | **Ask + footer** · volt | "Ask for a tool" [contact needed]; newsletter link, no numbers | — | Pencil offered | Full-width buttons | Footer |

## Reduced-motion frame per scene

Every scene renders its final frame: the inked, coloured Rohit in the key pose; doors and cards already filled; strikes already drawn; the lift shown as four stacked open rooms; tools already on their cards. The tints swap per section without a tween. Nothing is left in pencil except the visible placeholders.
