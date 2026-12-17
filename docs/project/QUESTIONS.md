---
status: current
owner: question-bank
last_verified: 2026-12-18
verified_against: antigravity/s-row-question-pool (local source validated 2026-12-18; Atlas not reseeded)
---

# Question Bank

## Single source of truth

- **Version-controlled source packs live under `backend/data/questions/`**
  (grouped by skill-graph strand: `foundation/`, `vocabulary/`,
  `conversation/`, `particles/`, `grammar/`, `verbs/`, `adjectives/`,
  `reading/`; one file per skill; `index.js` publishes the manifest and
  combines packs in stable question-ID order).
- `backend/data/questions.js` is a compatibility export of the source packs so
  existing imports, seeds, audits and tests keep working.
- `backend/data/questions/README.md` is the colocated pack-format reference.
- **MongoDB Atlas is the runtime source**, but the source packs are the
  authoritative seed/fallback. Do not routinely author questions directly in
  Atlas; a later seed can overwrite DB fields. If an emergency Atlas edit is
  necessary, mirror the same change into the source pack.
- Retired legacy IDs remain only if you run upsert; `seed:questions:reset` runs
  `deleteMany()` + inserts the whole source. `--reset` wipes the entire
  `questions` collection, so any Atlas-only authored question is lost.
- Runtime fallback to source is controlled by `ALLOW_LOCAL_QUESTION_FALLBACK`
  (default: enabled outside `NODE_ENV=production`, disabled in production). For
  Atlas validation/production set it to `false`.

## Canonical question fields

```js
{
  _id / questionId,        // stable app-level id used by runtime & attempts
  questionText,
  questionType,            // explicit on all questions
  options,                 // choice questions only; fill_in_blank may hold []
  correctAnswer,
  explanation,
  skillId,                 // canonical skill-graph skill
  difficulty,              // easy | medium | hard (+ unrated legacy)
  cognitiveType,           // recognition | production | connection
  audioText,               // Japanese spoken by the quiz (production/ear items)
  lessonIds,               // roadmap lessons where this question's skill is PRIMARY
  conceptIds,              // fine-grained curriculum concepts (e.g. kana.hiragana.a)
}
```

- Mongo `_id` is the document id; **runtime identity is `questionId`** (stable
  app-level id; attempts/reports compare `questionId`, not `_id`).
- Derived metadata (skill names, prerequisites) comes from the skill graph at
  seed time.
- `lessonIds` lists only primary-skill lessons; support-skill lesson references
  are intentionally excluded. The engine can still select support-skill
  questions through a lesson's `skillIds` without making the lesson an owner.
- `conceptIds` exist only where a reviewed taxonomy exists; Foundation concepts
  are in `backend/data/concepts.js`.
- Fill-in-blank questions legitimately have empty `options` — that is not a
  correctness defect.

## Question taxonomy rules (product intent in `PRODUCT.md`)

Every question must map to one of the three layers and pass the three-question
test (which layer? does it need something only Hakanai has? does it move the
learner toward a real-world moment?):

1. **Recognition** — table stakes, keep few.
2. **Production** — tracing/audio/answer production; rarer, more honest.
3. **Connection** — combine known kana/words in a real situation; the signature
   layer. Requires a real situation, not a bare "word for X" recall.

Authoring patterns (from the 2026-11-06 audit/pattern notes):
- Japanese first, meaning second (mirrors hearing Japanese and needing meaning).
- One short English line naming who/where/why for production/connection.
- Wrong options should be tempting in that situation, not random.
- Reuse the app's world (Hana, Grandma, rooftop, golden hour, station, konbini)
  so it is hard to copy; only works with words the learner can already read —
  gloss or keep English surroundings early.
- **Hidden-meaning defect:** do not ask the learner to infer an unstated
  meaning. Example fixed 2026-11-19: `q_foundations_hiragana_vowels_023` ("word
  for love") was rewritten from "Grandma signs Hana's birthday card with one
  word for what she feels" to "Grandma writes the word for love on Hana's
  birthday card. Which word does she write?" (difficulty `hard` → `medium`; the
  inference was the hardness). The other 14 Vowels questions were scanned and
  had no same defect.
- **Re-skin check:** before seeding a new pool, check for question pairs that
  are the same sentence shape twice. Vowels pairs `..._vowels_019`/`029` (both
  あお) and `020`/`030` (both うえ) were flagged and left because Vowels is
  frozen; K-row's 5 connection questions were checked 2026-11-19 and are
  distinct. Rule for all future pools: check for re-skin pairs before seeding.
- New lesson/spaced-retrieval callbacks are **lesson moments**, not question
  bank items; see `LESSONS_AND_MOMENTS.md`.

## Current pool state (verified 2026-12-18 from source)

- **406 questions / 39 packs**, `lessonPlacedQuestions: 362`,
  `conceptTaggedQuestions: 60` (validator output).
- Strand counts: Foundation 60, Grammar 50, Vocabulary 100, Conversation 20,
  Particles 65, Verbs 49, Adjectives 31, Reading 31.
