import { CONCEPTS } from "../data/concepts.js";
import { LESSON_CONTENT } from "../data/lessonContent/index.js";
import { flattenAllRoadmapLessons } from "../data/roadmap.js";

const errors = [];
const lessons = flattenAllRoadmapLessons();
const lessonsById = new Map(lessons.map((lesson) => [lesson.id, lesson]));
const conceptsById = new Map(CONCEPTS.map((concept) => [concept.id, concept]));
const contentIds = new Set();
const allowedStepTypes = new Set([
  "introduction",
  "character_focus",
  "character_trace",
  "word_example",
  "word_context",
  "kana_group",
  "guided_choice",
  "synthesis",
  "scene",
  "moment",
  "recap",
]);

for (const content of LESSON_CONTENT) {
  const lesson = lessonsById.get(content.lessonId);
  if (!lesson) errors.push(`${content.lessonId}: lesson does not exist in a roadmap`);
  if (contentIds.has(content.lessonId)) errors.push(`${content.lessonId}: duplicate lesson content`);
  contentIds.add(content.lessonId);

  const stepIds = new Set();
  const taughtConceptIds = new Set();
  for (const step of content.steps || []) {
    if (!step.id) errors.push(`${content.lessonId}: step is missing an id`);
    if (stepIds.has(step.id)) errors.push(`${content.lessonId}: duplicate step id ${step.id}`);
    stepIds.add(step.id);
    if (!allowedStepTypes.has(step.type)) {
      errors.push(`${content.lessonId}/${step.id}: unsupported step type ${step.type}`);
    }

    if (step.conceptId) {
      taughtConceptIds.add(step.conceptId);
      const concept = conceptsById.get(step.conceptId);
      if (!concept) errors.push(`${content.lessonId}/${step.id}: unknown concept ${step.conceptId}`);
      if (concept && lesson && !lesson.conceptIds.includes(step.conceptId)) {
        errors.push(`${content.lessonId}/${step.id}: concept ${step.conceptId} is outside the lesson scope`);
      }
    }

    // A callback moment deliberately retrieves a word from an EARLIER lesson (spaced retrieval),
    // so its concepts are out of this lesson's scope by design. Such concepts must still exist and
    // must NOT count toward this lesson's taught concepts — the callback rehearses, it never teaches.
    const isCallbackStep = step.type === "moment" && step.callback === true;
    for (const conceptId of step.conceptIds || []) {
      const concept = conceptsById.get(conceptId);
      if (!concept) errors.push(`${content.lessonId}/${step.id}: unknown concept ${conceptId}`);
      if (isCallbackStep) {
        if (concept && lesson && lesson.conceptIds.includes(conceptId)) {
          errors.push(`${content.lessonId}/${step.id}: callback moment must reference a prior lesson's concept, not one this lesson teaches`);
        }
        continue;
      }
      taughtConceptIds.add(conceptId);
      if (concept && lesson && !lesson.conceptIds.includes(conceptId)) {
        errors.push(`${content.lessonId}/${step.id}: concept ${conceptId} is outside the lesson scope`);
      }
    }

    for (const item of step.items || []) {
      if (!item.conceptId) continue;
      taughtConceptIds.add(item.conceptId);
      const concept = conceptsById.get(item.conceptId);
      if (!concept) errors.push(`${content.lessonId}/${step.id}: unknown concept ${item.conceptId}`);
      if (concept && lesson && !lesson.conceptIds.includes(item.conceptId)) {
        errors.push(`${content.lessonId}/${step.id}: concept ${item.conceptId} is outside the lesson scope`);
      }
    }

    if (step.type === "guided_choice") {
      const correctChoices = (step.choices || []).filter((item) => item.isCorrect);
      if (correctChoices.length !== 1) {
        errors.push(`${content.lessonId}/${step.id}: guided choice must have exactly one correct option`);
      } else if (correctChoices[0].text !== step.correctAnswer) {
        errors.push(`${content.lessonId}/${step.id}: correctAnswer does not match the correct option`);
      }
    }

    if (step.type === "character_focus") {
      if (!step.character || !step.romanization || !step.soundCue || !step.audioText) {
        errors.push(`${content.lessonId}/${step.id}: character focus is missing required teaching content`);
      }
    }

    if (step.type === "character_trace") {
      if (!step.character || !step.romanization || !step.tracingKey) {
        errors.push(`${content.lessonId}/${step.id}: character trace is missing required tracing content`);
      }
    }

    if (step.type === "word_example") {
      const segments = step.segments || [];
      if (!step.illustrationKey || !step.illustrationAlt || !step.japanese || !step.meaning || !step.audioText) {
        errors.push(`${content.lessonId}/${step.id}: word example is missing required context content`);
      }
      if (segments.map((segment) => segment.character).join("") !== step.japanese) {
        errors.push(`${content.lessonId}/${step.id}: word segments do not match ${step.japanese}`);
      }
      if (segments.filter((segment) => segment.isTarget).length !== 1) {
        errors.push(`${content.lessonId}/${step.id}: word example must highlight exactly one target segment`);
      }
    }


    if (step.type === "synthesis") {
      const segments = step.segments || [];
      if (!step.japanese || !step.meaning || !step.audioText) {
        errors.push(`${content.lessonId}/${step.id}: synthesis is missing required word content`);
      }
      if (segments.length < 2) {
        errors.push(`${content.lessonId}/${step.id}: synthesis must combine at least two segments`);
      }
      if (segments.map((segment) => segment.character).join("") !== step.japanese) {
        errors.push(`${content.lessonId}/${step.id}: synthesis segments do not match ${step.japanese}`);
      }
      if (!step.conceptIds?.length) {
        errors.push(`${content.lessonId}/${step.id}: synthesis must reference at least one concept`);
      }
    }

    if (step.type === "scene") {
      if (!step.setting || !step.lines?.length) {
        errors.push(`${content.lessonId}/${step.id}: scene needs a setting and at least one line`);
      }
      for (const line of step.lines || []) {
        if (!line.speaker || !line.japanese || !line.meaning) {
          errors.push(`${content.lessonId}/${step.id}: scene line is missing speaker, japanese or meaning`);
        }
      }
    }

    if (step.type === "moment") {
      const narration = step.narration || [];
      const spoken = step.spoken || {};
      const word = step.word || {};
      const distractor = step.distractor || {};
      // Japanese lines carry no Latin letters or digits: romaji must never leak into the card.
      const noLatin = (value) => typeof value === "string" && value.length > 0 && !/[A-Za-z0-9]/.test(value);

      if (!narration.length || narration.some((line) => !line)) {
        errors.push(`${content.lessonId}/${step.id}: moment needs non-empty narration lines`);
      }
      // A blank is what makes the moment interactive, so the line must have room for a word.
      if (typeof spoken.before !== "string" || typeof spoken.after !== "string" || (!spoken.before && !spoken.after)) {
        errors.push(`${content.lessonId}/${step.id}: moment needs a spoken line around the blank`);
      }
      if ((spoken.before && !noLatin(spoken.before)) || (spoken.after && !noLatin(spoken.after))) {
        errors.push(`${content.lessonId}/${step.id}: moment spoken line must be kana only`);
      }
      if (!noLatin(word.japanese) || !word.romanization || !word.meaning || !word.description) {
        errors.push(`${content.lessonId}/${step.id}: moment word needs japanese, romanization, meaning and description`);
      }
      if (!noLatin(distractor.japanese)) {
        errors.push(`${content.lessonId}/${step.id}: moment distractor needs a kana-only japanese`);
      }
      if (distractor.japanese && distractor.japanese === word.japanese) {
        errors.push(`${content.lessonId}/${step.id}: moment distractor must differ from the word`);
      }
      if (step.gloss && (!step.gloss.text || !step.gloss.romanization || !step.gloss.meaning)) {
        errors.push(`${content.lessonId}/${step.id}: moment gloss needs text, romanization and meaning`);
      }
      if (step.illustrationKey && !step.illustrationAlt) {
        errors.push(`${content.lessonId}/${step.id}: moment illustration needs alt text`);
      }
      if (step.tone && !["accent", "indigo"].includes(step.tone)) {
        errors.push(`${content.lessonId}/${step.id}: moment tone must be accent or indigo`);
      }
      if (!step.conceptIds?.length) {
        errors.push(`${content.lessonId}/${step.id}: moment must reference at least one concept`);
      }
    }

    if (step.type === "recap") {
      for (const item of step.replay || []) {
        if (!item.japanese || !item.romanization || !item.meaning) {
          errors.push(`${content.lessonId}/${step.id}: recap replay needs japanese, romanization and meaning`);
        }
      }
    }

    if (step.type === "word_context") {
      const segments = step.segments || [];
      if (!step.illustrationKey || !step.illustrationAlt || !step.japanese || !step.meaning || !step.audioText) {
        errors.push(`${content.lessonId}/${step.id}: word context is missing required content`);
      }
      if (segments.map((segment) => segment.character).join("") !== step.japanese) {
        errors.push(`${content.lessonId}/${step.id}: word context segments do not match ${step.japanese}`);
      }
      if (!step.conceptIds?.length) {
        errors.push(`${content.lessonId}/${step.id}: word context must reference at least one concept`);
      }
    }
  }

  for (const conceptId of lesson?.conceptIds || []) {
    if (!taughtConceptIds.has(conceptId)) {
      errors.push(`${content.lessonId}: lesson concept ${conceptId} is not taught in a content step`);
    }
  }
}

if (errors.length) {
  console.error("Lesson content validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log("Lesson content validation passed");
  console.log({ contentLessons: LESSON_CONTENT.length, validatedSteps: LESSON_CONTENT.reduce((sum, item) => sum + item.steps.length, 0) });
}
