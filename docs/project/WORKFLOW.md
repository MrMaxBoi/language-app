---
status: current
owner: migration
last_verified: 2026-12-17
verified_against: 21ca735 + uncommitted working tree (2026-12-17)
---

# Workflow — repository-first, multi-tool

## Goal

Critical context, edge cases and architectural decisions must be readable from
the repo alone by **any** agent: Kiro Crew, Hermes Agent (Google AI Studio
credits), Antigravity (daily quota), or a future chat. Kiro chat history is
retired as a storage layer.

## Tool roles

| Tool | Role |
|---|---|
| **Kiro Crew** | Planning/coordination, product thinking, review, extraction from history, orchestration |
| **Hermes Agent** | Implementation worker (uses Google AI Studio API credits) — read repo docs, build/verify, update docs |
| **Antigravity** | Implementation worker (daily quota) — same contract |
| **Owner (Chan)** | Sets priorities, makes product/scope calls, approves multi-part designs, tests on device |

These are defaults, not fences. Any tool can work in any domain if the owner
directs it; domain ownership still avoids collisions. **No lane lives only in a
chat anymore.** Old chats (Lesson Design, Core Features, Question Bank, Daily
Planning, Core Product Brainstorm) are historical archives; the chat-lane
mapping is kept in git history / `DONE_LOG.md` only.

## Read order for every agent

1. `AGENTS.md` (hard rules, commands, scope guard)
2. `docs/project/INDEX.md`
3. `docs/project/STATE.md`
4. Domain docs for the task (table in `INDEX.md`)

A tool that does not auto-load `AGENTS.md` should be pointed at it explicitly
at session start. If a tool needs its own config/rule file, add only a **thin
pointer** to `AGENTS.md` — never fork canonical content. Verify the actual
auto-read convention for Hermes and Antigravity when configuring them.

## Domains (replace old chat lanes)

- **Product** — brand, beta scope, product philosophy, parked v2, proposals.
- **UX / Lesson Design** — lesson content, step components, moments, tracing,
  mobile look/feel. Owns `backend/data/lessonContent/` and `mobile/`.
- **Core / Engine** — backend API, controllers, services, models, adaptive
  engine, session length, persistence, skill graph. Owns `backend/controllers`,
  `backend/services`, `backend/models`, roadmap data. Does not own lesson
  content or question content.
- **Question Bank / Data** — question source packs, seed/reseed, Atlas
  `questions`, audits, lessonIds/conceptIds metadata. Owns
  `backend/data/questions/`.
- **Planning / Owner** — priorities in `STATE.md`, Done log, scope decisions.

Lanes are collision-avoidance, not capability limits.

## Repository-first rules

1. **One fact, one home.** Canonical content only in `docs/project/`; other
   files are pointers or code-adjacent references (`backend/data/questions/README.md`).
2. **Move, don't copy.** When restructuring, merge into the canonical file and
   delete the old file in the same commit. Git history is the archive; no active
   `docs/archive/` folder.
3. **Durable decisions get IDs.** Append to `DECISIONS.md` with rationale and
   rejected alternatives. Durable edge cases get a `KNOWN_ISSUES.md` entry.
4. **Code is truth for behavior.** If docs and code disagree, fix the doc (or
   explicitly flag the conflict in `DECISIONS.md`/`KNOWN_ISSUES.md`).
5. **Generated reports are evidence, not truth.** `backend/tests/*.md` are
   regenerable snapshots. Canonical docs must not depend on stale generated
   numbers without saying "as of".
6. **Freshness frontmatter** on every canonical doc (`status`, `owner`,
   `last_verified`, `verified_against`). Update it when you verify/edit facts.
7. **Same-commit doc update:** any code change that alters rules, behaviour,
   counts, content versions, or edge cases must update the owning doc (and
   `STATE.md` if the current state changed) in the same commit.
8. **Definition of Done:** code + validation/tests + docs updated. If it is only
   in a chat or local memory, it is not done for the next agent.
