import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { AlertTriangle, Star, Volume2 } from 'lucide-react-native';
import {
  cardShadow,
  COLORS,
  heroShadow,
  Language,
  PRODUCT_IMAGES,
  TRANSLATIONS,
} from '@krishi/shared';
import { ScreenHeader } from '../components/ScreenHeader';

type MoneyScreenProps = {
  lang: Language;
  isSpeaking: boolean;
  onChangeLang: (lang: Language) => void;
  onBack: () => void;
  onSpeak: (text: string) => void;
  onDisputePress: () => void;
};

export function MoneyScreen({
  lang,
  isSpeaking,
  onChangeLang,
  onBack,
  onSpeak,
  onDisputePress,
}: MoneyScreenProps) {
  const [showPhoto, setShowPhoto] = useState(false);
  const f = TRANSLATIONS[lang].fairness;

  return (
    <View style={styles.screen}>
      <ScreenHeader
        title={f.title}
        subtitle={f.subtitle}
        lang={lang}
        isSpeaking={isSpeaking}
        onChangeLang={onChangeLang}
        onBack={onBack}
        onSpeakPress={() => onSpeak(f.speech)}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Dark Green Hero Payment Card matching Screenshot 07 */}
        <View style={styles.heroCard}>
          <Text style={styles.heroLabel}>{f.receivedLabel}</Text>
          <Text style={styles.profitBig}>{f.receivedAmount}</Text>
          <Text style={styles.heroSub}>{f.creditedNote}</Text>
        </View>

        {/* White Calculation & Rating Card */}
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>{f.calcRow}</Text>
            <Text style={styles.rowVal}>{f.calcVal}</Text>
          </View>

          <View style={styles.row}>
            <Text style={[styles.rowLabel, { color: COLORS.peachText }]}>
              {f.damagedRow}
            </Text>
            <Text style={[styles.rowVal, { color: COLORS.peachText }]}>
              {f.damagedVal}
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <Text style={styles.rowLabel}>{f.ratingRow}</Text>
            <View style={styles.ratingRow}>
              <Star color={COLORS.primary} fill={COLORS.primary} size={15} />
              <Text style={styles.rowVal}>{f.ratingVal}</Text>
            </View>
          </View>
        </View>

        {/* Soft Peach Deduction Explanation Card matching Screenshot 07 */}
        <View style={styles.peachCard}>
          <View style={styles.peachTitleRow}>
            <AlertTriangle color={COLORS.peachText} size={18} strokeWidth={2.3} />
            <Text style={styles.peachTitle}>{f.deductTitle}</Text>
          </View>
          <Text style={styles.peachBody}>{f.deductBody}</Text>

          <TouchableOpacity
            activeOpacity={0.78}
            style={styles.audioRow}
            onPress={() => {
              setShowPhoto((v) => !v);
              onSpeak(f.speech);
            }}
          >
            <Volume2 color={COLORS.peachText} size={16} strokeWidth={2.3} />
            <Text style={styles.audioText}>{f.deductLink}</Text>
          </TouchableOpacity>

          {showPhoto ? (
            <Image
              source={PRODUCT_IMAGES.tomato}
              style={styles.damageThumb}
              resizeMode="cover"
            />
          ) : null}
        </View>

        {/* Soft Sage Dispute Button */}
        <TouchableOpacity
          activeOpacity={0.84}
          style={styles.disputeBtn}
          onPress={onDisputePress}
        >
          <Text style={styles.disputeText}>{f.disputeBtn}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: {
    paddingHorizontal: 18,
    paddingBottom: 22,
    gap: 14,
  },
  heroCard: {
    backgroundColor: COLORS.primaryDark,
    borderRadius: 22,
    padding: 20,
    gap: 6,
    ...heroShadow,
  },
  heroLabel: {
    color: '#D5E5D2',
    fontSize: 13,
    fontWeight: '700',
  },
  profitBig: {
    color: COLORS.white,
    fontSize: 38,
    fontWeight: '900',
    letterSpacing: -0.6,
  },
  heroSub: {
    color: '#CFE0CD',
    fontSize: 12,
    fontWeight: '600',
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...cardShadow,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  rowVal: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
  },
  peachCard: {
    backgroundColor: COLORS.peachBg,
    borderRadius: 20,
    padding: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: COLORS.peachBorder,
  },
  peachTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  peachTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.peachText,
  },
  peachBody: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
    lineHeight: 19,
  },
  audioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  audioText: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.peachText,
  },
  damageThumb: {
    width: '100%',
    height: 120,
    borderRadius: 14,
    marginTop: 6,
  },
  disputeBtn: {
    backgroundColor: COLORS.primarySoft,
    height: 50,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
  },
  disputeText: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.primaryDark,
  },
});
