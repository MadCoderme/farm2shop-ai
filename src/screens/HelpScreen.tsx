import React, { useState } from 'react';
import {
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  Bot,
  MessageCircleQuestion,
  PhoneCall,
  ShieldCheck,
  Volume2,
} from 'lucide-react-native';
import { ScreenHeader } from '../components/ScreenHeader';
import { SUPPORT_PHONE, SUPPORT_PHONE_DISPLAY } from '../data/mockData';
import { COLORS, cardShadow } from '../theme';

type HelpScreenProps = {
  isSpeaking: boolean;
  onBack: () => void;
  onSpeak: (text: string) => void;
};

const QUICK_TOPICS = [
  {
    label: 'Pickup time?',
    answer:
      'Your confirmed driver arrives at the scheduled pickup time with QR tags for your sacks.',
  },
  {
    label: 'Packing sacks?',
    answer:
      'Sort crops by size, pack in clean dry sacks, and keep them ready near the road before pickup.',
  },
  {
    label: 'When do I get paid?',
    answer:
      'Payment is sent directly to your mobile wallet within 2 hours after QR scan at pickup.',
  },
];

export function HelpScreen({ isSpeaking, onBack, onSpeak }: HelpScreenProps) {
  const [aiMessage, setAiMessage] = useState(
    'Tap a question below or start AI Voice Helpline to hear step-by-step guidance.'
  );

  const handleTopicPress = (answer: string) => {
    setAiMessage(answer);
    onSpeak(answer);
  };

  const handleCallSupport = async () => {
    const url = `tel:${SUPPORT_PHONE}`;
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        const fallbackMsg = `Please dial ${SUPPORT_PHONE_DISPLAY} from your phone to reach human support.`;
        setAiMessage(fallbackMsg);
        onSpeak(fallbackMsg);
      }
    } catch {
      const fallbackMsg = `Please dial ${SUPPORT_PHONE_DISPLAY} from your phone for 24/7 support.`;
      setAiMessage(fallbackMsg);
      onSpeak(fallbackMsg);
    }
  };

  return (
    <View style={styles.screen}>
      <ScreenHeader
        title="Help & Support"
        subtitle="AI voice guide & live team"
        isSpeaking={isSpeaking}
        onBack={onBack}
        onSpeakPress={() =>
          onSpeak('Choose AI Voice Helpline for instant answers, or call Human Support 24 7.')
        }
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* AI Voice Assistant Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconBox, { backgroundColor: COLORS.indigoSoft }]}>
              <Bot color={COLORS.indigo} size={28} strokeWidth={2.2} />
            </View>
            <View style={styles.cardTitleCol}>
              <Text style={styles.cardTitle}>AI Voice Helpline</Text>
              <Text style={styles.cardSub}>Instant spoken answers anytime</Text>
            </View>
          </View>

          <View style={styles.responseBox}>
            <MessageCircleQuestion
              color={COLORS.indigo}
              size={18}
              strokeWidth={2.2}
            />
            <Text style={styles.responseText}>{aiMessage}</Text>
          </View>

          <Text style={styles.topicsLabel}>COMMON QUESTIONS</Text>
          <View style={styles.topicWrap}>
            {QUICK_TOPICS.map((topic) => (
              <TouchableOpacity
                key={topic.label}
                activeOpacity={0.78}
                style={styles.topicChip}
                onPress={() => handleTopicPress(topic.answer)}
              >
                <Text style={styles.topicChipText}>{topic.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            activeOpacity={0.84}
            style={styles.aiCtaBtn}
            onPress={() =>
              handleTopicPress(
                'Hello, I am your AI farming assistant. Tell me what crop you harvested or tap any question above.'
              )
            }
          >
            <Volume2 color={COLORS.white} size={20} strokeWidth={2.2} />
            <Text style={styles.aiCtaText}>Start AI Voice Help</Text>
          </TouchableOpacity>
        </View>

        {/* Human Support Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconBox, { backgroundColor: COLORS.primarySoft }]}>
              <PhoneCall color={COLORS.primary} size={26} strokeWidth={2.2} />
            </View>
            <View style={styles.cardTitleCol}>
              <Text style={styles.cardTitle}>Call Human Support</Text>
              <Text style={styles.cardSub}>Direct phone line • 24/7 available</Text>
            </View>
          </View>

          <View style={styles.phoneInfoBox}>
            <View>
              <Text style={styles.phoneLabel}>FARMER HELPLINE</Text>
              <Text style={styles.phoneNumber}>{SUPPORT_PHONE_DISPLAY}</Text>
            </View>
            <View style={styles.trustPill}>
              <ShieldCheck color={COLORS.primary} size={15} strokeWidth={2.3} />
              <Text style={styles.trustText}>Free Call</Text>
            </View>
          </View>

          <TouchableOpacity
            activeOpacity={0.84}
            style={styles.callBtn}
            onPress={handleCallSupport}
          >
            <PhoneCall color={COLORS.white} size={20} strokeWidth={2.3} />
            <Text style={styles.callBtnText}>Call Support Now</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    gap: 16,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: 18,
    gap: 14,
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
    width: 54,
    height: 54,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitleCol: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.text,
  },
  cardSub: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.textMuted,
    marginTop: 2,
  },
  responseBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: COLORS.indigoSoft,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.indigoBorder,
  },
  responseText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    lineHeight: 20,
  },
  topicsLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
    color: COLORS.textMuted,
  },
  topicWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  topicChip: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: COLORS.surfaceMuted,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  topicChipText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  aiCtaBtn: {
    backgroundColor: COLORS.indigo,
    height: 52,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  aiCtaText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '800',
  },
  phoneInfoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surfaceWarm,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  phoneLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.7,
    color: COLORS.textMuted,
  },
  phoneNumber: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.text,
    marginTop: 2,
  },
  trustPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  trustText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.primary,
  },
  callBtn: {
    backgroundColor: COLORS.primaryMid,
    height: 52,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  callBtnText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '800',
  },
});