9. **Owner sets priorities.** Agents may append Done entries and propose items;
   only the owner re-prioritises. Before implementing a multi-part feature or
   redesign, list open decisions with a recommended option each and wait for
   approval.
10. **Scope guard:** "If this is missing, does the beta stop proving the soul?"
    If no → v2/Parked, not Today.

## Git workflow

- Work on a feature branch; push the branch explicitly
  (`git push origin <feature-branch>`) and open a PR. Do not force-push or push
  protected branches without the owner's yes.
- Keep docs/migration commits separate from uncommitted feature WIP. Stage
  explicit paths; never `git add -A` over someone else's work; never stash or
  discard WIP. The migration commit lives on `docs/repo-first-context`
  (`da25eb5`, pushed) and is merged into the shared integration branch
  `feature/intelligent-vowels` (`0653669`, pushed). WIP was committed as
  `70b93d3` before the merge.
- Before migration or risky restructuring, capture `git status` and branch/HEAD
  in `STATE.md`. Uncommitted feature work stays untouched.

## Migration record (2026-12-17)

**Sources extracted:** root `README.md`; `.kiro/priorities/PRIORITIES.md`
(working-tree version), charters, `QUESTION-AUDIT.md`,
`VOWELS-MOMENT-CHECKS.md`; `.kiro/steering/kokoro-workflow.md`; all old
`docs/*.md`; `mobile/DESIGN.md`, `mobile/README.md`;
`backend/data/questions/README.md`; current code/worktree; Kiro project memory
facts/lessons; targeted chat-history review.

**Created:** `AGENTS.md`, `docs/project/{INDEX,STATE,PRODUCT,ARCHITECTURE,
LESSONS_AND_MOMENTS,QUESTIONS,ROADMAP,DECISIONS,KNOWN_ISSUES,WORKFLOW,GLOSSARY,
DONE_LOG}.md`.

**Deleted/merged (git history retains):**
- `docs/CURRENT_STATUS.md`, `docs/NEXT_STEPS.md`, `docs/PROJECT_OVERVIEW.md`,
  `docs/ENGINE_ARCHITECTURE.md`, `docs/LEARNING_MODEL.md`,
  `docs/ROADMAP_MODEL.md`, `docs/QUESTION_BANK_MIGRATION.md`,
  `docs/JAPANESE_FOUNDATIONS_ROADMAP.md`
- `.kiro/priorities/CHARTER-*.md` (3), `QUESTION-AUDIT.md`,
  `VOWELS-MOMENT-CHECKS.md`
- `mobile/DESIGN.md`

**Becomes pointer-only:** `.kiro/priorities/PRIORITIES.md` →
`docs/project/STATE.md`; `.kiro/steering/kokoro-workflow.md` → `AGENTS.md`.

**Kept as code-adjacent / generated:** `backend/data/questions/README.md`
(pack format), `backend/tests/*.md` (generated reports), `mobile/README.md`
(updated mobile setup/verification), `frontend/README.md` (template).

**Updated:** root `README.md` (links/counts/SDK), `mobile/README.md`.

**Not touched by the docs commit:** the 13 feature files including lesson
content, validator, questions, mobile moment/tracing/session WIP. They were
later committed as a WIP checkpoint `70b93d3` and merged into
`feature/intelligent-vowels` (`0653669`), both pushed to origin.

**Acceptance test to run:** give Hermes or Antigravity only the repo (no Kiro
chats) and ask it to answer basic project questions and make one small doc-driven
change; any miss becomes a doc fix. Then run a real implementation task.

## What to do when you learn something durable

- New rule/decision → `DECISIONS.md` (`D-xxx`) with rejected alternatives.
- New bug/gotcha/edge case → `KNOWN_ISSUES.md` (date it).
- Current work/priority changed → `STATE.md` (and append `DONE_LOG.md` when done).
- Domain fact changed → owning doc + other docs that link it only if needed.
- Never add substance to `.kiro/` pointers; never recreate deleted old docs.
