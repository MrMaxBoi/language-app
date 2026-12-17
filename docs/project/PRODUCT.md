---
status: current
owner: product
last_verified: 2026-12-17
verified_against: PRIORITIES.md working-tree content (superseded) + product chat history
---

# Product — Hakanai

## Brand soul

- **Name:** Hakanai (儚い) — the *arrival*, not impermanence of the language.
  The current app/code name is **Kokoro** until the rebrand migration runs.
- **Meaning / origin:** the fleeting, yearned-for future moment of speaking and
  sharing a real moment in Japan. Origin: golden hour on a highway overlooking
  the city near Kansai airport after seven years of dreaming about Japan; the
  tears were grief for the yearning self left behind once the place became real.
  The slanted bridge/highway in the logo is that highway; the sun is that light.
- **Promise:** "We get you to the moment — we don't keep you on the app." The
  language keeps the longing renewing, one small real moment at a time.
- **Decision filter:** "Does this bring the user closer to that moment — or does
  it just keep them on the app?" Fails: streak guilt, hearts, cartoon noise.
- **No mascot, by conviction.** Calm is the flex: keep it legible, never loud.
  Category recognition ("learn Japanese") is marketing/store-listing work, not
  the mark.
- **Logo direction:** word-only wordmark "Hakanai" in the Klee One kana style;
  icon is a slanted bridge/highway receding toward a large low golden-hour sun
  (warm gold melting into dusky indigo). Do **not** hide a 日 character or torii
  gate in the mark.
- **What earns the story:** the knowledge graph (real teaching), honest spaced
  review, the adaptive engine inside lesson one. The calm lesson UI is on-brand;
  the open work is the *teaching logic underneath*, not the pixels.
- **Marketing direction:** official social pages introduced during onboarding +
  build-in-public (the owner posting the making of the app and why Hakanai
  exists) as a real top-of-funnel pillar.

## Beta definition (locked 2026-11-20; third lesson confirmed 2026-11-27)

Target: mid-January beta; "proof demo" = lessons that genuinely adapt and teach,
rebranded Hakanai. The beta's one job is to **prove the soul with a real
learner**, finishable in one sitting.

**Deliver:**
1. **2–3 finished lessons on the proven pattern** — Vowels (frozen) + K-row +
   **S-row** (S-row was optional in the scope definition; Chan confirmed it as
   the third beta lesson on 2026-11-27). Three lessons prove the pattern repeats;
   more is content grind.
2. **Golden-hour moment, beta form** — real spoken line, one blank, mundane
   Japanese setting, tap-to-reveal gloss, interactive pick. No graph/archive.
3. **Existing adaptive loop** — session grows on misses, questions chosen by
   weak spots. Built; needs 2–3 lessons to show it.
4. **Hakanai rebrand** — name, wordmark, polish. Still queued; app says Kokoro.
5. **One honest-review surface OR a conscious cut** — **open decision**, see
   below.

**How it should behave:**
- Roadmap: one chapter, 2–3 built lessons; locked future rows shown as UI only;
  not full hiragana/katakana.
- Lesson: preview → teach kana (recognise + trace) → the golden-hour moment as
  the payoff. Calm, one stage card at a time, ambient progress strip. No streaks,
  no scores, no mascot.
- Exercise: adaptive count, not fixed N — nail it and it ends quickly (2–3);
  struggle and it grows up to 6 with repair.
- Moment is the emotional close of a lesson, not a quiz: "I was there and I
  understood", not "+10 XP".

**Do NOT deliver in beta (parked v2):** knowledge graph / word-network,
immersion page, golden-hour archive, register toggles, atmosphere/art pass,
character-hub-as-graph surface, progress constellation.

**Beta-scope guard (agreed 2026-11-07):** "If this is missing, does the beta
stop proving the soul?" Missing adaptive honest lessons = soul not proven =
beta. Missing graph/atmosphere = soul still proven = v2.

## The one open beta decision

**Is honest spaced review in the beta, or cut from it?** The backend has memory,
review-task and guided-review services, but the mobile Review tab is still a
placeholder. This is the one place the brand promise and the app don't match.
If in, it is the next real build after K-row; if out, the beta claims
lessons + moments + adapt but not review, stated plainly. Owner: Chan; recorded
2026-11-20.

## Question philosophy — "rehearse the moment, don't test the symbol"

Core lesson direction (accepted 2026-11-06), not UI detail:

- **Insight:** stale questions test "do you remember this symbol". Hakanai
  questions should rehearse being in the moment — reading a real sign, catching
  a spoken word, saying a greeting back. Daily-life context IS the lesson.
