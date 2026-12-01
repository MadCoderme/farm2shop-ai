import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ArrowLeft, Volume2, VolumeX } from 'lucide-react-native';
import { COLORS, Language, LanguageToggle, TRANSLATIONS } from '@krishi/shared';

type ScreenHeaderProps = {
  title: string;
  subtitle?: string;
  lang: Language;
  isSpeaking: boolean;
  onChangeLang: (lang: Language) => void;
  onBack: () => void;
  onSpeakPress: () => void;
};

export function ScreenHeader({
  title,
  subtitle,
  lang,
  isSpeaking,
  onChangeLang,
  onBack,
  onSpeakPress,
}: ScreenHeaderProps) {
  const t = TRANSLATIONS[lang];

  return (
    <View style={styles.header}>
      <TouchableOpacity
        accessibilityLabel={t.goBackA11y}
        activeOpacity={0.75}
        style={styles.backBtn}
        onPress={onBack}
      >
        <ArrowLeft color={COLORS.text} size={20} strokeWidth={2.2} />
      </TouchableOpacity>

      <View style={styles.titleCol}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>

      <View style={styles.actionsRow}>
        <LanguageToggle lang={lang} onChangeLang={onChangeLang} />

        <TouchableOpacity
          accessibilityLabel={isSpeaking ? t.stopAudioA11y : t.readScreenA11y}
          activeOpacity={0.8}
          style={[styles.listenBtn, isSpeaking && styles.listenBtnActive]}
          onPress={onSpeakPress}
        >
          {isSpeaking ? (
            <VolumeX color={COLORS.white} size={17} strokeWidth={2.2} />
          ) : (
            <Volume2 color={COLORS.primary} size={17} strokeWidth={2.2} />
          )}
        </TouchableOpacity>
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
    paddingBottom: 12,
    gap: 10,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleCol: {
    flex: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textMuted,
    marginTop: 1,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  listenBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listenBtnActive: {
    backgroundColor: COLORS.primaryDark,
    borderColor: COLORS.primaryDark,
  },
});
