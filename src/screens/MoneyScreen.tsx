import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  ArrowDownRight,
  ArrowUpRight,
  Truck,
  Volume2,
  Wallet,
} from 'lucide-react-native';
import { ScreenHeader } from '../components/ScreenHeader';
import { COLORS, cardShadow, heroShadow } from '../theme';

type MoneyScreenProps = {
  income: number;
  expense: number;
  profit: number;
  isSpeaking: boolean;
  onBack: () => void;
  onSpeak: (text: string) => void;
};

export function MoneyScreen({
  income,
  expense,
  profit,
  isSpeaking,
  onBack,
  onSpeak,
}: MoneyScreenProps) {
  const expensePct = income > 0 ? Math.round((expense / income) * 100) : 0;
  const profitPct = income > 0 ? Math.round((profit / income) * 100) : 0;

  const reportSpeech = `Weekly report. Total income is ${income} taka. Expenses are ${expense} taka. Net profit is ${profit} taka, which is ${profitPct} percent of your earnings.`;

  return (
    <View style={styles.screen}>
      <ScreenHeader
        title="My Money"
        subtitle="Weekly earnings summary"
        isSpeaking={isSpeaking}
        onBack={onBack}
        onSpeakPress={() => onSpeak(reportSpeech)}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Net Profit Card */}
        <View style={styles.heroCard}>
          <View style={styles.heroTopRow}>
            <Text style={styles.heroLabel}>NET PROFIT • THIS WEEK</Text>
            <View style={styles.marginPill}>
              <Text style={styles.marginPillText}>{profitPct}% kept</Text>
            </View>
          </View>

          <Text style={styles.profitBig}>৳{profit.toLocaleString()}</Text>

          <View style={styles.heroFooter}>
            <View style={styles.heroStat}>
              <View style={[styles.dot, { backgroundColor: '#4ADE80' }]} />
              <Text style={styles.heroStatText}>
                Earned ৳{income.toLocaleString()}
              </Text>
            </View>
            <View style={styles.heroStat}>
              <View style={[styles.dot, { backgroundColor: '#FBBF24' }]} />
              <Text style={styles.heroStatText}>
                Spent ৳{expense.toLocaleString()}
              </Text>
            </View>
          </View>
        </View>

        {/* Visual Breakdown Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Earnings Breakdown</Text>

          <View style={styles.barGroup}>
            <View style={styles.barHeader}>
              <View style={styles.barLabelRow}>
                <ArrowUpRight color={COLORS.primaryMid} size={18} strokeWidth={2.4} />
                <Text style={styles.barLabel}>Total Earned</Text>
              </View>
              <Text style={styles.barVal}>৳{income.toLocaleString()}</Text>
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
                <Text style={styles.barLabel}>Spent (Seeds & Transport)</Text>
              </View>
              <Text style={styles.barVal}>৳{expense.toLocaleString()}</Text>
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

          <View style={styles.barGroup}>
            <View style={styles.barHeader}>
              <View style={styles.barLabelRow}>
                <Wallet color={COLORS.blue} size={17} strokeWidth={2.2} />
                <Text style={styles.barLabel}>Net Profit</Text>
              </View>
              <Text style={[styles.barVal, { color: COLORS.primary }]}>
                ৳{profit.toLocaleString()}
              </Text>
            </View>
            <View style={styles.barTrack}>
              <View
                style={[
                  styles.barFill,
                  { width: `${profitPct}%`, backgroundColor: COLORS.blue },
                ]}
              />
            </View>
          </View>
        </View>

        {/* Simple Summary Rows */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Where It Came From</Text>

          <View style={styles.summaryRow}>
            <View style={[styles.rowIcon, { backgroundColor: COLORS.primarySoft }]}>
              <Wallet color={COLORS.primary} size={20} strokeWidth={2.2} />
            </View>
            <View style={styles.rowTextWrap}>
              <Text style={styles.rowTitle}>Crop Deliveries</Text>
              <Text style={styles.rowSub}>Swapno Hub & Meena Bazar</Text>
            </View>
            <Text style={styles.rowPlus}>+৳{income.toLocaleString()}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.summaryRow}>
            <View style={[styles.rowIcon, { backgroundColor: COLORS.amberSoft }]}>
              <Truck color={COLORS.amber} size={20} strokeWidth={2.2} />
            </View>
            <View style={styles.rowTextWrap}>
              <Text style={styles.rowTitle}>Seeds & Transport</Text>
              <Text style={styles.rowSub}>Weekly farm input costs</Text>
            </View>
            <Text style={styles.rowMinus}>-৳{expense.toLocaleString()}</Text>
          </View>
        </View>

        {/* Read Aloud CTA */}
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.listenReportBtn}
          onPress={() => onSpeak(reportSpeech)}
        >
          <Volume2 color={COLORS.white} size={22} strokeWidth={2.2} />
          <Text style={styles.listenReportText}>Read Report Aloud</Text>
        </TouchableOpacity>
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
  heroCard: {
    backgroundColor: COLORS.primaryDark,
    borderRadius: 26,
    padding: 22,
    gap: 10,
    ...heroShadow,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroLabel: {
    color: '#A7F3D0',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.9,
  },
  marginPill: {
    backgroundColor: 'rgba(255,255,255,0.14)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  marginPillText: {
    color: '#ECFDF5',
    fontSize: 12,
    fontWeight: '700',
  },
  profitBig: {
    color: COLORS.white,
    fontSize: 40,
    fontWeight: '900',
    letterSpacing: -0.8,
  },
  heroFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
    marginTop: 4,
  },
  heroStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  heroStatText: {
    color: '#D1FAE5',
    fontSize: 13,
    fontWeight: '700',
  },

  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: 18,
    gap: 16,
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
    fontSize: 15,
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

  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rowIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowTextWrap: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
  },
  rowSub: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginTop: 1,
  },
  rowPlus: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.primaryMid,
  },
  rowMinus: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.amber,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
  },

  listenReportBtn: {
    backgroundColor: COLORS.text,
    height: 56,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    ...cardShadow,
  },
  listenReportText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '800',
  },
});
