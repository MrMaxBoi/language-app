---
status: current
owner: core
last_verified: 2026-12-17
verified_against: 21ca735 + uncommitted working tree (2026-12-17)
---

# Architecture

Kokoro/Hakanai is an Express + MongoDB learning backend with two clients:
the **Expo React Native mobile app** (primary learner-facing direction) and the
**Vite React web app** (learner flows + deep analytics/engine debugging).

```text
Expo mobile app ----\
                     -> Express API -> sessions / roadmap / lessons / recommendations
React web app ------/                     |
                                          v
                       Questions / Attempts / SkillState / Memory
                       KnowledgeCoverage / QuestionExposure / ReviewTask / Session
                                          |
                                          v
                                   MongoDB Atlas
```

Roadmap decides *what* to study; the adaptive engine decides *which questions*
fit the learner now. The roadmap constrains adaptation, it does not replace it.

## Repo layout

- `backend/server.js` — Express entry; mounts `/api/sessions`, `/api/analytics`,
  `/api/memory`, `/api/recommendations`, `/api/debug`, `/api/roadmap`,
  `/api/learner-state`, `/api/review-tasks`, `/api/lessons`. Listens on
  `PORT` (default 5050) and `HOST` (default `0.0.0.0`); serves `frontend/dist`
  in production.
- `backend/controllers/` — request handlers (session, lesson, roadmap,
  learner-state, review tasks, recommendations, analytics, memory, debug).
- `backend/services/` — domain logic: selection, session, session length, skill
  state, memory, decay, review tasks, review session builder, roadmap,
  recommendations, analytics, analysis, AI feedback.
- `backend/models/` — Mongoose schemas: `Attempt`, `SkillState`, `Skill`,
  `Memory`, `KnowledgeCoverage`, `QuestionExposure`, `ReviewTask`, `Session`,
  `Question`.
- `backend/data/` — curriculum and content: `skillGraph.js`, `concepts.js`,
  `roadmap.js`, `roadmapBuilder.js`, `roadmaps/japaneseFoundations.js`,
  `lessonContent/`, `questions/` source packs, `curatedQuestionOptions.js`.
- `backend/scripts/` — validators, audits, migrations, backfills.
- `backend/seeds/question.seed.js` — Atlas seed/reset.
- `frontend/` — Vite React web app; `mobile/` — Expo app.
- `docs/project/` — canonical context (see `INDEX.md`).

## API surface

| Area | Endpoints |
|---|---|
| Sessions | `POST /api/sessions/start`, `POST /api/sessions/:id/answer`, `POST /api/sessions/:id/extend`, `POST /api/sessions/:id/complete`, `GET /api/sessions/:id/report`, `GET /api/sessions/questions/:questionId/answer` |
| Lessons | `GET /api/lessons/:lessonId/content` (validated teaching content; does not change learner state) |
| Roadmap | `GET /api/roadmap?userId=&roadmapId=` |
| Recommendations | `GET /api/recommendations/home/:userId`, `GET /api/recommendations/explain/:userId` |
| Learner state | `GET /api/learner-state/:userId` |
| Review tasks | `GET /api/review-tasks/:userId`, `GET /api/review-tasks/task/:id` |
| Memory / analytics | `GET /api/memory/:userId`, `GET /api/analytics/:userId` |
| Debug | `GET /api/debug/learning-state/:userId`, `/selection-report/:userId`, `/adaptive-health/:userId`, `/coverage/:userId`, `/engine-intelligence/:userId` |

Sessions carry a `roadmap` mode: `adaptive`, `roadmap_lesson`, `review`, or
`daily_review`. Mobile currently hard-codes `userId: 'guest'`; there is no auth
or profile selection yet.

## Learner-state models

- **SkillState** — mastery/attempts/accuracy/confidence per canonical `skillId`
  (e.g. `particles.topic_wa`, `vocab.transportation`). Skill-based rather than
  category-based: each skill is something measurable.
- **Memory** — memory strength, forgetting curve/decay, review urgency, last
  reviewed; high mastery can coexist with low memory strength.
- **KnowledgeCoverage** — what has actually been exposed/taught; prevents
  treating never-studied material as "weak".
- **QuestionExposure** — question-level exposure; reduces repetition, improves
  diversity, avoids monopolisation, preserves exploration.
- **Attempt** — historical answer record linked to stable `questionId` and
  `skillId`; raw evidence for mastery, memory, coverage and future replay/retune.
