```gpt-brief-meta
{
  "schema": "gpt-brief/1",
  "project_id": "revamp-engine",
  "context_id": "ctx-20261208T093203Z-8bed5b",
  "brief_id": "brief-revamp-efficiency-4a1-20261208",
  "author": "chatgpt"
}
```

# Revamp-Engine — Phase 4A.1: Token Efficiency Foundation

## 1. Discussion summary

ChatGPT has reviewed the first Revamp-Engine context export and the preceding universal token-efficiency audit.

The existing engine architecture is valuable and should be preserved. The Product Manager, specialist agents, independent quality gates and human approval requirements remain appropriate.

The primary objective is reducing tokens per accepted page without compromising conversion, design quality, factual accuracy, motion quality or execution reliability.

Initial implementation should focus on measurable baselines and selective knowledge retrieval before modifying builder orchestration.

## 2. Recommendations

### R1. Preserve the functional architecture

Retain the Product Manager, existing workflow stages, specialist agents and mandatory quality gates.

Evidence: context sections 3 and 4 describe distinct responsibilities and established acceptance thresholds.

Optimize duplicated work rather than removing functional roles.

### R2. Establish a reproducible benchmark

Measure representative existing workflows using the implemented usage-scan.py benchmark mechanism.

Include main-session and associated subagent consumption, cache creation, cache reads, output tokens, thinking, API calls, compactions, latency, quality scores, review rounds and rework.

Use exact task boundaries. Exclude unrelated concurrent sessions.

Prefer existing historical evidence and an owner-authorized representative task over an unnecessary full brand build.

Evidence: context section 7 and the historical token audit identify substantial builder and long-session consumption.

### R3. Restructure learning retrieval

Create a compact LEARNINGS-INDEX.md that maps stable learning identifiers to relevant stages, domains and original source sections.

Distinguish:

- Mandatory operating rules.
- Active implementation guidance.
- Historical incidents.
- Resolved issues.
- Superseded recommendations.
- Open engine work.

Preserve the original LEARNINGS.md and every valuable rule.

Evaluate whether domain-specific files under library/learnings/ are appropriate. Avoid duplicating entire documents.

Keep critical non-negotiable rules in the operating contract or another reliably enforced mechanism.

Evidence: LEARNINGS.md is approximately 90 KB and is currently part of mandatory reading.

### R4. Introduce stage-specific context retrieval

Update the relevant startup and workflow instructions to retrieve only applicable workflow sections and learnings.

Avoid mandatory full-file ingestion unless the task genuinely requires it.

Preserve fallback access to the original knowledge.

Evidence: context sections 3 and 9; historical audit identifies approximately 134 KB of instructed startup reads.

### R5. Preserve current model configuration

Inspect the actual model pins and balanced profile for consistency.

Do not globally switch models or effort.

Do not migrate existing brand instances during this phase.

Report discrepancies between engine/models.json and active agent configurations.

Evidence: context section 2 states that balanced is the default profile; historical audit indicates that some older instances may have unpinned agents.

### R6. Prepare the next optimization batch

Identify how a derived page execution package could consolidate approved page objectives, relevant design rules, conversion requirements, source-backed facts and acceptance criteria.

Identify opportunities for sharing versioned screenshot and probe evidence among reviewers.

Do not implement the complete builder or reviewer refactor during Phase 4A.1.

Assumption: some current context and evidence retrieval can be consolidated without reducing review independence.

### R7. Repair continuity if necessary

The received context references a legacy handoff without a resume card.

Verify whether the upgraded handoff mechanism was used successfully.

Preserve existing internal handoff state and concurrent-session changes.

At completion, generate a validated handoff with a resume card and refresh the approved sanitized GPT context through normal handoff integration.

Evidence: exported metadata has handoff_snapshot null.

## 3. Owner-approved decisions

Confirmed from the owner:

- Revamp-Engine is authorized for automatic sanitized engine-level GPT context generation.
- Universal token efficiency is a project objective.
- Existing brand, prospect, client and confidential commercial information must remain excluded from exports.
- Viralfind Revamp is not a priority.

The implementation recommendations in this brief still require local validation and explicit owner authorization.

## 4. Implementation tasks

| ID | Task | Relevant files | Acceptance criteria |
|---|---|---|---|
| T1 | Targeted preflight, backups and baseline | HANDOFF.md, existing usage measurement infrastructure | Current state verified; baseline and measurement limitations documented |
| T2 | Build learning index | LEARNINGS.md, proposed LEARNINGS-INDEX.md | Stable identifiers and source references; no critical rule lost |
| T3 | Implement selective context loading | CLAUDE.md, WORKFLOW.md, relevant launcher instructions | Stage-specific retrieval; critical rules preserved |
| T4 | Verify model routing | engine/models.json, .claude/agents/ | Actual routing documented; no unauthorized model changes |
| T5 | Validate compatibility | Existing workflow and quality gates | No broken references or weakened gates |
| T6 | Prepare next-batch proposal | engine/tools/, .claude/workflows/ | Concise page-package and evidence-reuse proposal |
| T7 | Update continuity | HANDOFF.md, gpt/CHATGPT_CONTEXT.md | Valid resume card, consistent metadata, sanitized current export |

New file paths and launcher modifications require local validation.

## 5. Acceptance criteria

- Preserve the design threshold of at least 32/40.
- Preserve the CRO threshold of at least 17/20 and every mandatory starred item.
- Preserve sell-path, fact-checking, motion-parity and PM acceptance requirements.
- Preserve all existing owner approval gates.
- No lost learning, historical decision or critical instruction.
- Reduce mandatory context reading measurably where possible.
- Distinguish file-size reductions from actual token savings.
- Report before-and-after workflow consumption only when comparable measurements exist.
- No increase in failed quality gates or owner-requested corrections attributable to the changes.
- Existing workflows and launchers remain compatible.
- No changes to dormant brand instances.
- No unauthorized external sharing.

Provisional evaluation target: reduce mandatory documentation reading by approximately 70%, subject to preservation of essential rules.

Longer-term target: reduce total tokens per accepted page by approximately 30%, subject to controlled benchmarks. Neither target represents an achieved saving.

## 6. Assumptions

- The current engine files may have changed since the exported context was generated.
- Current uncommitted changes must be preserved.
- Existing model routing is assumed functional until locally verified.
- The original learning file contains both active guidance and historical intelligence.
- Exact runtime behavior and benchmark coverage require local verification.
- Cloud execution token usage may not be represented completely by local transcripts.

## 7. Risks and open questions

- Selective retrieval could omit an essential rule. Require coverage validation and fallback access.
- Historical measurements may not represent the current engine implementation.
- Concurrent Claude sessions may contaminate benchmarks or modify relevant files.
- A page package could become redundant state if it is manually maintained rather than generated.
- Changing agent models may increase revision rounds and negate savings.
- Local benchmark tools may not capture complete cloud-run consumption.
- Confirm exact current handoff state and why the previous export lacked a resume card.

## 8. Scope boundaries

This brief proposes Phase 4A.1 only.

Do not execute recommendations until the owner approves.

Do not run a full new brand build solely for testing without separate authorization.

Do not modify individual brand instances, Viralfind Revamp, unrelated projects, global model preferences, publication workflows or deployment settings.

Do not implement mobile-performance changes, preview hosting, pitch redesign or the complete builder refactor in this batch.

Preserve existing uncommitted work, create targeted backups and provide a rollback mechanism.

At completion, provide a concise implementation verdict, actual changes, measurements, compatibility results, remaining limitations and a fresh sanitized ChatGPT context.
