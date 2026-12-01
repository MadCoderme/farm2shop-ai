import React, { useEffect, useState } from 'react';
import {
  Animated,
  Easing,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Bot, Mic, Package, Wallet, X } from 'lucide-react-native';
import { BUYER_TRANSLATIONS } from '../i18n/buyerTranslations';
import { TRANSLATIONS } from '../i18n/translations';
import { BUYER_COLORS, COLORS, cardShadow } from '../theme';
import { Language, UserRole } from '../types';

type FloatingAiButtonProps = {
  lang: Language;
  role?: UserRole;
  listening: boolean;
  isSpeaking: boolean;
  caption: string;
  onAction1: () => void;
  onAction2: () => void;
  onAction3: () => void;
  onOpenGreet: (greeting: string) => void;
};

export function FloatingAiButton({
  lang,
  role = 'farmer',
  listening,
  isSpeaking,
  caption,
  onAction1,
  onAction2,
  onAction3,
  onOpenGreet,
}: FloatingAiButtonProps) {
  const [open, setOpen] = useState(false);
  const [pulseAnim] = useState(() => new Animated.Value(1));

  const farmerT = TRANSLATIONS[lang].aiAgent;
  const buyerT = BUYER_TRANSLATIONS[lang].ai;
  const isBuyer = role === 'buyer';

  const title = isBuyer ? buyerT.title : farmerT.title;
  const greeting = isBuyer ? buyerT.greeting : farmerT.greeting;
  const action1 = isBuyer ? buyerT.action1 : farmerT.action1;
  const action2 = isBuyer ? buyerT.action2 : farmerT.action2;
  const action3 = isBuyer ? buyerT.action3 : farmerT.action3;

  const fabBg = isBuyer ? BUYER_COLORS.navy : COLORS.primaryDark;
  const fabOpenBg = isBuyer ? BUYER_COLORS.navyMid : COLORS.primaryMid;
  const fabAccent = isBuyer ? BUYER_COLORS.white : COLORS.primarySoft;
  const captionBg = isBuyer ? BUYER_COLORS.surfaceTint : COLORS.primarySoft;

  const isActive = listening || isSpeaking;

  useEffect(() => {
    if (!isActive) {
      pulseAnim.setValue(1);
      return;
    }

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.16,
          duration: 600,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 600,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [isActive, pulseAnim]);

  const handleToggle = () => {
    if (open) {
      setOpen(false);
      return;
    }
    setOpen(true);
    onOpenGreet(greeting);
  };

  return (
    <View pointerEvents="box-none" style={styles.container}>
      {open ? (
        <View
          style={[
            styles.panel,
            isBuyer && { borderColor: BUYER_COLORS.border },
          ]}
        >
          <View style={styles.panelHeader}>
            <View style={styles.panelTitleRow}>
              <Bot color={fabBg} size={18} strokeWidth={2.3} />
              <Text style={[styles.panelTitle, { color: fabBg }]}>{title}</Text>
            </View>
            <TouchableOpacity
              accessibilityLabel={farmerT.closeA11y}
              activeOpacity={0.75}
              style={styles.closeBtn}
              onPress={() => setOpen(false)}
            >
              <X color={COLORS.textMuted} size={16} strokeWidth={2.4} />
            </TouchableOpacity>
          </View>

          <Text
            style={[styles.captionText, { backgroundColor: captionBg }]}
            numberOfLines={3}
          >
            {caption}
          </Text>

          <View style={styles.actionsList}>
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.actionBtn}
              onPress={() => {
                setOpen(false);
                onAction1();
              }}
            >
              <Package color={fabBg} size={16} strokeWidth={2.2} />
              <Text style={styles.actionText}>{action1}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.actionBtn}
              onPress={() => {
                setOpen(false);
                onAction2();
              }}
            >
              <Wallet color={fabBg} size={16} strokeWidth={2.2} />
              <Text style={styles.actionText}>{action2}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.82}
              style={[
                styles.actionBtn,
                { backgroundColor: fabBg, borderColor: fabBg },
              ]}
              onPress={() => {
                if (isBuyer) {
                  setOpen(false);
                }
                onAction3();
              }}
            >
              <Mic color={fabAccent} size={16} strokeWidth={2.3} />
              <Text style={[styles.voiceActionText, { color: fabAccent }]}>
                {action3}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : null}

      <View style={styles.fabWrap}>
        <Animated.View
          pointerEvents="none"
          style={[
            styles.pulseHalo,
            isBuyer && { backgroundColor: 'rgba(11, 31, 58, 0.14)' },
            isActive &&
              (isBuyer
                ? { backgroundColor: 'rgba(229, 238, 251, 0.85)' }
                : styles.pulseHaloActive),
            { transform: [{ scale: pulseAnim }] },
          ]}
        />
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={open ? farmerT.closeA11y : farmerT.openA11y}
          activeOpacity={0.85}
          style={[
            styles.fab,
            { backgroundColor: fabBg, borderColor: fabAccent },
            open && { backgroundColor: fabOpenBg },
          ]}
          onPress={handleToggle}
        >
          <Bot color={fabAccent} size={26} strokeWidth={2.2} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const fabShadow = Platform.select({
  ios: {
    shadowColor: '#253F19',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 14,
  },
  android: {
    elevation: 6,
  },
  default: {
    shadowColor: '#253F19',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 14,
  },
});

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    alignItems: 'flex-end',
    gap: 12,
    zIndex: 20,
  },
  panel: {
    width: 252,
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 14,
    gap: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...cardShadow,
  },
  panelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  panelTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  panelTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  closeBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  captionText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
    lineHeight: 18,
  },
  actionsList: {
    gap: 7,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.surfaceWarm,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 10,
  },
  actionText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.text,
  },
  voiceActionText: {
    fontSize: 13,
    fontWeight: '800',
  },

  fabWrap: {
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseHalo: {
    position: 'absolute',
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: 'rgba(37, 63, 25, 0.14)',
  },
  pulseHaloActive: {
    backgroundColor: 'rgba(245, 245, 220, 0.85)',
  },
  fab: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    ...fabShadow,
  },
});
