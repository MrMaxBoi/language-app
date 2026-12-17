---
status: current
owner: migration
last_verified: 2026-12-18
verified_against: antigravity/s-row-question-pool (2026-12-18)
---

# Known Issues, Edge Cases and Gotchas

Keep this current. Items are ordered roughly by impact. Add a date when resolved
or when re-verified.

## Repo / working tree

- **Lesson WIP checkpoint:** the 13 feature files are now committed as
  `70b93d3` on `feature/intelligent-vowels` (merged with docs at `0653669`,
  pushed to origin). They remain **unverified**: S-row is not device-tested,
  its `すし` moment is a placeholder, and the S-row question pool is old untagged
  drills. Do not stash/discard or treat the checkpoint as release-ready.
- **Old docs deleted in migration:** `docs/*.md` old files, Kiro charters,
  `QUESTION-AUDIT.md`, `VOWELS-MOMENT-CHECKS.md`, `mobile/DESIGN.md`. Recover
  from git history if needed; do not recreate parallel truths.
- **Stale local scaffolding:** the untracked/gitignored `mobile/AGENTS.md` was
  locally updated to point at Expo **v58** docs (matching `mobile/package.json`:
  Expo SDK 58 / RN 0.88 / React 19.3), but it is not tracked; a fresh clone
  won't have it. Trust `package.json` and `AGENTS.md`; read the v58 docs.
- **Mobile README/.env mismatch:** `mobile/services/kokoro-api.ts` derives the
  backend host from the Expo dev server; it does not read
  `EXPO_PUBLIC_API_URL` even though `mobile/.env.example` still lists it.
  Tunnel mode does not work; after switching networks restart Expo with
  `npx expo start -c`. The README was updated during migration, `.env.example`
  still carries the stale variable.
- **Expo Go vs SDK mismatch risk:** the owner's physical Expo Go has previously
  lagged the project SDK (v57 vs v58), causing missing native methods (e.g.
  `AccessibilityInfo.announceForAccessibility`). Align SDK to installed Expo Go
  rather than patching each call; Expo web is not faithful for haptics/speech/
  reduce-motion/card layering. Verify device behaviour before claiming done.
- **Old mobile docs/design removed:** `mobile/DESIGN.md` (and old READMEs)
  claimed SDK 54 and older lesson step types; current architecture is in
  `ARCHITECTURE.md` / `LESSONS_AND_MOMENTS.md`.

## Lessons / moments

- **S-row v2 is not device-tested.** K-row v3 was structurally device-checked by
  Chan (reported 2026-12-08) with no serious technical problems; S-row v2 has
  never been run on device.
- **S-row `moment-sushi` is a placeholder.** Its line is explicitly not final;
  it must be replaced during the whole-app moment restructure and pass a
  fluent-speaker check. `moment-eki` in K-row and S-row moments ship with no
  illustration asset yet (alt text present, picture-free card).
- **Fluent-speaker checks open for new lines.** Vowels' two lines confirmed
  natural 2026-11-19; new K-row/S-row lines (especially S-row `すし`) are not
  confirmed in the docs.
- **Moment answers do not update mastery/memory** (local teaching-only). Open
  check with Core whether they should be persisted as evidence (D-022).
