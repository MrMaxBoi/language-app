---
status: current
owner: planning
last_verified: 2026-12-18
verified_against: antigravity/s-row-question-pool (branched from 2952b97; local validators passed 2026-12-18)
---

# Current State

Snapshot assembled during the repository-first migration (2026-12-17). The old
`.kiro/priorities/PRIORITIES.md` was last updated 2026-11-20; the working tree
now also has the previously uncommitted lesson work committed as a checkpoint
and merged with the docs migration. **Re-check git and run the validators
before treating any count as current.**

## Git state (2026-12-17, handoff done)

- Integration branch: `feature/intelligent-vowels` at `0653669`, pushed to
  `origin`; working tree clean (apart from gitignored local scaffolding).
  History includes:
  - `21ca735` Priorities: golden-hour moment pattern first; log beginner test 2026-11-12
  - `70b93d3` WIP checkpoint: K-row v3, S-row v2, moment and tracing work
    (13 files, +1234/−370)
  - `da25eb5` Docs: consolidate project context into repo-first canonical docs
  - `0653669` Merge branch `docs/repo-first-context` into `feature/intelligent-vowels`
- `docs/repo-first-context` at `da25eb5` also pushed to `origin`.
- The lesson checkpoint includes:
  - Lesson content: `hiraganaVowels.js` (v10), `hiraganaKRow.js` (v3),
    `hiraganaSRow.js` (v2)
  - `backend/scripts/validateLessonContent.js` (callback moment support)
  - `backend/data/questions/foundation/hiragana.js`
  - Mobile moment/tracing/lesson UI: `mobile/components/lesson/moment-step.tsx`,
    `mobile/data/kana-tracing.ts`, `mobile/types/learning.ts`,
    `mobile/store/session-store.ts`, lesson screen/detail sheet/map screen
  - `.kiro/priorities/PRIORITIES.md` split into this doc tree
- This is a **WIP checkpoint, not release-ready**: S-row is not device-tested,
  its `すし` moment is a placeholder, and the S-row question pool is still
  untagged old drills. Do not treat the commit as verification.
- Last recorded Atlas seed (from the Done log, 2026-11-19): 406 documents after
  `seed:questions:reset`. Atlas was **not** queried during the 2026-12-17 doc
  verification (no DB calls).

## Verified locally on 2026-12-18

- `npm run validate:lesson-content` → passed: `contentLessons: 3`,
  `validatedSteps: 59`.
- `npm run validate:questions` → passed: 406 questions, 39 packs,
  `lessonPlacedQuestions: 362`, `conceptTaggedQuestions: 60`.
- `npm run seed:questions:dry-run` → passed: `406 questions ready to seed`
  (reset disabled; Atlas **not** reseeded).
- Lesson versions/steps: Vowels v10 / 21 steps; K-row v3 / 19 steps; S-row v2 /
  19 steps.
- Per-lesson question counts (source): Vowels 15 (5 recognition / 5 production /
  5 connection), K-row 15 (5/5/5), S-row 15 (5/5/5 — **rebuilt on v2 pattern in
  source on `antigravity/s-row-question-pool`; Atlas still holds old drills until
  approved `seed:questions:reset`**), `lesson-hiragana-recognition` 50.
  Cognitive-type totals across source bank: 15 recognition / 15 production /
  15 connection / 361 none.

## Locked beta scope (2026-11-20, third lesson confirmed 2026-11-27)

The beta's job is to prove the soul with a real learner, finishable in one
sitting and feeling like Hakanai, not Duolingo. Full definition in `PRODUCT.md`.

1. **2–3 finished lessons on the proven pattern**: Vowels (frozen) + K-row +
   **S-row chosen as the third beta lesson** (S-row was optional; Chan confirmed
   it on 2026-11-27).
2. **Golden-hour moment in beta form** — real spoken line, one blank, mundane
   setting, tap-to-reveal gloss, interactive pick. No graph/archive.
3. **Existing adaptive loop** — grows on misses, selects by weak spots.
4. **Hakanai rebrand** — still queued behind K-row; app currently says Kokoro.
5. **Honest review surface OR a conscious cut** — **still the one open
   beta-scope decision** (see below).

Parked v2: knowledge graph, immersion page, golden-hour archive, register
variants, atmosphere/art pass, character-hub-as-graph, constellation screen.
Beta-scope guard: "If this is missing, does the beta stop proving the soul?"

## Where the three lessons stand

- **Vowels (v10) — frozen.** Milestone closed 2026-11-19 by Chan's decision:
  phone pass done (trace centring, moments with sound, Reduce Motion); fluent
  speaker confirmed both moment lines natural; Chan's beginner run understood the
  words without romaji. Recorded honestly as a decision to move on, **not** a
  formal 3-check pass — the rewritten checks were never run. Vowels visual
  structure and content are frozen.
