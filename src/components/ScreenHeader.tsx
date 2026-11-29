import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ArrowLeft, Volume2, VolumeX } from 'lucide-react-native';
import { COLORS } from '../theme';

type ScreenHeaderProps = {
  title: string;
  subtitle?: string;
  isSpeaking: boolean;
  onBack: () => void;
  onSpeakPress: () => void;
};

export function ScreenHeader({
  title,
  subtitle,
  isSpeaking,
  onBack,
  onSpeakPress,
}: ScreenHeaderProps) {
  return (
    <View style={styles.header}>
      <TouchableOpacity
        accessibilityLabel="Go back to Home"
        activeOpacity={0.75}
        style={styles.backBtn}
        onPress={onBack}
      >
        <ArrowLeft color={COLORS.text} size={22} strokeWidth={2.2} />
      </TouchableOpacity>

      <View style={styles.titleWrap}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>

      <TouchableOpacity
        accessibilityLabel={isSpeaking ? 'Stop audio' : 'Read screen aloud'}
        activeOpacity={0.8}
        style={[styles.listenBtn, isSpeaking && styles.listenBtnActive]}
        onPress={onSpeakPress}
      >
        {isSpeaking ? (
          <VolumeX color={COLORS.white} size={18} strokeWidth={2.2} />
        ) : (
          <Volume2 color={COLORS.primary} size={18} strokeWidth={2.2} />
        )}
        <Text style={[styles.listenText, isSpeaking && styles.listenTextActive]}>
          {isSpeaking ? 'Stop' : 'Listen'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 14,
    gap: 12,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleWrap: {
    flex: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.textMuted,
    marginTop: 1,
  },
  listenBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1,
    borderColor: '#BBF7D0',
  },
  listenBtnActive: {
    backgroundColor: COLORS.primaryDark,
    borderColor: COLORS.primaryDark,
  },
  listenText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
  },
  listenTextActive: {
    color: COLORS.white,
  },
});