- Cognitive-type tagging (source): **45 tagged** (Vowels 5 recognition / 5
  production / 5 connection; K-row 5/5/5; S-row 5/5/5); **361 untagged**.
- Per-lesson mapping:
  - `foundations-hiragana-vowels`: 15 questions (5/5/5).
  - `foundations-hiragana-k-row`: 15 questions (5/5/5; `q_foundations_hiragana_k_row_101-115`,
    factory-built; 5 recognition with romaji allowed only in that layer, 5
    production with `audioText`, 5 connection at the station with no romaji;
    115's answer is `あお` as a Vowels callback; old auto-generated K-row drills
    retired; `mock_116` unlinked from K-row and kept on
    `lesson-hiragana-recognition`).
  - `foundations-hiragana-s-row`: 15 questions (5/5/5; `q_foundations_hiragana_s_row_101-115`,
    rebuilt 2026-12-18 via `createSRowQuestion` on the v2 layer pattern; 5
    recognition with romaji only in that layer [4e/1m, `101` `さ` vs `き`
    look-alike], 5 production with `audioText` [2e/2m/1h], 5 connection [1e/3m/1h,
    `すし`, `そら`, `さけ`, `おおさか`, plus `115` `えき` K-row callback], no
    romaji in production/connection; old auto-generated S-row drills retired in
    source; **not yet seeded to Atlas** — retiring the old S-row drill IDs in
    Atlas will require `seed:questions:reset` once approved).
  - `lesson-hiragana-recognition`: 50 questions (K-row and S-row questions
    dual-linked to it; unchanged net count after replacing 15 drills each).
- Last recorded Atlas seed (Done log 2026-11-19): 406 documents after
  `seed:questions:reset`; verified read-back of the `あい` fix. **Not re-queried
  or reseeded for the 2026-12-18 S-row rewrite** — Atlas still holds the old
  untagged S-row drills until `seed:questions:reset` is approved and run. Run
  `npm run audit:question-bank` against Atlas to confirm DB state.
- 44 questions have no `lessonIds` (unplaced): historical audit names
  `time.weekdays`, `time.asking_time`, `particles.advanced`,
  `verbs.advanced_forms`, `grammar.comparison_conditionals`,
  `grammar.clauses_uncertainty`. They remain reachable as support-skill
  questions; open curriculum decision: give these skills lessons or delete/
  rewrite the questions.

## Seeding & audit commands

```bash
npm run validate:questions              # source gate (IDs, required fields, graph, packs)
npm run validate:lesson-content         # teaching content gate (see LESSONS_AND_MOMENTS.md)
npm run seed:questions:dry-run          # read-only payload validation
npm run seed:questions                  # upsert by questionId — leaves retired IDs live
npm run seed:questions:reset            # deleteMany + reinsert all source (wipes collection)
npm run audit:question-bank             # read-only Atlas audit (append :write for JSON artifact)
npm run audit:question-types            # type audit (:write optional)
npm run audit:question-options          # option audit (:write optional)
npm run report:skill-gaps               # skill coverage gaps (:write optional)
npm run sync:question-source:dry-run    # compare source vs Atlas metadata; read-only
npm run sync:question-source            # copy Atlas questionType/options into packs;
                                        # refuses if base content or IDs differ
npm run migrate:question-types:dry-run  # historical migration commands still present
npm run migrate:question-options:dry-run
npm run migrate:curated-options:dry-run
```

- Always inspect migration/seeding commands in dry-run first.
- `seed:questions:reset` is the only clean way to remove retired IDs (plain
  upsert leaves them live); it deletes all DB-authored questions.
- `sync:question-source` refuses to write when base content or question IDs
  differ between source and Atlas — fix source/seed first.
- `QUESTION-AUDIT` (deleted 2026-12-17; git history) was a read-only Phase 1
  audit on 2026-11-06: 406 questions, 39 packs, KEEP 15 / REWRITE 344 / RETIRE
  47, inferred layer mix ~238 recognition / 132 production / 36 connection, no
  wrong-answer defects, no broken lesson refs, 13 duplicate pairs. It is
  historical evidence; current generated reports live in `backend/tests/`
  (`QUESTION_TYPE_AUDIT.md`, `QUESTION_OPTION_AUDIT.md`,
  `SKILL_QUESTION_GAP_REPORT.md`, `ENGINE_*`).

## Known question-bank gaps

- S-row v2 pool is rewritten in source (`q_foundations_hiragana_s_row_101-115`),
  but **Atlas has not been reseeded yet** (old untagged S-row drill IDs remain
  in Atlas until `seed:questions:reset` is approved and run).
- Only 45 of 406 source questions carry `cognitiveType` (Vowels, K-row, S-row),
  so adaptive repair-by-layer only has data for those three lessons; the rest of
  the bank (361 questions) is untagged.
- Re-skin pairs remain in frozen Vowels (019/029, 020/030).
- 44 unplaced questions / six skills awaiting lesson decisions.
- Local `backend/tests/*.md` reports are snapshots and can lag source changes;
  regenerate with the audit commands before quoting numbers.
