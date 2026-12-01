import React, { useEffect, useState } from 'react';
import {
  Animated,
  Easing,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Check, Headphones, Mic, Volume2 } from 'lucide-react-native';
import {
  cardShadow,
  COLORS,
  Language,
  SUPPORT_PHONE,
  TRANSLATIONS,
} from '@krishi/shared';
import { ScreenHeader } from '../components/ScreenHeader';
import { FARMER_COPY } from '../farmerContent';

type HelpScreenProps = {
  lang: Language;
  listening: boolean;
  isSpeaking: boolean;
  caption: string;
  onChangeLang: (lang: Language) => void;
  onBack: () => void;
  onSpeak: (text: string) => void;
  onVoicePress: () => void;
};

export function HelpScreen({
  lang,
  listening,
  isSpeaking,
  caption,
  onChangeLang,
  onBack,
  onSpeak,
  onVoicePress,
}: HelpScreenProps) {
  const vs = FARMER_COPY[lang].help;
  const faqTopics = TRANSLATIONS[lang].help.topics;

  const [disputeSubmitted, setDisputeSubmitted] = useState(false);
  const [selectedTopicNum, setSelectedTopicNum] = useState<number | null>(null);
  const [pulseAnim] = useState(() => new Animated.Value(1));

  useEffect(() => {
    if (!listening) {
      pulseAnim.setValue(1);
      return;
    }

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.15,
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
  }, [listening, pulseAnim]);

  const activeTopic =
    selectedTopicNum !== null
      ? faqTopics.find((t) => t.num === selectedTopicNum)
      : undefined;

  const displayedQuote = activeTopic ? activeTopic.label : vs.youSaidQuote;
  const displayedReply = activeTopic
    ? activeTopic.answer
    : disputeSubmitted
      ? vs.disputeDone
      : caption || vs.replyText;

  return (
    <View style={styles.screen}>
      <ScreenHeader
        title={listening ? vs.listeningTitle : vs.idleTitle}
        subtitle={vs.subtitle}
        lang={lang}
        isSpeaking={isSpeaking}
        onChangeLang={onChangeLang}
        onBack={onBack}
        onSpeakPress={() => onSpeak(displayedReply)}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Center Microphone + Sound Wave Bars matching Screenshot 08 */}
        <TouchableOpacity
          activeOpacity={0.86}
          style={styles.micSection}
          onPress={onVoicePress}
        >
          <View style={styles.waveRow}>
            <View style={styles.barsGroup}>
              <View style={[styles.bar, { height: listening ? 20 : 14 }]} />
              <View style={[styles.bar, { height: listening ? 32 : 24 }]} />
              <View style={[styles.bar, { height: listening ? 24 : 18 }]} />
            </View>

            <View style={styles.micRingWrap}>
              <Animated.View
                style={[
                  styles.micOuterRing,
                  listening && styles.micOuterRingActive,
                  { transform: [{ scale: pulseAnim }] },
                ]}
              />
              <View
                style={[
                  styles.micCircle,
                  listening && styles.micCircleListening,
                ]}
              >
                <Mic color={COLORS.white} size={30} strokeWidth={2.2} />
              </View>
            </View>

            <View style={styles.barsGroup}>
              <View style={[styles.bar, { height: listening ? 24 : 18 }]} />
              <View style={[styles.bar, { height: listening ? 32 : 24 }]} />
              <View style={[styles.bar, { height: listening ? 20 : 14 }]} />
            </View>
          </View>

          <Text style={styles.speakPrompt}>
            {listening ? vs.listeningPrompt : vs.speakPrompt}
          </Text>
        </TouchableOpacity>

        {/* You Said Card */}
        <View style={styles.youSaidCard}>
          <Text style={styles.youSaidLabel}>{vs.youSaidLabel}</Text>
          <Text style={styles.youSaidQuote}>{displayedQuote}</Text>
        </View>

        {/* FasalSathi Reply Card in Soft Sage */}
        <View style={styles.replyCard}>
          <View style={styles.replyHeader}>
            <Text style={styles.replyLabel}>{vs.replyLabel}</Text>
            <TouchableOpacity onPress={() => onSpeak(displayedReply)}>
              <Volume2 color={COLORS.primaryDark} size={18} strokeWidth={2.2} />
            </TouchableOpacity>
          </View>
          <Text style={styles.replyText}>{displayedReply}</Text>
        </View>

        {/* Dispute & Human Support Actions */}
        <TouchableOpacity
          activeOpacity={0.86}
          style={[
            styles.primaryBtn,
            disputeSubmitted && styles.primaryBtnDone,
          ]}
          onPress={() => {
            setSelectedTopicNum(null);
            setDisputeSubmitted(true);
            onSpeak(vs.disputeDone);
          }}
        >
          <Check color={COLORS.white} size={18} strokeWidth={2.5} />
          <Text style={styles.primaryBtnText}>
            {disputeSubmitted ? vs.disputeDoneCta : vs.disputeCta}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.84}
          style={styles.humanBtn}
          onPress={() => Linking.openURL(`tel:${SUPPORT_PHONE}`)}
        >
          <Headphones color={COLORS.primaryDark} size={18} strokeWidth={2.2} />
          <Text style={styles.humanBtnText}>{vs.humanCta}</Text>
        </TouchableOpacity>

        {/* Quick FAQ Topics preserved from previous design */}
        <View style={styles.faqSection}>
          <Text style={styles.faqTitle}>{vs.faqTitle}</Text>
          <View style={styles.faqList}>
            {faqTopics.map((topic) => {
              const selected = selectedTopicNum === topic.num;
              return (
                <TouchableOpacity
                  key={topic.num}
                  activeOpacity={0.82}
                  style={[styles.faqChip, selected && styles.faqChipSelected]}
                  onPress={() => {
                    setDisputeSubmitted(false);
                    setSelectedTopicNum(topic.num);
                    onSpeak(topic.answer);
                  }}
                >
                  <Text
                    style={[
                      styles.faqChipText,
                      selected && styles.faqChipTextSelected,
                    ]}
                  >
                    {topic.label}
                  </Text>
                  <Volume2
                    color={selected ? COLORS.white : COLORS.primaryDark}
                    size={16}
                    strokeWidth={2.2}
                  />
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: {
    paddingHorizontal: 18,
    paddingBottom: 24,
    gap: 14,
  },
  micSection: {
    alignItems: 'center',
    paddingVertical: 10,
    gap: 12,
  },
  waveRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
  },
  barsGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  bar: {
    width: 4,
    borderRadius: 2,
    backgroundColor: COLORS.primaryDark,
  },
  micRingWrap: {
    width: 92,
    height: 92,
    alignItems: 'center',
    justifyContent: 'center',
  },
  micOuterRing: {
    position: 'absolute',
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: COLORS.primarySoft,
  },
  micOuterRingActive: {
    backgroundColor: '#CFE3CB',
  },
  micCircle: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: COLORS.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  micCircleListening: {
    backgroundColor: COLORS.primaryMid,
  },
  speakPrompt: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.primaryDark,
  },
  youSaidCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 16,
    gap: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...cardShadow,
  },
  youSaidLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textMuted,
  },
  youSaidQuote: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
  },
  replyCard: {
    backgroundColor: COLORS.primarySoft,
    borderRadius: 20,
    padding: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
  },
  replyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  replyLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.primaryDark,
  },
  replyText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    lineHeight: 22,
  },
  primaryBtn: {
    backgroundColor: COLORS.primaryDark,
    height: 50,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryBtnDone: {
    backgroundColor: COLORS.primaryMid,
  },
  primaryBtnText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '800',
  },
  humanBtn: {
    backgroundColor: COLORS.surface,
    height: 50,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  humanBtnText: {
    color: COLORS.primaryDark,
    fontSize: 15,
    fontWeight: '800',
  },
  faqSection: {
    marginTop: 4,
    gap: 8,
  },
  faqTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textSecondary,
  },
  faqList: {
    gap: 8,
  },
  faqChip: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  faqChipSelected: {
    backgroundColor: COLORS.primaryDark,
    borderColor: COLORS.primaryDark,
  },
  faqChipText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    flex: 1,
  },
  faqChipTextSelected: {
    color: COLORS.white,
  },
});
