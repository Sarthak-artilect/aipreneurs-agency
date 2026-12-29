# SD-002 result: Story Time, the Sarthak Dhama journey (animatic + player, film not yet made)

| | |
|---|---|
| Job | `collaboration/jobs/SD-002.md` (Drive file id 1NrhgRSoWqRlX6aEtWjQ2Gn88dyTjLLZ1, Drive version 2026-12-29T06:45:44Z) |
| Run | 2026-12-29, Claude Code, on the owner's command, in parallel with SD-001 (no shared files edited) |
| Status | **PARTIAL**: the script, character spec, storyboard, shot prompts, a free local animatic and the working Story Time player are delivered; **the animated film itself waits on the owner's approval** of the script, the character design, the style and the credit estimate |
| Reviewers | Sarthak (script, likeness, budget); Rohit for anything that shows rohitkhatri.ai or himself |
| Deployed / sent / spent | **Nothing.** 0 credits, no ElevenLabs, no HeyGen, no Magnific, no outreach, no deploy, no commit |

## What was delivered (all under `sarthak-dhama-site/clients/sarthak-dhama/`)
| Piece | Path | Note |
|---|---|---|
| Final VO script, timing targets, a fact source per paragraph, what changed vs the draft | `story/SCRIPT.md` | 324 words, third-person open, first-person close; scratch read 120.8 s of voice |
| Transcript, captions | `story/TRANSCRIPT.md`, `story/story.vtt` (= `preview/public/media/story/story.vtt`, 34 cues) | |
| Character model-sheet spec and the exact prompts for it | `story/CHARACTER.md` | provisional design inspired by the owner's photo, never a likeness claim; 3 ages, palette, lighting, wardrobe |
| Storyboard (21 shots) and per-shot prompts | `story/STORYBOARD.md`, `story/shot-prompts.json`, `story/timeline.json` | 11 generated shots, 10 code/real shots |
| What the Ramayana reel and the production tools give us | `story/REFERENCES.md` | models, costs, consistency method, QA gates, with paths |
| Credit estimate | `story/ESTIMATE.md` | **≈ 4,580 credits** (2K stills) or ≈ 6,830 (4K stills); floor ≈ 3,000; ElevenLabs one take (credits unknown); no HeyGen |
| Animatic (free, local) | `preview/public/media/story/story-animatic.mp4` (123.2 s, 2.68 MB, 1280×720 h264/aac, faststart) + `story-poster.jpg` (100 KB) + `animatic-sheet.jpg`; review copy with burned captions `story/story-animatic-burned-captions.mp4` | storyboard cards: real room art, store capture, site illustrations and logos where permitted; labelled grey boxes for the 11 shots to generate; **scratch VO = macOS "Rishi", watermarked on every frame** |
| Story Time player module | `preview/src/story.js`, `preview/src/story.css` (**new files only**) | `buildStory({ onClose, onMedia })` → `{ open, close, isOpen }`; dialog, custom controls, captions, transcript, Esc + focus return + trap, lazy media, reduced motion, 390/320 safe |
| Asset manifest and rights | `story/MANIFEST.md` | |
| QA | `story/QA.md`, screenshots `story/qa/*.png`, test harness + results `story/qa/module-test/` | 33 checks PASS, 0 FAIL, 0 console errors at 1440 / 390 / 320 |

## Style chosen
**Cinematic cel-anime**, the reel's clip 12 look: the one character-heavy style whose image→video the reel marked PASS with faces and limbs clean, and the same visual language as the painted room the film opens from. Code motion graphics (0 credits) carry the non-character beats, as the reel did. Why not the others: `story/REFERENCES.md`.

## For SD-001 (integration)
`import { buildStory } from './story.js'` in `main.js`; `const story = buildStory({ onMedia: (on) => on ? pauseJazz() : resumeJazzIfItWasOn(), onClose: () => home() })`; the mug hotspot calls `story.open()`. The module stops Esc from reaching the room's listener while it is open, moves focus in and back, and loads nothing until `open()`. CSS is loaded by the module itself (dynamic import under Vite). Nothing in `index.html`, `styles.css`, `room.js`, `scene.js` or `data.js` was touched.

## Review decisions for the owner
| Decision | Options |
|---|---|
| Script wording (`story/SCRIPT.md`) | approve / mark lines to change |
| Character design (`story/CHARACTER.md`) | approve the stylised design / closer to the photo / change wardrobe |
| Style | cel-anime (recommended) / another reel style |
| Credits | ≈ 4,580 (recommended) / ≈ 3,000 floor / ≈ 6,830 with 4K stills / not now |
| Likeness and third parties | Rohit as silhouette (default) or an approved design; Green Soul and Artilect marks on screen, yes / no; real rohitkhatri.ai visuals only after Rohit's OK |
| Final voice | a stock/studio ElevenLabs voice / Sarthak records himself / keep the animatic until then |
| Hinglish | none (as delivered) / one or two natural touches |

## Blockers
1. No character reference exists: the owner's photo is the only authorized reference; the SD-001 room has no person (the V1 painting's seated figure is rear-view only). The design is provisional until approved.
2. Paid generation is not authorized: the film needs ≈ 4,580 Magnific credits plus an ElevenLabs take; stopped at the estimate.
3. rohitkhatri.ai visuals and Rohit's presence on screen need Rohit's OK; the SD-001 page capture with his face was not used.
4. Statuses spoken or shown as LIVE for Artilect's site, the content production and the Green Soul agents rest on the owner's 29 Dec word to SD-001; the intake `projects.ts` still says otherwise and should be updated by SD-001 so the site and the film agree.
5. The VTT timing follows the scratch read; it must be re-timed from the real VO's word alignment.

## Next decision (owner)
Approve or edit the script, the character spec and the budget; then the film is generated (stills → owner picks → clips → edit), the VO is recorded, the animatic is replaced in `preview/public/media/story/` and SD-001's mug opens the real film. Not run again until then.
