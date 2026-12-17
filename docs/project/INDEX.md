---
status: current
owner: migration
last_verified: 2026-12-17
verified_against: 21ca735 + uncommitted working tree (2026-12-17)
---

# Project Context Index

This directory is the **single canonical project context** for every agent and
human working on the repo (Kiro Crew, Hermes Agent, Antigravity, editors, or a
new chat). Kiro chat history and old `.kiro/priorities/` docs are no longer a
source of truth; superseded files were removed and remain only in git history.

## Always read, in order

1. `/AGENTS.md` — hard rules, read order, commands, scope guard.
2. `docs/project/INDEX.md` — this map.
3. `docs/project/STATE.md` — what is true today, current work, open decisions.

## Domain docs (read on demand)

| File | Owns | Read when |
|---|---|---|
| `STATE.md` | Current snapshot, working tree status, active work, backlog, open decisions | Every task |
| `PRODUCT.md` | Hakanai brand, beta definition, question philosophy, moment/setting rules intent, parked v2, usability findings | Any product, scope, tone, copy, or prioritisation decision |
| `ARCHITECTURE.md` | Apps, API, models, adaptive engine, session length, review services, mobile/web architecture | Backend, API, engine, mobile, or data-flow work |
| `LESSONS_AND_MOMENTS.md` | Lesson content registry, step schema, validator rules, moment UX/authoring, tracing, lesson UI | Editing any lesson content, moment, trace, or lesson screen |
| `QUESTIONS.md` | Question source packs, schema, seeding/reseeding, validation, audits, known question issues | Adding/editing questions or Atlas data |
| `ROADMAP.md` | Roadmaps, lesson readiness, unlocking, Foundations curriculum, open curriculum questions | Roadmap/curriculum or unlocking work |
| `DECISIONS.md` | Append-only decision log with rationale and rejected options | Before re-opening a decision or changing a rule |
| `KNOWN_ISSUES.md` | Edge cases, bugs, stale assumptions, pending verifications | Before you assume something works or is done |
| `WORKFLOW.md` | Tool roles, repository-first collaboration, definition of done, stale-doc policy | Starting work, handing off, or updating docs |
| `GLOSSARY.md` | Domain vocabulary | Terminology |
| `DONE_LOG.md` | Dated history of completed work (newest first) | Understanding recent history |

Older `docs/CURRENT_STATUS.md`, `docs/NEXT_STEPS.md`, `docs/PROJECT_OVERVIEW.md`,
`docs/ENGINE_ARCHITECTURE.md`, `docs/LEARNING_MODEL.md`, `docs/ROADMAP_MODEL.md`,
`docs/QUESTION_BANK_MIGRATION.md`, `docs/JAPANESE_FOUNDATIONS_ROADMAP.md`, the
Kiro charters, `QUESTION-AUDIT.md`, `VOWELS-MOMENT-CHECKS.md`, and
`mobile/DESIGN.md` were merged into this tree and deleted on 2026-12-17.

## Truth hierarchy

1. **Code, tests, and live runtime config** — truth for what the app actually
   does. When a doc disagrees with code, fix the doc (or flag the conflict).
2. **`docs/project/`** — truth for intent, rules, rationale, scope and decisions.
3. **Generated evidence** (`backend/tests/*.md`, audit JSON, validator output) —
   point-in-time snapshots; regenerate before relying on counts.
4. **Kiro chats / old docs (only in git history)** — historical context, never
   authoritative instructions.

## Freshness convention

Each canonical doc starts with frontmatter:

```yaml
---
status: current        # current | draft | proposed
owner: <domain>        # product | ux | core | question-bank | planning | migration
last_verified: YYYY-MM-DD
verified_against: <commit or working-tree note>
---
```

If `last_verified` is older than the code or a fact is contradicted by current
code, treat the doc as stale and update it in the same change that touches the
fact. Never keep two docs stating the same fact; link to the canonical one.

## Editing contract (short)

- One fact, one home. Move content into the canonical file; do not copy it.
- New durable decisions/edge cases → `DECISIONS.md` / `KNOWN_ISSUES.md` (or the
  owning domain doc) **in the same commit** as the code change.
- Kiro-specific files (`.kiro/priorities/PRIORITIES.md`,
  `.kiro/steering/kokoro-workflow.md`) are pointer-only. Do not add content there.
- Keep `AGENTS.md` + `INDEX.md` + `STATE.md` lean; detail belongs in domain docs.
