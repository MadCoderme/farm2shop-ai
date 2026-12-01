import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../theme';
import { Language } from '../types';

type LanguageToggleProps = {
  lang: Language;
  onChangeLang: (lang: Language) => void;
};

export function LanguageToggle({ lang, onChangeLang }: LanguageToggleProps) {
  return (
    <View style={styles.wrap} accessibilityRole="radiogroup" accessibilityLabel="Language">
      <TouchableOpacity
        accessibilityRole="radio"
        accessibilityState={{ selected: lang === 'bn' }}
        activeOpacity={0.8}
        style={[styles.btn, lang === 'bn' && styles.btnActive]}
        onPress={() => onChangeLang('bn')}
      >
        <Text style={[styles.label, lang === 'bn' && styles.labelActive]}>বাংলা</Text>
      </TouchableOpacity>

      <TouchableOpacity
        accessibilityRole="radio"
        accessibilityState={{ selected: lang === 'en' }}
        activeOpacity={0.8}
        style={[styles.btn, lang === 'en' && styles.btnActive]}
        onPress={() => onChangeLang('en')}
      >
        <Text style={[styles.label, lang === 'en' && styles.labelActive]}>EN</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: 20,
    padding: 3,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  btn: {
    paddingHorizontal: 10,
    height: 32,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnActive: {
    backgroundColor: COLORS.primaryDark,
  },
  label: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.textSecondary,
  },
  labelActive: {
    color: COLORS.white,
  },
});