- **Three layers every question maps to** (drop any 4th recognition question):
  1. **Recognition** — "which sound is あ?" Table stakes; keep few.
  2. **Production** — tracing / "you heard /a/, which kana?" Rarer, more honest.
  3. **Connection** — combine known kana, "which real word uses this sound",
     callbacks. The signature layer competitors can't copy.
- **Distinctiveness comes from the REASON, not novel formats.** Ordinary formats,
  extraordinary selection. Don't invent gimmick interactions; make questions
  need something only Hakanai has (graph, tracing, adaptive history, a real
  daily-life moment).
- **Question count is adaptive, not fixed.** Engine decides per learner (nail it
  → 2–3 and move on; struggle → up to 6 + repair).
- **Three-question test for any candidate:** (1) which layer does it test?
  (2) does it need something only Hakanai has? (3) does it move the learner
  toward a real-world moment? Must pass all three or it is filler.
- **Acceptance outcome that anchors lesson 1:** after the Vowels lesson, the
  learner can see or hear a tiny word such as あお or うえ in a visual situation
  and understand it without romaji.

Mechanics of question authoring and current pool state live in `QUESTIONS.md`.

## Moment rules and setting (canonical authoring detail in `LESSONS_AND_MOMENTS.md`)

- **Moment rule v2** (accepted 2026-11-16/17): the English narration sets the
  scene; only a character's spoken line is Japanese and it is a real natural
  line. One blank on the learned word; unlearned parts glossed via tap
  pop-up, never tested. English never names the answer; illustration/audio carries
  meaning; distractors look/sound alike; more of a line can become blank as rows
  unlock; fluent-speaker check every line.
- **Moment setting rule** (design note, 2026-11-20): moments happen in mundane
  Japanese places a learner really visits — konbini, station, izakaya, shop
  counter — not a children's-book scene. Beta moments use one natural register
  for the scene; polite/casual **register variants are paired moments** (never a
  one-scene toggle, because a konbini cashier is always polite) and are v2.
  A register note can appear in the tap-to-reveal dictionary (v2).
- **Uniqueness rule** (standing, 2026-11-19): every moment check/lesson moment
  must have a NEW situation and a NEW sentence — never a re-skin of earlier
  lines, never reused between checks. Each new sentence should carry something
  different to learn (another word, word order, particle, set phrase, register).
- **Callback moments**: K-row opens a callback to Vowels `あお`; S-row callback
  to K-row `えき`. Callback retrieves a prior lesson's word in a new situation via
  the moment format; it is authored content (not an engine), rehearses rather
  than teaches, and needs `callback: true` in content.

## Rebrand scope (Kokoro → Hakanai)

Queued as its own focused migration behind K-row; do not mix into feature work.
Known touch points:
- `mobile/app.json`: name "Kokoro", slug `kokoro-mobile`, scheme `kokoro`,
  iOS/Android id `com.kokoro.learning`.
- Filenames/imports: `mobile/constants/kokoro-theme.ts`,
  `mobile/services/kokoro-api.ts` (and all imports across screens/components).
- Visible copy: wordmark "Kokoro"/"こころ" in Map, error/placeholder strings in
  map, profile, progress, review preview, API error.
- Word-only wordmark; no hidden 日 or torii. Keep history/legacy names clear in
  docs instead of silently rewriting past records.

## Product proposals (not necessarily scheduled)

- **End-of-lesson moment reflection card (beta-sized):** after a lesson, show
  the lesson's scene exchange complete, let the learner re-hear/re-live it; no
  tapping, graph or badges. Reuses the scene/moment card. This is the beta seed
  for the parked full immersion page.
- **Moment rule v2 & setting rule** — now implemented in Vowels v10 and the
  standard shape for K-row/S-row (see `LESSONS_AND_MOMENTS.md`).
- **Rebrand Kokoro → Hakanai** — above.
- **"Remember?" callback** — Lesson Design added a passive re-exposure card
  idea in K-row; Product recommended replacing it with a mini callback *moment*
  (retrieve prior word in a new situation). K-row v3 and S-row v2 now include
  authored callback moments (`callback: true`); see `LESSONS_AND_MOMENTS.md`.
- **Whole-app component consistency pass** and **whole-app moment restructure**
  — Chan's framing of remaining work (2026-12-08); S-row's placeholder `すし`
  moment and the many lesson components are the immediate examples.

## Parked — v2 ideas (NOT in the Jan beta)

Good ideas deliberately held back so the beta stays small enough to ship. Do not
pull into Today without re-scoping the beta.

- **Knowledge graph — layered word reveal (v2 centerpiece).** A new word is not
  fully revealed at first contact; it expands in layers as the learner keeps
  learning (deeper meaning, associated words, callbacks to golden-hour
  situations). Clicking a word opens its growing node. Needs the unbuilt MongoDB
  `links` collection / graph-write schema / attainment events.