- **ReviewTask** — concrete review action created from mistakes and due memories,
  cleared per targeted skill when conditions are met.
- **Session** — a practice/review session with question plan, answers, roadmap
  context, adaptive length fields and completion report.
- **Question** — DB copy of source packs; runtime identity is `questionId`
  (not Mongo `_id`).

Skill graph: 39 skills across Foundation, Vocabulary, Conversation, Particles,
Grammar, Verbs, Adjectives and Reading strands, with prerequisites, JLPT level
and skill-path context. `backend/data/concepts.js` defines fine-grained
Foundation concepts (102 planned; e.g. `kana.hiragana.a`). The graph is the
future knowledge-graph foundation but the `links` word-network collection is
unbuilt (v2).

## Adaptive question selection (frozen for beta)

`backend/services/questionSelection.service.js` (~1,544 lines) is the core
engine. It performs weighted random / softmax sampling rather than deterministic
selection, considering:

- weak skill mastery and recent mistakes;
- memory decay and due reviews;
- coverage gaps and prerequisite readiness/gating;
- question exposure penalties (diversity/anti-monopoly);
- persona weighting;
- difficulty by learner stage (`cold_start`, `foundation_building`,
  `core_practice`, `adaptive_review`, `advanced_expansion`);
- remediation targets (e.g. weak-skill remediation slots);
- optional lesson scope: explicit `lessonIds` first, skill-scoped selection as a
  compatibility fallback.

`buildQuestionFromSource` and the final response field whitelist pass through
`questionType`, `options`, `cognitiveType`, `audioText`, and concept metadata.
`getLearnerStageSignals` reuses stage logic for session-length decisions.
The engine also loads past attempt records so raw history is available for
future replay/retune.

**Frozen decision (2026-11-06/17):** do not expand the engine for the beta. The
engine is ahead of the content; with one thin lesson it has little to adapt
between. Fix content/moments first. Record engine ideas in `DECISIONS.md`.

## Adaptive session length and the extend cap

`backend/services/sessionLength.service.js` (dependency-free, unit-testable):

- Base starting size by learner stage: `cold_start` 3, `foundation_building` 3,
  `core_practice` 4, `adaptive_review` 5, `advanced_expansion` 5.
- `+1` (max 6) when the learner has a known weak skill in the lesson's scope.
- Clamped 3–6 and never more questions than exist in the lesson scope.
- `/start` returns a `sessionLength` block; the Session stores
  `roadmap.plannedQuestionCount` and `roadmap.startingQuestionCount`.

`allowedExtendCount({ currentSize, requested, maxPerExtend = 3 })` enforces the
hard cap of 6 against **issued** size (start + prior extends), **not answered
count** — fixing the earlier bug where a 5-start session could extend to 8.
`POST /api/sessions/:id/extend` accepts `{ count: 1-3 }`, returns fresh repair
questions excluding already-asked (`{ questions, added, currentSize,
plannedQuestionCount, max }`); `added` may be less than requested or 0, so the
client must rely on `added` and the returned array.

Lesson completion threshold in `roadmap.service.js` is intentionally a separate
cross-session mastery rule and was left untouched by the length change.
Daily Review keeps its own length rules (`reviewSessionBuilder.service.js`).

## Review / memory services

- `memory.service.js` updates memory after an attempt; `decay.service.js` applies
  memory decay.
- `reviewTask.service.js` creates mistake/memory/weak-skill tasks, syncs due
  memory tasks, and evaluates task clearing per skill — overall session accuracy
  does not clear unrelated tasks.
- `reviewSessionBuilder.service.js` builds guided Daily Review sessions from
  active tasks (prioritises active tasks, merges duplicate skill targets, sizes
  from 5–30, estimates minutes, groups by roadmap area, exposes skill-level
  detail).
- One completed Daily Review is allowed per learner per server-local calendar
  day. The mobile Review tab is still a placeholder surface; the guided review
  UI/beta scope is the open decision recorded in `PRODUCT.md` / `DECISIONS.md`.

## Mobile app (`mobile/`)

- **Stack (trust `mobile/package.json`):** Expo SDK 58, React Native 0.88,
  React 19.3, expo-router with typed routes, Zustand, react-native-reanimated,
  react-native-svg, expo-speech, expo-haptics, expo-image. New Architecture
  enabled; portrait-only; fixed light warm-paper theme. Older README/DESIGN
  claims of SDK 54 are stale and were removed in the migration.
