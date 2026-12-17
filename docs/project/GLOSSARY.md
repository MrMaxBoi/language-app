---
status: current
owner: migration
last_verified: 2026-12-17
verified_against: 21ca735 + uncommitted working tree (2026-12-17)
---

# Glossary

- **Hakanai (儚い)** — target product name: the fleeting, yearned-for future
  moment of sharing real life in Japan. **Kokoro** is the current code/app name
  until the queued rebrand.
- **Golden-hour moment** — the core authored lesson scene: English narration
  sets a mundane Japanese situation, a character speaks a real Japanese line
  with one learned word blanked, and the learner picks the kana. Emotional payoff
  of a lesson, not a scored quiz.
- **Moment rule v2** — authoring rule: real spoken line, one blank, unlearned
  parts glossed by tap pop-up, English never gives answer, look-alike
  distractors, fluent check. Full detail in `LESSONS_AND_MOMENTS.md`.
- **Callback moment** — a moment inside a later lesson that retrieves a prior
  lesson's word in a new situation (`callback: true`); rehearses, doesn't teach.
- **The two layers / three layers** — question layers: **recognition** (few),
  **production**, **connection** (real situation / combine known kana; signature
  layer).
- **The three-question test** — which layer? needs something only Hakanai has?
  moves learner toward a real-world moment?
- **Scope guard** — "If this is missing, does the beta stop proving the soul?"
- **Parked v2** — good ideas deliberately out of the Jan beta: knowledge graph,
  immersion page, golden-hour archive, register paired moments, atmosphere/art
  pass, character-hub-as-graph, constellation screen.
- **Golden-hour archive** — parked v2 idea: moments recorded per learner and
  escalating on re-encounter until words are archived as learned.
- **Skill / SkillId** — measurable ability (e.g. `particles.topic_wa`,
  `kana.hiragana`); the unit mastery/memory/coverage/recommendations operate on.
- **Concept / ConceptId** — finer-grained curriculum item in
  `backend/data/concepts.js` (e.g. `kana.hiragana.a`); lesson content steps
  reference concepts and must stay within lesson scope (callbacks excepted).
- **Skill graph** — 39 skills with prerequisites/JLPT metadata; skill-based
  foundation for recommendations and the future knowledge graph.
- **Memory** — memory strength/decay model per skill; distinct from mastery.
- **Coverage** — whether material has actually been exposed/taught.
- **Exposure** — question-level exposure used to avoid repetition/monopoly.
- **ReviewTask** — concrete review action created from mistakes/memory/weakness;
  cleared per targeted skill.
- **Daily Review** — guided review session built from active ReviewTasks; one
  completion per learner per server-local day. Backend exists; mobile Review tab
  is still a placeholder.
- **Lesson content** — versioned teaching sequence in
  `backend/data/lessonContent/` served by `GET /api/lessons/:lessonId/content`.
- **Step types** — content building blocks: `introduction`, `character_focus`,
  `character_trace`, `word_example`, `word_context`, `kana_group`,
  `guided_choice`, `synthesis`, `scene`, `moment`, `recap`.
- **Synthesis** — step where learned characters fuse into a real word
  (e.g. あ+い → あい, え+き → えき).
- **Trace** — local SVG stroke-tracing teaching interaction using AnimCJK median
  paths (`mobile/data/kana-tracing.ts`); no learner-state writes.
- **Character hub** — ambient top strip of a lesson (filled あ + dotted
  placeholders); live beta version left as-is; graph version parked v2.
- **Teaching-before-assessment** — lesson teaches first with local-only
  interactions, then scored adaptive practice writes Attempts/SkillState.
- **Roadmap lesson / coming_soon / learner-ready** — roadmap node; ready
  requires validated teaching content + enough explicitly assigned questions
  (`minimumQuestionCount`, default 5); underfilled = `coming_soon`.
- **Lesson completion threshold** — cross-session mastery rule in
  `roadmap.service.js`, separate from session length.
- **Adaptive session length** — starting size 3–6 by learner stage + weak-skill
  bump; extend adds 1–3 up to hard cap 6 measured on issued questions.
- **Open beta decision** — is honest spaced review in the beta or cut?
- **Repository-first** — the repo (`AGENTS.md` + `docs/project/`) is the only
  source of project truth; chats/tools are execution surfaces.
- **Superseded docs** — old Markdown merged and deleted during the 2026-12-17
  migration; only git history preserves them.
