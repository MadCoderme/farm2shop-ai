import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { ArrowRight, CheckCircle2, MapPin, Phone, ShieldCheck, Store, User } from 'lucide-react-native';
import {
  BUYER_COLORS,
  BUYER_TRANSLATIONS,
  buyerCardShadow,
  Language,
} from '@krishi/shared';

type BuyerAuthScreenProps = {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onAuthenticated: () => void;
};

const AUTH_COPY = {
  bn: {
    badge: 'দোকান সাইন-ইন ও নিবন্ধন',
    title: 'আপনার দোকান চালু করুন',
    subtitle: 'সরাসরি কৃষকের কাছ থেকে পাইকারি দামে পণ্য কিনতে সাইন ইন করুন।',
    shopLabel: 'দোকানের নাম',
    shopPlaceholder: 'যেমন: সবুজ বাজার স্টোর',
    ownerLabel: 'আপনার নাম',
    ownerPlaceholder: 'যেমন: আরিফ হোসেন',
    phoneLabel: 'মোবাইল নম্বর',
    phonePlaceholder: '017XXXXXXXX',
    areaLabel: 'বাজার / এলাকা',
    areaPlaceholder: 'যেমন: বগুড়া সদর',
    sendOtp: 'ভেরিফিকেশন কোড পাঠান',
    demoBypass: 'ডেমো দোকান দিয়ে দেখুন',
    otpTitle: 'মোবাইল যাচাই করুন',
    otpSub: (phone: string) => `${phone} নম্বরে পাঠানো ৪ সংখ্যার কোড দিন`,
    otpLabel: '৪ সংখ্যার ওটিপি কোড',
    otpHint: 'ডেমো কোড: ১২৩৪',
    fillDemo: 'ডেমো কোড দিন',
    verifyBtn: 'যাচাই করে প্রবেশ করুন',
    editBtn: 'নম্বর পরিবর্তন করুন',
    errorPhone: 'সঠিক মোবাইল নম্বর দিন (কমপক্ষে ১১ ডিজিট)',
    errorOtp: '৪ সংখ্যার কোড দিন',
  },
  en: {
    badge: 'Store Sign In & Onboarding',
    title: 'Set up your store',
    subtitle: 'Sign in to source fresh produce directly from farmers at wholesale rates.',
    shopLabel: 'Shop Name',
    shopPlaceholder: 'e.g. Sabuj Bazar Store',
    ownerLabel: 'Owner Name',
    ownerPlaceholder: 'e.g. Arif Hossain',
    phoneLabel: 'Mobile Number',
    phonePlaceholder: '017XXXXXXXX',
    areaLabel: 'Market / Area',
    areaPlaceholder: 'e.g. Bogura Sadar',
    sendOtp: 'Send Verification Code',
    demoBypass: 'Continue with demo store',
    otpTitle: 'Verify your number',
    otpSub: (phone: string) => `Enter the 4-digit code sent to ${phone}`,
    otpLabel: '4-digit OTP Code',
    otpHint: 'Demo code: 1234',
    fillDemo: 'Use demo code',
    verifyBtn: 'Verify & Enter Store',
    editBtn: 'Edit details',
    errorPhone: 'Please enter a valid 11-digit mobile number',
    errorOtp: 'Please enter a 4-digit code',
  },
} as const;

