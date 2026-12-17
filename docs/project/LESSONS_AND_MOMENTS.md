---
status: current
owner: ux
last_verified: 2026-12-17
verified_against: 21ca735 + uncommitted working tree (2026-12-17)
---

# Lessons and Moments

Lesson teaching content is version-controlled under
`backend/data/lessonContent/` and served by
`GET /api/lessons/:lessonId/content`. Teaching is **local-only** (no Attempts or
SkillState writes); scored practice happens after the lesson through the normal
adaptive Session pipeline.

## Current lesson registry (`backend/data/lessonContent/index.js`)

| Lesson | Content version | Steps | Notes |
|---|---:|---:|---|
| `foundations-hiragana-vowels` | 10 | 21 | **Frozen.** Phone-passed, fluent-checked, beginner accepted (2026-11-19). Two moments (`うえ`, `あお`). |
| `foundations-hiragana-k-row` | 3 | 19 | Standardised on Vowels shape. Callback moment `あお` + new-word station moment `えき`. No station illustration asset yet (picture-free card). Device-checked structurally by Chan (reported 2026-12-08). |
| `foundations-hiragana-s-row` | 2 | 19 | Standardised on same shape. Callback moment `えき` + **placeholder `すし` moment** (line not final; needs whole-app moment restructure + fluent-speaker check). Never device-tested. |

All three are committed in WIP checkpoint `70b93d3` on
`feature/intelligent-vowels` (merged with the docs migration at `0653669`,
pushed to origin). They are not release-verified yet: S-row is untested on
device and its `すし` moment is a placeholder.
`npm run validate:lesson-content` passes: 3 content lessons, 59 validated steps.

## Standard lesson shape

The forward standard (set 2026-11-23 from Vowels, applied to K-row v3 and S-row
v2) is:

```text
introduction
→ for each kana: character_focus → character_trace
  (interleaved with sound checks and synthesis words)
→ a cross-lesson callback moment (authored spaced retrieval)
→ a new-word moment
→ recap
→ practice (adaptive backend session)
```

- **Vowels v10** (21 steps): welcome + vowel-grid introductions; focus/trace for
  あいうえお; three ear checks; synthesis `あい`, `うえ`, `あお`; moment `うえ`;
  moment `あお`; recap; practice.
- **K-row v3** (19 steps): welcome; focus/trace for かきくけこ; sound checks of
  pairs/order; synthesis `かお`, `こえ`; callback moment `あお`; moment `えき`;
  recap; practice.
- **S-row v2** (19 steps): welcome; focus/trace for さしすせそ; sound checks;
  synthesis `すし`, `そら`; callback moment `えき`; placeholder moment `すし`;
  recap; practice. Kana tracing data for all 15 kana lives in
  `mobile/data/kana-tracing.ts` (AnimCJK median paths, attribution in
  `mobile/data/THIRD_PARTY_NOTICES.md`; `す` mirror half-median dropped so it
  traces as 2 strokes).

## Supported step types and validator rules

`backend/scripts/validateLessonContent.js` is the gate. Allowed `step.type`
values: `introduction`, `character_focus`, `character_trace`, `word_example`,
`word_context`, `kana_group`, `guided_choice`, `synthesis`, `scene`, `moment`,
`recap`.

Global rules:
- lesson must exist in a roadmap; no duplicate lesson content or step IDs;
- any `step.conceptId` / `step.items[].conceptId` must exist and stay inside
  the lesson's roadmap `conceptIds` scope; every lesson concept must be taught
  in a content step;
- **callback exception:** `type: "moment"` with `callback: true` may reference a
  prior lesson's concepts (outside this lesson's scope); such concepts must NOT
  belong to the current lesson, must exist, and do not count as taught concepts.
  Never widen a lesson's roadmap scope to make a callback validate.
- `guided_choice`: exactly one `isCorrect` choice, matching `correctAnswer`.
- `character_focus`: requires `character`, `romanization`, `soundCue`,
  `audioText`.
- `character_trace`: requires `character`, `romanization`, `tracingKey`.
- `word_example`: requires illustration key/alt, japanese, meaning, audioText;
  segments concatenate to japanese and exactly one segment is target.
- `synthesis`: requires japanese/meaning/audioText, at least 2 segments,
  concatenating segments, and conceptIds.
- `word_context`: requires illustration/alt, japanese, meaning, audioText,
  matching segments, conceptIds.
- `scene`: requires setting and ≥1 line with speaker/japanese/meaning.
- `recap`: replay items require japanese/romanization/meaning.
- `moment` rules below.

## Moment authoring rules (canonical)

Moment rule v2 (accepted 2026-11-16/17) + setting rule (2026-11-20) +
uniqueness rule (standing 2026-11-19):

1. **English narration sets a real, mundane Japanese scene** — konbini, station,
   izakaya, shop counter, etc. No children's-book scenes; the point is the
   textbook-vs-reality gap.
2. **The Japanese is a character's real spoken line**, not a lone noun dropped
   into English narration. The line must read naturally to a fluent speaker.
3. **One blank, on the learned word only.** Unlearned parts (e.g. ほら, だねえ,
   つぎは, どうぞ) are shown but never tested; they are glossed through a
   tap-to-reveal pop-up (quiet hint) — never inline parenthetical text. Show
   the bubble once automatically on first view so a beginner learns it exists,
   then tap-only.
4. **Translation test / no giveaway:** replace the blank with its English
   meaning; the sentence must still read naturally, and the English narration
   must never name the answer. Picture/audio carries the meaning.