- **K-row (v3) — built on the Vowels shape, committed as checkpoint `70b93d3`.** Lesson has
  focus→trace per kana, sound checks, synthesis words, callback moment `あお`,
  new-word station moment `えき` (no illustration asset yet, picture-free), recap.
  K-row was structurally device-checked by Chan (reported 2026-12-08) with no
  serious technical problems. K-row question pool exists on the v2 pattern
  (5/5/5 layers, station-themed connection questions).
- **S-row (v2) — built on the same shape, committed as checkpoint `70b93d3`.** Has
  focus→trace per kana, `し` special sound, synthesis `すし`/`そら`, callback
  moment `えき` from K-row, and a **placeholder `すし` moment** whose line is
  explicitly not final (needs whole-app moment restructure + fluent-speaker
  check). **Never device-tested.** Its question pool was rewritten on the v2
  layer pattern in source (`antigravity/s-row-question-pool`, 2026-12-18; 5/5/5
  layers), pending owner review and Atlas `seed:questions:reset` (see
  `QUESTIONS.md` / `KNOWN_ISSUES.md`).
- All 15 kana (vowels + K-row + S-row) have AnimCJK stroke paths in
  `mobile/data/kana-tracing.ts`; `す`'s mirrored half-median was dropped so it
  traces cleanly in 2 strokes.

## Open work / next

1. **Whole-app component consistency pass** and **whole-app moment restructure**
   — Chan restated these remaining passes on 2026-12-08; S-row's placeholder
   moment is the immediate trigger for the moment restructure. Not yet scheduled.
2. **S-row question pool** — **rewritten in source** on the v2 layer pattern
   (`antigravity/s-row-question-pool`, 2026-12-18: 5 recognition / 5 production /
   5 connection, difficulty spread, re-skin check, validated + seed dry-run
   passed); **pending owner review and Atlas `seed:questions:reset`** to retire
   the old drill IDs in Atlas.
3. **Fluent-speaker check** for new K-row/S-row moment lines, especially the
   placeholder `すし` line.
4. **Core audio exactness** — decide how long/short vowel length is made exact
   (pre-recorded/generated clips) before K-row words ship (from PRIORITIES Step
   5; open).
5. **Device testing** — S-row v2 not seen on device; K-row v3 verified
   structurally but check final committed build. Testing was deferred by Chan
   (2026-11-20) while features are implemented first.
6. **Hakanai rebrand** — queued behind K-row / content stabilization.
7. **Open beta decision — honest spaced review**: is the Review tab's guided
   review surface in the beta, or is it consciously cut? Backend has memory,
   ReviewTask, ReviewSessionBuilder and guided-review service logic; the mobile
   Review tab is still a placeholder. This is the single place the brand promise
   and the app don't match. Owner: Chan (recorded 2026-11-20).
8. **Open check — moments → engine**: confirm whether a learner's answer in a
   golden-hour moment updates mastery/memory, or whether moments are teaching-only
   content. Need a read-only Core check before the moment pattern is final; with
   the current architecture moments are local teaching interactions and scored
   practice is the evidence path.
9. **Other open product calls**: word-level romaji (brand-level, testers did not
   settle it); hand-drawn coloured-pencil illustration direction (discussed as a
   future direction, not yet formally logged as a decision); Review-tab beta
   scope; `first_moment` anchor question from early notes is effectively answered
   by the Vowels acceptance outcome.

## Carried-over backlog (from PRIORITIES, not re-audited since 2026-11-20)

**UX / Frontend**
- Tune tracing tolerance and stroke-guide pacing on a physical phone with the
  expanded K-row/S-row tracing set (Vowels pass was done; the 15-kana set is new).
- Validate Review of the Day states on device (ready / completed / caught-up /
  next-day reset).
- Replace the Review tab placeholder with guided daily review + topic repair.
- Design the Progress "skill constellation" screen from real SkillState / Memory
  / prerequisite data (v2/graph-related).
- Persist session question IDs + progress so an interrupted mobile session
  resumes exactly.
- Validate map density/scrolling with first-time / active / advanced histories.
- Optional post-K-row micro-interaction: a right/wrong cue on the character hub
  strip (both testers ignored the hub; leave the live hub as-is otherwise).

**Core Features / backend**
- QA `/api/learner-state/guest` against the dashboard and
  `npm run audit:learner -- guest`.
- Design a consistent background-free spot-illustration system to replace the
  temporary generated word artwork (art direction; see `PRODUCT.md`).
- Decide whether the roadmap gets its own `/roadmap` route after dashboard
  validation.
- Decide whether `/dashboard` is the permanent app home or a debug/developer
  panel.
- Knowledge graph / word-network feature — unbuilt; v2; design the MongoDB
  `links` collection when it rises in priority.
- Confirm whether moment answers should be persisted as learning evidence
  (see open check above).

**Low priority / accepted**
- Vowels re-skin question pairs `..._vowels_019`/`029` (both あお) and
  `020`/`030` (both うえ) left as-is because Vowels is frozen. Rule for future
  pools: check for re-skin pairs before seeding.