- **"Full moment" immersion / reflection page (v2 — graph's front door).** A
  reflective page showing a complete real exchange richer than the learner's
  level; every word tappable to reveal meaning and remaining unknown connections;
  records what the learner saw into the graph with a "new moment/new word
  recorded" badge. Depends on unbuilt graph infra; beta seed is the end-of-lesson
  moment card.
- **Golden-hour archive — moments that evolve on re-encounter (v2).** Every
  moment is recorded into an archive; first encounter challenges only one or two
  words; later encounters challenge different words from the same sentence,
  getting harder until archived as learned. Requires `links` graph, per-learner
  moment state (seen/times-seen/which words mastered), escalation scheduler,
  archive UI.
  - Added 2026-11-20: **register variants as paired moments** (same need in two
    relationships: polite to a waiter vs casual with a friend), NOT a one-scene
    toggle; and a **register note in the tap-to-reveal dictionary** ("formal — to
    heat; with friends you'd say …").
  - Added 2026-11-20: **setting design note** is beta-usable (above), archive
    register dimensions stay v2.
- **Atmosphere / art direction (v2, raised 2026-11-07).** Per-chapter evocative
  backgrounds that make the roadmap an emotional journey (soft Sakura pink/petals
  early, more ethereal later); loading screen with sun logo animation and short
  poetic lines. Translate the *feeling* of inspiration art into Hakanai's quieter
  register — golden-hour-and-mist, not battlefield-and-fire. Right time: after
  brand + logo are locked.
- **Hand-drawn coloured-pencil illustration direction (raised 2026-12-05 in
  product discussion; candidate v2 art direction, not yet a locked decision).**
  The owner's hand-drawn coloured-pencil drawings (mug, ramen, bowl) showed a
  warm, human, "made by a person" style that fits the Hakanai soul better than
  generic AI placeholder art. Proposed direction: simple, imperfect human sketches
  of ordinary objects; keep a consistent medium/palette; don't vectorise (keep
  pencil texture; scan flat, remove paper background, export transparent
  PNG/WebP at 2–3× display size); keep AI placeholders for the beta, do at most
  a one-sketch test now, full art pass after beta. Readability rule: a drawing
  must read as exactly one word at phone size (~120px), with fewer, clearer
  shapes (ramen top currently too dense).
- **Character hub as a knowledge-graph surface (v2).** The top character strip
  grows into a graph entry point (uncovered/locked connections, what a character
  links to, new-attainment moment). The live hub is already ambient/fine for
  beta — see usability findings; this entry is only the future upgrade.

## Usability test findings

**Test 1 — 2026-11-08 (one friend, Duolingo-anchored, not target persona; one
user is directional signal, not a verdict):**
- Word-level romaji missing (per-vowel romaji existed) — **brand-level open
  call**: is withholding word romaji correct ("understand あお without romaji" is
  the acceptance outcome), or was the crutch removed without a better handhold
  (audio/visual)? Decide deliberately; don't reflexively add romaji.
- Off-centre character on Trace card — genuine device bug (fixed 2026-11-09).
- Character hub "useless", never looked at — resolved: live hub is the ambient
  top strip; ignoring it is fine for a calm, anti-streak app. Leave as is for
  beta; grander graph-hub is parked.
- Moments page "feels generic, not impactful" — supported the end-of-lesson
  moment reflection card / developed moment; led into the interactive moment
  rework.
- "UI should improve" — too vague; do not let it trigger a polish spiral.

**Test 2 — 2026-11-12 (SWE student, no Japanese, technical/UX lens, not a
beginner moment check):**
- UX flow "alright, quite nice"; no structural complaints; flow treated as
  settled for beta.
- Immersion/moments 8/10, "structurally good" (first positive signal on the
  moments; not comparable to Test 1 because tester/lens differ).
- Character hub ignored again (2 of 2 testers). Split his suggestion: (a) small
  right/wrong/attention cue on the strip — optional Lesson Design task after
  K-row, not Today, not a reinvention; (b) "hub of all things" — folded into the
  parked v2 graph-hub entry.
- He gave no comment on romaji; decision still open.

## Open product questions (as of 2026-12-17)

- Is honest spaced review in the beta or cut? (see above)
- Word-level romaji policy? (brand-level; testers did not settle)
- Audio vowel-length exactness method before K-row words ship? (Core decision)
- Should hand-drawn coloured-pencil art become the v2 art direction? (a one-sketch
  test was suggested; not decided)
- Does a moment answer update mastery/memory? (read-only Core check; current
  architecture treats moments as local teaching only)
- First real-world moment anchor: effectively answered for Vowels (understand
  あお/うえ without romaji).