5. **Distractors look and/or sound alike** (e.g. あお/おあ, うえ/えう, えき/けい)
   so the challenge is reading kana, not guessing from English semantics.
6. **More of the line becomes blank as later rows unlock** — the beta seed of
   the parked golden-hour archive; no graph needed now.
7. **Uniqueness rule:** each moment must have a NEW situation AND a NEW sentence.
   Never re-skin an earlier line; never reuse a sentence between checks. Each
   new sentence should carry something different to learn (another word, word
   order, particle, set phrase, register).
8. **Callback moments:** authored spaced retrieval from an earlier lesson, in the
   same moment format, in a NEW situation. Set `callback: true`; reference only
   prior-lesson concepts; rehearse, never teach/score. K-row callback `あお`
   (blue car on the way to the station), S-row callback `えき` (arriving at the
   station).
9. **One natural register per scene.** Register variants are paired v2 moments,
   never a one-scene polite/casual toggle (a konbini cashier is always polite).
10. **Fluent-speaker check before shipping** every new line. Vowels' two lines
    were checked (2026-11-19); K-row/S-row new lines (especially S-row `すし`)
    still need confirmation.

### Moment step fields enforced by the validator

- `narration`: non-empty English lines.
- `spoken.before` / `spoken.after`: kana-only strings (no Latin letters/digits),
  at least one non-empty side (the blank).
- `word`: `japanese` (kana-only), `romanization`, `meaning`, `description`.
- `distractor`: kana-only `japanese`, different from the word.
- `gloss` (optional): needs `text`, `romanization`, `meaning`; `text` is kana-only
  in practice.
- `conceptIds`: at least one concept (callback rule applies).
- optional `illustrationKey` requires `illustrationAlt`; `tone` is `accent` or
  `indigo`.

## Moment implementation (`mobile/components/lesson/moment-step.tsx`)

- English narration fades in phrase by phrase; the quote enters after a delay;
  nothing plays until the learner picks.
- Two kana chips: word + distractor, order fixed per moment by a **stable hash
  of `step.id`** (not `Math.random()`, which would reshuffle on re-render).
- Correct pick fills the blank in its colour, plays the whole line, marks the
  card with a golden half-sun badge (not a reward), and opens the meaning bubble
  automatically once (anchored to the word; tap anywhere dismisses; tap the word
  to reopen). Wrong pick gives corrective feedback (shake).
- Each tappable word carries furigana romaji above it and a hand-drawn dashed
  rule at a shared height/weight (replacing font-size-dependent
  `textDecoration`). Gloss bubble shows romaji for unlearned words.
- Reduced motion uses a single fade; recap replays both quotes.
- Layout-measurement edge case (learned): don't position overlays from a
  component that mounts only after interaction and depends on its layout event
  firing (web renderer may never deliver it). Measure an always-mounted sibling
  of the same slot/size so web and native match. Verify on device after changes.

## Tracing

- SVG stroke tracing (`character-trace-step.tsx`) uses ordered AnimCJK median
  paths from `mobile/data/kana-tracing.ts`; local stroke validation, forgiving
  tolerance, guide dot, haptic feedback, and an accessibility guide-completion
  path.
- Tracing completion is **local teaching state only**; it does not write an
  Attempt or change mastery. Only the final scored session writes evidence.
- Vowels trace centring was fixed 2026-11-09 (the view window now centres each
  kana's strokes; touch and guide dot share origin) and confirmed on the phone
  2026-11-19.

## Lesson UI / visual freeze

- Calm, warm-paper palette, Klee One for kana; one stage card at a time; no
  mascot, streaks, hearts, or gamified noise.
- **Vowels visual structure is frozen** (approved 2026-11-06): no broad card,
  spacing or animation passes; only device-blocking fixes. Phone pass item A
  (mechanics: clean run 3→3, 1 miss 3+1 retry, 2 misses planned 5, audio/result/
  return to Foundations, score counts first tries; 5 runs on 2026-11-07) passed.
- **Character hub** is the ambient top strip above the lesson card (filled あ +
  dotted-outline placeholders). Both usability testers ignored it; leave as is
  for beta (optional right/wrong attention cue is a post-K-row micro-interaction,
  not scheduled). The grander graph-surface hub is v2.
- Vowels lesson screen supports `beats` (tappable sound beats in introduction),
  `synthesis`, `moment`, `guided_choice`, `recap` etc.; screen dispatches by
  `step.type`.

## Historical acceptance test (Vowels — closed)

`VOWELS-MOMENT-CHECKS.md` (now deleted; git history) defined a physical-phone
check sheet: 3 tasks — うえ visual choice (うえ vs あお), あお sky colour match,
spoken あお audio+visual with meaning; pass bar 2 of 3 first try with no romaji
spoken/aloud decoding. **Status:** accepted by Chan's beginner run and decision
on 2026-11-19; the rewritten checks were never formally run. This is recorded
as a decision to move on, not a 3-check pass.

## Known implementation gaps for moments/lessons

- S-row `moment-sushi` is explicitly a placeholder line; whole-app moment
  restructure + fluent check pending.
- K-row `moment-eki` and S-row moments ship picture-free (no illustration asset
  yet); `illustrationAlt` is present.
- Moment answers currently do not feed mastery/memory (teaching-only); confirm
  with Core whether they should be persisted later.
- Device verification pending for S-row v2; K-row v3 was structurally checked.
- Long/short vowel audio exactness (Core) still pending before K-row words ship.
