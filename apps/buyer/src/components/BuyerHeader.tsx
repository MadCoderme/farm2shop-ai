import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ArrowLeft, Mic, Volume2, VolumeX } from 'lucide-react-native';
import {
  BUYER_COLORS,
  BUYER_TRANSLATIONS,
  Language,
  TRANSLATIONS,
} from '@krishi/shared';

type BuyerHeaderProps = {
  showBack?: boolean;
  lang: Language;
  isSpeaking: boolean;
  onChangeLang: (lang: Language) => void;
  onBack?: () => void;
  onMicPress: () => void;
  onSpeakPress: () => void;
};

export function BuyerHeader({
  showBack = false,
  lang,
  isSpeaking,
  onChangeLang,
  onBack,
  onMicPress,
  onSpeakPress,
}: BuyerHeaderProps) {
  const b = BUYER_TRANSLATIONS[lang];
  const common = TRANSLATIONS[lang];

  return (
    <View style={styles.header}>
      <View style={styles.leftRow}>
        {showBack && onBack ? (
          <TouchableOpacity
            accessibilityLabel={common.goBackA11y}
            activeOpacity={0.75}
            style={styles.backBtn}
            onPress={onBack}
          >
            <ArrowLeft color={BUYER_COLORS.navy} size={19} strokeWidth={2.2} />
            <Text style={styles.backTag}>{b.buyerTag}</Text>
          </TouchableOpacity>
        ) : (
          <Text style={styles.brandTitle}>{b.brand}</Text>
        )}
      </View>

      <View style={styles.rightRow}>
        <TouchableOpacity
          accessibilityLabel="Voice assistant"
          activeOpacity={0.8}
          style={styles.iconBtn}
          onPress={onMicPress}
        >
          <Mic color={BUYER_COLORS.navy} size={17} strokeWidth={2.2} />
        </TouchableOpacity>

        <TouchableOpacity
          accessibilityLabel={isSpeaking ? common.stopAudioA11y : common.readScreenA11y}
          activeOpacity={0.8}
          style={[styles.iconBtn, isSpeaking && styles.iconBtnActive]}
          onPress={onSpeakPress}
        >
          {isSpeaking ? (
            <VolumeX color={BUYER_COLORS.white} size={17} strokeWidth={2.2} />
          ) : (
            <Volume2 color={BUYER_COLORS.navy} size={17} strokeWidth={2.2} />
          )}
        </TouchableOpacity>

        <View style={styles.langWrap}>
          <TouchableOpacity
            activeOpacity={0.8}
            style={[styles.langBtn, lang === 'bn' && styles.langBtnActive]}
            onPress={() => onChangeLang('bn')}
          >
            <Text style={[styles.langText, lang === 'bn' && styles.langTextActive]}>
              বাং
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.8}
            style={[styles.langBtn, lang === 'en' && styles.langBtnActive]}
            onPress={() => onChangeLang('en')}
          >
            <Text style={[styles.langText, lang === 'en' && styles.langTextActive]}>
              EN
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 10,
    gap: 8,
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
    paddingRight: 10,
  },
  backTag: {
    fontSize: 15,
    fontWeight: '700',
    color: BUYER_COLORS.textSecondary,
  },
  brandTitle: {
    fontSize: 21,
    fontWeight: '900',
    color: BUYER_COLORS.navy,
    letterSpacing: -0.4,
  },
  rightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  iconBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: BUYER_COLORS.surface,
    borderWidth: 1,
    borderColor: BUYER_COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnActive: {
    backgroundColor: BUYER_COLORS.navy,
    borderColor: BUYER_COLORS.navy,
  },
  langWrap: {
    flexDirection: 'row',
    backgroundColor: BUYER_COLORS.surfaceTint,
    borderRadius: 18,
    padding: 3,
    borderWidth: 1,
    borderColor: BUYER_COLORS.border,
  },
  langBtn: {
    paddingHorizontal: 9,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  langBtnActive: {
    backgroundColor: BUYER_COLORS.navy,
  },
  langText: {
    fontSize: 11,
    fontWeight: '800',
    color: BUYER_COLORS.navy,
  },
  langTextActive: {
    color: BUYER_COLORS.white,
  },
});
