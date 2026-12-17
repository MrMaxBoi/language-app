import { useEffect, useMemo, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Easing,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { palette, type } from '@/constants/kokoro-theme';
import type { LessonContentStep } from '@/types/learning';

type MomentStepData = Extract<LessonContentStep, { type: 'moment' }>;
type Box = { x: number; width: number };
type Bubble = { kind: 'word' | 'gloss'; id: number };

// The reveal, in ms from the moment the card opens. Nothing plays until the learner picks.
const START_MS = 350;
const PHRASE_GAP_MS = 420;
const FADE_MS = 550;
const QUOTE_DELAY_MS = 500;

// The bubble opens by itself once after the pick, then lives on taps.
const BUBBLE_DELAY_MS = 450;
const BUBBLE_VISIBLE_MS = 4200;
const WORD_BUBBLE_W = 210;
const GLOSS_BUBBLE_W = 128;

// The spoken line is the hero, with the picked word one size above it.
const NARRATION_SIZE = 25;
const NARRATION_LINE = 36;
const LINE_SIZE = 30;
const WORD_SIZE = 44;

/** A small golden circle with a half-set sun: "a moment is happening". Not a reward. */
function MomentBadge({ picked, opacity, glow }: {
  picked: boolean;
  opacity: Animated.Value;
  glow: Animated.Value;
}) {
  return (
    <View
      pointerEvents="none"
      accessible={picked}
      accessibilityRole="image"
      accessibilityLabel="A moment"
      style={styles.badgeWrap}>
      <Animated.View style={[styles.badgeGlow, { opacity: glow }]} />
      <Animated.View style={[styles.badge, { opacity }]}>
        <Svg width={24} height={24} viewBox="0 0 16 16">
          <Path d="M3.5 10a4.5 4.5 0 0 1 9 0Z" fill={palette.surface} />
          <Path d="M2 10.5h12" stroke={palette.surface} strokeWidth={1.4} strokeLinecap="round" />
        </Svg>
      </Animated.View>
    </View>
  );
}

/**
 * The golden-hour moment: an English scene, then one real Japanese line with a single blank.
 * The learner reads the two look-alike kana and picks the one that fills it. The meaning arrives
 * afterwards in a bubble anchored to the word — never in a box at the bottom of the card.
 */
export function MomentStep({
  step,
  illustration,
  onPlayLine,
  onPlayWord,
}: {
  step: MomentStepData;
  illustration?: ImageSourcePropType;
  /** `auto` is true when the completed line plays by itself after the pick. */
  onPlayLine: (japanese: string, auto: boolean) => void;
  onPlayWord: (japanese: string) => void;
}) {
  const reduceMotion = useReducedMotion();
  const [clock] = useState(() => new Animated.Value(0));
  const [bubbleAnim] = useState(() => new Animated.Value(0));
  const [badge] = useState(() => new Animated.Value(0));
  const [glow] = useState(() => new Animated.Value(0));
  const [shake] = useState(() => new Animated.Value(0));
  const [picked, setPicked] = useState(false);
  const [wrong, setWrong] = useState<string | null>(null);
  const [wordBox, setWordBox] = useState<Box | null>(null);
  const [glossBox, setGlossBox] = useState<Box | null>(null);
  const [wrapWidth, setWrapWidth] = useState(0);
  const [wrapHeight, setWrapHeight] = useState(0);
  const [rowTop, setRowTop] = useState(0);
  const [rowHeight, setRowHeight] = useState(0);
  const [bubble, setBubble] = useState<Bubble | null>(null);
  const wordColor = step.tone === 'indigo' ? palette.indigo : palette.accent;

  const timeline = useMemo(() => {
    const narrationStarts = step.narration.map((_, index) => START_MS + index * PHRASE_GAP_MS);
    const quoteStart = START_MS + step.narration.length * PHRASE_GAP_MS + QUOTE_DELAY_MS;
    return { narrationStarts, quoteStart, end: quoteStart + FADE_MS };
  }, [step.narration]);

  // The two chips alternate per moment, from a stable hash: the right one is not always on the left.
  // Math.random() would be impure during render and would reshuffle on every re-render.
  const choices = useMemo(() => {
    let hash = 0;
    for (const character of step.id) hash = (hash * 31 + character.charCodeAt(0)) % 2;
    const pair = [step.word.japanese, step.distractor.japanese];
    return hash === 0 ? pair : [pair[1], pair[0]];
  }, [step.distractor.japanese, step.id, step.word.japanese]);

  useEffect(() => {
    clock.setValue(0);
    if (reduceMotion) {
      clock.setValue(timeline.end);
    } else {
      Animated.timing(clock, {
        toValue: timeline.end,
        duration: timeline.end,
        easing: Easing.linear,
        useNativeDriver: true,
      }).start();
    }
    return () => clock.stopAnimation();
    // The screen keys this component by step id, so a new moment remounts and nothing needs resetting.
  }, [clock, reduceMotion, step.id, timeline]);

  // The meaning shows itself once, so the moment teaches even if nobody thinks to tap.
  useEffect(() => {
    if (!picked) return;
    const id = setTimeout(() => {
      setBubble((current) => current ?? { kind: 'word', id: Date.now() });
    }, BUBBLE_DELAY_MS);
    return () => clearTimeout(id);
  }, [picked]);

  useEffect(() => {
    if (!bubble) return;
    const id = setTimeout(() => setBubble(null), BUBBLE_VISIBLE_MS);
    return () => clearTimeout(id);
  }, [bubble]);

  useEffect(() => {
    if (!bubble) {
      bubbleAnim.setValue(0);
      return;
    }
    if (reduceMotion) {
      bubbleAnim.setValue(1);
      return;
    }
    bubbleAnim.setValue(0);
    Animated.timing(bubbleAnim, {
      toValue: 1,
      duration: 200,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();
  }, [bubble, bubbleAnim, reduceMotion]);

  const fadeFrom = (start: number) => clock.interpolate({
    inputRange: [start, start + FADE_MS],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const before = step.spoken.before;
  const gloss = step.gloss;
  const fullLine = `${before}${step.word.japanese}${step.spoken.after}`;

  // One unreadable word per moment may be glossed, in either half of the line.
  const renderWithGloss = (text: string) => {
    if (!gloss) return <Text style={styles.spoken}>{text}</Text>;
    const at = text.indexOf(gloss.text);
    if (at < 0) return <Text style={styles.spoken}>{text}</Text>;
    return (
      <>
        <Text style={styles.spoken}>{text.slice(0, at)}</Text>
        <Text
          onPress={() => setBubble({ kind: 'gloss', id: Date.now() })}
          onLayout={({ nativeEvent }) => setGlossBox({
            x: nativeEvent.layout.x,
            width: nativeEvent.layout.width,
          })}
          accessibilityRole="button"
          accessibilityLabel={`${gloss.text}, ${gloss.romanization}, ${gloss.meaning}`}
          accessibilityHint="Shows what it means"
          style={[styles.spoken, styles.glossWord]}>
          {gloss.text}
        </Text>
        <Text style={styles.spoken}>{text.slice(at + gloss.text.length)}</Text>
      </>
    );
  };

  const showWordBubble = () => {
    setBubble({ kind: 'word', id: Date.now() });
    onPlayWord(step.word.japanese);
  };

  const choose = (japanese: string) => {
    if (picked) return;
    if (japanese !== step.word.japanese) {
      setWrong(japanese);
      AccessibilityInfo.announceForAccessibility('Not quite. Try the other one.');
      if (!reduceMotion) {
        shake.setValue(0);
        Animated.sequence([
          Animated.timing(shake, { toValue: 1, duration: 60, useNativeDriver: true }),
          Animated.timing(shake, { toValue: -1, duration: 60, useNativeDriver: true }),
          Animated.timing(shake, { toValue: 0, duration: 60, useNativeDriver: true }),
        ]).start();
      }
      return;
    }
    setPicked(true);
    onPlayLine(fullLine, true);
    if (reduceMotion) {
      badge.setValue(1);
      return;
    }
    Animated.timing(badge, { toValue: 1, duration: 500, useNativeDriver: true }).start();
    Animated.sequence([
      Animated.timing(glow, { toValue: 1, duration: 450, useNativeDriver: true }),
      Animated.timing(glow, { toValue: 0, duration: 1200, useNativeDriver: true }),
    ]).start();
  };

  const activeBox = bubble?.kind === 'gloss' ? glossBox : wordBox;
  const bubbleWidth = bubble?.kind === 'gloss' ? GLOSS_BUBBLE_W : WORD_BUBBLE_W;
  const bubbleLeft = activeBox
    ? Math.max(6, Math.min(wrapWidth - bubbleWidth - 6, activeBox.x + activeBox.width / 2 - bubbleWidth / 2))
    : 6;
  const tailLeft = activeBox
    ? Math.max(14, Math.min(bubbleWidth - 28, activeBox.x + activeBox.width / 2 - bubbleLeft - 7))
    : bubbleWidth / 2;

  return (
    <View style={styles.container}>
      <MomentBadge picked={picked} opacity={badge} glow={glow} />

      {step.callback ? (
        <Text accessibilityRole="header" style={styles.callbackEyebrow}>
          Remember?
        </Text>
      ) : null}

      {illustration ? (
        <Animated.View style={[styles.illustrationFrame, { opacity: fadeFrom(0) }]}>
          <Image
            accessible
            accessibilityLabel={step.illustrationAlt}
            source={illustration}
            style={styles.illustration}
          />
        </Animated.View>
      ) : null}

      {step.narration.map((text, index) => (
        <Animated.Text
          key={`${step.id}-narration-${index}`}
          style={[styles.narration, { opacity: fadeFrom(timeline.narrationStarts[index]) }]}>
          {text}
        </Animated.Text>
      ))}

      <View
        style={styles.quoteWrap}
        onLayout={({ nativeEvent }) => {
          setWrapWidth(nativeEvent.layout.width);
          setWrapHeight(nativeEvent.layout.height);
        }}>
        <Animated.View
          accessible={!picked}
          accessibilityLabel={`「${before}＿＿${step.spoken.after}」 Fill the blank.`}
          onLayout={({ nativeEvent }) => {
            setRowTop(nativeEvent.layout.y);
            setRowHeight(nativeEvent.layout.height);
          }}
          style={[styles.quoteRow, { opacity: fadeFrom(timeline.quoteStart) }]}>
          <Text style={styles.bracket}>「</Text>
          {renderWithGloss(before)}
          {picked ? (
            <Text
              suppressHighlighting
              accessibilityRole="button"
              accessibilityLabel={`${step.word.japanese}, ${step.word.romanization}, ${step.word.meaning}. Shows what it means and plays it.`}
              onPress={showWordBubble}
              onLayout={({ nativeEvent }) => setWordBox({
                x: nativeEvent.layout.x,
                width: nativeEvent.layout.width,
              })}
              style={[styles.word, { color: wordColor }]}>
              {step.word.japanese}
            </Text>
          ) : (
            // Underscores, not a border: text keeps its baseline, so the gap sits on the line.
            <Text style={styles.blank}>＿＿</Text>
          )}
          {renderWithGloss(step.spoken.after)}
          <Text style={styles.bracket}>」</Text>
        </Animated.View>

        {/* Furigana, Duolingo-style: every tappable word carries its reading above it. */}
        {picked && wordBox ? (
          <Text
            style={[styles.furigana, {
              left: wordBox.x,
              width: wordBox.width,
              top: rowTop - 16,
            }]}>
            {step.word.romanization}
          </Text>
        ) : null}
        {gloss && glossBox ? (
          <Text
            style={[styles.furigana, {
              left: glossBox.x,
              width: glossBox.width,
              top: rowTop - 16,
            }]}>
            {gloss.romanization}
          </Text>
        ) : null}

        {/* One drawn rule per tappable word, at a shared height: text decoration varies with font size. */}
        {picked && wordBox ? (
          <View
            style={[styles.rule, {
              left: wordBox.x,
              width: wordBox.width,
              top: rowTop + rowHeight - 7,
              borderColor: wordColor,
            }]}
          />
        ) : null}
        {gloss && glossBox ? (
          <View
            style={[styles.rule, {
              left: glossBox.x,
              width: glossBox.width,
              top: rowTop + rowHeight - 7,
              borderColor: palette.muted,
            }]}
          />
        ) : null}

        {bubble && activeBox ? (
          <Animated.View
            accessible
            accessibilityLabel={bubble.kind === 'gloss'
              ? `${step.gloss?.text}, ${step.gloss?.meaning}`
              : `${step.word.romanization}, ${step.word.meaning}. ${step.word.description}`}
            style={[
              styles.bubble,
              {
                width: bubbleWidth,
                left: bubbleLeft,
                opacity: bubbleAnim,
                transform: [{
                  translateY: bubbleAnim.interpolate({ inputRange: [0, 1], outputRange: [6, 0] }),
                }],
                ...(bubble.kind === 'gloss'
                  ? { bottom: wrapHeight - rowTop + 10 }
                  : { top: rowTop + rowHeight + 10 }),
              },
            ]}>
            <View style={[bubble.kind === 'gloss' ? styles.tailDown : styles.tailUp, { left: tailLeft }]} />
            {bubble.kind === 'gloss' ? (
              <Text style={styles.bubbleGloss}>{step.gloss?.meaning}</Text>
            ) : (
              <>
                <Text style={styles.bubbleMeaning}>{step.word.meaning}</Text>
                <View style={styles.hairline} />
                <Text style={styles.bubbleDesc}>{step.word.description}</Text>
              </>
            )}
          </Animated.View>
        ) : null}
      </View>

      <Animated.View
        pointerEvents={picked ? 'none' : 'auto'}
        style={[styles.slotArea, { opacity: fadeFrom(timeline.quoteStart) }]}>
        <View style={styles.chipsRow}>
          {choices.map((japanese) => {
            const isWrong = wrong === japanese;
            return (
              <Animated.View
                key={japanese}
                style={isWrong
                  ? {
                    transform: [{
                      translateX: shake.interpolate({ inputRange: [-1, 1], outputRange: [-5, 5] }),
                    }],
                  }
                  : undefined}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={japanese}
                  accessibilityHint="Fills the blank in the line"
                  disabled={picked || isWrong}
                  onPress={() => choose(japanese)}
                  style={({ pressed }) => [
                    styles.chip,
                    isWrong && styles.chipWrong,
                    pressed && styles.chipPressed,
                    picked && styles.chipGone,
                  ]}>
                  <Text style={[styles.chipKana, isWrong && styles.chipKanaWrong]}>{japanese}</Text>
                </Pressable>
              </Animated.View>
            );
          })}
        </View>
      </Animated.View>

      {/* Any tap outside the bubble dismisses it; the timeout is only a fallback. */}
      {bubble ? (
        <Pressable
          style={styles.backdrop}
          onPress={() => setBubble(null)}
          accessibilityRole="button"
          accessibilityLabel="Dismiss the meaning"
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', paddingTop: 52, paddingBottom: 20 },
  callbackEyebrow: {
    alignSelf: 'center',
    color: palette.muted,
    fontFamily: type.display,
    fontSize: 13,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 14,
  },
  illustrationFrame: {
    alignSelf: 'center',
    width: 88,
    height: 88,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: palette.line,
    backgroundColor: palette.surface,
    overflow: 'hidden',
    marginBottom: 16,
  },
  illustration: { width: '100%', height: '100%' },
  narration: {
    color: palette.ink,
    fontFamily: type.display,
    fontSize: NARRATION_SIZE,
    lineHeight: NARRATION_LINE,
    marginBottom: 8,
  },
  quoteWrap: { alignSelf: 'stretch', position: 'relative', zIndex: 2 },
  quoteRow: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'nowrap',
    alignItems: 'baseline',
    justifyContent: 'center',
    // Room for the furigana band above the line.
    marginTop: 26,
  },
  bracket: { color: palette.muted, fontFamily: type.kana, fontSize: LINE_SIZE },
  // Fixed line heights make the row 52pt tall, so the furigana and rule never jump on fill.
  spoken: { color: palette.ink, fontFamily: type.kana, fontSize: LINE_SIZE, lineHeight: 42 },
  // Full-width underscores at the word's size, so filling the gap does not shift the line.
  blank: { color: palette.line, fontFamily: type.kana, fontSize: WORD_SIZE, lineHeight: 52 },
  word: { fontFamily: type.kana, fontSize: WORD_SIZE, lineHeight: 52 },
  glossWord: { color: palette.muted },
  // The reading, sitting above its word like furigana. Positioned from the word's own box.
  furigana: {
    position: 'absolute',
    textAlign: 'center',
    color: palette.muted,
    fontSize: 11.5,
    letterSpacing: 0.6,
  },
  // Drawn, not text decoration: one weight and height for every tappable word.
  rule: { position: 'absolute', borderBottomWidth: 1.5, borderStyle: 'dashed' },
  bubble: {
    position: 'absolute',
    backgroundColor: palette.surface,
    borderColor: palette.line,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 9,
    elevation: 4,
    shadowColor: palette.ink,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  tailUp: {
    position: 'absolute',
    top: -6,
    width: 12,
    height: 12,
    backgroundColor: palette.surface,
    borderLeftWidth: 1,
    borderTopWidth: 1,
    borderColor: palette.line,
    transform: [{ rotate: '45deg' }],
  },
  tailDown: {
    position: 'absolute',
    bottom: -6,
    width: 12,
    height: 12,
    backgroundColor: palette.surface,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: palette.line,
    transform: [{ rotate: '45deg' }],
  },
  // Covers the card while a bubble is open, so any tap outside it closes the bubble.
  backdrop: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 20 },
  hairline: { height: 1, backgroundColor: palette.line, marginVertical: 6 },
  bubbleMeaning: { color: palette.ink, fontFamily: type.display, fontSize: 20 },
  bubbleDesc: { color: palette.muted, fontSize: 12.5, lineHeight: 17 },
  // The gloss is a helper, so its meaning sits a size below the moment word's.
  bubbleGloss: { color: palette.ink, fontFamily: type.display, fontSize: 16 },
  slotArea: { height: 104, marginTop: 16, alignItems: 'center', justifyContent: 'center' },
  chipsRow: { flexDirection: 'row', gap: 12 },
  chip: {
    alignItems: 'center',
    backgroundColor: palette.surface,
    borderColor: palette.line,
    borderRadius: 14,
    borderWidth: 1,
    minWidth: 92,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  chipPressed: { backgroundColor: palette.canvas },
  chipWrong: { opacity: 0.45, borderStyle: 'dashed' },
  chipGone: { opacity: 0 },
  chipKana: { color: palette.ink, fontFamily: type.kana, fontSize: 30 },
  chipKanaWrong: { color: palette.muted },
  badgeWrap: {
    position: 'absolute',
    top: 4,
    right: 0,
    width: 54,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeGlow: { position: 'absolute', width: 54, height: 54, borderRadius: 27, backgroundColor: palette.goldSoft },
  badge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: palette.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
