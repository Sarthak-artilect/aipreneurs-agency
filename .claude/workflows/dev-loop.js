export const meta = {
  name: 'dev-loop',
  description: 'Build site pages with a build -> critique + fact-check + conversion review -> fix loop until launch-ready',
  whenToUse: 'After clients/<slug>/design/DESIGN-DIRECTION.md and COPY.md are approved and the preview is scaffolded (engine/tools/new-client.js). args = { slug (required), pages: [page keys from client.json], maxRounds: 2, instruction?: string }',
  phases: [
    { title: 'Foundation', detail: 'tokens, type, brand facts, tracking, forms, signature engine, header, footer' },
    { title: 'Build', detail: 'dev-builder builds each page' },
    { title: 'Review', detail: 'dev-critic, dev-fact-checker and dev-conversion-reviewer in parallel' },
    { title: 'Fix', detail: 'dev-builder applies HIGH/MED findings, max rounds capped' },
  ],
}

const slug = args && args.slug
if (!slug) throw new Error('args.slug is required')
const pages = (args && args.pages) || ['home']
const maxRounds = (args && args.maxRounds) || 2
const instruction = (args && args.instruction) || ''
const PASS = 32
const CRO_PASS = 16

const FIX = { type: 'object', properties: {
  severity: { type: 'string', enum: ['HIGH', 'MED', 'LOW'] }, section: { type: 'string' }, problem: { type: 'string' }, fix: { type: 'string' } },
  required: ['severity', 'section', 'problem', 'fix'] }
const CRITIC = {
  type: 'object',
  properties: {
    scores: { type: 'object', properties: {
      brand: { type: 'number' }, futuristic: { type: 'number' }, hierarchy: { type: 'number' }, offer: { type: 'number' },
      mobile: { type: 'number' }, motion: { type: 'number' }, facts: { type: 'number' }, conversion: { type: 'number' } },
      required: ['brand', 'futuristic', 'hierarchy', 'offer', 'mobile', 'motion', 'facts', 'conversion'] },
    total: { type: 'number' },
    fixes: { type: 'array', items: FIX },
    screenshots: { type: 'array', items: { type: 'string' } },
  },
  required: ['scores', 'total', 'fixes'],
}
const FACTS = {
  type: 'object',
  properties: {
    verdict: { type: 'string', enum: ['pass', 'fail'] },
    violations: { type: 'array', items: { type: 'object', properties: {
      severity: { type: 'string', enum: ['HIGH', 'MED', 'LOW'] }, text: { type: 'string' }, where: { type: 'string' }, source: { type: 'string' }, fix: { type: 'string' } },
      required: ['severity', 'text', 'fix'] } },
  },
  required: ['verdict', 'violations'],
}
const CRO = {
  type: 'object',
  properties: {
    score: { type: 'number' },
    failed: { type: 'array', items: { type: 'object', properties: { item: { type: 'number' }, star: { type: 'boolean' }, evidence: { type: 'string' } }, required: ['item', 'star'] } },
    fixes: { type: 'array', items: { type: 'object', properties: {
      severity: { type: 'string', enum: ['HIGH', 'MED', 'LOW'] }, item: { type: 'number' }, section: { type: 'string' }, problem: { type: 'string' }, fix: { type: 'string' } },
      required: ['severity', 'section', 'problem', 'fix'] } },
  },
  required: ['score', 'failed', 'fixes'],
}

const passes = (c, f, r) => c && f && r
  && c.total >= PASS && Object.values(c.scores).every((s) => s >= 3)
  && f.verdict === 'pass'
  && r.score >= CRO_PASS && !r.failed.some((x) => x.star)
