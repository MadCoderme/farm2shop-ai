import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  Check,
  CheckCircle2,
  RotateCcw,
  Volume2,
  X,
  XCircle,
} from 'lucide-react-native';
import {
  cardShadow,
  COLORS,
  formatCurrency,
  formatNumber,
  getOrderDisplay,
  Language,
  Order,
  OrderStatus,
  PRODUCT_IMAGES,
  TRANSLATIONS,
} from '@krishi/shared';
import { ScreenHeader } from '../components/ScreenHeader';

type OrdersScreenProps = {
  lang: Language;
  orders: Order[];
  isSpeaking: boolean;
  onChangeLang: (lang: Language) => void;
  onBack: () => void;
  onSpeak: (text: string) => void;
  onUpdateOrder: (id: string, status: OrderStatus) => void;
};

type FilterTab = 'all' | 'pending' | 'handled';

export function OrdersScreen({
  lang,
  orders,
  isSpeaking,
  onChangeLang,
  onBack,
  onSpeak,
  onUpdateOrder,
}: OrdersScreenProps) {
  const [filter, setFilter] = useState<FilterTab>('all');
  const t = TRANSLATIONS[lang].orders;

  const pendingCount = orders.filter((o) => o.status === 'pending').length;
  const handledCount = orders.length - pendingCount;

  const filteredOrders = orders.filter((order) => {
    if (filter === 'pending') return order.status === 'pending';
    if (filter === 'handled') return order.status !== 'pending';
    return true;
  });

  const summarySpeech =
    pendingCount > 0 ? t.summaryPending(pendingCount) : t.summaryDone;

  return (
    <View style={styles.screen}>
      <ScreenHeader
        title={t.title}
        lang={lang}
        isSpeaking={isSpeaking}
        onChangeLang={onChangeLang}
        onBack={onBack}
        onSpeakPress={() => onSpeak(summarySpeech)}
      />

      <View style={styles.filterWrap}>
        <View style={styles.filterBar}>
          {(
            [
              { id: 'all', label: t.tabAll(orders.length) },
              { id: 'pending', label: t.tabPending(pendingCount) },
              { id: 'handled', label: t.tabHandled(handledCount) },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <TouchableOpacity
                key={tab.id}
                activeOpacity={0.8}
                style={[styles.filterTab, active && styles.filterTabActive]}
                onPress={() => setFilter(tab.id)}
              >
                <Text style={[styles.filterText, active && styles.filterTextActive]}>
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.listPad}
        showsVerticalScrollIndicator={false}
      >
        {filteredOrders.length === 0 ? (
          <View style={styles.emptyCard}>
            <CheckCircle2 color={COLORS.primary} size={38} strokeWidth={1.8} />
            <Text style={styles.emptyTitle}>
              {filter === 'pending' ? t.emptyPendingTitle : t.emptyOtherTitle}
            </Text>
            <Text style={styles.emptySub}>
              {filter === 'pending' ? t.emptyPendingSub : t.emptyOtherSub}
            </Text>
          </View>
        ) : (
          filteredOrders.map((order, index) => {
            const isAccepted = order.status === 'accepted';
            const localized = getOrderDisplay(order, lang);
            const kgText = formatNumber(order.kg);

            return (
              <View
                key={order.id}
                style={[
                  styles.orderCard,
                  isAccepted && styles.orderCardAccepted,
                ]}
              >
                <View style={styles.orderTop}>
                  <View style={styles.productPhotoWrap}>
                    <Image
                      source={PRODUCT_IMAGES[order.productId]}
                      style={styles.productPhoto}
                      resizeMode="cover"
                    />
                    <View style={styles.orderNumBadge}>
                      <Text style={styles.orderNumText}>{index + 1}</Text>
                    </View>
                  </View>

                  <View style={styles.orderInfoCol}>
                    <Text style={styles.cropTitle}>
                      {localized.crop} • {kgText} {t.kgUnit}
                    </Text>
                    <Text style={styles.metaText}>
                      {localized.time} • {localized.shop}
                    </Text>
                  </View>

                  <TouchableOpacity
                    accessibilityLabel={`${TRANSLATIONS[lang].listen}: ${localized.crop}`}
                    activeOpacity={0.75}
                    style={styles.miniSpeaker}
                    onPress={() =>
                      onSpeak(
                        t.itemSpeech(
                          localized.crop,
                          kgText,
                          localized.shop,
                          order.payout,
                          localized.time
                        )
                      )
                    }
                  >
                    <Volume2 color={COLORS.primary} size={18} strokeWidth={2.2} />
                  </TouchableOpacity>
                </View>

                <View style={styles.payoutRow}>
                  <Text style={styles.payoutLabel}>{t.totalPayout}</Text>
                  <Text style={styles.payoutText}>
                    {formatCurrency(order.payout)}
                  </Text>
                </View>

                {order.status === 'pending' ? (
                  <View style={styles.actionRow}>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      style={styles.skipBtn}
                      onPress={() => onUpdateOrder(order.id, 'rejected')}
                    >
                      <X color={COLORS.danger} size={19} strokeWidth={2.4} />
                      <Text style={styles.skipBtnText}>{t.skip}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      activeOpacity={0.82}
                      style={styles.acceptBtn}
                      onPress={() => onUpdateOrder(order.id, 'accepted')}
                    >
                      <Check color={COLORS.white} size={19} strokeWidth={2.5} />
                      <Text style={styles.acceptBtnText}>{t.acceptOrder}</Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <View style={styles.handledRow}>
                    <View
                      style={[
                        styles.statusBanner,
                        isAccepted ? styles.statusAccepted : styles.statusRejected,
                      ]}
                    >
                      {isAccepted ? (
                        <CheckCircle2 color={COLORS.primary} size={17} strokeWidth={2.3} />
                      ) : (
                        <XCircle color={COLORS.danger} size={17} strokeWidth={2.3} />
                      )}
                      <Text
                        style={[
                          styles.statusText,
                          { color: isAccepted ? COLORS.primary : COLORS.danger },
                        ]}
                      >
                        {isAccepted ? t.confirmedAt(localized.time) : t.skipped}
                      </Text>
                    </View>

                    <TouchableOpacity
                      activeOpacity={0.75}
                      style={styles.undoBtn}
                      onPress={() => onUpdateOrder(order.id, 'pending')}
                    >
                      <RotateCcw color={COLORS.textSecondary} size={14} strokeWidth={2.2} />
                      <Text style={styles.undoText}>{t.undo}</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            );
          })
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  filterWrap: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  filterBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: 14,
    padding: 4,
    gap: 4,
  },
  filterTab: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 11,
    alignItems: 'center',
  },
  filterTabActive: {
    backgroundColor: COLORS.surface,
    ...cardShadow,
  },
  filterText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textMuted,
  },
  filterTextActive: {
    color: COLORS.text,
  },
  listPad: {
    paddingHorizontal: 20,
    paddingBottom: 92,
    gap: 16,
  },
  emptyCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.text,
  },
  emptySub: {
    fontSize: 14,
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
  orderCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: 18,
    gap: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...cardShadow,
  },
  orderCardAccepted: {
    borderColor: COLORS.primaryBorder,
  },
  orderTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  productPhotoWrap: {
    width: 60,
    height: 60,
    borderRadius: 16,
    backgroundColor: COLORS.surfaceWarm,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    position: 'relative',
  },
  productPhoto: {
    width: '100%',
    height: '100%',
  },
  orderNumBadge: {
    position: 'absolute',
    top: 4,
    left: 4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orderNumText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '800',
  },
  orderInfoCol: {
    flex: 1,
    gap: 4,
  },
  cropTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.3,
  },
  metaText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  miniSpeaker: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primaryTint,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  payoutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  payoutLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  payoutText: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.primary,
    letterSpacing: -0.4,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  skipBtn: {
    flex: 1,
    height: 50,
    borderRadius: 14,
    backgroundColor: COLORS.dangerSoft,
    borderWidth: 1,
    borderColor: COLORS.dangerBorder,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  skipBtnText: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.danger,
  },
  acceptBtn: {
    flex: 1.6,
    height: 50,
    borderRadius: 14,
    backgroundColor: COLORS.primaryMid,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  acceptBtnText: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.white,
  },
  handledRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  statusBanner: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 11,
    borderRadius: 14,
  },
  statusAccepted: {
    backgroundColor: COLORS.primarySoft,
  },
  statusRejected: {
    backgroundColor: COLORS.dangerSoft,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '800',
    flex: 1,
  },
  undoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 11,
    borderRadius: 14,
    backgroundColor: COLORS.surfaceMuted,
  },
  undoText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
});
