import React, { useEffect, useState } from 'react';
import {
  Animated,
  Easing,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  ChevronRight,
  Clock,
  Headphones,
  Mic,
  Package,
  Sparkles,
  Sprout,
  Volume2,
  VolumeX,
  Wallet,
} from 'lucide-react-native';
import { COLORS, cardShadow, heroShadow } from '../theme';
import { Order, Screen } from '../types';

type HomeScreenProps = {
  orders: Order[];
  profit: number;
  income: number;
  listening: boolean;
  isSpeaking: boolean;
  caption: string;
  onVoicePress: () => void;
  onQuickVoiceAction: (action: 'orders' | 'accept_first' | 'money') => void;
  onNavigate: (screen: Screen) => void;
  onSpeakGuide: () => void;
};

export function HomeScreen({
  orders,
  profit,
  income,
  listening,
  isSpeaking,
  caption,
  onVoicePress,
  onQuickVoiceAction,
  onNavigate,
  onSpeakGuide,
}: HomeScreenProps) {
  const [pulseAnim] = useState(() => new Animated.Value(1));

  useEffect(() => {
    if (!listening) {
      pulseAnim.setValue(1);
      return;
    }

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.16,
          duration: 650,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 650,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [listening, pulseAnim]);

  const pendingOrders = orders.filter((o) => o.status === 'pending');
  const acceptedOrders = orders.filter((o) => o.status === 'accepted');
  const nextHighlight = pendingOrders[0] ?? acceptedOrders[0];

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Top Brand Bar */}
      <View style={styles.topRow}>
        <View style={styles.brandLockup}>
          <View style={styles.brandIconBox}>
            <Sprout color={COLORS.primary} size={22} strokeWidth={2.4} />
          </View>
          <View>
            <Text style={styles.brandTitle}>KrishiDirect</Text>
            <Text style={styles.brandSub}>Voice-First Farmer Portal</Text>
          </View>
        </View>

        <TouchableOpacity
          accessibilityLabel={isSpeaking ? 'Stop audio guide' : 'Play audio guide'}
          activeOpacity={0.8}
          style={[styles.guidePill, isSpeaking && styles.guidePillActive]}
          onPress={onSpeakGuide}
        >
          {isSpeaking ? (
            <VolumeX color={COLORS.white} size={18} strokeWidth={2.2} />
          ) : (
            <Volume2 color={COLORS.primary} size={18} strokeWidth={2.2} />
          )}
          <Text style={[styles.guideText, isSpeaking && styles.guideTextActive]}>
            {isSpeaking ? 'Stop' : 'Guide'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Voice Assistant Hero */}
      <View style={[styles.heroCard, listening && styles.heroCardListening]}>
        <View style={styles.heroHeaderRow}>
          <View style={styles.aiTag}>
            <Sparkles color="#86EFAC" size={14} strokeWidth={2.2} />
            <Text style={styles.aiTagText}>
              {listening ? 'LISTENING NOW' : 'KRISHI VOICE ASSISTANT'}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={listening ? 'Listening for voice' : 'Tap to speak'}
          activeOpacity={0.88}
          style={styles.micTouchArea}
          onPress={onVoicePress}
        >
          <View style={styles.micRingOuter}>
            <Animated.View
              style={[
                styles.micPulseRing,
                listening && styles.micPulseRingActive,
                { transform: [{ scale: pulseAnim }] },
              ]}
            />
            <View style={[styles.micCircle, listening && styles.micCircleActive]}>
              <Mic color={COLORS.white} size={42} strokeWidth={2.2} />
            </View>
          </View>

          <Text style={styles.micTitle}>
            {listening ? 'Listening...' : 'Tap to Speak'}
          </Text>
          <Text style={styles.micHint}>
            {listening
              ? 'Speak naturally in Bangla or English'
              : 'Ask about orders, pickup times, or weekly earnings'}
          </Text>
        </TouchableOpacity>

        <View style={styles.captionBox}>
          <Volume2 color="#A7F3D0" size={16} strokeWidth={2} />
          <Text style={styles.captionText} numberOfLines={2}>
            {caption}
          </Text>
        </View>

        <View style={styles.chipRow}>
          <TouchableOpacity
            activeOpacity={0.75}
            style={styles.promptChip}
            onPress={() => onQuickVoiceAction('orders')}
          >
            <Text style={styles.promptChipText}>Check orders</Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.75}
            style={styles.promptChip}
            onPress={() => onQuickVoiceAction('accept_first')}
          >
            <Text style={styles.promptChipText}>Accept Potato</Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.75}
            style={styles.promptChip}
            onPress={() => onQuickVoiceAction('money')}
          >
            <Text style={styles.promptChipText}>My earnings</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Contextual Next Pickup Banner */}
      {nextHighlight ? (
        <TouchableOpacity
          activeOpacity={0.82}
          style={styles.highlightBanner}
          onPress={() => onNavigate('orders')}
        >
          <View style={styles.highlightIcon}>
            <Clock
              color={nextHighlight.status === 'accepted' ? COLORS.primary : COLORS.amber}
              size={18}
              strokeWidth={2.2}
            />
          </View>
          <View style={styles.highlightTextWrap}>
            <Text style={styles.highlightLabel}>
              {nextHighlight.status === 'accepted'
                ? 'CONFIRMED PICKUP'
                : 'ACTION NEEDED'}
            </Text>
            <Text style={styles.highlightTitle} numberOfLines={1}>
              {nextHighlight.crop} ({nextHighlight.kg} kg) • {nextHighlight.time} at{' '}
              {nextHighlight.shop}
            </Text>
          </View>
          <ChevronRight color={COLORS.textMuted} size={18} />
        </TouchableOpacity>
      ) : null}

      {/* Bento Navigation Grid */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
      </View>

      <View style={styles.bentoRow}>
        <TouchableOpacity
          activeOpacity={0.82}
          style={styles.bentoCard}
          onPress={() => onNavigate('orders')}
        >
          <View style={styles.bentoTop}>
            <View style={[styles.iconBadge, { backgroundColor: COLORS.blueSoft }]}>
              <Package color={COLORS.blue} size={24} strokeWidth={2.2} />
            </View>
            {pendingOrders.length > 0 ? (
              <View style={styles.pendingPill}>
                <Text style={styles.pendingPillText}>{pendingOrders.length} New</Text>
              </View>
            ) : (
              <View style={styles.donePill}>
                <Text style={styles.donePillText}>Updated</Text>
              </View>
            )}
          </View>

          <View style={styles.bentoBottom}>
            <Text style={styles.bentoValue}>Orders</Text>
            <View style={styles.bentoSubRow}>
              <Text style={styles.bentoSub}>
                {pendingOrders.length > 0
                  ? `${pendingOrders.length} awaiting reply`
                  : 'View all pickups'}
              </Text>
              <ChevronRight color={COLORS.textMuted} size={16} />
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.82}
          style={styles.bentoCard}
          onPress={() => onNavigate('money')}
        >
          <View style={styles.bentoTop}>
            <View style={[styles.iconBadge, { backgroundColor: COLORS.primarySoft }]}>
              <Wallet color={COLORS.primary} size={24} strokeWidth={2.2} />
            </View>
            <View style={styles.weekPill}>
              <Text style={styles.weekPillText}>7d</Text>
            </View>
          </View>

          <View style={styles.bentoBottom}>
            <Text style={styles.bentoValue}>৳{profit.toLocaleString()}</Text>
            <View style={styles.bentoSubRow}>
              <Text style={styles.bentoSub}>
                ৳{(income / 1000).toFixed(1)}k earned
              </Text>
              <ChevronRight color={COLORS.textMuted} size={16} />
            </View>
          </View>
        </TouchableOpacity>
      </View>

      {/* Help Full Card */}
      <TouchableOpacity
        activeOpacity={0.82}
        style={styles.helpCard}
        onPress={() => onNavigate('help')}
      >
        <View style={[styles.iconBadge, { backgroundColor: COLORS.indigoSoft }]}>
          <Headphones color={COLORS.indigo} size={24} strokeWidth={2.2} />
        </View>
        <View style={styles.helpCardBody}>
          <Text style={styles.helpCardTitle}>AI & Human Support</Text>
          <Text style={styles.helpCardSub}>
            Ask voice helpline or call a live agent 24/7
          </Text>
        </View>
        <View style={styles.helpArrowCircle}>
          <ChevronRight color={COLORS.indigo} size={18} strokeWidth={2.4} />
        </View>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 24,
    gap: 16,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandLockup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  brandIconBox: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1,
    borderColor: '#BBF7D0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.4,
  },
  brandSub: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  guidePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  guidePillActive: {
    backgroundColor: COLORS.primaryDark,
    borderColor: COLORS.primaryDark,
  },
  guideText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
  },
  guideTextActive: {
    color: COLORS.white,
  },

  heroCard: {
    backgroundColor: COLORS.primaryDark,
    borderRadius: 28,
    padding: 20,
    gap: 16,
    ...heroShadow,
  },
  heroCardListening: {
    backgroundColor: '#134E4A',
  },
  heroHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  aiTagText: {
    color: '#D1FAE5',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.9,
  },
  micTouchArea: {
    alignItems: 'center',
    gap: 10,
    paddingVertical: 4,
  },
  micRingOuter: {
    width: 116,
    height: 116,
    alignItems: 'center',
    justifyContent: 'center',
  },
  micPulseRing: {
    position: 'absolute',
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: 'rgba(74, 222, 128, 0.18)',
    borderWidth: 1.5,
    borderColor: 'rgba(134, 239, 172, 0.35)',
  },
  micPulseRingActive: {
    backgroundColor: 'rgba(45, 212, 191, 0.28)',
    borderColor: 'rgba(94, 234, 212, 0.65)',
  },
  micCircle: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: '#16A34A',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.28)',
  },
  micCircleActive: {
    backgroundColor: '#0D9488',
  },
  micTitle: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  micHint: {
    color: '#BBF7D0',
    fontSize: 13,
    fontWeight: '500',
    textAlign: 'center',
  },
  captionBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  captionText: {
    flex: 1,
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 19,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  promptChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  promptChipText: {
    color: '#ECFDF5',
    fontSize: 12,
    fontWeight: '700',
  },

  highlightBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...cardShadow,
  },
  highlightIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  highlightTextWrap: {
    flex: 1,
  },
  highlightLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
    color: COLORS.textMuted,
  },
  highlightTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 2,
  },

  sectionHeader: {
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textSecondary,
    letterSpacing: 0.2,
  },

  bentoRow: {
    flexDirection: 'row',
    gap: 12,
  },
  bentoCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'space-between',
    minHeight: 142,
    ...cardShadow,
  },
  bentoTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  iconBadge: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pendingPill: {
    backgroundColor: COLORS.dangerSoft,
    borderWidth: 1,
    borderColor: COLORS.dangerBorder,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  pendingPillText: {
    color: COLORS.danger,
    fontSize: 11,
    fontWeight: '800',
  },
  donePill: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  donePillText: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: '800',
  },
  weekPill: {
    backgroundColor: COLORS.surfaceMuted,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  weekPillText: {
    color: COLORS.textSecondary,
    fontSize: 11,
    fontWeight: '800',
  },
  bentoBottom: {
    gap: 3,
    marginTop: 14,
  },
  bentoValue: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.4,
  },
  bentoSubRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bentoSub: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textMuted,
  },

  helpCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...cardShadow,
  },
  helpCardBody: {
    flex: 1,
  },
  helpCardTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.text,
  },
  helpCardSub: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.textMuted,
    marginTop: 2,
  },
  helpArrowCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.indigoSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
