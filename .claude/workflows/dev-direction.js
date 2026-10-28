export const meta = {
  name: 'dev-direction',
  description: 'Plan conversion, research the category, then draft the design direction, motion plan and copy for owner approval',
  whenToUse: 'After the brief is complete and the site is scaffolded (stages 1-2). args = { slug (required), instruction?: string }. Stops before any build; the owner approves direction + copy, then run dev-loop.',
  phases: [
    { title: 'Strategy + Research', detail: 'dev-conversion-strategist and dev-researcher in parallel' },
    { title: 'Direction', detail: 'dev-art-director: 3 concepts, pick one, tokens, page section plans with funnel jobs' },
    { title: 'Motion', detail: 'dev-motion-director: signature moments, tools, budget, reduced-motion, CTA safety' },
    { title: 'Copy', detail: 'dev-copywriter: every word, claims register, hero options' },
  ],
}

const slug = args && args.slug
if (!slug) throw new Error('args.slug is required')
const instruction = (args && args.instruction) || ''
const owner = instruction ? ` Owner instruction: ${instruction}` : ''

phase('Strategy + Research')
const [strategy, research] = await parallel([
  () => agent(`Client slug: ${slug}. Write clients/${slug}/strategy/CONVERSION-PLAN.md and fill clients/${slug}/MEASUREMENT.md sections 1-2 from BRIEF.md and source/.${owner} Commit when done.`,
    { agentType: 'dev-conversion-strategist', label: 'strategy', phase: 'Strategy + Research' }),
  () => agent(`Client slug: ${slug}. Research the brand's category and price tier (award-level references plus a conversion benchmark), write clients/${slug}/research/<category>-references.md, and set "research" in clients/${slug}/client.json. Commit when done.`,
    { agentType: 'dev-researcher', label: 'research', phase: 'Strategy + Research' }),
])

phase('Direction')
const direction = await agent(
  `Client slug: ${slug}. Write clients/${slug}/design/DESIGN-DIRECTION.md (all 7 parts, status draft) and rubric rows 1-2. The conversion plan (clients/${slug}/strategy/CONVERSION-PLAN.md) and research (file in client.json) are done.${owner} Commit when done.`,
  { agentType: 'dev-art-director', label: 'direction', phase: 'Direction' },
)

phase('Motion')
const motion = await agent(
  `Client slug: ${slug}. Complete sections 3 and 4 of clients/${slug}/design/DESIGN-DIRECTION.md with the motion plan and performance budget. Keep the status line as draft. Commit when done.`,
  { agentType: 'dev-motion-director', label: 'motion', phase: 'Motion' },
)

phase('Copy')
const copy = await agent(
  `Client slug: ${slug}. Write clients/${slug}/design/COPY.md for every page and section in DESIGN-DIRECTION section 5, with the claims register and three hero headline options per page.${owner} Keep the status draft. Commit when done.`,
  { agentType: 'dev-copywriter', label: 'copy', phase: 'Copy' },
)

return { strategy, research, direction, motion, copy, next: 'Owner reviews CONVERSION-PLAN.md, DESIGN-DIRECTION.md and COPY.md, picks hero headlines, sets status to approved, then run the dev-loop workflow.' }
