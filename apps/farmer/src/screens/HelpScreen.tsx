import React, { useState } from 'react';
import {
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Bot, PhoneCall } from 'lucide-react-native';
import {
  cardShadow,
  COLORS,
  Language,
  SUPPORT_PHONE,
  SUPPORT_PHONE_DISPLAY,
  TRANSLATIONS,
} from '@krishi/shared';
import { ScreenHeader } from '../components/ScreenHeader';

type HelpScreenProps = {
  lang: Language;
  isSpeaking: boolean;
  onChangeLang: (lang: Language) => void;
  onBack: () => void;
  onSpeak: (text: string) => void;
};

export function HelpScreen({
  lang,
  isSpeaking,
  onChangeLang,
  onBack,
  onSpeak,
}: HelpScreenProps) {
  const t = TRANSLATIONS[lang].help;
  const [customAiMessage, setCustomAiMessage] = useState<string | null>(null);

  const displayedAiMessage = customAiMessage ?? t.aiDefaultMsg;

  const handleTopicPress = (answer: string) => {
    setCustomAiMessage(answer);
    onSpeak(answer);
  };

  const handleCallSupport = async () => {
    const url = `tel:${SUPPORT_PHONE}`;
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        const fallbackMsg = t.callFallback(SUPPORT_PHONE_DISPLAY);
        setCustomAiMessage(fallbackMsg);
        onSpeak(fallbackMsg);
      }
    } catch {
      const fallbackMsg = t.callFallback(SUPPORT_PHONE_DISPLAY);
      setCustomAiMessage(fallbackMsg);
      onSpeak(fallbackMsg);
    }
  };

  return (
    <View style={styles.screen}>
      <ScreenHeader
        title={t.title}
        lang={lang}
        isSpeaking={isSpeaking}
        onChangeLang={(nextLang) => {
          setCustomAiMessage(null);
          onChangeLang(nextLang);
        }}
        onBack={onBack}
        onSpeakPress={() => onSpeak(t.screenSpeech)}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconBox}>
              <Bot color={COLORS.primary} size={24} strokeWidth={2.2} />
            </View>
            <View style={styles.cardTitleCol}>
              <Text style={styles.cardTitle}>{t.aiTitle}</Text>
              <Text style={styles.cardSub}>{t.aiSub}</Text>
            </View>
          </View>

          <View style={styles.responseBox}>
            <Text style={styles.responseText}>{displayedAiMessage}</Text>
          </View>

          <View style={styles.topicWrap}>
            {t.topics.map((topic) => (
              <TouchableOpacity
                key={topic.num}
                activeOpacity={0.78}
                style={styles.topicChip}
                onPress={() => handleTopicPress(topic.answer)}
              >
                <Text style={styles.topicChipText}>{topic.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconBox}>
              <PhoneCall color={COLORS.primary} size={22} strokeWidth={2.2} />
            </View>
            <View style={styles.cardTitleCol}>
              <Text style={styles.cardTitle}>{t.humanTitle}</Text>
              <Text style={styles.cardSub}>{SUPPORT_PHONE_DISPLAY}</Text>
            </View>
          </View>

          <TouchableOpacity
            activeOpacity={0.84}
            style={styles.callBtn}
            onPress={handleCallSupport}
          >
            <PhoneCall color={COLORS.white} size={18} strokeWidth={2.3} />
            <Text style={styles.callBtnText}>{t.callNow}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 92,
    gap: 18,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: 20,
    gap: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...cardShadow,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitleCol: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.text,
  },
  cardSub: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textMuted,
    marginTop: 2,
  },
  responseBox: {
    backgroundColor: COLORS.surfaceWarm,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  responseText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    lineHeight: 21,
  },
  topicWrap: {
    gap: 8,
  },
  topicChip: {
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 14,
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
  },
  topicChipText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primaryDark,
  },
  callBtn: {
    backgroundColor: COLORS.primaryMid,
    height: 52,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },
  callBtnText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '800',
  },
});
