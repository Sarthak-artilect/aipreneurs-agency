---
description: Build or improve one page of a site with a build → critique + fact-check + conversion review → fix loop
argument-hint: <slug> <page key from client.json> [instruction]
---

Run the dev loop for one page, by hand, without the workflow engine.

Arguments: $ARGUMENTS. That is the slug, then the page key (as listed in `clients/<slug>/client.json`), then an optional instruction such as "make the hero CTA clearer".

1. Spawn the `dev-builder` agent for the page. Pass the instruction if one was given; it must change only the relevant section.
2. Then spawn `dev-critic`, `dev-fact-checker` and `dev-conversion-reviewer` on the same page, in parallel.
3. If the critic total is below 32/40, any dimension is below 3, the fact check fails, or the CRO score is below 16/20 or any ★ item failed, send the combined HIGH and MED findings (conversion first) back to `dev-builder` for one fix round. Then re-run all three reviewers. Stop after 2 fix rounds at most.
4. Commit the result with a message naming the page, the final critic score, the CRO score and the fact-check verdict. Push.
5. Report the scores per round, the remaining issues, and the screenshot paths in `clients/<slug>/audit/preview-shots/`.