- **Moment stale comments/assumptions:** PRIORITIES v10 Done entry said the web
  simulator never fires the word's layout event so the bubble cannot position
  itself there; the moment component was reworked to measure always-mounted
  layout boxes (learned rule: don't rely on a post-interaction layout event).
  Verify on device/web after any overlay edit. Layout/position logic of
  furigana/underline/bubble is fragile.
- **Callback moments:** always set `callback: true`; conceptIds must be prior-
  lesson concepts, not current-lesson ones; never widen a lesson's roadmap
  concept scope. Validator errors if violated. Callback concepts do not count
  toward the lesson's taught concepts.
- **S-row moment placeholder uses `すし` with only `し` as a lesson concept**
  (matching K-row's `えき` → only `き`); don't "fix" that by adding both
  concepts unless the authoring decision changes.
- **Audio vowel length** (long vs short vowels) is inconsistent/inaccurate; open
  Core decision before K-row words ship (D-024). Vowels v10/current lessons use
  device speech (`expo-speech`); production/ear items carry `audioText`.
- **Vowels lesson is frozen.** Accepted low-priority re-skin question pairs
  019/029 and 020/030; do not "fix" while frozen.
- **Vowels milestone closure was a decision, not a formal 3-check pass.** The
  rewritten moment checks were never run. Do not claim they passed.

## Question bank / data

- **S-row v2 question pool is not yet seeded to Atlas** (rewritten in source on
  `antigravity/s-row-question-pool`, 2026-12-18: 15 questions on 5/5/5 layers).
  Atlas still holds the 15 old untagged S-row drills until `seed:questions:reset`
  is approved and run (plain upsert would leave the retired IDs live).
- **361 of 406 source questions have no `cognitiveType`**, so repair-by-layer
  has source data only for Vowels, K-row, and S-row (and in Atlas only Vowels
  and K-row until reseeded).
- **`seed:questions` is upsert-only** — retired IDs stay live. Use
  `seed:questions:reset` to remove them, but it **wipes the whole `questions`
  collection** including any Atlas-only authored questions. Never use reset as a
  casual update.
- **`sync:question-source` refuses** to write if base content or IDs differ
  between source and Atlas. It is metadata sync, not content sync.
- **44 questions have no `lessonIds`** (six skills): historical audit list —
  `time.weekdays`, `time.asking_time`, `particles.advanced`,
  `verbs.advanced_forms`, `grammar.comparison_conditionals`,
  `grammar.clauses_uncertainty`. Still reachable as support-skill questions;
  decision pending on lessons vs rewrite/removal.
- **Generated reports under `backend/tests/*.md`** are snapshots and may be
  stale (e.g. old 404/361 counts); regenerate before quoting. Atlas was not
  queried during the 2026-12-17 migration; only local source validated.
- **Fill-in-blank questions legitimately have empty `options`** — do not flag
  as a defect. Only choice types carry options.
- **`q_foundations_hiragana_vowels_023`** was fixed 2026-11-19 to name meaning
  outright; if you see the old "grandma...feels" wording in an old report, it is
  stale. Vowels spread: recognition 4e/1m, production 2e/2m/1h, connection
  1e/4m/0h.

## Engine / sessions

- **Engine is frozen; `questionSelection.service.js` is ~1,544 lines.** Don't
  extend it for beta; note risks before any future edit. It has: weighted
  random/softmax sampling, mastery/memory/coverage/exposure, prerequisite
  gating, remediation targets, stage-based difficulty, extend helper.
- **Extend cap is measured on issued size**, not answered size; mobile must use
  returned `added`/`questions`, because `added` may be less than requested or 0.
  `/extend` returns `currentSize` too. Unit tests: 17 assertions in
  `backend/tests/sessionLength.decide.test.js`.
- **Lesson completion threshold** in `roadmap.service.js` is deliberately
  separate from session length; do not assume changing session length changes
  completion.
- **Roadmap scope validation:** lesson sessions prefer explicit `lessonIds` over
  skill-scoped fallback; underfilled lessons are `coming_soon` and rejected by
  session start; locked lessons require `allowLocked` (dev preview only). A
  `__DEV__` "Preview (dev) — skip the lock" path is in the committed WIP
  checkpoint `70b93d3`; never ship it in release builds.
- **Guest-only:** mobile hard-codes `userId: 'guest'`; no auth/profile. `/dashboard`
  permanence vs debug panel still an open decision.
- **Review tab / honest review** is a placeholder on mobile while backend
  guided-review services exist; beta decision open (D-016). One Daily Review
  completion per learner per server-local day; overall session accuracy does
  not clear unrelated ReviewTasks.

## Mobile / UI

- **Session resume missing:** interrupted mobile sessions restart rather than
  resuming at the saved question (backlog).
- **Map/roadmap behavior:** mobile roadmap default is `n5-foundation` unless a
  `roadmapId` param is carried; Japanese Foundations is the beta path. Validate
  map density/scrolling with different learner histories.
- **Visual freeze:** Vowels structure frozen; no broad card/spacing/animation
  polish. Character hub is ambient and intentionally left as-is (both testers
  ignored it; optional cue after K-row only).
- **Expo web export:** `npx expo export --platform web`; not faithful for
  haptics/speech/reduce-motion. Verify real device for moments/tracing.

## Workflow / process

- **Old Kiro chat workflow is retired:** `.kiro/priorities/PRIORITIES.md` and
  `.kiro/steering/kokoro-workflow.md` are pointer-only now. Chats are not a
  source of truth. If a durable decision/edge case exists only in a chat,
  write it into `docs/project/` or it is lost to other tools.
- **Lane ownership was a collision-avoidance rule, not a capability limit;**
  the owner can direct any tool across domains. In the repo-first setup, domains
  are documented in `WORKFLOW.md`; the owner sets priorities.
- **Tool adapters:** root `AGENTS.md` is the universal entrypoint. Verify each
  new tool's auto-read convention (Hermes/Antigravity) and add only a thin
  pointer if needed — never fork canonical docs per tool.
- **Kiro Crew memory/lessons do not transfer** to Hermes/Antigravity; durable
  rules live in repo docs. Migration captured key memory facts on 2026-12-17.
