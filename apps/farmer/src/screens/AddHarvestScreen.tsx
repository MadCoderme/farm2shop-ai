import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Camera, Check, Pencil, Volume2 } from 'lucide-react-native';
import {
  cardShadow,
  COLORS,
  Language,
  PRODUCT_IMAGES,
} from '@krishi/shared';
import { ScreenHeader } from '../components/ScreenHeader';
import {
  FARMER_COPY,
  formatFarmerCurrency,
  formatFarmerNumber,
  HarvestDraft,
  ListedHarvest,
  SAMPLE_HARVEST_DRAFTS,
} from '../farmerContent';

type AddHarvestScreenProps = {
  lang: Language;
  isSpeaking: boolean;
  onChangeLang: (lang: Language) => void;
  onBack: () => void;
  onSpeak: (text: string) => void;
  onConfirmHarvest: (harvest: ListedHarvest) => void;
};

export function AddHarvestScreen({
  lang,
  isSpeaking,
  onChangeLang,
  onBack,
  onSpeak,
  onConfirmHarvest,
}: AddHarvestScreenProps) {
  const [draftIndex, setDraftIndex] = useState(0);
  const [hasPhoto, setHasPhoto] = useState(false);

  const copy = FARMER_COPY[lang].addHarvest;
  const draft: HarvestDraft = SAMPLE_HARVEST_DRAFTS[draftIndex];

  const cropName = lang === 'bn' ? draft.cropBn : draft.crop;
  const quoteText = lang === 'bn' ? draft.quoteBn : draft.quote;
  const kgDisplay = formatFarmerNumber(draft.kg, lang);
  const priceDisplay = formatFarmerCurrency(draft.pricePerKg, lang);

  const handleCycleDraft = () => {
    const nextIdx = (draftIndex + 1) % SAMPLE_HARVEST_DRAFTS.length;
    setDraftIndex(nextIdx);
    const next = SAMPLE_HARVEST_DRAFTS[nextIdx];
    onSpeak(lang === 'bn' ? next.quoteBn : next.quote);
  };

  const handleTogglePhoto = () => {
    setHasPhoto(true);
    onSpeak(copy.photoAddedSpeech);
  };

  const handleConfirm = () => {
    onConfirmHarvest({
      ...draft,
      hasPhoto,
      listedAt: new Date().toISOString(),
    });
  };

  return (
    <View style={styles.screen}>
      <ScreenHeader
        title={copy.title}
        subtitle={copy.subtitle}
        lang={lang}
        isSpeaking={isSpeaking}
        onChangeLang={onChangeLang}
        onBack={onBack}
        onSpeakPress={() => onSpeak(`${copy.youSaid}: ${quoteText}`)}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Soft Sage Voice Transcript Card */}
        <TouchableOpacity
          activeOpacity={0.84}
          style={styles.transcriptCard}
          onPress={() => onSpeak(quoteText)}
        >
          <View style={styles.speakerBadge}>
            <Volume2 color={COLORS.primaryDark} size={20} strokeWidth={2.2} />
          </View>
          <View style={styles.transcriptCol}>
            <Text style={styles.youSaidLabel}>{copy.youSaid}</Text>
            <Text style={styles.quoteText}>{quoteText}</Text>
          </View>
        </TouchableOpacity>

        {/* White Crop Preview & Photo Card */}
        <View style={styles.previewCard}>
          <View style={styles.previewTop}>
            <View style={styles.imageFrame}>
              <Image
                source={PRODUCT_IMAGES[draft.productId]}
                style={styles.cropImage}
                resizeMode="cover"
              />
            </View>

            <TouchableOpacity
              activeOpacity={0.82}
              style={[styles.photoBtn, hasPhoto && styles.photoBtnDone]}
              onPress={handleTogglePhoto}
            >
              {hasPhoto ? (
                <Check color={COLORS.primaryDark} size={18} strokeWidth={2.4} />
              ) : (
                <Camera color={COLORS.primaryDark} size={18} strokeWidth={2.2} />
              )}
              <Text style={styles.photoBtnText}>
                {hasPhoto ? copy.photoAdded : copy.addPhoto}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />

          <View style={styles.detailsRow}>
            <View style={styles.detailCol}>
              <Text style={styles.detailPrimary}>{cropName}</Text>
              <Text style={styles.detailSub}>{copy.harvestedToday}</Text>
            </View>

            <View style={[styles.detailCol, styles.detailColRight]}>
              <Text style={styles.detailPrimary}>
                {kgDisplay} {copy.kgUnit}
              </Text>
              <Text style={styles.detailSub}>{copy.rateLabel(priceDisplay)}</Text>
            </View>
          </View>
        </View>

        {/* Retry Voice Button */}
        <TouchableOpacity
          activeOpacity={0.82}
          style={styles.retryBtn}
          onPress={handleCycleDraft}
        >
          <Pencil color={COLORS.text} size={17} strokeWidth={2.2} />
          <Text style={styles.retryBtnText}>{copy.retryVoice}</Text>
        </TouchableOpacity>

        {/* Confirm & List Primary Button */}
        <TouchableOpacity
          activeOpacity={0.86}
          style={styles.confirmBtn}
          onPress={handleConfirm}
        >
          <Check color={COLORS.white} size={20} strokeWidth={2.5} />
          <Text style={styles.confirmBtnText}>{copy.confirmBtn}</Text>
        </TouchableOpacity>

        <Text style={styles.warningNote}>{copy.warningNote}</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: {
    paddingHorizontal: 18,
    paddingBottom: 24,
    gap: 14,
  },
  transcriptCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.primarySoft,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
  },
  speakerBadge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  transcriptCol: {
    flex: 1,
    gap: 2,
  },
  youSaidLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  quoteText: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.text,
  },
  previewCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: 18,
    gap: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...cardShadow,
  },
  previewTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  imageFrame: {
    flex: 1,
    height: 112,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: COLORS.surfaceWarm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cropImage: {
    width: '100%',
    height: '100%',
  },
  photoBtn: {
    backgroundColor: COLORS.primarySoft,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
    minWidth: 96,
  },
  photoBtnDone: {
    backgroundColor: '#D6EAD2',
    borderColor: COLORS.primary,
  },
  photoBtnText: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.primaryDark,
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  detailCol: {
    flex: 1,
    gap: 3,
  },
  detailColRight: {
    alignItems: 'flex-end',
  },
  detailPrimary: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.text,
  },
  detailSub: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textMuted,
  },
  retryBtn: {
    backgroundColor: COLORS.surface,
    height: 50,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    ...cardShadow,
  },
  retryBtnText: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.text,
  },
  confirmBtn: {
    backgroundColor: COLORS.primaryDark,
    height: 54,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  confirmBtnText: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.white,
  },
  warningNote: {
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
});
