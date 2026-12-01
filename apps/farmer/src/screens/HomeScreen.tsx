import React, { useEffect, useState } from 'react';
import {
  Animated,
  Easing,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  Mic,
  Package,
  Sprout,
  Volume2,
  VolumeX,
  Wallet,
} from 'lucide-react-native';
import {
  cardShadow,
  COLORS,
  FARM_PRODUCTS,
  formatCurrency,
  formatNumber,
  getProductName,
  heroShadow,
  Language,
  LanguageToggle,
  Order,
  Screen,
  TRANSLATIONS,
} from '@krishi/shared';

type HomeScreenProps = {
  lang: Language;
  orders: Order[];
  profit: number;
  listening: boolean;
  isSpeaking: boolean;
  caption: string;
  onChangeLang: (lang: Language) => void;
  onVoicePress: () => void;
  onSpeakText: (text: string) => void;
  onNavigate: (screen: Screen) => void;
  onSpeakGuide: () => void;
};

export function HomeScreen({
  lang,
  orders,
  profit,
  listening,
  isSpeaking,
  caption,
  onChangeLang,
  onVoicePress,
  onSpeakText,
  onNavigate,
  onSpeakGuide,
}: HomeScreenProps) {
  const [pulseAnim] = useState(() => new Animated.Value(1));
  const t = TRANSLATIONS[lang];
  const h = t.home;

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

  const pendingCount = orders.filter((o) => o.status === 'pending').length;

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.topRow}>
        <View style={styles.brandLockup}>
          <View style={styles.brandIconBox}>
            <Sprout color={COLORS.primary} size={20} strokeWidth={2.4} />
          </View>
          <Text style={styles.brandTitle}>{t.brandTitle}</Text>
        </View>

        <View style={styles.topActions}>
          <LanguageToggle lang={lang} onChangeLang={onChangeLang} />

          <TouchableOpacity
            accessibilityLabel={isSpeaking ? t.stopAudioA11y : t.guide}
            activeOpacity={0.8}
            style={[styles.guideBtn, isSpeaking && styles.guideBtnActive]}
            onPress={onSpeakGuide}
          >
            {isSpeaking ? (
              <VolumeX color={COLORS.white} size={18} strokeWidth={2.2} />
            ) : (
              <Volume2 color={COLORS.primary} size={18} strokeWidth={2.2} />
            )}
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity
        accessibilityRole="button"
        accessibilityLabel={listening ? h.listening : h.tapToSpeak}
        activeOpacity={0.9}
        style={[styles.heroCard, listening && styles.heroCardListening]}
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
            <Mic color={COLORS.primaryDark} size={38} strokeWidth={2.3} />
          </View>
        </View>

        <Text style={styles.micTitle}>
          {listening ? h.listening : h.tapToSpeak}
        </Text>

        <Text style={styles.captionText} numberOfLines={2}>
          {caption}
        </Text>
      </TouchableOpacity>

      <View style={styles.bentoRow}>
        <TouchableOpacity
          activeOpacity={0.82}
          style={styles.bentoCard}
          onPress={() => onNavigate('orders')}
        >
          <View style={styles.bentoTop}>
            <View style={[styles.iconBadge, { backgroundColor: COLORS.blueSoft }]}>
              <Package color={COLORS.blue} size={22} strokeWidth={2.2} />
            </View>
            {pendingCount > 0 ? (
              <View style={styles.pendingPill}>
                <Text style={styles.pendingPillText}>
                  {formatNumber(pendingCount)}
                </Text>
              </View>
            ) : null}
          </View>

          <View style={styles.bentoBottom}>
            <Text style={styles.bentoValue}>{h.ordersTitle}</Text>
            <Text style={styles.bentoSub}>
              {pendingCount > 0
                ? h.awaitingReply(pendingCount)
                : h.viewPickups}
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.82}
          style={styles.bentoCard}
          onPress={() => onNavigate('money')}
        >
          <View style={styles.bentoTop}>
            <View style={[styles.iconBadge, { backgroundColor: COLORS.primarySoft }]}>
              <Wallet color={COLORS.primary} size={22} strokeWidth={2.2} />
            </View>
            <Text style={styles.weekText}>{h.weekBadge}</Text>
          </View>

          <View style={styles.bentoBottom}>
            <Text style={styles.bentoValue}>{formatCurrency(profit)}</Text>
            <Text style={styles.bentoSub}>{t.money.netProfit}</Text>
          </View>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>{h.productsTitle}</Text>

      <View style={styles.productsGrid}>
        {FARM_PRODUCTS.map((product) => {
          const name = getProductName(product, lang);
          return (
            <TouchableOpacity
              key={product.id}
              activeOpacity={0.84}
              style={styles.productCard}
              onPress={() =>
                onSpeakText(h.productSpeech(product.number, name, product.pricePerKg))
              }
            >
              <View style={styles.productImgWrap}>
                <Image
                  source={product.image}
                  style={styles.productImg}
                  resizeMode="cover"
                />
                <View style={styles.numberBadge}>
                  <Text style={styles.numberBadgeText}>{product.number}</Text>
                </View>
              </View>

              <View style={styles.productBody}>
                <Text style={styles.productName}>{name}</Text>
                <Text style={styles.productPrice}>
                  {formatCurrency(product.pricePerKg)}
                  <Text style={styles.productUnit}>{h.perKgShort}</Text>
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
    gap: 18,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  brandLockup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  brandIconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.4,
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  guideBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  guideBtnActive: {
    backgroundColor: COLORS.primaryDark,
    borderColor: COLORS.primaryDark,
  },

  heroCard: {
    backgroundColor: COLORS.primaryDark,
    borderRadius: 26,
    paddingVertical: 22,
    paddingHorizontal: 20,
    alignItems: 'center',
    gap: 10,
    ...heroShadow,
  },
  heroCardListening: {
    backgroundColor: '#153A28',
  },
  micRingOuter: {
    width: 102,
    height: 102,
    alignItems: 'center',
    justifyContent: 'center',
  },
  micPulseRing: {
    position: 'absolute',
    width: 98,
    height: 98,
    borderRadius: 49,
    backgroundColor: 'rgba(230, 239, 228, 0.16)',
    borderWidth: 1.5,
    borderColor: 'rgba(230, 239, 228, 0.4)',
  },
  micPulseRingActive: {
    backgroundColor: 'rgba(230, 239, 228, 0.3)',
    borderColor: 'rgba(230, 239, 228, 0.78)',
  },
  micCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.primaryBorder,
  },
  micCircleActive: {
    backgroundColor: '#D5E5D2',
  },
  micTitle: {
    color: COLORS.white,
    fontSize: 21,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  captionText: {
    color: COLORS.primarySoft,
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 19,
  },

  bentoRow: {
    flexDirection: 'row',
    gap: 14,
  },
  bentoCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'space-between',
    minHeight: 126,
    ...cardShadow,
  },
  bentoTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconBadge: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pendingPill: {
    backgroundColor: COLORS.danger,
    minWidth: 24,
    height: 24,
    paddingHorizontal: 7,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pendingPillText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '800',
  },
  weekText: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontWeight: '700',
  },
  bentoBottom: {
    gap: 2,
    marginTop: 14,
  },
  bentoValue: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.3,
  },
  bentoSub: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textMuted,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textSecondary,
    marginTop: 2,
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
    height: 112,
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