- **Routes:** root Stack with `(tabs)` anchor:
  - tabs: `Map` (`(tabs)/index.tsx`), `Review`, `Progress`, `Profile`
    (Review/Progress/Profile are product-direction placeholders in the current
    slice);
  - stack: `lesson/[lessonId]` (data-driven teaching player), `session` (graded
    question loop), `result` (completion summary).
- **Map home:** wordmark + progress pill opening roadmap selector; Review of the
  Day strip/preview sheet; roadmap units/nodes with lesson statuses
  (completed/current/in_progress/unlocked/locked/coming_soon); lesson detail
  sheet with start/review actions; roadmap selector for
  `japanese-foundations` vs `n5-foundation` (default `n5-foundation` in current
  params; Foundations is the beta path).
- **State:** `mobile/store/session-store.ts` (Zustand): active session lifecycle
  `startLesson`, `startDailyReview`, `submitAnswer`, `nextQuestion`,
  `completeSession`, `extendSession`, `reset`; roadmap/recommendation data is
  fetched locally on screen focus. Teaching steps are rendered by the lesson
  screen and do not call attempt-writing endpoints.
- **API layer:** `mobile/services/kokoro-api.ts` uses `fetch` with a 12s
  AbortController timeout, unwraps `{ success, data, message }`, and derives the
  backend host from the Expo dev server (`Constants.expoConfig.hostUri`,
  `expoGoConfig.debuggerHost`, `linkingUri`, web `window.location.hostname`) on
  port 5050. It currently does **not** read `EXPO_PUBLIC_API_URL` even though
  `mobile/.env.example` still mentions it; tunnel mode does not work, and after
  switching networks restart Expo with `npx expo start -c`.
- **Dev preview path:** committed WIP checkpoint `70b93d3` adds a `__DEV__`-only
  "Preview (dev) — skip the lock" affordance for locked lessons:
  `startLesson(lessonId, { allowLocked: true })` and `preview=1` route param;
  compiled out of release builds (not device-tested).
- **Design tokens:** `mobile/constants/kokoro-theme.ts` owns `palette`
  (warm paper canvas `#F7F2E8`, surface `#FFFCF6`, ink `#292620`, muted `#746E65`,
  line `#D8CEC0`, terracotta accent `#B74635`, accentSoft `#F3DED6`, gold
  `#C58B37`/goldSoft `#F5E8C8`, success `#4E755B`/successSoft `#DFEADF`, locked
  `#C9C2B8`, danger `#A84238`, indigo for moments), `type` (Georgia/serif display
  + system body) and `shadow`. Use `kokoro-theme.ts`, not the leftover Expo
  template `constants/theme.ts`. Klee One kana font is bundled under
  `mobile/assets/fonts/`.
- **Lesson components:** `components/lesson/` has `kana-page-layout.tsx`,
  `kana-hub.tsx`, `character-trace-step.tsx`, `moment-step.tsx`,
  `scene-step.tsx`, `synthesis-step.tsx`; screens use `lesson-detail-sheet`,
  `review-of-day-strip`, `review-preview-sheet`, `roadmap-unit`,
  `roadmap-node`, `roadmap-selector-sheet`. Template residue (`themed-*`,
  `parallax-scroll-view`, `hello-wave`, `external-link`, `ui/*`, `hooks/
  use-color-scheme*`) is not product visual language; `haptic-tab.tsx` is used.

## Web app (`frontend/`)

Vite React app, useful for browser testing, deeper reports and engine
inspection. Routes: `/` (learner home), `/roadmap`, `/session`, `/result`,
`/review`, `/insights`, `/report`, `/engine` (developer adaptive-engine
diagnostics). It shares the same REST API and is not the primary beta client.

## Verification / tests

- Backend tests: `backend/tests/` includes
  `sessionLength.decide.test.js` (17 assertions on session length + extend cap),
  `buildQuestionFromSource.passthrough.test.js`, stress/calibration scripts and
  archived reports.
- Web: `npm run lint --prefix frontend`, `npm run build --prefix frontend`.
- Mobile: `npm run mobile:typecheck`, `npm run mobile:lint`,
  `cd mobile && npx expo export --platform web`.
- Content/data: `npm run validate:lesson-content`, `npm run validate:questions`,
  plus audit scripts listed in `QUESTIONS.md`.
- Local dev: `npm run dev` (backend `:5050`, needs Atlas `.env`);
  `npm run mobile:start` (Expo; auto LAN address).
