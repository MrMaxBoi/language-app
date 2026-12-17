---
status: current
owner: migration
last_verified: 2026-12-17
verified_against: 21ca735 + uncommitted working tree (2026-12-17)
---

# Decision Log

Append-only. New decisions get a new ID; never rewrite history — mark a decision
`superseded by D-xxx` when it changes. Include the rejected alternatives so the
next tool does not re-walk them.

Statuses: `accepted`, `open`, `proposed`, `superseded`.

---

### D-001 — Brand name Hakanai (Kokoro → Hakanai)
**Date:** 2026-11-02 · **Status:** accepted · **Owner:** product

Product/brand moves from Kokoro to **Hakanai (儚い)** — the arrival, not
impermanence. Origin story and logo direction in `PRODUCT.md`. Word-only
wordmark; no hidden 日 or torii. Code/app IDs still say Kokoro until the rebrand
migration runs.

**Rejected:** keeping Kokoro / renaming mid-feature. Rebrand is queued behind
K-row as its own focused migration (see D-017).

### D-002 — Question philosophy: rehearse the moment, don't test the symbol
**Date:** 2026-11-06 · **Status:** accepted · **Owner:** product

Questions rehearse being in a real daily-life moment, not test symbol recall.
Three layers: recognition (few), production, connection (signature). Adaptive
question count, not fixed N. Every candidate must pass the three-question test
(which layer? needs something only Hakanai has? moves toward a real-world
moment?). Full detail in `PRODUCT.md`; authoring rules in `QUESTIONS.md`.

**Rejected:** fixed "N per lesson"; gimmick formats; a 4th recognition question
layer.

### D-003 — Beta scope: 2–3 proven lessons + moment + adapt + rebrand; everything else v2
**Date:** 2026-11-20 (scope); 2026-11-27 (S-row confirmed) · **Status:** accepted · **Owner:** owner

Beta's one job is to prove the soul with a real learner in one sitting. Deliver
Vowels (frozen) + K-row + **S-row** (chosen as third beta lesson 2026-11-27),
golden-hour moment in beta form, existing adaptive loop, Hakanai rebrand, and
one honest-review surface OR a conscious cut. Parked v2: knowledge graph,
immersion page, golden-hour archive, register variants, art/atmosphere pass,
character-hub-as-graph, constellation screen.

Guard test: "If this is missing, does the beta stop proving the soul?" Scope
guard remains the tie-breaker.

**Rejected:** pulling graph/archive/atmosphere into beta; content grind beyond
three lessons; fixed lesson/exercise counts.

### D-004 — Freeze the adaptive engine for the beta
**Date:** 2026-11-06, reaffirmed 2026-11-17 · **Status:** accepted · **Owner:** core

Keep `questionSelection.service.js` (~1,544 lines) untouched for the beta; it
is ahead of the content. Validate/deepen the mobile learner flow and fix
content/moments instead. Keep raw answer records as a hedge so future engines
can replay old learners.

**Rejected:** redesigning the engine for a still-changing v2 product (graph,
moments, review) before real beta usage tells us what matters.

### D-005 — Teaching interactions are local-only
**Date:** established in implementation, documented 2026-11 · **Status:** accepted · **Owner:** ux/core

Focus, tracing, guided checks, synthesis and golden-hour moments do not create
Attempts or update SkillState/Memory. Only the final scored practice session
writes learning evidence. Tracing completion is local state.

**Open consequence:** check whether moment answers should feed the engine
(D-022).

### D-006 — Adaptive session length 3–6 + extend cap measured on issued size
**Date:** 2026-11-07; cap fixed 2026-11-09 · **Status:** accepted · **Owner:** core

Starting session size comes from learner stage (3/3/4/5/5) plus +1 (max 6) for
a known weak skill in scope, clamped 3–6 and bounded by lesson pool size.
Extend API adds 1–3 up to a hard cap of 6 measured against **issued** questions
(`plannedQuestionCount`), not answered count. `added` may be `< requested` or 0.
Lesson completion threshold was intentionally left unchanged.

**Rejected/lesson:** measuring headroom against answered count caused sessions
to reach 8 — fixed with pure helper `allowedExtendCount` and 17 unit tests.

### D-007 — Vowels milestone closed and Vowels frozen
**Date:** 2026-11-19 · **Status:** accepted (owner decision) · **Owner:** owner

Vowels lesson is frozen for good. Phone pass done (trace centring, moments with
sound, Reduce Motion); fluent speaker confirmed both moment lines natural;
beginner run understood the words without romaji. Recorded honestly as a
decision to move on, **not** a formal 3-check pass (rewritten checks were never
run). Focus moved to K-row.

