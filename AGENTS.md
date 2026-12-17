# AGENTS.md — Hakanai project contract

Hakanai (current code name: **Kokoro** until the queued rebrand lands) is a
roadmap-first Japanese learning app that teaches hiragana through small,
authored "golden-hour" moments. **The repo is the only source of project
truth**; chats and tool histories are execution surfaces, not storage.

## Read this first (tiered context)

1. This file — the hard rules and read order.
2. `docs/project/INDEX.md` — what lives where and how fresh each doc is.
3. `docs/project/STATE.md` — what is true right now and what is being worked on.
4. Read only the domain docs your task touches:

| Task touches | Read |
|---|---|
| Product scope, brand, beta, moments intent | `docs/project/PRODUCT.md` |
| Backend/API/engine/mobile/web architecture | `docs/project/ARCHITECTURE.md` |
| Lesson content, step types, moments, tracing, lesson UI | `docs/project/LESSONS_AND_MOMENTS.md` |
| Question packs, seeding, Atlas, audits | `docs/project/QUESTIONS.md` |
| Roadmaps, lessons, unlocking, content readiness | `docs/project/ROADMAP.md` |
| How tools/agents work together, definition of done | `docs/project/WORKFLOW.md` |
| Current risks, edge cases, stale things to ignore | `docs/project/KNOWN_ISSUES.md` |
| Why a choice was made / what was rejected | `docs/project/DECISIONS.md` |
| Domain vocabulary | `docs/project/GLOSSARY.md` |

Do not read deleted historical docs from chat memory; use git history only if
you specifically need the old text. Generated reports under `backend/tests/*.md`
are evidence snapshots, not truth — regenerate them before trusting numbers.

## Non-negotiable project rules

- **Adaptive engine is frozen for the beta.** Do not expand or redesign
  `backend/services/questionSelection.service.js` (~1,544 lines). The priority is
  validating and deepening the mobile learner flow. Record any engine question in
  `DECISIONS.md` / `STATE.md` instead of changing it unprompted.
- **Vowels lesson is frozen** (closed 2026-11-19). No broad visual, copy, or
  spacing polish on `hiraganaVowels.js` unless the owner asks. K-row and S-row
  follow the Vowels lesson shape; the working visual structure is frozen too.
- **Teaching interactions are local-only.** Focus, tracing, synthesis, guided
  checks inside a lesson, and moments do not create Attempts or update
  SkillState/Memory. Only scored practice sessions write learner evidence.
- **Moment authoring rules are strict** (full detail in
  `LESSONS_AND_MOMENTS.md`):
  - English narration sets a mundane Japanese scene; Japanese is only the
    character's real spoken line, never a word dropped into English narration.
  - One blank on the learned word; unlearned parts are glossed via tap/tap-popup,
    never tested.
  - English narration must never name the answer; distractors are look-alike /
    sound-alike kana.
  - Every moment situation AND sentence must be new — never a re-skin of an
    earlier line (uniqueness rule).
  - A cross-lesson callback moment must set `callback: true` and reference a
    prior lesson's concepts; it rehearses, never teaches, and must not widen the
    lesson's roadmap concept scope.
  - Every new moment line needs a fluent-speaker check before shipping.
- **Question bank single source of truth** is the version-controlled source packs
  under `backend/data/questions/`. Atlas is the runtime source. Never routinely
  author directly in Atlas. `npm run seed:questions` is upsert-only (retired IDs
  stay live); `npm run seed:questions:reset` deletes the whole collection and
  reinserts source. See `QUESTIONS.md`.
- **Lesson content validator is a gate.** Lesson step concept IDs must stay
  inside the lesson's roadmap concept scope (except `callback: true` moments).
  Run `npm run validate:lesson-content` for any lesson-content change.
- **Mobile stack is Expo SDK 58 / React Native 0.88** (see `mobile/package.json`,
  not old README/DESIGN claims of SDK 54). Read the exact versioned docs at
  https://docs.expo.dev/versions/v58.0.0/ before writing mobile code. The
  untracked/gitignored `mobile/AGENTS.md` is local scaffolding (updated locally
  to v58; new clones won't have it); treat this file and `mobile/package.json`
  as authoritative.
- **No secrets in git.** Never commit `.env`, Atlas URIs, or other credentials.
  `EXPO_PUBLIC_*` values are public config only. Mobile derives the backend host
  from the Expo dev server at runtime; it does not currently read
  `EXPO_PUBLIC_API_URL` despite `mobile/.env.example`.
- **Planning before implementation.** For any multi-part feature or redesign,
  list open decisions with a recommended option each and wait for the owner's
  approval before coding. Do not silently move work into beta scope.
- **Scope guard.** Ask "If this is missing, does the beta stop proving the
  soul?" If no, it is v2 and belongs in `PRODUCT.md` Parked, not Today.
- **Never mix migration/doc work with uncommitted feature work.** Commit only
  the files you touched; do not stash or discard someone else's WIP.

## Brand and naming

- Target brand: **Hakanai (儚い)** — the fleeting, yearned-for future moment.
  Current code identifiers, app IDs and visible copy still say **Kokoro**.
- Rebrand is queued behind K-row and is its own focused migration; record it,
  don't randomly rename identifiers mid-feature.
- Decision filter: "Does this bring the user closer to that moment — or just
  keep them on the app?" No mascot, no streaks, no hearts, no cartoon noise.

## Commands (from repo root unless noted)

```bash
npm run dev                     # backend on :5050
npm run mobile:start            # Expo, auto-detects Mac LAN address
npm run validate:lesson-content # lesson content gate
npm run validate:questions      # question source gate
npm run mobile:typecheck
npm run mobile:lint
npm run seed:questions:dry-run  # read-only seed check
npm run seed:questions          # upsert Atlas (leaves retired IDs)
npm run seed:questions:reset    # WIPE questions collection + reinsert source
```

Full command/audit reference lives in `QUESTIONS.md` and `README.md`.

## Working agreement

- Owner sets priorities in `docs/project/STATE.md` (or asks an agent to update it).
  Any agent may append a Done entry and propose items; only the owner
  re-prioritises.
- **Definition of done:** code + validation/tests + updated canonical docs in the
  same change. If you learn a durable rule, edge case, or decision, write it in
  the right `docs/project/` file (or `DECISIONS.md`) and update `last_verified`.
  If it is only in a chat, it does not exist for the next tool.
- Use a feature branch; push the branch and open a PR; never force-push a
  protected branch. Current shared integration branch: `feature/intelligent-vowels`
  (`0653669`, includes the docs migration + lesson WIP); `docs/repo-first-context`
  has the isolated docs commit (`da25eb5`).
- Tool roles and the full repository-first workflow are in `WORKFLOW.md`.
