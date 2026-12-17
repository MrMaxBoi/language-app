// K-row standardised on the Vowels lesson shape (the forward standard for every row):
//   introduction → (character_focus → character_trace) per kana → sound_check → synthesis word
//   → callback moment → new-word moment → recap → practice.
// The old kana_group / guided_choice-only layout is retired here.

const characterFocus = ({ id, conceptId, title, character, romanization, soundCue, soundNote }) => ({
  id,
  type: "character_focus",
  conceptId,
  title,
  character,
  romanization,
  soundCue,
  soundNote,
  audioText: character,
});

const characterTrace = ({ id, conceptId, character, romanization, tracingKey }) => ({
  id,
  type: "character_trace",
  conceptId,
  title: `Trace ${character}`,
  character,
  romanization,
  tracingKey,
});

// Quick ear-calibration check: the prompt is spoken, the learner picks the kana.
const soundCheck = ({ id, answer, distractors, hint }) => {
  const choices = [answer, ...distractors];
  return {
    id,
    type: "guided_choice",
    prompt: "Which sound did you hear?",
    audioText: answer,
    choices: choices.map((text) => ({ text, isCorrect: text === answer })),
    correctAnswer: answer,
    explanation: `That was ${answer}.`,
    hint,
  };
};

// Characters the learner has just met fuse into a real word.
const synthesis = ({ id, conceptIds, illustrationKey, illustrationAlt, japanese, meaning, segments }) => ({
  id,
  type: "synthesis",
  conceptIds,
  illustrationKey,
  illustrationAlt,
  japanese,
  meaning,
  audioText: japanese,
  segments,
});