**Rejected:** continuing polish, rewriting Vowels moment checks.

### D-008 — Moment rule v2: real spoken line, blank only the learned word
**Date:** 2026-11-16/17 · **Status:** accepted · **Owner:** product/ux

Replaced lone-word moments (「あお！」/「うえ！」) that felt fake: English gave
away the answer, characters barked nouns, distractors were unrelated. New rule:
English narration sets scene; only the character's natural Japanese line is
spoken; one blank on the learned word; unlearned parts shown with tap-pop-up
gloss; English never names the answer; look-alike/sound-alike kana chips;
growing blanks as rows unlock; fluent-speaker check before shipping. Built in
Vowels v10 and the standard row shape.

**Rejected:** inline parenthetical glosses; lone-word moments; English clue
naming the word; unrelated distractors.

### D-009 — Moment uniqueness rule (new situation + new sentence)
**Date:** 2026-11-19 · **Status:** accepted (standing rule) · **Owner:** owner/product

Every moment check and lesson moment must be unique twice over: the situation is
one the lesson never showed, and the sentence is new too — never a re-skin of
Vowels lines, never reused between checks. Each new sentence should teach
something different (word, word order, particle, set phrase, register). Passes
transfer and widens language instead of rehearsing one line.

### D-010 — Callback moments need `callback: true` and prior-lesson concepts only
**Date:** implemented with K-row v3 / S-row v2 (working tree, 2026-11/12) · **Status:** accepted · **Owner:** ux/core

A cross-lesson callback moment retrieves a prior lesson's word in a new
situation using the moment format. It must set `callback: true`; its conceptIds
must not belong to the current lesson, must exist, and do not count as taught.
Never widen the lesson's roadmap `conceptIds` to make a callback validate. It
rehearses, never teaches/scores.

**Rejected:** widening roadmap scope to include prior kana; ordinary moment
validator rules for callbacks.

### D-011 — Moment setting rule: mundane Japanese places, one natural register
**Date:** 2026-11-20 · **Status:** accepted design note (beta-usable) · **Owner:** product

Moments happen where a learner really goes — konbini, station, izakaya, counter
— not storybook scenes. Beta uses ONE natural register per scene. Register
variants are **paired moments** (same need in two relationships), never a
one-scene polite/casual toggle; they stay parked v2 with the golden-hour archive
(D-015). Fluent check still applies.

**Rejected:** formal/informal toggle on one scene (teaches false Japanese: a
konbini cashier is always polite).

### D-012 — Question source packs are the single source of truth; treat reset with care
**Date:** 2026-11-06/07 · **Status:** accepted · **Owner:** question-bank

Version-controlled packs under `backend/data/questions/` are authoritative;
Atlas is runtime. `seed:questions` is upsert-only (retired IDs stay live), so
use `seed:questions:reset` to remove retired IDs — noting it wipes the whole
collection. Never routinely author in Atlas; mirror emergency edits to source.
Validate and dry-run before seeding. `sync:question-source` refuses if base
content/IDs differ.

### D-013 — Lesson standard shape from Vowels; apply to K-row and S-row
**Date:** 2026-11-23 · **Status:** accepted · **Owner:** ux

Forward standard: introduction → focus+trace per kana → sound checks/synthesis
words → callback moment → new-word moment → recap → practice. K-row v3 and
S-row v2 rebuilt on it; old `kana_group`/guided-only layouts retired. See
`LESSONS_AND_MOMENTS.md` for exact step lists.

### D-014 — Character hub: leave live ambient strip as-is for beta
**Date:** 2026-11-09, reaffirmed 2026-11-12 · **Status:** accepted · **Owner:** product/ux

The live hub is the ambient top strip (filled あ + dotted placeholders), not an
interrupting screen. Both testers ignored it; that is acceptable for a calm
app. Leave as-is for beta. Optional small right/wrong attention cue is a
post-K-row Lesson Design candidate (not Today, not a reinvention). "Hub of all
things" is the parked v2 graph surface.

**Rejected:** reinventing the hub now; treating "useless" as a failure.

### D-015 — Golden-hour archive / graph features parked v2
**Date:** 2026-11-16, expanded 2026-11-20 · **Status:** accepted · **Owner:** product

Knowledge graph layered reveal, full moment immersion page, and golden-hour
archive (moments recorded and escalating on re-encounter; register paired
moments; register dictionary notes) all require unbuilt graph/per-learner state/
scheduler infrastructure. Parked v2; beta seed is the interactive moment.
Also parked: atmosphere/art direction pass and character-hub-as-graph.