const fixList = (c, f, r) => [
  ...(r ? r.fixes.filter((x) => x.severity !== 'LOW').map((x) => `[CRO ${x.severity}${x.item ? ` #${x.item}` : ''}] ${x.section}: ${x.problem} -> ${x.fix}`) : []),
  ...(c ? c.fixes.filter((x) => x.severity !== 'LOW').map((x) => `[${x.severity}] ${x.section}: ${x.problem} -> ${x.fix}`) : []),
  ...(f ? f.violations.map((v) => `[FACT ${v.severity}] "${v.text}" (${v.where || '?'}): ${v.fix}`) : []),
].join('\n')

// Foundation once, before any page: pages share tokens, brand facts, tracking, forms, the signature engine, header and footer.
phase('Foundation')
await agent(
  `Client slug: ${slug}. Build the shared foundation of the site in clients/${slug}/preview/ so every page can use it.
The preview was scaffolded from engine/starter/. Using clients/${slug}/design/DESIGN-DIRECTION.md and COPY.md:
src/styles/tokens.css (palette, type and motion tokens from section 2, keeping the starter's variable names), a type scale stylesheet, and the font link in every page HTML listed in clients/${slug}/client.json;
src/lib/brand.js filled verbatim from source/brand.json and source/content/policies.md, with needsInput() for anything missing;
src/lib/track.js event names checked against clients/${slug}/MEASUREMENT.md; form defaults in src/lib/forms.js checked against COPY.md "Forms";
any shared engine the concept's signature moments need (in src/lib/), with a reduced-motion fallback;
the header (with the primary CTA, data-track wired) and footer (contact paths, policies, legal line) sections.
If a usable foundation already exists, keep it and only fill gaps. Do not build page sections yet. Build and snap once to confirm no errors.`,
  { agentType: 'dev-builder', label: 'foundation', phase: 'Foundation' },
)

const results = []
// Pages run one after another: they share files, and parallel builders would overwrite each other.
for (const page of pages) {
  phase('Build')
  await agent(
    `Client slug: ${slug}. Build the "${page}" page exactly per section 5 of clients/${slug}/design/DESIGN-DIRECTION.md, with every listed section, its copy from COPY.md, its signature motion, and the events from MEASUREMENT.md.${instruction ? ` Owner instruction: ${instruction}` : ''}`,
    { agentType: 'dev-builder', label: `build:${page}`, phase: 'Build' },
  )
  let round = 0, critic = null, facts = null, cro = null
  while (true) {
    const [c, f, r] = await parallel([
      () => agent(`Client slug: ${slug}. Review the "${page}" page (round ${round}).`, { agentType: 'dev-critic', label: `critic:${page}:r${round}`, phase: 'Review', schema: CRITIC }),
      () => agent(`Client slug: ${slug}. Fact-check the "${page}" page (round ${round}).`, { agentType: 'dev-fact-checker', label: `facts:${page}:r${round}`, phase: 'Review', schema: FACTS }),
      () => agent(`Client slug: ${slug}. Conversion-review the "${page}" page (round ${round}).`, { agentType: 'dev-conversion-reviewer', label: `cro:${page}:r${round}`, phase: 'Review', schema: CRO }),
    ])
    critic = c; facts = f; cro = r
    log(`${page} r${round}: ${c ? c.total : '?'}/40, CRO ${r ? r.score : '?'}/20, facts ${f ? f.verdict : '?'}`)
    if (passes(c, f, r) || round >= maxRounds) break
    round++
    phase('Fix')
    await agent(
      `Client slug: ${slug}. Fix round ${round} for the "${page}" page. Apply every item below, conversion items first. Do not touch unrelated sections.\n\n${fixList(c, f, r)}`,
      { agentType: 'dev-builder', label: `fix:${page}:r${round}`, phase: 'Fix' },
    )
  }
  const ok = passes(critic, facts, cro)
  if (!ok) log(`${page} stopped at the round cap with open issues; they are listed in the result.`)
  results.push({ page, rounds: round, total: critic ? critic.total : null, scores: critic ? critic.scores : null, cro: cro ? cro.score : null, facts: facts ? facts.verdict : null, launchReady: ok, remaining: fixList(critic, facts, cro) })
}
return results
