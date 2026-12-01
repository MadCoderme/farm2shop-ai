import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ArrowDownRight, ArrowUpRight, Volume2 } from 'lucide-react-native';
import {
  cardShadow,
  COLORS,
  formatCurrency,
  formatNumber,
  heroShadow,
  Language,
  TRANSLATIONS,
} from '@krishi/shared';
import { ScreenHeader } from '../components/ScreenHeader';

type MoneyScreenProps = {
  lang: Language;
  income: number;
  expense: number;
  profit: number;
  isSpeaking: boolean;
  onChangeLang: (lang: Language) => void;
  onBack: () => void;
  onSpeak: (text: string) => void;
};

export function MoneyScreen({
  lang,
  income,
  expense,
  profit,
  isSpeaking,
  onChangeLang,
  onBack,
  onSpeak,
}: MoneyScreenProps) {
  const t = TRANSLATIONS[lang].money;
  const expensePct = income > 0 ? Math.round((expense / income) * 100) : 0;
  const profitPct = income > 0 ? Math.round((profit / income) * 100) : 0;

  const reportSpeech = t.reportSpeech(income, expense, profit, profitPct);

  return (
    <View style={styles.screen}>
      <ScreenHeader
        title={t.title}
        lang={lang}
        isSpeaking={isSpeaking}
        onChangeLang={onChangeLang}
        onBack={onBack}
        onSpeakPress={() => onSpeak(reportSpeech)}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroCard}>
          <View style={styles.heroTopRow}>
            <Text style={styles.heroLabel}>{t.heroLabel}</Text>
            <View style={styles.marginPill}>
              <Text style={styles.marginPillText}>
                {t.keptSuffix(formatNumber(profitPct))}
              </Text>
            </View>
          </View>

          <Text style={styles.profitBig}>{formatCurrency(profit)}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>{t.breakdownTitle}</Text>

          <View style={styles.barGroup}>
            <View style={styles.barHeader}>
              <View style={styles.barLabelRow}>
                <ArrowUpRight color={COLORS.primaryMid} size={18} strokeWidth={2.4} />
                <Text style={styles.barLabel}>{t.totalEarned}</Text>
              </View>
              <Text style={styles.barVal}>{formatCurrency(income)}</Text>
            </View>
            <View style={styles.barTrack}>
              <View
                style={[
                  styles.barFill,
                  { width: '100%', backgroundColor: COLORS.primaryMid },
                ]}
              />
            </View>
          </View>

          <View style={styles.barGroup}>
            <View style={styles.barHeader}>
              <View style={styles.barLabelRow}>
                <ArrowDownRight color={COLORS.amber} size={18} strokeWidth={2.4} />
                <Text style={styles.barLabel}>{t.spentSeedsTransport}</Text>
              </View>
              <Text style={styles.barVal}>{formatCurrency(expense)}</Text>
            </View>
            <View style={styles.barTrack}>
              <View
                style={[
                  styles.barFill,
                  { width: `${expensePct}%`, backgroundColor: '#F59E0B' },
                ]}
              />
            </View>
          </View>
        </View>

        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.listenReportBtn}
          onPress={() => onSpeak(reportSpeech)}
        >
          <Volume2 color={COLORS.white} size={20} strokeWidth={2.2} />
          <Text style={styles.listenReportText}>{t.readAloud}</Text>
        </TouchableOpacity>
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
  heroCard: {
    backgroundColor: COLORS.primaryDark,
    borderRadius: 26,
    padding: 24,
    gap: 10,
    ...heroShadow,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroLabel: {
    color: COLORS.primarySoft,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  marginPill: {
    backgroundColor: 'rgba(245, 245, 220, 0.16)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  marginPillText: {
    color: COLORS.primarySoft,
    fontSize: 12,
    fontWeight: '700',
  },
  profitBig: {
    color: COLORS.white,
    fontSize: 42,
    fontWeight: '900',
    letterSpacing: -0.8,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: 20,
    gap: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...cardShadow,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
  },
  barGroup: {
    gap: 8,
  },
  barHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  barLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  barLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  barVal: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
  },
  barTrack: {
    height: 12,
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: 6,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 6,
  },
  listenReportBtn: {
    backgroundColor: COLORS.primaryDark,
    height: 54,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    ...cardShadow,
  },
  listenReportText: {
    color: COLORS.primarySoft,
    fontSize: 16,
    fontWeight: '800',
  },
});
