```gpt-brief-meta
{
  "schema": "gpt-brief/1",
  "brief_id": "brief-today-workload-compression-20261223",
  "project_id": "aipreneurs-agency",
  "consult_id": "cons-20261223T123622Z-3ce0a0"
}
```

## Discussion summary

The opening white hero is deliberately calm and premium. The first scroll into Version C should create a contrasting moment that immediately earns attention.

The current 1.7-second sequential entrance animates interface elements rather than communicating a business problem. The replacement should make visitors understand the growing workload before they finish reading the headline.

**Creative direction: The Workload Bottleneck.** A sudden, controlled rush of orders arrives at the manual-processing chevron gate. The leading parcel stops, subsequent parcels accumulate behind it, and the growing queue visually demonstrates the pressure on the business. Growth is happening. Operations cannot keep up.

## Recommendations

1. **Use one meaningful physical movement.** Replace the sequential interface reveal with a rapid parcel arrival and queue compression. The headline, typography, gate and environment should already be visible. Only the workload moves.

2. **Implement the following motion timeline:**

   | Time | Movement | Easing |
   |---|---|---|
   | 0–100 ms | Complete Today composition is immediately readable | None |
   | 100–450 ms | Existing parcels move rapidly towards the manual-processing gate | `power2.out` |
   | 450–700 ms | Leading parcel stops; following parcels close their gaps into a queue | `power3.out` |
   | 700–900 ms | Queue settles into its normal operating state | `power2.out` |
   | After 900 ms | Existing parcel simulation and scroll-driven camera continue naturally | Existing easing |

3. **Keep the environment stationary.** No headline entrance, camera shake, gate bounce, background zoom, flashing indicators or staggered interface reveals. The contrast between fast-moving parcels and the stationary gate is the visual story.

4. **Preserve the mobile-first composition.** On a 390 px viewport, shorten parcel travel distance while maintaining comparable perceived speed. Keep the bottleneck, waiting clock and queued parcels visible together.

5. **Maintain a premium visual language.** Use precise movement, controlled deceleration and clean spacing. Avoid exaggerated collisions, cartoon physics, artificial motion blur and additional decorative effects.

## Owner-approved decisions

- Section 1 remains unchanged.
- Version C remains the selected transformation experience.
- Existing Today, Build, Automate, Converse and Ahead beats are retained.
- White → black → green progression is retained.
- Existing sticky stage and scroll duration are retained.
- The current sequential entrance is rejected.
- Only one polished replacement direction is required.

The Workload Bottleneck motion is a new recommendation, pending owner review.

## Implementation tasks

1. **Replace the arrival sequence.** Inspect the existing Today animation and remove its sequential tag, line, gate and headline entrance without affecting subsequent beats.

2. **Reuse the existing canvas parcel system.** Implement the arrival as a temporary motion offset from the canonical parcel positions. Reduce that offset smoothly to zero, maintain minimum parcel separation and avoid introducing a second simulation loop.

3. **Synchronize with scroll progress.**
   - Trigger the arrival once when the stage reaches its existing entry threshold near progress `.07`.
   - Do not lock scrolling or extend the pin duration.
   - If the visitor scrolls rapidly toward `.21`, progressively resolve the arrival into the normal scroll-driven state.
   - Hand over without resetting parcel positions, camera coordinates or animation clocks.
   - Prevent repeated triggering from minor scroll reversals.

4. **Implement responsive and reduced-motion behavior.** On mobile, reduce travel distance rather than adding animation duration. For reduced motion, display the completed queue as a static composition with fully readable text.

5. **Validate performance.** Reuse canvas, GSAP and Lenis. Keep one rendering loop, avoid per-frame DOM measurements, cache static drawing operations and cap canvas pixel density where necessary.

6. **Prepare one review implementation.** Preserve a recoverable baseline and capture desktop and mobile recordings, including slow scrolling, fast scrolling and scroll reversal.

## Acceptance criteria

| Metric | Target |
|---|---|
| First meaningful movement | Within 100 ms of entry |
| Complete arrival duration | Approximately 900 ms |
| Headline readability | Immediate and uninterrupted |
| Desktop frame rate | Target 60 FPS |
| Mobile frame rate | Target 60 FPS; no sustained drops below 30 FPS |
| 95th-percentile frame interval | Target ≤20 ms on representative devices |
| Animation-related long tasks | None exceeding 50 ms during arrival |
| Additional dependencies | Zero |
| Additional animation loops | Zero |
| Additional scroll distance | Zero |
| Camera handover | No visible snapping or resetting |
| Reduced motion | Static, fully understandable scene |

Measure actual frame intervals, dropped frames, scripting time and rendering time using browser performance recordings. Compare against the existing implementation.

## Assumptions

- **Assumption:** The existing parcel renderer supports independent position offsets and queue spacing.
- **Assumption:** A workload accumulating behind a stationary gate is sufficient to communicate the manual-processing bottleneck without additional copy.
- **Assumption:** The existing stage entry threshold can trigger the arrival without changing Lenis or GSAP configuration.
- **Assumption:** The proposed timing and performance targets can be achieved using the current rendering architecture.

## Risks and open questions

- Excessive parcel speed or compression could make the experience look like a game rather than a premium agency website.
- Fast scrolling must not cause the arrival animation to compete with the Build transition.
- Returning from an inactive browser tab must not produce accumulated movement or sudden acceleration.
- Actual mobile performance requires validation on representative physical devices, not only viewport emulation.
- This recommendation is based on Claude's consultation export; the current source code and rendered animation have not been independently inspected.

**The principle: animate the business problem, not the interface.**
