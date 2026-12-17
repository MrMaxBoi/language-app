// S-row standardised on the Vowels/K-row lesson shape (the forward standard):
//   introduction → (character_focus → character_trace) per kana → sound_check → synthesis word
//   → callback moment → new-word moment → recap → practice.
// The old kana_group / guided_choice-only layout is retired here, matching K-row v3.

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

export const HIRAGANA_S_ROW_CONTENT = {
  lessonId: "foundations-hiragana-s-row",
  version: 2,
  eyebrow: "HIRAGANA BEGINNINGS",
  title: "Hiragana S-row",
  description: "Learn the next sound row and its important shi sound.",
  estimatedMinutes: 9,
  objectives: [
    "Recognize さ, し, す, せ, and そ.",
    "Remember that the second S-row sound is shi, not si.",
    "Read すし in a small sushi-counter moment.",
  ],
  steps: [
    {
      id: "welcome",
      type: "introduction",
      title: "One familiar pattern, one special sound",
      body: "The S-row also follows a, i, u, e, o. Most sounds are predictable, but し is read shi rather than si.",
      callout: "Read the row as sa, shi, su, se, so.",
    },

    characterFocus({
      id: "focus-sa",
      conceptId: "kana.hiragana.sa",
      title: "Meet the sound sa",
      character: "さ",
      romanization: "sa",
      soundCue: "sah",
      soundNote: "A light s, then an open a.",
    }),
    characterTrace({
      id: "trace-sa",
      conceptId: "kana.hiragana.sa",
      character: "さ",
      romanization: "sa",
      tracingKey: "hiragana-sa",
    }),
    characterFocus({
      id: "focus-shi",
      conceptId: "kana.hiragana.shi",
      title: "Meet the sound shi",
      character: "し",
      romanization: "shi",
      soundCue: "shee",
      soundNote: "Like \"she\" — read shi, not si. The S-row's one irregular reading.",
    }),
    characterTrace({
      id: "trace-shi",
      conceptId: "kana.hiragana.shi",
      character: "し",
      romanization: "shi",
      tracingKey: "hiragana-shi",
    }),
    soundCheck({
      id: "check-sa-shi",
      answer: "し",
      distractors: ["さ"],
      hint: "Listen for \"she\", not \"sa\".",
    }),
    synthesis({
      id: "synthesis-sushi",
      conceptIds: ["kana.hiragana.shi"],
      japanese: "すし",
      meaning: "sushi",
      segments: [
        { character: "す", romanization: "su" },
        { character: "し", romanization: "shi" },
      ],
    }),

    characterFocus({
      id: "focus-su",
      conceptId: "kana.hiragana.su",
      title: "Meet the sound su",
      character: "す",
      romanization: "su",
      soundCue: "soo",
      soundNote: "A soft s, then a light Japanese u.",
    }),
    characterTrace({
      id: "trace-su",
      conceptId: "kana.hiragana.su",
      character: "す",
      romanization: "su",
      tracingKey: "hiragana-su",
    }),
    characterFocus({
      id: "focus-se",
      conceptId: "kana.hiragana.se",
      title: "Meet the sound se",
      character: "せ",
      romanization: "se",
      soundCue: "seh",
      soundNote: "An s, then e as in met.",
    }),
    characterTrace({
      id: "trace-se",
      conceptId: "kana.hiragana.se",
      character: "せ",
      romanization: "se",
      tracingKey: "hiragana-se",
    }),
    soundCheck({
      id: "check-su-se",
      answer: "す",
      distractors: ["せ", "し"],
      hint: "A light s with a relaxed \"oo\".",
    }),

    characterFocus({
      id: "focus-so",
      conceptId: "kana.hiragana.so",
      title: "Meet the sound so",
      character: "そ",
      romanization: "so",
      soundCue: "soh",
      soundNote: "An s, then a short, steady o.",
    }),
    characterTrace({
      id: "trace-so",
      conceptId: "kana.hiragana.so",
      character: "そ",
      romanization: "so",
      tracingKey: "hiragana-so",
    }),
    soundCheck({
      id: "check-order",
      answer: "そ",
      distractors: ["さ", "す"],
      hint: "The last sound in the row is so.",
    }),
    synthesis({
      id: "synthesis-sora",
      conceptIds: ["kana.hiragana.so"],
      japanese: "そら",
      meaning: "sky",
      segments: [
        { character: "そ", romanization: "so" },
        { character: "ら", romanization: "ra" },
      ],
    }),

    // Callback moment (spaced retrieval, authored — not an engine). Retrieves えき from the K-row
    // lesson in a NEW situation, in the same moment format, so the learner recalls the word by
    // reading it in a scene. Its concepts (え/き) belong to earlier lessons, so `callback: true`
    // lets the validator allow out-of-scope concepts here; they are rehearsed, never re-taught.
    {
      id: "callback-eki",
      type: "moment",
      callback: true,
      conceptIds: ["kana.hiragana.ki"],
      tone: "indigo",
      narration: [
        "They step off the train.",
        "Grandma reads the sign on the wall.",
      ],
      spoken: { before: "ここは、", after: "。" },
      gloss: { text: "ここは", romanization: "koko wa", meaning: "this place is" },
      word: {
        japanese: "えき",
        romanization: "eki",
        meaning: "station",
        description: "the word from last time — where they just arrived.",
      },
      distractor: { japanese: "けい" },
    },

    // PLACEHOLDER MOMENT — scaffolded to the proven v2 shape so the lesson runs end-to-end on the
    // device, but the LINE is not final. The whole-app moment restructure (and a fluent-speaker
    // check) will replace it. Setting follows the SETTING rule: a mundane sushi counter. すし is
    // an S-row word (す + し), so it is in teaching reach. Only し is referenced as a lesson
    // concept (す is being taught this lesson too, but the moment rehearses the word, not teaches
    // it — matching how K-row's えき references only き). No illustration asset exists yet.
    {
      id: "moment-sushi",
      type: "moment",
      conceptIds: ["kana.hiragana.shi"],
      tone: "accent",
      illustrationAlt: "A small sushi counter with a chef behind it",
      narration: [
        "At the counter, the chef sets down a plate.",
        "Hana looks at what he made.",
      ],
      spoken: { before: "", after: "、どうぞ。" },
      // どうぞ (here you are) is unreadable this early, so it is shown and glossed, never tested.
      gloss: { text: "どうぞ", romanization: "douzo", meaning: "here you are" },
      word: {
        japanese: "すし",
        romanization: "sushi",
        meaning: "sushi",
        description: "what the chef just placed in front of her.",
      },
      distractor: { japanese: "しす" },
    },

    {
      id: "recap",
      type: "recap",
      title: "You can read the S-row",
      body: "Read the row once more and give shi its special sound.",
      replay: [
        { japanese: "すし", romanization: "sushi", meaning: "sushi" },
        { japanese: "そら", romanization: "sora", meaning: "sky" },
      ],
      items: [
        { character: "さ", romanization: "sa" },
        { character: "し", romanization: "shi" },
        { character: "す", romanization: "su" },
        { character: "せ", romanization: "se" },
        { character: "そ", romanization: "so" },
      ],
    },
  ],
  practice: {
    questionCount: 5,
    title: "Ready to practise the S-row?",
    description: "Check all five characters, including the special shi reading.",
    ctaLabel: "Start practice",
  },
};
