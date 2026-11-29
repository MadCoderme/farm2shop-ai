import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  RotateCcw,
  Sprout,
  Volume2,
  X,
  XCircle,
} from 'lucide-react-native';
import { ScreenHeader } from '../components/ScreenHeader';
import { COLORS, cardShadow } from '../theme';
import { Order, OrderStatus } from '../types';

type OrdersScreenProps = {
  orders: Order[];
  isSpeaking: boolean;
  onBack: () => void;
  onSpeak: (text: string) => void;
  onUpdateOrder: (id: string, status: OrderStatus) => void;
};

type FilterTab = 'all' | 'pending' | 'handled';

export function OrdersScreen({
  orders,
  isSpeaking,
  onBack,
  onSpeak,
  onUpdateOrder,
}: OrdersScreenProps) {
  const [filter, setFilter] = useState<FilterTab>('all');

  const pendingCount = orders.filter((o) => o.status === 'pending').length;
  const handledCount = orders.length - pendingCount;

  const filteredOrders = orders.filter((order) => {
    if (filter === 'pending') return order.status === 'pending';
    if (filter === 'handled') return order.status !== 'pending';
    return true;
  });

  const summarySpeech =
    pendingCount > 0
      ? `You have ${pendingCount} pending orders. Tap Accept to confirm pickup, or Skip to decline.`
      : 'All orders have been reviewed. Great job.';

  return (
    <View style={styles.screen}>
      <ScreenHeader
        title="Orders"
        subtitle={`${pendingCount} pending • ${orders.length} total`}
        isSpeaking={isSpeaking}
        onBack={onBack}
        onSpeakPress={() => onSpeak(summarySpeech)}
      />

      {/* Segmented Filter Tabs */}
      <View style={styles.filterWrap}>
        <View style={styles.filterBar}>
          {(
            [
              { id: 'all', label: `All (${orders.length})` },
              { id: 'pending', label: `Pending (${pendingCount})` },
              { id: 'handled', label: `Handled (${handledCount})` },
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
            <CheckCircle2 color={COLORS.primary} size={40} strokeWidth={1.8} />
            <Text style={styles.emptyTitle}>
              {filter === 'pending' ? 'No pending orders' : 'No orders in this view'}
            </Text>
            <Text style={styles.emptySub}>
              {filter === 'pending'
                ? 'You have responded to all buyer requests for today.'
                : 'Switch tabs above to inspect other orders.'}
            </Text>
          </View>
        ) : (
          filteredOrders.map((order) => {
            const ratePerKg = Math.round(order.payout / order.kg);
            const isAccepted = order.status === 'accepted';

            return (
              <View
                key={order.id}
                style={[
                  styles.orderCard,
                  isAccepted && styles.orderCardAccepted,
                ]}
              >
                {/* Header Row */}
                <View style={styles.orderTop}>
                  <View style={styles.cropCircle}>
                    <Sprout color={COLORS.primary} size={26} strokeWidth={2.2} />
                  </View>

                  <View style={styles.orderTitleCol}>
                    <View style={styles.titleLine}>
                      <Text style={styles.cropTitle}>{order.crop}</Text>
                      <View style={styles.kgPill}>
                        <Text style={styles.kgPillText}>{order.kg} kg</Text>
                      </View>
                    </View>
                    <Text style={styles.rateText}>৳{ratePerKg} per kg</Text>
                  </View>

                  <TouchableOpacity
                    accessibilityLabel={`Listen to ${order.crop} order`}
                    activeOpacity={0.75}
                    style={styles.miniSpeaker}
                    onPress={() =>
                      onSpeak(
                        `${order.kg} kg ${order.crop} from ${order.shop} for ${order.payout} taka. Pickup at ${order.time}.`
                      )
                    }
                  >
                    <Volume2 color={COLORS.primary} size={20} strokeWidth={2.2} />
                  </TouchableOpacity>
                </View>

                {/* Logistics Details */}
                <View style={styles.metaGrid}>
                  <View style={styles.metaItem}>
                    <Clock color={COLORS.textMuted} size={16} strokeWidth={2} />
                    <Text style={styles.metaText}>Pickup: {order.time}</Text>
                  </View>
                  <View style={styles.metaItem}>
                    <MapPin color={COLORS.textMuted} size={16} strokeWidth={2} />
                    <Text style={styles.metaText}>{order.shop}</Text>
                  </View>
                </View>

                {/* Payout Summary Box */}
                <View style={styles.payoutBox}>
                  <Text style={styles.payoutLabel}>Total Payout</Text>
                  <Text style={styles.payoutText}>৳{order.payout.toLocaleString()}</Text>
                </View>

                {/* Actions or Status */}
                {order.status === 'pending' ? (
                  <View style={styles.actionRow}>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      style={styles.skipBtn}
                      onPress={() => onUpdateOrder(order.id, 'rejected')}
                    >
                      <X color={COLORS.danger} size={20} strokeWidth={2.5} />
                      <Text style={styles.skipBtnText}>Skip</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      activeOpacity={0.82}
                      style={styles.acceptBtn}
                      onPress={() => onUpdateOrder(order.id, 'accepted')}
                    >
                      <Check color={COLORS.white} size={20} strokeWidth={2.6} />
                      <Text style={styles.acceptBtnText}>Accept Order</Text>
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
                        <CheckCircle2 color={COLORS.primary} size={18} strokeWidth={2.3} />
                      ) : (
                        <XCircle color={COLORS.danger} size={18} strokeWidth={2.3} />
                      )}
                      <Text
                        style={[
                          styles.statusText,
                          { color: isAccepted ? COLORS.primary : COLORS.danger },
                        ]}
                      >
                        {isAccepted
                          ? `Confirmed • Driver at ${order.time}`
                          : 'Skipped'}
                      </Text>
                    </View>

                    <TouchableOpacity
                      activeOpacity={0.75}
                      style={styles.undoBtn}
                      onPress={() => onUpdateOrder(order.id, 'pending')}
                    >
                      <RotateCcw color={COLORS.textSecondary} size={14} strokeWidth={2.2} />
                      <Text style={styles.undoText}>Undo</Text>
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
  screen: {
    flex: 1,
  },
  filterWrap: {
    paddingHorizontal: 20,
    marginBottom: 14,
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
    paddingBottom: 24,
    gap: 14,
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
    gap: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...cardShadow,
  },
  orderCardAccepted: {
    borderColor: '#BBF7D0',
  },
  orderTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  cropCircle: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orderTitleCol: {
    flex: 1,
    gap: 3,
  },
  titleLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cropTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.3,
  },
  kgPill: {
    backgroundColor: COLORS.surfaceMuted,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 8,
  },
  kgPillText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.textSecondary,
  },
  rateText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  miniSpeaker: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: COLORS.primaryTint,
    borderWidth: 1,
    borderColor: '#BBF7D0',
    alignItems: 'center',
    justifyContent: 'center',
  },

  metaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
    paddingTop: 2,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },

  payoutBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surfaceWarm,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  payoutLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textSecondary,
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
    height: 52,
    borderRadius: 15,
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
    height: 52,
    borderRadius: 15,
    backgroundColor: COLORS.primaryMid,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  acceptBtnText: {
    fontSize: 16,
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