export const HIRAGANA_K_ROW_CONTENT = {
  lessonId: "foundations-hiragana-k-row",
  version: 3,
  eyebrow: "HIRAGANA BEGINNINGS",
  title: "Hiragana K-row",
  description: "Add a k sound to the five vowels you already know.",
  estimatedMinutes: 9,
  objectives: [
    "Recognize か, き, く, け, and こ.",
    "Read the K-row in Japanese vowel order.",
    "Read えき in a small station moment.",
  ],
  steps: [
    {
      id: "welcome",
      type: "introduction",
      title: "Build on the five vowels",
      body: "The K-row keeps the vowel order you already learned. Add k to a, i, u, e, and o to make ka, ki, ku, ke, and ko.",
      callout: "Keep the vowel at the end clear: ka, ki, ku, ke, ko.",
    },

    characterFocus({
      id: "focus-ka",
      conceptId: "kana.hiragana.ka",
      title: "Meet the sound ka",
      character: "か",
      romanization: "ka",
      soundCue: "kah",
      soundNote: "A clean k, then an open a.",
    }),
    characterTrace({
      id: "trace-ka",
      conceptId: "kana.hiragana.ka",
      character: "か",
      romanization: "ka",
      tracingKey: "hiragana-ka",
    }),
    characterFocus({
      id: "focus-ki",
      conceptId: "kana.hiragana.ki",
      title: "Meet the sound ki",
      character: "き",
      romanization: "ki",
      soundCue: "kee",
      soundNote: "A light k, then a short ee.",
    }),
    characterTrace({
      id: "trace-ki",
      conceptId: "kana.hiragana.ki",
      character: "き",
      romanization: "ki",
      tracingKey: "hiragana-ki",
    }),
    soundCheck({
      id: "check-ka-ki",
      answer: "き",
      distractors: ["か"],
      hint: "Listen for the short, bright \"ee\".",
    }),
    synthesis({
      id: "synthesis-kao",
      conceptIds: ["kana.hiragana.ka"],
      japanese: "かお",
      meaning: "face",
      segments: [
        { character: "か", romanization: "ka" },
        { character: "お", romanization: "o" },
      ],
    }),

    characterFocus({
      id: "focus-ku",
      conceptId: "kana.hiragana.ku",
      title: "Meet the sound ku",
      character: "く",
      romanization: "ku",
      soundCue: "koo",
      soundNote: "A light k, then the Japanese u.",
    }),
    characterTrace({
      id: "trace-ku",
      conceptId: "kana.hiragana.ku",
      character: "く",
      romanization: "ku",
      tracingKey: "hiragana-ku",
    }),
    characterFocus({
      id: "focus-ke",
      conceptId: "kana.hiragana.ke",
      title: "Meet the sound ke",
      character: "け",
      romanization: "ke",
      soundCue: "keh",
      soundNote: "A k, then e as in met.",
    }),
    characterTrace({
      id: "trace-ke",
      conceptId: "kana.hiragana.ke",
      character: "け",
      romanization: "ke",
      tracingKey: "hiragana-ke",
    }),
    soundCheck({
      id: "check-ku-ke",
      answer: "く",
      distractors: ["け", "き"],
      hint: "A light k with a relaxed \"oo\".",
    }),

    characterFocus({
      id: "focus-ko",
      conceptId: "kana.hiragana.ko",
      title: "Meet the sound ko",
      character: "こ",
      romanization: "ko",
      soundCue: "koh",
      soundNote: "A k, then a short, steady o.",
    }),
    characterTrace({
      id: "trace-ko",
      conceptId: "kana.hiragana.ko",
      character: "こ",
      romanization: "ko",
      tracingKey: "hiragana-ko",
    }),
    soundCheck({
      id: "check-order",
      answer: "こ",
      distractors: ["か", "く"],
      hint: "The final vowel in the Japanese order is o.",
    }),
    synthesis({
      id: "synthesis-koe",
      conceptIds: ["kana.hiragana.ko"],
      japanese: "こえ",
      meaning: "voice",
      segments: [
        { character: "こ", romanization: "ko" },
        { character: "え", romanization: "e" },
      ],
    }),

    // Callback moment (spaced retrieval, authored — not an engine). It retrieves あお from the
    // Vowels lesson by dropping the learner into a NEW situation, in the same moment format, so
    // they recall the word by reading it in a scene rather than by hearing a flashcard. Its
    // concepts (あ/お) belong to the earlier lesson, so `callback: true` lets the validator allow
    // out-of-scope concepts here; they are rehearsed, never re-taught. New scene, not the sky:
    // a blue car on the walk to the station, which also threads into the えき moment that follows.
    {
      id: "callback-ao",
      type: "moment",
      callback: true,
      conceptIds: ["kana.hiragana.a", "kana.hiragana.o"],
      tone: "indigo",
      narration: [
        "On the way to the station, a car rolls past.",
        "Hana points at it.",
      ],
      spoken: { before: "", after: "！" },
      word: {
        japanese: "あお",
        romanization: "ao",
        meaning: "blue",
        description: "the colour of the car — the word from last time.",
      },
      distractor: { japanese: "おあ" },
    },

    // New-word moment on the proven v2 pattern. New situation (a train platform) and a new
    // sentence the Vowels moments never used: つぎは … is a real set phrase heard on every train,
    // so the learner meets a transit frame, not another "point at an object" line.
    // えき = え (vowel) + き (K-row). Only き is a lesson concept here; え is already taught.
    // No station illustration asset exists yet, so the card ships picture-free — the spoken line
    // and audio carry the moment until art lands.
    {
      id: "moment-eki",
      type: "moment",
      conceptIds: ["kana.hiragana.ki"],
      tone: "accent",
      illustrationAlt: "A train platform with a station sign",
      narration: [
        "Hana and Grandma reach the platform.",
        "A voice comes over the speakers.",
      ],
      spoken: { before: "つぎは、", after: "。" },
      // つぎは (next stop is …) is unreadable this early, so it is shown and glossed, never tested.
      gloss: { text: "つぎは", romanization: "tsugi wa", meaning: "next stop is" },
      word: {
        japanese: "えき",
        romanization: "eki",
        meaning: "station",
        description: "where their train is taking them.",
      },
      distractor: { japanese: "けい" },
    },

    {
      id: "recap",
      type: "recap",
      title: "You can read the K-row",
      body: "Read the row once at an even pace before practice.",
      replay: [
        { japanese: "かお", romanization: "kao", meaning: "face" },
        { japanese: "えき", romanization: "eki", meaning: "station" },
      ],
      items: [
        { character: "か", romanization: "ka" },
        { character: "き", romanization: "ki" },
        { character: "く", romanization: "ku" },
        { character: "け", romanization: "ke" },
        { character: "こ", romanization: "ko" },
      ],
    },
  ],
  practice: {
    questionCount: 5,
    title: "Ready to practise the K-row?",
    description: "Use the five sounds you just learned to strengthen this lesson.",
    ctaLabel: "Start practice",
  },
};
