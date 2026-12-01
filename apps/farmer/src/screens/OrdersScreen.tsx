import React from 'react';
import {
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  Package,
  Phone,
  QrCode,
  RotateCcw,
  Truck,
  Volume2,
  X,
  XCircle,
} from 'lucide-react-native';
import {
  cardShadow,
  COLORS,
  getOrderDisplay,
  Language,
  Order,
  OrderStatus,
  PRODUCT_IMAGES,
  TRANSLATIONS,
} from '@krishi/shared';
import { ScreenHeader } from '../components/ScreenHeader';
import {
  FARMER_COPY,
  FEATURED_DRIVER_PHONE,
  formatFarmerCurrency,
  formatFarmerNumber,
  OrdersSubTab,
} from '../farmerContent';

type OrdersScreenProps = {
  lang: Language;
  activeTab: OrdersSubTab;
  orders: Order[];
  featuredOrderStatus: OrderStatus;
  orderPrepared: boolean;
  handoverDone: boolean;
  isSpeaking: boolean;
  onChangeTab: (tab: OrdersSubTab) => void;
  onChangeLang: (lang: Language) => void;
  onBack: () => void;
  onSpeak: (text: string) => void;
  onAcceptFeatured: () => void;
  onDeclineFeatured: () => void;
  onUndoFeatured: () => void;
  onMarkPrepared: () => void;
  onCompleteHandover: () => void;
  onUpdateOrder: (id: string, status: OrderStatus) => void;
  onGoToMoney: () => void;
};

