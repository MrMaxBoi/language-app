---
status: current
owner: core
last_verified: 2026-12-18
verified_against: antigravity/s-row-question-pool (2026-12-18)
---

# Roadmap and Curriculum

## Model

```text
Roadmap  -> what the learner should study (visible structure)
Lesson   -> focused learning goal / skill group
Engine   -> which questions fit this learner now (adaptive, scoped to lesson)
Memory   -> what needs review later
ReviewTask -> concrete review action
Report   -> what the system learned from the session
```

The roadmap is a visible course structure; the adaptive engine remains active
inside roadmap lessons and review sessions. Lesson-scoped sessions narrow the
adaptive candidate pool to the lesson's skill scope while keeping adaptive
selection. Explicit `lessonIds` assignment is preferred over broad skill-only
filtering (so Vowels does not pull unrelated K-row/N-row questions that share
the coarse `kana.hiragana` skill).

Data lives in:
- `backend/data/roadmap.js` — N5 foundation roadmap (`ROADMAP_UNITS`) +
  registry/default.
- `backend/data/roadmaps/japaneseFoundations.js` —
  `JAPANESE_FOUNDATIONS_ROADMAP`.
- `backend/data/roadmapBuilder.js` — `lessonNode` normaliser.
- `backend/services/roadmap.service.js` — per-user progress/unlocking/readiness.

`lessonNode` fields: `id`, `title`, `description`, `primarySkillIds`,
`supportSkillIds` (merged into `skillIds`), `conceptIds`,
`minimumQuestionCount` (default 5), `recommendedQuestionTypes`,
`requiresTeachingContent` (default false), `preview` (e.g. "Words to
encounter" characters).

## Roadmaps

### `japanese-foundations` (pre-N5 beta path)

5 units / 23 lessons, `level: pre-n5`, short label FOUNDATIONS. It sits before
the N5 path without replacing it.

1. **Hiragana Beginnings** — vowels, K-row, S-row, T-row, N-row (5).
   Vowels lesson has a preview `{ label: "Words to encounter", characters:
   ["あ","い","う","え","お"] }`.
2. **Complete Hiragana** — H-row, M-row, Y-row, R-row, W-row + N (5).
3. **Hiragana Sound Patterns** — voiced, contracted, small tsu (3).
4. **Katakana** — Vowels+K, S+T, N+H, M+Y, R+W+N, patterns (6).
5. **Pronunciation Foundation** — mora rhythm, long vowels, small tsu,
   syllabic N (4).

All Foundation lessons set `minimumQuestionCount: 5`,
`recommendedQuestionTypes: ["multiple_choice", "meaning_match"]`,
`requiresTeachingContent: true`.

### `n5-foundation` (default roadmap)

8 units / 33 lessons (`ROADMAP_UNITS`). Units:
1. Writing System Foundation
2. First Words and Greetings
3. First Sentence Shape
4. Everyday Vocabulary Expansion
5. Core Particles
6. Basic Verbs
7. Describing Things
8. Reading Foundation

`GET /api/roadmap` defaults to `n5-foundation`; callers pass
`roadmapId=japanese-foundations` without breaking existing clients. Runtime
responses include `availableRoadmaps`, lesson content counts and readiness.
Mobile has a roadmap selector for both paths; the beta path is Japanese
Foundations (one chapter, 2–3 built lessons, locked rows shown as UI).

## Content readiness and statuses

- Each lesson defines `minimumQuestionCount` (5). Runtime readiness requires
  **both** validated teaching content (for lessons requiring it) and enough
  Atlas questions whose `lessonIds` explicitly include that lesson.
- Underfilled lessons return `status: coming_soon` and cannot start a session;
  they are not `learner-ready`.
- Statuses exposed to the mobile map: `completed`, `in_progress`/current,
  `unlocked`, `locked`, `coming_soon`.
- Lesson progress derives from completed attempts/sessions; unlocking rules are
  in `roadmap.service.js`. `GET /api/roadmap` returns unlock status, progress,
  next lesson, content summary and validation data.
- Guided teaching interactions (tracing, focus, moments) do not create Attempts
  or update learner state; the final practice uses the adaptive Session
  pipeline.

## Current Foundations content readiness

- Content-ready lessons: **3 of 23** — Vowels, K-row, S-row.
- Source question counts (verified 2026-12-17): Vowels 15, K-row 15, S-row 15;
  K-row/S-row 15 each all satisfy the minimum of 5.
- Teaching content: Vowels v10, K-row v3, S-row v2 (committed in WIP checkpoint
  `70b93d3`, merged with docs at `0653669`; validator passes 3 lessons / 59
  steps). K-row and S-row now follow the Vowels shape; the older docs claiming
  K-row/S-row remain 8-step are stale and deleted.
- S-row question pool was rebuilt on the v2 layer design in source
  (`antigravity/s-row-question-pool`, 2026-12-18; see `QUESTIONS.md`), pending
  owner review and Atlas `seed:questions:reset`.
- Planned Foundation concepts: 102 (`backend/data/concepts.js`); 60
  concept-tagged questions as of 2026-12-17.
- Original Foundation questions remain assigned to the original N5 foundation
  lessons as well; new row questions are dual-mapped the same way. Stable
  question IDs and learner history are unchanged.

## Open roadmap / curriculum questions

- 44 questions across six skills (`time.weekdays`, `time.asking_time`,
  `particles.advanced`, `verbs.advanced_forms`,
  `grammar.comparison_conditionals`, `grammar.clauses_uncertainty`) have no
  primary lesson: should they get lessons or be rewritten/removed?
- Should the roadmap get a dedicated `/roadmap` route after dashboard
  validation? Is `/dashboard` the permanent home or debug panel?
- Future lesson rows (T-row onward, katakana, pronunciation) remain
  `coming_soon` until content + questions exist.
- Knowledge graph / word-network is unbuilt v2; `links` collection design
  deferred.
- Older `ROADMAP_MODEL.md` (deleted) contained a long design proposal and
  rationale; current implementation above is authoritative. One durable idea
  kept: keep Unit 1 replaceable with finer kana lessons (now implemented as
  Japanese Foundations).
