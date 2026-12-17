# Kokoro → Hakanai

Kokoro (target brand: **Hakanai**, 儚い) is a roadmap-first Japanese learning
application that combines structured lessons with adaptive practice, persistent
learner state, memory-aware review, and small authored "golden-hour" moments.
`Kokoro` is the current code/app name; the Hakanai rebrand is queued behind the
current lesson work.

> **Agents:** read `AGENTS.md` and `docs/project/INDEX.md` first. The
> repository is the only source of project truth; old chat history and deleted
> docs are not.

The project contains:

- An Express + MongoDB learning backend (`backend/`)
- A Vite React web app (`frontend/`) for learner flows, analytics, engine
  debugging
- An Expo React Native mobile app (`mobile/`) — the primary learner-facing
  direction
- Canonical project context in `docs/project/`

This is an active prototype / beta build, not yet a production-ready course.

## Product model

```text
Roadmap        -> what the learner is ready to study
Lesson         -> the skill group being taught / practised
Adaptive engine -> which questions fit the learner now
Memory         -> what may be forgotten
ReviewTask     -> what needs a concrete review action
Recommendation -> what the learner should do next and why
```

The adaptive engine remains active inside roadmap lessons and review sessions.
The roadmap constrains adaptation; it does not replace it.

## Current state (verified 2026-12-17 from local source)

- **Beta path:** Japanese Foundations — 5 units / 23 planned lessons; 3 content-
  ready lessons: **Hiragana Vowels** (content v10, frozen), **K-row** (content
  v3), **S-row** (content v2). K-row/S-row work is committed as WIP checkpoint
  `70b93d3` (merged with docs; not yet device-verified); see
  `docs/project/STATE.md`.
- **Lesson content validator:** 3 lessons / 59 steps pass.
- **Question source:** 406 questions across 39 packs; 362 placed in at least one
  lesson; 60 concept-tagged. Vowels and K-row pools are layer-tagged
  (5 recognition / 5 production / 5 connection each); S-row's 15 questions are
  still the older untagged drill pattern.
- **Adaptive engine:** weighted random selection, mastery/memory/coverage/
  exposure tracking, prerequisite gating, remediation, learner-stage difficulty,
  adaptive session size (3–6, extend cap 6).
- **Review backend:** memory/ReviewTask/guided Daily Review services exist;
  mobile Review/Progress/Profile tabs are still placeholders.
- **Mobile:** Expo SDK 58 / React Native 0.88; Map, teaching lesson, session,
  result flows wired to the backend; guest user only; no auth.
- Multiple roadmaps: `japanese-foundations` (pre-N5 beta path) and
  `n5-foundation` (8 units / 33 lessons, default API roadmap).

Open/active work and risk items live in `docs/project/STATE.md` and
`docs/project/KNOWN_ISSUES.md` (e.g. the open decision on honest review in the
beta, S-row device test/fluent checks, audio vowel-length exactness, whole-app
component consistency/moment restructure).

## Applications

### Mobile learner app (`mobile/`)

- Roadmap-first Map home, lesson detail sheet, roadmap selector
- Data-driven teaching lessons: character focus, ordered AnimCJK tracing,
  synthesis words, interactive golden-hour moments, recap
- Real roadmap lesson and Daily Review start flows
- Native question session with immediate feedback, result screen
- Bottom tabs: Map, Review, Progress, Profile (last three are placeholders)

### Web app (`frontend/`)

Useful for browser testing, deeper reporting and engine inspection. Routes:
`/`, `/roadmap`, `/session`, `/result`, `/review`, `/insights`, `/report`,
`/engine` (developer adaptive-engine diagnostics).

## Architecture

```text
Expo mobile app ----\
                     -> Express API -> sessions / roadmap / lessons / recommendations
React web app ------/                     |
                                          v
                       Questions / Attempts / SkillState / Memory
                       KnowledgeCoverage / QuestionExposure / ReviewTask
                                          |
                                          v
                                   MongoDB Atlas
```

Key backend areas:
- `backend/controllers/session.controller.js` — session start, answer, extend,
  completion, reports
- `backend/services/questionSelection.service.js` — adaptive and lesson-scoped
  selection (frozen for beta)
- `backend/services/sessionLength.service.js` — adaptive starting size + extend
  cap
- `backend/services/roadmap.service.js` — lesson progress/unlocking and content
  readiness
- `backend/services/skillState.service.js` — persistent skill summaries
- `backend/services/reviewTask.service.js` / `reviewSessionBuilder.service.js` —
  review tasks and guided Daily Review
- `backend/services/recommendation.service.js` — learner-facing next actions
- `backend/data/lessonContent/` — version-controlled teaching sequences
- `backend/data/questions/` — version-controlled question source packs (seed /
  fallback; Atlas is runtime)

Full detail: `docs/project/ARCHITECTURE.md`.

## Getting started

### 1. Install dependencies

```bash
npm install
npm install --prefix frontend
npm install --prefix mobile
```

### 2. Configure the backend

Create a root `.env` file:

```env
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/kokoro-dev
PORT=5050
```

Never commit the real `.env` file or Atlas credentials.

### 3. Run

Backend:
```bash
npm run dev
```

Web application:
```bash
npm run dev --prefix frontend
```

Mobile application:
```bash
npm run mobile:start
```

The mobile API host is derived at runtime from the Expo dev server address on
port 5050; the phone and Mac must be on the same local network. `EXPO_PUBLIC_API_URL`
in `mobile/.env.example` is not read by the current client. After switching
networks restart Expo with `npx expo start -c`.

## Data and audit commands

```bash
npm run validate:questions
npm run validate:lesson-content
npm run sync:question-source:dry-run
npm run seed:questions:dry-run
npm run seed:questions             # upsert; leaves retired IDs live
npm run seed:questions:reset       # WIPES questions collection + reinserts source
npm run audit:question-bank
npm run audit:question-types
npm run audit:question-options
npm run report:skill-gaps
npm run migrate:question-options:dry-run   # inspect before applying
npm run migrate:curated-options:dry-run
npm run migrate:question-types:dry-run
```

Learner data:
```bash
npm run audit:learner -- guest
npm run backfill:attempt-user-ids:dry-run
npm run audit:skill-duplicates
npm run merge:skill-duplicates
```

See `docs/project/QUESTIONS.md` for seeding semantics and edge cases.

## Verification

Web:
```bash
npm run lint --prefix frontend
npm run build --prefix frontend
```

Mobile:
```bash
npm run mobile:lint
npm run mobile:typecheck
cd mobile && npx expo export --platform web
```

## Documentation

Canonical project context (agents and humans):
- `AGENTS.md` — hard rules, read order, commands
- `docs/project/INDEX.md` — map of all canonical docs
- `docs/project/STATE.md` — current snapshot, priorities, open decisions
- `docs/project/PRODUCT.md`, `ARCHITECTURE.md`, `LESSONS_AND_MOMENTS.md`,
  `QUESTIONS.md`, `ROADMAP.md`, `DECISIONS.md`, `KNOWN_ISSUES.md`,
  `WORKFLOW.md`, `GLOSSARY.md`, `DONE_LOG.md`

Older `docs/*.md`, Kiro charter/audit files, and `mobile/DESIGN.md` were merged
into this tree and deleted on 2026-12-17; use git history only if you need the
old text.
