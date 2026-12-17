---
status: current
owner: planning
last_verified: 2026-12-18
verified_against: antigravity/s-row-question-pool (2026-12-18)
---

# Done Log

_Newest first. Dated history. Append when something is actually done; update
bounds in `STATE.md` separately. Pre-2026-10-31 history is in git log._

- 2026-12-18 — [Question Bank] Rebuilt the S-row question pool in
  `backend/data/questions/foundation/hiragana.js` on the v2 layer pattern
  (`antigravity/s-row-question-pool`). Replaced the 15 old untagged
  auto-generated S-row drills (and removed the now-unused `createRowQuestions`
  helpers) with 15 factory-built questions (`createSRowQuestion`,
  `q_foundations_hiragana_s_row_101-115`): 5 recognition (`4e/1m`, `101` `さ` vs
  `き` look-alike, romaji in this layer only), 5 production (`2e/2m/1h`, all 5
  with `audioText`, `110` ear-only), 5 connection (`1e/3m/1h`: `すし`, `そら`,
  `さけ`, `おおさか`, plus `115` `えき` K-row callback; no romaji, no
  hidden-meaning inference defects, no re-skin pairs). Lesson mapping preserved
  (`["lesson-hiragana-recognition", "foundations-hiragana-s-row"]`); bank total
  stays 406 (`lesson-hiragana-recognition` 50; source `cognitiveType` now 15/15/15
  tagged, 361 none). Verified: `npm run validate:questions` (406/39),
  `npm run seed:questions:dry-run` (406 ready), `npm run validate:lesson-content`
  (3/59), and `buildQuestionFromSource.passthrough.test.js` (5 assertions).
  **Atlas not seeded** — retiring old S-row drill IDs in Atlas awaits owner
  approval for `seed:questions:reset`.

- 2026-12-17 — [Repo handoff] Committed the lesson/moment WIP as checkpoint
  `70b93d3` on `feature/intelligent-vowels` (validators pass; S-row untested,
  placeholder `すし` moment, S-row pool untagged), pushed `feature/intelligent-vowels`
  and `docs/repo-first-context` (`da25eb5`), merged docs into
  `feature/intelligent-vowels` at `0653669`, and pushed. Working tree clean.
  Not release-ready; fresh-agent test still pending.

- 2026-12-17 — [Migration] Repository-first context migration: created
  `AGENTS.md` + `docs/project/*`; merged and deleted old `docs/*.md`, Kiro
  charters, `QUESTION-AUDIT.md`, `VOWELS-MOMENT-CHECKS.md`, `mobile/DESIGN.md`;
  made `.kiro/priorities/PRIORITIES.md` and `.kiro/steering/kokoro-workflow.md`
  pointer-only; updated root/mobile READMEs. Validators re-run (3 lessons / 59
  steps; 406 questions / 39 packs). Did not touch uncommitted feature WIP.

- 2026-11-20 — [Product] Parked more v2 + logged a beta-usable design note, from
  Chan's register/settings brainstorm. (1) Golden-hour archive parked entry
  expanded with register variants as PAIRED moments (not a one-scene toggle —
  corrected as unrealistic because a konbini cashier is always polite) and a
  register note in the tap dictionary. (2) New moment SETTING rule under
  Product proposals: moments happen in mundane Japanese places
  (konbini/station/izakaya), obey Moment rule v2, work at Vowels level today
  with no new system (konbini いいえ example), register variants stay v2. No
  plans changed; testing deferred by Chan (implementing features first).
  Nothing in Today/backlog touched.

