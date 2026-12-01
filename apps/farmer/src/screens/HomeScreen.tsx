import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  Package,
  Plus,
  Volume2,
} from 'lucide-react-native';
import {
  cardShadow,
  COLORS,
  FARM_PRODUCTS,
  getProductName,
  heroShadow,
  Language,
  LanguageToggle,
  Order,
  OrderStatus,
  PRODUCT_IMAGES,
  Screen,
  TRANSLATIONS,
} from '@krishi/shared';
import {
  FARMER_COLORS,
  FARMER_COPY,
  formatFarmerCurrency,
  formatFarmerNumber,
  ListedHarvest,
  OrdersSubTab,
} from '../farmerContent';

type HomeScreenProps = {
  lang: Language;
  farmerName: string;
  orders: Order[];
  featuredOrderStatus: OrderStatus;
  orderPrepared: boolean;
  handoverDone: boolean;
  listedHarvests: ListedHarvest[];
  onChangeLang: (lang: Language) => void;
  onSpeakText: (text: string) => void;
  onOpenRegister: () => void;
  onOpenAddHarvest: () => void;
  onOpenOrders: (tab: OrdersSubTab) => void;
  onNavigate: (screen: Screen) => void;
};

export function HomeScreen({
  lang,
  farmerName,
  orders,
  featuredOrderStatus,
  orderPrepared,
  handoverDone,
  listedHarvests,
  onChangeLang,
  onSpeakText,
  onOpenRegister,
  onOpenAddHarvest,
  onOpenOrders,
  onNavigate,
}: HomeScreenProps) {
  const t = TRANSLATIONS[lang];
  const h = t.home;
  const hCopy = FARMER_COPY[lang].home;

  const pendingOrdersCount = orders.filter((o) => o.status === 'pending').length;
  const showGoldenCard = featuredOrderStatus === 'pending' || pendingOrdersCount > 0;
  const heroPendingCount = featuredOrderStatus === 'pending' ? 1 : pendingOrdersCount;
  const latestHarvest = listedHarvests[0];

  const nextTaskTitle = handoverDone
    ? hCopy.nextTaskDoneTitle
    : orderPrepared
      ? hCopy.nextTaskPreparedTitle
      : hCopy.nextTaskTitle;

  const nextTaskSub = handoverDone
    ? hCopy.nextTaskDoneSub
    : orderPrepared
      ? hCopy.nextTaskPreparedSub
      : hCopy.nextTaskSub;

  const nextTaskTargetTab: OrdersSubTab = orderPrepared ? 'handover' : 'prepare';

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Top Greeting Header (tappable left side opens Screen 01 Voice Registration) */}
      <View style={styles.topRow}>
        <TouchableOpacity
          activeOpacity={0.78}
          style={styles.greetingCol}
          onPress={onOpenRegister}
        >
          <Text style={styles.welcomeText}>{hCopy.welcome}</Text>
          <Text style={styles.farmerName} numberOfLines={1}>
            {farmerName || hCopy.defaultFarmerName}
          </Text>
        </TouchableOpacity>

        <View style={styles.topActions}>
          <LanguageToggle lang={lang} onChangeLang={onChangeLang} />

          <TouchableOpacity
            accessibilityLabel={hCopy.newOrderBadge(Math.max(heroPendingCount, 1))}
            activeOpacity={0.82}
            style={styles.bellBtn}
            onPress={() => {
              if (showGoldenCard) {
                onOpenOrders('new');
              } else {
                onSpeakText(h.guideSpeech);
              }
            }}
          >
            <Bell color={COLORS.text} size={20} strokeWidth={2.2} />
            {showGoldenCard ? <View style={styles.bellDot} /> : null}
          </TouchableOpacity>
        </View>
      </View>

      {/* Golden New Order Card (Screenshot 02b) */}
      {showGoldenCard ? (
        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.goldCard}
          onPress={() => onOpenOrders('new')}
        >
          <View style={styles.goldTopRow}>
            <View style={styles.goldBadge}>
              <Text style={styles.goldBadgeText}>
                {hCopy.newOrderBadge(Math.max(heroPendingCount, 1))}
              </Text>
            </View>

            <TouchableOpacity
              accessibilityLabel={t.listen}
              activeOpacity={0.8}
              style={styles.goldSpeakerBtn}
              onPress={() => onSpeakText(hCopy.newOrderSpeech)}
            >
              <Volume2 color={COLORS.text} size={18} strokeWidth={2.2} />
            </TouchableOpacity>
          </View>

          <View style={styles.goldMiddleRow}>
            <View style={styles.goldTextCol}>
              <Text style={styles.goldCropLabel}>{hCopy.needCropTitle}</Text>
              <Text style={styles.goldWeight}>{hCopy.needCropWeight}</Text>
            </View>

            <View style={styles.goldCrateFrame}>
              <Image
                source={PRODUCT_IMAGES.tomato}
                style={styles.goldCrateImg}
                resizeMode="cover"
              />
            </View>
          </View>

          <View style={styles.goldBottomRow}>
            <View style={styles.goldBottomTextCol}>
              <Text style={styles.goldPickup}>{hCopy.pickupTomorrow}</Text>
              <Text style={styles.goldViewDetails}>{hCopy.viewDetails}</Text>
            </View>
            <ArrowRight color={COLORS.text} size={20} strokeWidth={2.3} />
          </View>
        </TouchableOpacity>
      ) : null}

      {/* 2-Column Bento Row (Screenshot 02a) */}
      <View style={styles.bentoRow}>
        <TouchableOpacity
          activeOpacity={0.88}
          style={styles.sellCard}
          onPress={onOpenAddHarvest}
        >
          <Plus color={COLORS.white} size={26} strokeWidth={2.4} />
          <View style={styles.bentoBottom}>
            <Text style={styles.sellTitle}>{hCopy.sellCropTitle}</Text>
            <Text style={styles.sellSub}>{hCopy.sellCropSub}</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.86}
          style={styles.moneyCard}
          onPress={() => onNavigate('money')}
        >
          <Package color={COLORS.primaryDark} size={24} strokeWidth={2.1} />
          <View style={styles.bentoBottom}>
            <Text style={styles.moneyAmount}>{hCopy.savedMoneyAmount}</Text>
            <Text style={styles.moneyLabel}>{hCopy.savedMoneyLabel}</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Confirmation chip when farmer added a harvest via Screen 03 */}
      {latestHarvest ? (
        <TouchableOpacity
          activeOpacity={0.82}
          style={styles.harvestChip}
          onPress={onOpenAddHarvest}
        >
          <CheckCircle2 color={COLORS.primary} size={17} strokeWidth={2.3} />
          <Text style={styles.harvestChipText}>
            {hCopy.harvestAddedChip(
              formatFarmerNumber(latestHarvest.kg, lang),
              lang === 'bn' ? latestHarvest.cropBn : latestHarvest.crop
            )}
          </Text>
        </TouchableOpacity>
      ) : null}

      {/* Next Task Section (Screenshots 02a & 02b) */}
      <View style={styles.sectionBlock}>
        <Text style={styles.sectionTitle}>{hCopy.nextTaskHeading}</Text>

        <TouchableOpacity
          activeOpacity={0.86}
          style={styles.taskCard}
          onPress={() => onOpenOrders(nextTaskTargetTab)}
        >
          <View style={styles.taskImgFrame}>
            <Image
              source={PRODUCT_IMAGES.tomato}
              style={styles.taskImg}
              resizeMode="cover"
            />
          </View>

          <View style={styles.taskTextCol}>
            <Text style={styles.taskTitle}>{nextTaskTitle}</Text>
            <Text style={styles.taskSub}>{nextTaskSub}</Text>
          </View>

          <ArrowRight color={COLORS.textMuted} size={18} strokeWidth={2.2} />
        </TouchableOpacity>
      </View>

      {/* Today's Farm Products Grid (preserved from previous design) */}
      <View style={styles.sectionBlock}>
        <View style={styles.marketHeader}>
          <Text style={styles.sectionTitle}>{hCopy.marketRatesTitle}</Text>
          <Text style={styles.sectionHint}>{hCopy.marketRatesHint}</Text>
        </View>

        <View style={styles.productsGrid}>
          {FARM_PRODUCTS.map((product) => {
            const name = getProductName(product, lang);
            return (
              <TouchableOpacity
                key={product.id}
                activeOpacity={0.84}
                style={styles.productCard}
                onPress={() =>
                  onSpeakText(
                    h.productSpeech(product.number, name, product.pricePerKg)
                  )
                }
              >
                <View style={styles.productImgWrap}>
                  <Image
                    source={product.image}
                    style={styles.productImg}
                    resizeMode="cover"
                  />
                  <View style={styles.numberBadge}>
                    <Text style={styles.numberBadgeText}>
                      {formatFarmerNumber(product.number, lang)}
                    </Text>
                  </View>
                </View>

                <View style={styles.productBody}>
                  <Text style={styles.productName}>{name}</Text>
                  <Text style={styles.productPrice}>
                    {formatFarmerCurrency(product.pricePerKg, lang)}
                    <Text style={styles.productUnit}>{h.perKgShort}</Text>
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 24,
    gap: 18,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  greetingCol: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  farmerName: {
    fontSize: 25,
    fontWeight: '900',
    color: COLORS.text,
    letterSpacing: -0.4,
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bellBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    ...cardShadow,
  },
  bellDot: {
    position: 'absolute',
    top: 8,
    right: 9,
    width: 9,
    height: 9,
    borderRadius: 4.5,
    backgroundColor: FARMER_COLORS.bellDot,
    borderWidth: 1.5,
    borderColor: COLORS.surface,
  },

  goldCard: {
    backgroundColor: FARMER_COLORS.goldBg,
    borderRadius: 24,
    padding: 18,
    gap: 14,
    borderWidth: 1,
    borderColor: FARMER_COLORS.goldBorder,
    ...cardShadow,
  },
  goldTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  goldBadge: {
    backgroundColor: FARMER_COLORS.goldSoft,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
  },
  goldBadgeText: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.text,
  },
  goldSpeakerBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: FARMER_COLORS.goldSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goldMiddleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  goldTextCol: {
    flex: 1,
    gap: 2,
  },
  goldCropLabel: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
  },
  goldWeight: {
    fontSize: 30,
    fontWeight: '900',
    color: COLORS.text,
    letterSpacing: -0.5,
  },
  goldCrateFrame: {
    width: 82,
    height: 66,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#E5BA64',
    backgroundColor: COLORS.surfaceWarm,
  },
  goldCrateImg: {
    width: '100%',
    height: '100%',
  },
  goldBottomRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 10,
  },
  goldBottomTextCol: {
    flex: 1,
    gap: 2,
  },
  goldPickup: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  goldViewDetails: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.text,
  },

  bentoRow: {
    flexDirection: 'row',
    gap: 14,
  },
  sellCard: {
    flex: 1,
    backgroundColor: COLORS.primaryDark,
    borderRadius: 24,
    padding: 18,
    minHeight: 138,
    justifyContent: 'space-between',
    ...heroShadow,
  },
  sellTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.white,
    letterSpacing: -0.3,
  },
  sellSub: {
    fontSize: 13,
    fontWeight: '600',
    color: '#D5E5D2',
  },
  moneyCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: 18,
    minHeight: 138,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: COLORS.border,
    ...cardShadow,
  },
  bentoBottom: {
    gap: 3,
    marginTop: 14,
  },
  moneyAmount: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.text,
    letterSpacing: -0.4,
  },
  moneyLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textMuted,
  },

  harvestChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.primarySoft,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
  },
  harvestChipText: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.primaryDark,
    flex: 1,
  },

  sectionBlock: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.text,
  },
  marketHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 8,
  },
  sectionHint: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  taskCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...cardShadow,
  },
  taskImgFrame: {
    width: 68,
    height: 54,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surfaceWarm,
  },
  taskImg: {
    width: '100%',
    height: '100%',
  },
  taskTextCol: {
    flex: 1,
    gap: 3,
  },
  taskTitle: {
    fontSize: 17,
    fontWeight: '900',
    color: COLORS.text,
  },
  taskSub: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textMuted,
  },

  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
  },
  productCard: {
    width: '47.8%',
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    ...cardShadow,
  },
  productImgWrap: {
    width: '100%',
    height: 104,
    backgroundColor: COLORS.surfaceWarm,
    position: 'relative',
  },
  productImg: {
    width: '100%',
    height: '100%',
  },
  numberBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberBadgeText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '800',
  },
  productBody: {
    paddingHorizontal: 12,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  productName: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.text,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.primary,
  },
  productUnit: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
});
