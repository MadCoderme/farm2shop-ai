import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Check, Mic, Volume2, X } from 'lucide-react-native';
import Svg, { Circle, Ellipse, Path, Rect } from 'react-native-svg';
import { cardShadow, COLORS, Language, LanguageToggle } from '@krishi/shared';
import { FARMER_COPY } from '../farmerContent';

type VoiceRegistrationScreenProps = {
  lang: Language;
  initialName: string;
  onChangeLang: (lang: Language) => void;
  onSpeak: (text: string) => void;
  onComplete: (farmerName: string) => void;
  onSkip: () => void;
};

function FarmerPortraitIllustration() {
  return (
    <View style={styles.illustrationWrap}>
      <Svg width={132} height={132} viewBox="0 0 132 132">
        <Circle cx={66} cy={66} r={62} fill={COLORS.primarySoft} />
        {/* Soft leaf accents */}
        <Path
          d="M24 88 C18 74, 24 58, 34 52 C32 68, 32 78, 24 88 Z"
          fill="#C5DBC0"
        />
        <Path
          d="M108 88 C114 74, 108 58, 98 52 C100 68, 100 78, 108 88 Z"
          fill="#C5DBC0"
        />
        {/* Shoulders / shirt */}
        <Path
          d="M32 108 C34 86, 48 78, 66 78 C84 78, 98 86, 100 108 Z"
          fill="#FFFFFF"
          stroke={COLORS.borderStrong}
          strokeWidth={2}
        />
        {/* Neck & Face */}
        <Rect x={59} y={64} width={14} height={16} rx={6} fill="#D8A07A" />
        <Circle cx={66} cy={52} r={17} fill="#E0AB84" />
        {/* Beard & smile */}
        <Path
          d="M52 54 C54 66, 78 66, 80 54 C76 62, 56 62, 52 54 Z"
          fill="#2D3A2B"
        />
        <Circle cx={60} cy={50} r={1.8} fill="#1A2B12" />
        <Circle cx={72} cy={50} r={1.8} fill="#1A2B12" />
        {/* Straw Hat */}
        <Ellipse cx={66} cy={38} rx={28} ry={7} fill="#E7C26B" />
        <Path
          d="M46 37 C48 23, 84 23, 86 37 Z"
          fill="#D7AD52"
        />
        {/* Tomato Crate */}
        <Rect x={38} y={96} width={56} height={22} rx={4} fill="#D2A76A" />
        <Rect x={42} y={102} width={48} height={3} rx={1.5} fill="#B8894B" />
        <Circle cx={50} cy={95} r={7} fill="#D94A2B" />
        <Circle cx={61} cy={93} r={7.5} fill="#E25835" />
        <Circle cx={72} cy={94} r={7} fill="#D94A2B" />
        <Circle cx={82} cy={95} r={6.5} fill="#E25835" />
      </Svg>
    </View>
  );
}