- 2026-11-19 — [Question Bank] Today Step 3, あい fix done.
  `q_foundations_hiragana_vowels_023` now names the meaning outright ("Grandma
  writes the word for love on Hana's birthday card") instead of asking the
  learner to infer a feeling; difficulty `hard` → `medium` (the old hardness was
  the inference itself; connection is now 1e/4m/0h, the hard rung stays in
  production 028). Scanned the other 14 Vowels questions: none has the
  hidden-meaning defect — 019/020/029/030 each pin the meaning with a concrete
  scene (019/029 and 020/030 are re-skins of each other, flagged but left alone
  because Vowels is frozen). `validate:questions` 406/39 passed; one
  `seed:questions:reset` (Atlas 406). Verified in Atlas: new prompt, `medium`,
  `connection`. No lesson content or moment-checks touched.

- 2026-11-19 — [Owner/Max] **Moment authoring rule, now standing for every
  future lesson.** A moment check (and a lesson moment) must be unique twice
  over: the **situation** is one the lesson never shows, and the **sentence**
  is new too — never a re-skin of the Vowels lines, never reused between checks.
  Each new sentence should carry something different to learn: another word,
  another word order, a particle, a set phrase, a register. Tests transfer AND
  widens the language instead of rehearsing one line.

- 2026-11-19 — [Plan] **Vowels milestone CLOSED by Max's decision to move on.**
  Phone pass done (trace centring, moments with sound, Reduce Motion); fluent
  speaker confirmed both moment lines natural; Max's beginner run understood the
  words without romaji, so learning outcome 4b is accepted. Recorded honestly as
  a decision, not a formal 3-check pass — the rewritten checks were never run.
  Vowels is now frozen for good. Focus moves to K-row (Step 5). The Question
  Bank's あい fix landed the same day; still open is only Lesson Design's
  moment-checks rewrite under the new uniqueness rule (later closed as
  superseded 2026-11-20).

- 2026-11-17 — [Lesson Design] Interactive golden-hour moment built (Today Step
  3). Shipped Max's approved v2, not the lone-word version: a real spoken line
  with one blank, English narration that never names the answer (rule for every
  future moment: swap in the meaning — the line must still read naturally, and
  unreadable kana are glossed, never tested), an illustration carrying the
  meaning, and two look-alike kana chips (うえ/えう, あお/おあ), order fixed per
  moment by a stable hash. Correct pick fills the blank in its colour, plays the
  whole line, marks the moment with the badge, then a meaning bubble anchored
  to the word opens once by itself (tap anywhere to dismiss; tap the word to
  reopen). Reading sits above each tappable word as furigana, and one drawn
  dashed rule per word at a shared height replaces `textDecoration` (dot size/
  height varied with font size). Glosses ほら/だねえ carry romaji. Recap replays
  both quotes. Content v10; types, validator and component updated. Verified:
  typecheck, component lint, content validator. Known gaps at the time: not
  seen on device since the furigana/bubble pass; no fluent-speaker check on the
  two lines (both later confirmed 2026-11-19); web simulator layout-event gap
  (later reworked to measure always-mounted siblings). Not committed.

- 2026-11-16 — [Plan] Placed the interactive-moments item as Today Step 3,
  framed as the reusable golden-hour moment pattern (Max: core feature across
  the roadmap). Beginner got all Vowels questions right, so the pool is
  validated. Outcome check moves to Step 4 with a new beginner; K-row is Step 5.
  K-row callback card deferred to K-row. あい fix sent to Question Bank.

- 2026-11-16 — [Lesson Design] Beginner usability test (2026-11-12, no Japanese
  at all) sorted. Lesson UX 8.5/10, felt productive, not bored. Moment checks:
  not reported yet. Logged the interactive-moments item in the UX backlog
  (needs Plan). Handoffs, not yet sent: **Question Bank** — the あい question is
  too indirect; name the meaning outright, check all 15 Vowels questions.
  **Core + mobile** — sound inconsistent; long/short vowels must be exact
  (pre-recorded/generated clips, decide before vocab lessons). **Core + QB** —
  deliberate reinforcement: same word asked from the other direction later in a
  session. **Product** — roadmap reads generic/Duolingo-like (low, v2 graph
  map); preview: keep showing the kana, keep moments as the surprise (tester
  prefers structure).

- 2026-11-12 — [Product] Usability test 2 logged (SWE student, technical lens):
  flow fine, immersion 8/10, hub ignored again (2/2) → beta verdict unchanged;
  optional right/wrong cue noted for after K-row; "hub of all things" folded
  into the v2 graph-hub entry. Not the Step 3 moment check. Today unchanged.

- 2026-11-09 — [Plan] Steps 1 and 2 complete across all lanes. Ticked them in
  Today and added a phone pass before the beginner test, since neither the trace
  fix nor the moments had been seen on a device. Nothing from steps 1–2 committed
  yet.

- 2026-11-09 — [Lesson Design] Today step 2, scene rework, built in the app
  (session 2 of 2). New `moment` step type (`components/lesson/moment-step.tsx`,
  type + validator): diglot sentence fading in by phrase, Japanese word last in
  its line, large Klee One, terracotta / new `palette.indigo`, sound as it lands,
  gold half-sun badge top right, small grey romaji last, reduce-motion = one
  fade. Lesson content v9: `moment-ue` after `trace-o`, `moment-ao` replaces
  `scene-rooftop`. tsc clean, no new lint errors, content validator passes,
  backend serves v9. Not yet seen on phone.

- 2026-11-09 — [Lesson Design] Today step 1 done: Trace card centring. The
  stroke paths sit off-centre in their 1024 box (う −46, い −31, え −29 high);
  the view window now centres each kana's strokes, with touch and guide dot
  using the same origin (`character-trace-step.tsx`). Not yet seen on phone.

- 2026-11-09 — [Question Bank] Built the K-row pool to the Vowels standard
  (Today step 2). Retired the 15 auto-generated character/sound/pair drills,
  unlinked `mock_116` (kept on `lesson-hiragana-recognition`), added 15 new
  layer-tagged questions via a new `createKRowQuestion` factory: 5 recognition
  (105 medium look-alike, romaji this layer only), 5 production (audioText, ear,
  110 hard ear-only), 5 connection (golden-hour station: えき/あか/こえ/かお + an
  あお Vowels callback, no romaji). Spread rec 4e/1m · prod 2e/2m/1h · conn
  1e/3m/1h. `validate:questions` 406/39, one `seed:questions:reset`. Atlas
  verified: k-row=15, old drills gone, total still 406.
  `lesson-hiragana-recognition` = 50 questions, unchanged by this change: the
  15 new K-row questions dual-link to it, so removing 15 drills + unlinking
  mock_116 + adding 15 re-linking questions nets to the same 50.

- 2026-11-09 — [Core] Fixed the extend 6-question cap. `extendSession` was
  measuring headroom against answered count (`askedCount`), so a session that
  started at 5 but had few answers could extend to 8. Now it caps on ISSUED
  size (`plannedQuestionCount` → `startingQuestionCount` → askedCount fallback).
  Extracted the rule into a pure `allowedExtendCount` helper in
  `services/sessionLength.service.js`; controller uses it. Live-verified: a
  5-start session asked to extend by 3 now adds only 1 (→6); a session at 6 adds
  0. 8 new cap assertions in `tests/sessionLength.decide.test.js` (17 total,
  pass).

- 2026-11-09 — [Question Bank] Unlinked `mock_101` / `mock_115` (old-style,
  untagged recognition) from `foundations-hiragana-vowels`; both keep
  `lesson-hiragana-recognition`. `validate:questions` 406/39, then
  `seed:questions:reset`. Atlas verified: `foundations-hiragana-vowels` now maps
  to exactly the 15 designed Vowels questions, so the retired-style pair can't
  surface in the lesson or the moment checks. (Today step 1.)

- 2026-11-09 — [Plan] Split the Vowels milestone (approved by Max). Mechanics
  (4a) closed; learning outcome (4b) stays open until the moment checks run on
  the reworked scene. Placed the trace fix, extend-cap fix and mock_101/115
  unlink before K-row; two-moment scene rework time-boxed to two sessions,
  alongside the K-row question pool. The rework counts as the beta version of
  Product's moment card.

- 2026-11-09 — [Product] Logged the 2026-11-08 usability test (one friend) as an
  interpreted findings note for Lesson Design: romaji question (brand-level call),
  off-centre trace bug, hub "useless" (resolved — ambient, leave as is), moments
  page "generic" (confirms the moment-card proposal), vague "UI should improve"
  (not actioned). Character hub as a graph surface parked as a v2 idea.

- 2026-11-07 — [Lesson Design] Phone test, item A (fresh `guest`, 5 runs):
  clean run 3→3 ✅; 1 miss → 3 + 1 retry, no growth ✅; 2 misses → planned 5
  (+2 before retries) ✅ twice; audio plays, result screen opens, returns to
  Foundations ✅; result score counts first tries only, as designed ✅; leaving
  mid-session then reopening starts a fresh session without errors ✅ (resume
  is the existing UX backlog item). **Item A passed.** Backlog:
  `mock_101`/`mock_115` (old-style, untagged) still linked to
  `foundations-hiragana-vowels` → Question Bank; extend can pass 6 when start
  is 5 → Core. Item B (moment checks) not run yet.

- 2026-11-07 — [Lesson Design] Reset `guest` for the phone test (Max's request):
  all `guest` records in 8 collections (sessions, attempts, questionexposures,
  reviewtasks, skills, knowledgecoverages, memories, skillstates) re-labelled
  `userId: guest-archive-2026-11-07`, nothing deleted. Roadmap now shows guest
  as new (2 unlocked, 32 locked). Undo: set the userId back. **Core: note this.**

- 2026-11-07 — [Plan] Milestone items 1–3 done and committed (`435eb50`), Atlas
  reseeded. Today set to item 4, the phone test (mechanics run + moment checks).
  Housekeeping with Max's OK: ticked the two resolved Blocked items and closed
  Product's open "first real-world moment" question.

- 2026-11-07 — [Lesson Design] Mobile half of item 3: practice grows once on the
  2nd first-try miss (`/extend` count 2, silent, inserted before pending "One
  more look" retries; finishing waits for an in-flight extend; the store drops
  anything already in the session). Practice intro now says "A few short
  questions" (lesson content v8). tsc + lint clean; start/extend checked against
  the local backend (3 → 5). Phone runs (clean + struggling) still to do.

- 2026-11-07 — [Core] Adaptive session length, Core half. New
  `services/sessionLength.service.js` (`decideSessionLength`: stage→3-6, +1 for
  a weak skill in scope, floor 3 / ceil 6, never past the lesson pool). New
  `getLearnerStageSignals` export on `questionSelection.service.js` reuses the
  engine's stage logic with no full selection. `session.controller.js` now sizes
  the session adaptively (hard-coded `5` gone) and records
  `roadmap.plannedQuestionCount` / `startingQuestionCount` (added to
  `session.model.js`); `/start` returns a `sessionLength` block. Added
  `POST /api/sessions/:id/extend` (stub for the mobile grow turn): returns 1-3
  repair questions excluding already-asked, capped at 6. Unit test
  `tests/sessionLength.decide.test.js` (9 assertions, pass); live-verified:
  `/start` returns size+basis, `/extend` added 2 and capped at 6.
  `roadmap.service.js` completion rule left unchanged by design.

- 2026-11-07 — [Question Bank] Reseeded Atlas now that Core's passthrough is in.
  Verified `cognitiveType` + `audioText` in `question.model.js` and
  `buildQuestionFromSource`, then ran `npm run seed:questions:reset` (full
  rebuild). Collection is exactly 406; all stale vowel orphans (001–003,
  009–013) and the retired 014–018/021/022 are gone; the 15 Vowels questions
  carry their layer + difficulty spread and all 5 production questions have
  `audioText`. Phone test (Today item 4) is now unblocked.

- 2026-11-07 — [Core] Question passthrough DONE + verified on the live endpoint.
  `audioText` added to `models/question.model.js` (optional, no default). Both
  `audioText` (only when present) + `cognitiveType` (default `recognition`) now
  pass through BOTH shaping stages in `services/questionSelection.service.js`:
  `buildQuestionFromSource` AND the explicit field-whitelist `.map()` that
  builds the final API response (the real response shaper — the first fix alone
  was not enough). Reseed run by Question Bank. Verified against
  `POST /api/sessions/start` (foundations-hiragana-vowels, 10 runs): production
  questions return audioText 19/19 (あ い う え お), 0 questions missing
  cognitiveType, 0 retired IDs ever selected. Unit test
  `backend/tests/buildQuestionFromSource.passthrough.test.js` passes;
  `validate:questions` 406/39. Item 4 (phone test) unblocked.

- 2026-11-07 — [Core] Took ownership of the `Core Features` lane (was
  UNASSIGNED); updated the ownership lines in `PRIORITIES.md` and the steering
  file.

- 2026-11-07 — [Question Bank] Reworked the 15 Vowels practice questions in
  `foundation/hiragana.js` to the Question-philosophy rules: recognition 004–008
  (004→medium look-alike, explanations now name the tempting miss); production
  reworked into one-line rooftop situations, no longer repeating the in-lesson
  sound check (014–018 retired → new 024–028, audio kept); connection 021/022
  retired → new 029/030 with real situations, 019/020/023 kept. Added a
  `difficulty` param to the factory; spread per layer (rec 4e/1m, prod 2e/2m/1h,
  conn 1e/3m/1h). `npm run validate:questions` passes (406, unchanged). Drafted
  3 phone-test moment checks in `VOWELS-MOMENT-CHECKS.md` (not pooled, not
  seeded). Not seeded — Core passthrough + reseed were still blocking.

- 2026-11-06 — [Lesson Design] Vowels scene: golden-hour balloon, うえ / あお only
  (lesson content v7). Pool: 5 recognition, 5 production (by ear), 5 connection,
  tagged by `cognitiveType`; quiz screen plays `audioText` with a Hear button.

- 2026-11-06 — [Plan] Re-aligned priorities: the intelligent Vowels lesson is the
  milestone; visual structure frozen; acceptance outcome set (understand あお /
  うえ in context without romaji). Lesson redesign was committed 2026-10-31 as
  `1e9477b`, so the uncommitted-work risk is closed.

- 2026-11-06 — [Product] Question philosophy set: lessons should **rehearse the
  moment, not test the symbol** — daily-life context is the lesson. Three layers
  (recognition/production/connection), adaptive count, three-question test.
  Recorded in brief for Plan. Open: Max to name the first real-world moment.

- 2026-11-02 — [Product] Brand approved: Kokoro → **Hakanai** (儚い) — the arrival,
  not impermanence. Word-only mark, no mascot. Brief recorded; migration raised
  as a Product proposal for Plan.

- 2026-10-31 — Set up the three-chat workflow, checklist, and workflow steering
  file.

## Post-log note (working tree, not in old Done log)

- 2026-11-23 — Lesson forward standard set from Vowels and applied to K-row
  (K-row v3); S-row v2 rewritten on the same shape (2026-11-27), with S-row's
  `すし` moment left as an explicit placeholder. All 15 kana tracing paths added
  from AnimCJK. Validator supports `callback: true` moments. Uncommitted.
- 2026-11-24 — `__DEV__`-only locked-lesson preview path added (uncommitted, not
  device-tested).
- 2026-12-08 — Status check: Vowels v10 frozen, K-row v3 structurally
  device-checked by Chan, S-row v2 built but never device-tested; remaining work
  named as whole-app component consistency pass + whole-app moment restructure.