export function BuyerAuthScreen({
  lang,
  onChangeLang,
  onAuthenticated,
}: BuyerAuthScreenProps) {
  const b = BUYER_TRANSLATIONS[lang];
  const copy = AUTH_COPY[lang];

  const [step, setStep] = useState<'details' | 'otp'>('details');
  const [shopName, setShopName] = useState(
    lang === 'bn' ? 'সবুজ বাজার স্টোর' : 'Sabuj Bazar Store'
  );
  const [ownerName, setOwnerName] = useState(
    lang === 'bn' ? 'আরিফ হোসেন' : 'Arif Hossain'
  );
  const [phone, setPhone] = useState('01712345678');
  const [area, setArea] = useState(lang === 'bn' ? 'বগুড়া সদর' : 'Bogura Sadar');
  const [otp, setOtp] = useState('1234');
  const [error, setError] = useState<string | null>(null);

  const handleSendOtp = () => {
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError(copy.errorPhone);
      return;
    }
    setError(null);
    setStep('otp');
  };

  const handleVerify = () => {
    const digits = otp.replace(/\D/g, '');
    if (digits.length < 4) {
      setError(copy.errorOtp);
      return;
    }
    setError(null);
    onAuthenticated();
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Header matching BuyerHeader */}
      <View style={styles.header}>
        <Text style={styles.brandTitle}>{b.brand}</Text>

        <View style={styles.langWrap}>
          <TouchableOpacity
            activeOpacity={0.8}
            style={[styles.langBtn, lang === 'bn' && styles.langBtnActive]}
            onPress={() => onChangeLang('bn')}
          >
            <Text style={[styles.langText, lang === 'bn' && styles.langTextActive]}>
              বাং
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.8}
            style={[styles.langBtn, lang === 'en' && styles.langBtnActive]}
            onPress={() => onChangeLang('en')}
          >
            <Text style={[styles.langText, lang === 'en' && styles.langTextActive]}>
              EN
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.hero}>
          <View style={styles.badge}>
            <Store color={BUYER_COLORS.navy} size={14} strokeWidth={2.2} />
            <Text style={styles.badgeText}>{copy.badge}</Text>
          </View>
          <Text style={styles.title}>
            {step === 'details' ? copy.title : copy.otpTitle}
          </Text>
          <Text style={styles.subtitle}>
            {step === 'details' ? copy.subtitle : copy.otpSub(`+880 ${phone}`)}
          </Text>
        </View>

        {step === 'details' ? (
          <View style={styles.formCard}>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>{copy.shopLabel}</Text>
              <View style={styles.inputRow}>
                <Store color={BUYER_COLORS.textMuted} size={18} strokeWidth={2} />
                <TextInput
                  style={styles.input}
                  value={shopName}
                  onChangeText={setShopName}
                  placeholder={copy.shopPlaceholder}
                  placeholderTextColor={BUYER_COLORS.textMuted}
                />
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>{copy.ownerLabel}</Text>
              <View style={styles.inputRow}>
                <User color={BUYER_COLORS.textMuted} size={18} strokeWidth={2} />
                <TextInput
                  style={styles.input}
                  value={ownerName}
                  onChangeText={setOwnerName}
                  placeholder={copy.ownerPlaceholder}
                  placeholderTextColor={BUYER_COLORS.textMuted}
                />
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>{copy.phoneLabel}</Text>
              <View style={styles.inputRow}>
                <Phone color={BUYER_COLORS.textMuted} size={18} strokeWidth={2} />
                <Text style={styles.prefix}>+880</Text>
                <TextInput
                  style={styles.input}
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                  placeholder={copy.phonePlaceholder}
                  placeholderTextColor={BUYER_COLORS.textMuted}
                  maxLength={14}
                />
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>{copy.areaLabel}</Text>
              <View style={styles.inputRow}>
                <MapPin color={BUYER_COLORS.textMuted} size={18} strokeWidth={2} />
                <TextInput
                  style={styles.input}
                  value={area}
                  onChangeText={setArea}
                  placeholder={copy.areaPlaceholder}
                  placeholderTextColor={BUYER_COLORS.textMuted}
                />
              </View>
            </View>

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <TouchableOpacity
              activeOpacity={0.86}
              style={styles.primaryBtn}
              onPress={handleSendOtp}
            >
              <Text style={styles.primaryBtnText}>{copy.sendOtp}</Text>
              <ArrowRight color={BUYER_COLORS.white} size={18} strokeWidth={2.4} />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.formCard}>
            <View style={styles.otpInfoBanner}>
              <ShieldCheck color={BUYER_COLORS.navy} size={20} strokeWidth={2.2} />
              <Text style={styles.otpInfoText}>{copy.otpHint}</Text>
              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.fillDemoBtn}
                onPress={() => setOtp('1234')}
              >
                <Text style={styles.fillDemoText}>{copy.fillDemo}</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>{copy.otpLabel}</Text>
              <TextInput
                style={styles.otpInput}
                value={otp}
                onChangeText={setOtp}
                keyboardType="number-pad"
                maxLength={4}
                placeholder="••••"
                placeholderTextColor={BUYER_COLORS.textMuted}
              />
            </View>

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <TouchableOpacity
              activeOpacity={0.86}
              style={styles.primaryBtn}
              onPress={handleVerify}
            >
              <CheckCircle2 color={BUYER_COLORS.white} size={18} strokeWidth={2.4} />
              <Text style={styles.primaryBtnText}>{copy.verifyBtn}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.75}
              style={styles.secondaryBtn}
              onPress={() => {
                setError(null);
                setStep('details');
              }}
            >
              <Text style={styles.secondaryBtnText}>{copy.editBtn}</Text>
            </TouchableOpacity>
          </View>
        )}

        <TouchableOpacity
          activeOpacity={0.75}
          style={styles.skipWrap}
          onPress={onAuthenticated}
        >
          <Text style={styles.skipText}>{copy.demoBypass}</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BUYER_COLORS.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 10,
  },
  brandTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: BUYER_COLORS.navy,
    letterSpacing: -0.3,
  },
  langWrap: {
    flexDirection: 'row',
    backgroundColor: BUYER_COLORS.surfaceMuted,
    borderRadius: 20,
    padding: 3,
    borderWidth: 1,
    borderColor: BUYER_COLORS.border,
  },
  langBtn: {
    paddingHorizontal: 10,
    height: 30,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  langBtnActive: {
    backgroundColor: BUYER_COLORS.navy,
  },
  langText: {
    fontSize: 12,
    fontWeight: '800',
    color: BUYER_COLORS.textSecondary,
  },
  langTextActive: {
    color: BUYER_COLORS.white,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 32,
    gap: 16,
  },
  hero: {
    gap: 6,
  },
  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: BUYER_COLORS.surfaceTint,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 4,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: BUYER_COLORS.navy,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: BUYER_COLORS.navy,
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 13.5,
    fontWeight: '500',
    color: BUYER_COLORS.textMuted,
    lineHeight: 20,
  },
  formCard: {
    backgroundColor: BUYER_COLORS.surface,
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: BUYER_COLORS.border,
    gap: 14,
    ...buyerCardShadow,
  },
  fieldGroup: {
    gap: 6,
  },
  label: {
    fontSize: 12.5,
    fontWeight: '700',
    color: BUYER_COLORS.textSecondary,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: BUYER_COLORS.bg,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BUYER_COLORS.border,
    paddingHorizontal: 12,
    height: 48,
  },
  prefix: {
    fontSize: 14,
    fontWeight: '700',
    color: BUYER_COLORS.navy,
    paddingRight: 4,
    borderRightWidth: 1,
    borderRightColor: BUYER_COLORS.borderStrong,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: BUYER_COLORS.text,
  },
  otpInfoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: BUYER_COLORS.surfaceTint,
    borderRadius: 14,
    padding: 12,
  },
  otpInfoText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: BUYER_COLORS.navy,
  },
  fillDemoBtn: {
    backgroundColor: BUYER_COLORS.white,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  fillDemoText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: BUYER_COLORS.navy,
  },
  otpInput: {
    backgroundColor: BUYER_COLORS.bg,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: BUYER_COLORS.borderStrong,
    height: 58,
    textAlign: 'center',
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 12,
    color: BUYER_COLORS.navy,
  },
  errorText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: BUYER_COLORS.danger,
  },
  primaryBtn: {
    backgroundColor: BUYER_COLORS.navy,
    borderRadius: 16,
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 4,
  },
  primaryBtnText: {
    fontSize: 15,
    fontWeight: '800',
    color: BUYER_COLORS.white,
  },
  secondaryBtn: {
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: BUYER_COLORS.surfaceMuted,
  },
  secondaryBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: BUYER_COLORS.navy,
  },
  skipWrap: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  skipText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: BUYER_COLORS.textSecondary,
    textDecorationLine: 'underline',
  },
});