### D-016 — Honest spaced review in beta: OPEN
**Date:** 2026-11-20 · **Status:** open · **Owner:** owner (Chan)

Is the honest review surface in the beta or cut? Backend memory/review services
exist; mobile Review tab is a placeholder. One place brand promise ≠ app. If in,
next real build after K-row; if out, state beta claims lessons + moments + adapt
but not review. **Do not silently decide.**

### D-017 — Hakanai rebrand queued behind K-row
**Date:** 2026-11-02+, reaffirmed in PRIORITIES · **Status:** accepted · **Owner:** owner

Rebrand is its own focused migration (app identity, filenames, visible copy) and
must not mix with feature work. Still queued as of 2026-12-17.

### D-018 — Vowels re-skin question pairs left; check new pools before seeding
**Date:** 2026-11-19 · **Status:** accepted · **Owner:** question-bank

Vowels pairs `019`/`029` (あお) and `020`/`030` (うえ) are the same sentence shape
twice. Left untouched because Vowels is frozen; accepted that both can co-occur
in review and each still tests the word. Standing rule: check new pools for
re-skin pairs before seeding (K-row's 5 connection questions checked 2026-11-19,
all distinct).

### D-019 — Hand-drawn coloured-pencil art direction (proposed, not locked)
**Date:** 2026-12-05 (product discussion) · **Status:** proposed · **Owner:** owner

Owner's hand-drawn coloured-pencil drawings suggest a warm, human, made-by-a-
person visual direction that fits Hakanai better than generic AI placeholder
art. Proposed v2 art direction: simple, imperfect sketches of ordinary things;
consistent medium/palette; do not vectorise (keep pencil texture; scan flat in
even light, strip paper background, export transparent PNG/WebP at 2–3× display
size); drawings must read as one word at phone size (~120px), fewer/clearer
shapes; keep AI placeholders for beta, at most a timeboxed one-sketch test now.
Not yet a confirmed v2 decision.

### D-020 — Whole-app component consistency pass + whole-app moment restructure
**Date:** 2026-12-08 (owner's framing) · **Status:** open · **Owner:** owner/ux

Chan restated remaining app work as (1) unify the many components across all
three lessons in one consistency pass, and (2) restructure the moments as one
whole-app pass later. S-row existing in the same format was a precondition.
S-row's placeholder `すし` moment and missing illustration assets are the
immediate examples. Not yet scheduled.

### D-021 — Testing deferred while features are implemented first
**Date:** 2026-11-20 (owner decision) · **Status:** accepted (current working mode) · **Owner:** owner

Owner is skipping further usability/moment testing for now to implement
features first. Vowels acceptance is closed; S-row device test and K-row/S-row
fluent checks remain open verification items.

### D-022 — Do moment answers feed the adaptive engine? OPEN check
**Date:** 2026-11-17 · **Status:** open · **Owner:** core

Current architecture: moments are local teaching interactions and do not write
Attempts/SkillState. Brand-wise moments are core; if answers never reach the
engine, the most important interaction teaches but tells the engine nothing.
Core should confirm with one read-only check before the moment pattern is final
and decide whether moment answers should be saved as evidence. Same open item as
the raw-history hedge.

### D-023 — Word-level romaji policy OPEN
**Date:** 2026-11-08/12 · **Status:** open · **Owner:** owner

Testers noted per-vowel romaji but no word-level romaji; brand-level call: is
withholding word romaji correct (understand あお without romaji is the approved
acceptance outcome), or was the crutch removed without a better handhold
(audio/visual)? Do not reflexively add romaji; no tester settled it.

### D-024 — Audio vowel-length exactness OPEN
**Date:** 2026-11-20 · **Status:** open · **Owner:** core (with mobile)

Long/short vowel sounds in audio were flagged inconsistent/inaccurate. Core
must decide how vowel length is made exact (e.g. pre-recorded/generated clips)
before K-row words ship. Listed in PRIORITIES Step 5 as an open dependency.

### D-025 — Repository-first migration: canonical docs, delete superseded files
**Date:** 2026-12-17 · **Status:** accepted · **Owner:** owner

Migrate tribal knowledge from Kiro chats + old docs into root `AGENTS.md` +
`docs/project/`. One fact, one home. Superseded Markdown is merged and deleted,
with git history as the archive (no active `docs/archive/`). Kiro files become
pointer-only. Durable decisions/edge cases must be written to repo docs in the
same commit; chats/tools are execution surfaces. This migration did **not**
commit the uncommitted feature WIP.