export function VoiceRegistrationScreen({
  lang,
  initialName,
  onChangeLang,
  onSpeak,
  onComplete,
  onSkip,
}: VoiceRegistrationScreenProps) {
  const copy = FARMER_COPY[lang].registration;
  const [stepIndex, setStepIndex] = useState(0);
  const [isListeningStep, setIsListeningStep] = useState(false);
  const [captured, setCaptured] = useState<Record<string, string>>({});
  const [pulseAnim] = useState(() => new Animated.Value(1));
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentStep = copy.steps[stepIndex];

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isListeningStep) {
      pulseAnim.setValue(1);
      return;
    }

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.18,
          duration: 500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [isListeningStep, pulseAnim]);

  const handleMicPress = () => {
    if (isListeningStep) {
      if (timerRef.current) clearTimeout(timerRef.current);
      setIsListeningStep(false);
      return;
    }

    setIsListeningStep(true);
    timerRef.current = setTimeout(() => {
      setIsListeningStep(false);
      const value = currentStep.sampleValue;
      setCaptured((prev) => ({ ...prev, [currentStep.id]: value }));
      onSpeak(currentStep.capturedSpeech);

      if (stepIndex < copy.steps.length - 1) {
        setStepIndex((idx) => idx + 1);
      } else {
        const finalName = captured.name || copy.steps[0].sampleValue || initialName;
        onComplete(finalName);
      }
    }, 900);
  };

  const capturedValue = captured[currentStep.id];

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Top Header */}
      <View style={styles.topRow}>
        <View style={styles.titleCol}>
          <Text style={styles.brandLabel}>{copy.brand}</Text>
          <Text style={styles.title}>{copy.title}</Text>
        </View>

        <View style={styles.topActions}>
          <LanguageToggle lang={lang} onChangeLang={onChangeLang} />
          <TouchableOpacity
            accessibilityLabel={copy.skipBtn}
            activeOpacity={0.8}
            style={styles.closeBtn}
            onPress={onSkip}
          >
            <X color={COLORS.textSecondary} size={18} strokeWidth={2.3} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Center Circular Farmer Portrait */}
      <View style={styles.centerIllustration}>
        <FarmerPortraitIllustration />
      </View>

      {/* 3-Step Segmented Pill Bar */}
      <View style={styles.stepsBar}>
        {copy.steps.map((step, idx) => {
          const active = idx === stepIndex;
          const done = Boolean(captured[step.id]);
          return (
            <TouchableOpacity
              key={step.id}
              activeOpacity={0.82}
              style={[styles.stepPill, active && styles.stepPillActive]}
              onPress={() => setStepIndex(idx)}
            >
              {done && !active ? (
                <Check color={COLORS.primary} size={14} strokeWidth={2.6} />
              ) : null}
              <Text style={[styles.stepText, active && styles.stepTextActive]}>
                {step.pill}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Spoken Prompt Card */}
      <View style={styles.promptCard}>
        <TouchableOpacity
          activeOpacity={0.78}
          style={styles.promptHeader}
          onPress={() => onSpeak(currentStep.speechPrompt)}
        >
          <View style={styles.speakerCircle}>
            <Volume2 color={COLORS.primaryDark} size={18} strokeWidth={2.3} />
          </View>
          <Text style={styles.promptQuestion}>{currentStep.question}</Text>
        </TouchableOpacity>

        <Text style={styles.promptHint}>{currentStep.hint}</Text>

        {capturedValue ? (
          <View style={styles.capturedPill}>
            <Check color={COLORS.primary} size={15} strokeWidth={2.6} />
            <Text style={styles.capturedText}>
              {copy.capturedLabel}: {capturedValue}
            </Text>
          </View>
        ) : null}
      </View>

      <Text style={styles.privacyNote}>{copy.privacyNote}</Text>

      {/* Large Circular Mic CTA */}
      <View style={styles.micBlock}>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={currentStep.cta}
          activeOpacity={0.88}
          style={styles.micTouch}
          onPress={handleMicPress}
        >
          <Animated.View
            style={[
              styles.micPulseRing,
              isListeningStep && styles.micPulseRingActive,
              { transform: [{ scale: pulseAnim }] },
            ]}
          />
          <View
            style={[
              styles.micCircle,
              isListeningStep && styles.micCircleListening,
            ]}
          >
            <Mic color={COLORS.white} size={32} strokeWidth={2.2} />
          </View>
        </TouchableOpacity>

        <Text style={styles.micCtaTitle}>
          {isListeningStep ? copy.listeningCta : currentStep.cta}
        </Text>
        <Text style={styles.micCtaSub}>
          {isListeningStep ? copy.listeningSub : copy.helperBottom}
        </Text>

        {Object.keys(captured).length === copy.steps.length ? (
          <TouchableOpacity
            activeOpacity={0.86}
            style={styles.doneBtn}
            onPress={() =>
              onComplete(captured.name || copy.steps[0].sampleValue || initialName)
            }
          >
            <Text style={styles.doneBtnText}>{copy.doneBtn}</Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 28,
    gap: 16,
    flexGrow: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  titleCol: {
    flex: 1,
    gap: 2,
  },
  brandLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.primary,
  },
  title: {
    fontSize: 25,
    fontWeight: '900',
    color: COLORS.text,
    letterSpacing: -0.4,
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  closeBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerIllustration: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  illustrationWrap: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.primaryBorder,
  },
  stepsBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.primarySoft,
    borderRadius: 18,
    padding: 5,
    gap: 5,
  },
  stepPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 10,
    borderRadius: 13,
  },
  stepPillActive: {
    backgroundColor: COLORS.surface,
    ...cardShadow,
  },
  stepText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  stepTextActive: {
    color: COLORS.primaryDark,
    fontWeight: '800',
  },
  promptCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    padding: 18,
    gap: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...cardShadow,
  },
  promptHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  speakerCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  promptQuestion: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.text,
    flex: 1,
  },
  promptHint: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
    lineHeight: 21,
  },
  capturedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.primaryTint,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignSelf: 'flex-start',
  },
  capturedText: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.primaryDark,
  },
  privacyNote: {
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  micBlock: {
    alignItems: 'center',
    gap: 10,
    marginTop: 4,
  },
  micTouch: {
    width: 104,
    height: 104,
    alignItems: 'center',
    justifyContent: 'center',
  },
  micPulseRing: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1.5,
    borderColor: COLORS.primaryBorder,
  },
  micPulseRingActive: {
    backgroundColor: '#CFE3CB',
    borderColor: COLORS.primary,
  },
  micCircle: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: COLORS.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  micCircleListening: {
    backgroundColor: COLORS.primaryMid,
  },
  micCtaTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.text,
  },
  micCtaSub: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  doneBtn: {
    marginTop: 6,
    backgroundColor: COLORS.primaryDark,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 14,
  },
  doneBtnText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '800',
  },
});