export function OrdersScreen({
  lang,
  activeTab,
  orders,
  featuredOrderStatus,
  orderPrepared,
  handoverDone,
  isSpeaking,
  onChangeTab,
  onChangeLang,
  onBack,
  onSpeak,
  onAcceptFeatured,
  onDeclineFeatured,
  onUndoFeatured,
  onMarkPrepared,
  onCompleteHandover,
  onUpdateOrder,
  onGoToMoney,
}: OrdersScreenProps) {
  const t = TRANSLATIONS[lang].orders;
  const copy = FARMER_COPY[lang];
  const nCopy = copy.newOrder;
  const pCopy = copy.prepare;
  const hCopy = copy.handover;
  const pendingCount = orders.filter((o) => o.status === 'pending').length;

  const headerConfig = (() => {
    switch (activeTab) {
      case 'new':
        return {
          title: nCopy.title,
          subtitle: nCopy.subtitle,
          speech: nCopy.fullSpeech,
        };
      case 'prepare':
        return {
          title: pCopy.title,
          subtitle: pCopy.subtitle,
          speech: pCopy.speech,
        };
      case 'handover':
        return {
          title: hCopy.title,
          subtitle: hCopy.subtitle,
          speech: hCopy.speech,
        };
      default:
        return {
          title: t.title,
          subtitle: undefined,
          speech:
            pendingCount > 0 ? t.summaryPending(pendingCount) : t.summaryDone,
        };
    }
  })();

  const tabs: { id: OrdersSubTab; label: string }[] = [
    { id: 'new', label: copy.ordersTabs.new },
    { id: 'prepare', label: copy.ordersTabs.prepare },
    { id: 'handover', label: copy.ordersTabs.handover },
    {
      id: 'all',
      label: `${copy.ordersTabs.all} (${formatFarmerNumber(orders.length, lang)})`,
    },
  ];

  return (
    <View style={styles.screen}>
      <ScreenHeader
        title={headerConfig.title}
        subtitle={headerConfig.subtitle}
        lang={lang}
        isSpeaking={isSpeaking}
        onChangeLang={onChangeLang}
        onBack={onBack}
        onSpeakPress={() => onSpeak(headerConfig.speech)}
      />

      {/* 4-Pill Segmented Bar */}
      <View style={styles.filterWrap}>
        <View style={styles.filterBar}>
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <TouchableOpacity
                key={tab.id}
                activeOpacity={0.82}
                style={[styles.filterTab, active && styles.filterTabActive]}
                onPress={() => onChangeTab(tab.id)}
              >
                <Text
                  numberOfLines={1}
                  style={[styles.filterText, active && styles.filterTextActive]}
                >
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
        {/* 04 • New Order */}
        {activeTab === 'new' && (
          <>
            <TouchableOpacity
              activeOpacity={0.84}
              style={styles.audioPillBar}
              onPress={() => onSpeak(nCopy.fullSpeech)}
            >
              <Volume2 color={COLORS.primaryDark} size={20} strokeWidth={2.2} />
              <Text style={styles.audioPillText}>{nCopy.listenOrder}</Text>
            </TouchableOpacity>

            <View style={styles.detailCard}>
              <View style={styles.newOrderTopRow}>
                <View style={styles.newOrderCropCol}>
                  <Text style={styles.newOrderCrop}>{nCopy.cropName}</Text>
                  <Text style={styles.newOrderWeight}>{nCopy.weight}</Text>
                  <Text style={styles.newOrderRate}>{nCopy.ratePerKg}</Text>
                </View>

                <View style={styles.newOrderImgWrap}>
                  <Image
                    source={PRODUCT_IMAGES.tomato}
                    style={styles.newOrderImg}
                    resizeMode="cover"
                  />
                </View>
              </View>

              <View style={styles.payoutHighlightBar}>
                <Text style={styles.payoutHighlightLabel}>
                  {nCopy.youWillGet}
                </Text>
                <Text style={styles.payoutHighlightValue}>
                  {nCopy.payoutAmount}
                </Text>
              </View>

              <View style={styles.infoList}>
                <View style={styles.infoRow}>
                  <View style={styles.infoIconBox}>
                    <Clock color={COLORS.primaryDark} size={18} strokeWidth={2.2} />
                  </View>
                  <View style={styles.infoTextCol}>
                    <Text style={styles.infoTitle}>{nCopy.pickupWhenTitle}</Text>
                    <Text style={styles.infoSub}>{nCopy.pickupWhenSub}</Text>
                  </View>
                </View>

                <View style={styles.infoRow}>
                  <View style={styles.infoIconBox}>
                    <MapPin color={COLORS.primaryDark} size={18} strokeWidth={2.2} />
                  </View>
                  <View style={styles.infoTextCol}>
                    <Text style={styles.infoTitle}>{nCopy.buyerWhereTitle}</Text>
                    <Text style={styles.infoSub}>{nCopy.buyerWhereSub}</Text>
                  </View>
                </View>
              </View>
            </View>

            {featuredOrderStatus === 'pending' ? (
              <>
                <View style={styles.newOrderActions}>
                  <TouchableOpacity
                    activeOpacity={0.86}
                    style={styles.acceptPrimaryBtn}
                    onPress={onAcceptFeatured}
                  >
                    <Check color={COLORS.white} size={20} strokeWidth={2.5} />
                    <Text style={styles.acceptPrimaryText}>
                      {nCopy.acceptBtn}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    activeOpacity={0.84}
                    style={styles.declineSoftBtn}
                    onPress={onDeclineFeatured}
                  >
                    <Text style={styles.declineSoftText}>
                      {nCopy.declineBtn}
                    </Text>
                  </TouchableOpacity>
                </View>

                <Text style={styles.warnNote}>{nCopy.reassurance}</Text>
              </>
            ) : featuredOrderStatus === 'accepted' ? (
              <View style={styles.statusNoticeCard}>
                <View style={styles.statusNoticeRow}>
                  <CheckCircle2
                    color={COLORS.primary}
                    size={20}
                    strokeWidth={2.3}
                  />
                  <Text style={styles.statusNoticeText}>
                    {nCopy.acceptedBadge}
                  </Text>
                </View>
                <TouchableOpacity
                  activeOpacity={0.86}
                  style={styles.handoverBtn}
                  onPress={() => onChangeTab('prepare')}
                >
                  <Text style={styles.handoverBtnText}>
                    {nCopy.goPrepareBtn}
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.declinedCard}>
                <Text style={styles.declinedTitle}>{nCopy.declinedTitle}</Text>
                <Text style={styles.declinedSub}>{nCopy.declinedSub}</Text>
                <TouchableOpacity
                  activeOpacity={0.84}
                  style={styles.undoOutlineBtn}
                  onPress={onUndoFeatured}
                >
                  <RotateCcw
                    color={COLORS.primaryDark}
                    size={16}
                    strokeWidth={2.2}
                  />
                  <Text style={styles.undoOutlineText}>{nCopy.undoBtn}</Text>
                </TouchableOpacity>
              </View>
            )}
          </>
        )}

        {/* 05 • Prepare for Pickup */}
        {activeTab === 'prepare' && (
          <>
            <TouchableOpacity
              activeOpacity={0.84}
              style={styles.vanBanner}
              onPress={() => onSpeak(pCopy.speech)}
            >
              <View style={styles.vanTextCol}>
                <Text style={styles.vanLabel}>{pCopy.vanArrivesLabel}</Text>
                <Text style={styles.vanTime}>{pCopy.vanArrivesTime}</Text>
              </View>
              <View style={styles.vanSpeakerBtn}>
                <Volume2 color={COLORS.primaryDark} size={20} strokeWidth={2.2} />
              </View>
            </TouchableOpacity>

            <View style={styles.detailCard}>
              <View style={styles.prepareTopRow}>
                <View style={styles.prepareTextCol}>
                  <Text style={styles.prepareTitle}>
                    {pCopy.crateSummaryTitle}
                  </Text>
                  <Text style={styles.prepareSub}>{pCopy.crateSummarySub}</Text>
                </View>

                <View style={styles.prepareImgWrap}>
                  <Image
                    source={PRODUCT_IMAGES.tomato}
                    style={styles.newOrderImg}
                    resizeMode="cover"
                  />
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.prepareChecks}>
                <View style={styles.checkRow}>
                  <Check color={COLORS.primary} size={18} strokeWidth={2.5} />
                  <Text style={styles.checkText}>{pCopy.check1}</Text>
                </View>
                <View style={styles.checkRow}>
                  <Package color={COLORS.primary} size={18} strokeWidth={2.2} />
                  <Text style={styles.checkText}>{pCopy.check2}</Text>
                </View>
              </View>
            </View>

            <View style={styles.driverCard}>
              <View style={styles.driverAvatarLarge}>
                <Truck color={COLORS.primaryDark} size={24} strokeWidth={2.2} />
              </View>
              <View style={styles.driverCardCol}>
                <Text style={styles.driverName}>{pCopy.driverNameRole}</Text>
                <Text style={styles.driverMeta}>
                  {pCopy.driverVehiclePlace}
                </Text>
                <Text style={styles.driverCallHint}>
                  {pCopy.driverCallNote}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              activeOpacity={0.86}
              style={[
                styles.handoverBtn,
                orderPrepared && styles.handoverBtnDone,
              ]}
              onPress={
                orderPrepared ? () => onChangeTab('handover') : onMarkPrepared
              }
            >
              <Check color={COLORS.white} size={20} strokeWidth={2.5} />
              <Text style={styles.handoverBtnText}>
                {orderPrepared ? pCopy.readyDoneBtn : pCopy.readyBtn}
              </Text>
            </TouchableOpacity>

            {orderPrepared ? (
              <TouchableOpacity
                activeOpacity={0.82}
                style={styles.callDriverBtn}
                onPress={() => onChangeTab('handover')}
              >
                <Text style={styles.callDriverText}>{pCopy.goHandoverBtn}</Text>
              </TouchableOpacity>
            ) : null}

            <TouchableOpacity
              activeOpacity={0.82}
              style={styles.callDriverBtn}
              onPress={() => Linking.openURL(`tel:${FEATURED_DRIVER_PHONE}`)}
            >
              <Phone color={COLORS.primaryDark} size={17} strokeWidth={2.3} />
              <Text style={styles.callDriverText}>{pCopy.callDriverBtn}</Text>
            </TouchableOpacity>
          </>
        )}

        {/* 06 • Tracked Handover */}
        {activeTab === 'handover' && (
          <View style={styles.handoverOuterCard}>
            <View style={styles.driverBanner}>
              <View style={styles.driverAvatar}>
                <Truck color={COLORS.primary} size={22} strokeWidth={2.2} />
              </View>
              <View style={styles.driverInfo}>
                <Text style={styles.driverTitle}>{hCopy.driverTitle}</Text>
                <Text style={styles.driverSub}>{hCopy.driverSub}</Text>
              </View>
            </View>

            <View style={styles.qrCard}>
              <View style={styles.qrLeftCol}>
                <View style={styles.qrBox}>
                  <QrCode color={COLORS.text} size={66} strokeWidth={1.8} />
                </View>
                <Text style={styles.qrCaption}>{hCopy.sampleQr}</Text>
              </View>

              <View style={styles.qrRightCol}>
                <Text style={styles.qrCrateTitle}>{hCopy.crateInfo}</Text>
                <Text style={styles.qrWeight}>{hCopy.totalWeight}</Text>
                <Text style={styles.qrLot}>{hCopy.lotCode}</Text>
                <Text style={styles.qrNote}>{hCopy.qrNote}</Text>
              </View>
            </View>

            <View style={styles.checkCard}>
              <View style={styles.checkRow}>
                <Check color={COLORS.primary} size={17} strokeWidth={2.4} />
                <Text style={styles.checkText}>{hCopy.check1}</Text>
              </View>
              <View style={styles.checkRow}>
                <Check color={COLORS.primary} size={17} strokeWidth={2.4} />
                <Text style={styles.checkText}>{hCopy.check2}</Text>
              </View>
            </View>

            <TouchableOpacity
              activeOpacity={0.86}
              style={[
                styles.handoverBtn,
                handoverDone && styles.handoverBtnDone,
              ]}
              onPress={onCompleteHandover}
            >
              <Check color={COLORS.white} size={19} strokeWidth={2.5} />
              <Text style={styles.handoverBtnText}>
                {handoverDone ? hCopy.confirmedBtn : hCopy.confirmBtn}
              </Text>
            </TouchableOpacity>

            {handoverDone ? (
              <TouchableOpacity
                activeOpacity={0.82}
                style={styles.viewMoneyBtn}
                onPress={onGoToMoney}
              >
                <Text style={styles.viewMoneyText}>{hCopy.viewMoneyBtn}</Text>
              </TouchableOpacity>
            ) : (
              <Text style={styles.warnNote}>{hCopy.warnNote}</Text>
            )}
          </View>
        )}

        {/* All Orders List (preserved from previous design) */}
        {activeTab === 'all' &&
          (orders.length === 0 ? (
            <View style={styles.emptyCard}>
              <CheckCircle2
                color={COLORS.primary}
                size={38}
                strokeWidth={1.8}
              />
              <Text style={styles.emptyTitle}>{t.emptyOtherTitle}</Text>
              <Text style={styles.emptySub}>{t.emptyOtherSub}</Text>
            </View>
          ) : (
            orders.map((order, index) => {
              const isAccepted = order.status === 'accepted';
              const localized = getOrderDisplay(order, lang);
              const kgText = formatFarmerNumber(order.kg, lang);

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
                        <Text style={styles.orderNumText}>
                          {formatFarmerNumber(index + 1, lang)}
                        </Text>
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
                      <Volume2
                        color={COLORS.primary}
                        size={18}
                        strokeWidth={2.2}
                      />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.payoutRow}>
                    <Text style={styles.payoutLabel}>{t.totalPayout}</Text>
                    <Text style={styles.payoutText}>
                      {formatFarmerCurrency(order.payout, lang)}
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
                        <Check
                          color={COLORS.white}
                          size={19}
                          strokeWidth={2.5}
                        />
                        <Text style={styles.acceptBtnText}>
                          {t.acceptOrder}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <View style={styles.handledRow}>
                      <TouchableOpacity
                        activeOpacity={0.8}
                        style={[
                          styles.statusBanner,
                          isAccepted
                            ? styles.statusAccepted
                            : styles.statusRejected,
                        ]}
                        onPress={() => {
                          if (isAccepted) {
                            onChangeTab('handover');
                          }
                        }}
                      >
                        {isAccepted ? (
                          <CheckCircle2
                            color={COLORS.primary}
                            size={17}
                            strokeWidth={2.3}
                          />
                        ) : (
                          <XCircle
                            color={COLORS.danger}
                            size={17}
                            strokeWidth={2.3}
                          />
                        )}
                        <Text
                          style={[
                            styles.statusText,
                            {
                              color: isAccepted ? COLORS.primary : COLORS.danger,
                            },
                          ]}
                        >
                          {isAccepted
                            ? t.confirmedAt(localized.time)
                            : t.skipped}
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        activeOpacity={0.75}
                        style={styles.undoBtn}
                        onPress={() => onUpdateOrder(order.id, 'pending')}
                      >
                        <RotateCcw
                          color={COLORS.textSecondary}
                          size={14}
                          strokeWidth={2.2}
                        />
                        <Text style={styles.undoText}>{t.undo}</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              );
            })
          ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  filterWrap: {
    paddingHorizontal: 18,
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
    paddingHorizontal: 4,
    borderRadius: 11,
    alignItems: 'center',
  },
  filterTabActive: {
    backgroundColor: COLORS.surface,
    ...cardShadow,
  },
  filterText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textMuted,
  },
  filterTextActive: {
    color: COLORS.text,
    fontWeight: '800',
  },
  listPad: {
    paddingHorizontal: 18,
    paddingBottom: 24,
    gap: 14,
  },

  audioPillBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.primarySoft,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
  },
  audioPillText: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.primaryDark,
  },

  detailCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: 18,
    gap: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...cardShadow,
  },
  newOrderTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 14,
  },
  newOrderCropCol: {
    flex: 1,
    gap: 3,
  },
  newOrderCrop: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  newOrderWeight: {
    fontSize: 30,
    fontWeight: '900',
    color: COLORS.text,
    letterSpacing: -0.5,
  },
  newOrderRate: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textMuted,
  },
  newOrderImgWrap: {
    width: 102,
    height: 78,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surfaceWarm,
  },
  newOrderImg: {
    width: '100%',
    height: '100%',
  },
  payoutHighlightBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.primarySoft,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
  payoutHighlightLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  payoutHighlightValue: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.primaryDark,
  },
  infoList: {
    gap: 14,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  infoIconBox: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.primaryTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoTextCol: {
    flex: 1,
    gap: 1,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.text,
  },
  infoSub: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  newOrderActions: {
    flexDirection: 'row',
    gap: 12,
  },
  acceptPrimaryBtn: {
    flex: 1.5,
    height: 54,
    borderRadius: 16,
    backgroundColor: COLORS.primaryDark,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  acceptPrimaryText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '900',
  },
  declineSoftBtn: {
    flex: 1,
    height: 54,
    borderRadius: 16,
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  declineSoftText: {
    color: COLORS.primaryDark,
    fontSize: 16,
    fontWeight: '800',
  },
  statusNoticeCard: {
    backgroundColor: COLORS.primaryTint,
    borderRadius: 20,
    padding: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
  },
  statusNoticeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusNoticeText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.primaryDark,
    flex: 1,
  },
  declinedCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  declinedTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
  },
  declinedSub: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textMuted,
    textAlign: 'center',
  },
  undoOutlineBtn: {
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  undoOutlineText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.primaryDark,
  },

  vanBanner: {
    backgroundColor: COLORS.primarySoft,
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
  },
  vanTextCol: {
    gap: 2,
  },
  vanLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  vanTime: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.text,
  },
  vanSpeakerBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  prepareTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  prepareTextCol: {
    flex: 1,
    gap: 3,
  },
  prepareTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.text,
  },
  prepareSub: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  prepareImgWrap: {
    width: 90,
    height: 68,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
  },
  prepareChecks: {
    gap: 12,
  },
  driverCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...cardShadow,
  },
  driverAvatarLarge: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  driverCardCol: {
    flex: 1,
    gap: 2,
  },
  driverName: {
    fontSize: 17,
    fontWeight: '900',
    color: COLORS.text,
  },
  driverMeta: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  driverCallHint: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  callDriverBtn: {
    backgroundColor: COLORS.surface,
    height: 50,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  callDriverText: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.primaryDark,
  },

  handoverOuterCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: 14,
    gap: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...cardShadow,
  },
  driverBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.primarySoft,
    borderRadius: 16,
    padding: 12,
  },
  driverAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  driverInfo: { flex: 1 },
  driverTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
  },
  driverSub: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginTop: 1,
  },
  qrCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: COLORS.bg,
    borderRadius: 18,
    padding: 14,
  },
  qrLeftCol: {
    alignItems: 'center',
    gap: 4,
  },
  qrBox: {
    backgroundColor: COLORS.white,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  qrCaption: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textMuted,
  },
  qrRightCol: {
    flex: 1,
    gap: 3,
  },
  qrCrateTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
  },
  qrWeight: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.primary,
  },
  qrLot: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  qrNote: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  checkCard: {
    backgroundColor: COLORS.bg,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  checkText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    flex: 1,
  },
  handoverBtn: {
    backgroundColor: COLORS.primaryDark,
    height: 52,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  handoverBtnDone: {
    backgroundColor: COLORS.primaryMid,
  },
  handoverBtnText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '800',
  },
  viewMoneyBtn: {
    backgroundColor: COLORS.primarySoft,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
  },
  viewMoneyText: {
    color: COLORS.primaryDark,
    fontSize: 14,
    fontWeight: '800',
  },
  warnNote: {
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textMuted,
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
