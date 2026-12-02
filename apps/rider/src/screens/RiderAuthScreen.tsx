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
import { ArrowRight, CheckCircle2, Phone, ShieldCheck, Truck, User } from 'lucide-react-native';
import {
  buyerCardShadow,
  Language,
  RIDER_COLORS,
  RIDER_TRANSLATIONS,
} from '@krishi/shared';

type RiderAuthScreenProps = {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onAuthenticated: () => void;
};

const RIDER_AUTH_COPY = {
  bn: {
    badge: 'চালক সাইন-ইন ও যাচাই',
    title: 'ডেলিভারি শুরু করুন',
    subtitle: 'আপনার পিকআপ ভ্যান ও মোবাইল নম্বর দিয়ে চালক অ্যাকাউন্টে প্রবেশ করুন।',
    nameLabel: 'চালকের নাম',
    namePlaceholder: 'যেমন: রাশেদ মিয়া',
    phoneLabel: 'মোবাইল নম্বর',
    phonePlaceholder: '018XXXXXXXX',
    vehicleLabel: 'গাড়ি ও নম্বর প্লেট',
    vehiclePlaceholder: 'যেমন: পিকআপ ভ্যান • বগুড়া ট-১২৩৪',
    sendOtp: 'ওটিপি কোড পাঠান',
    demoBypass: 'ডেমো চালক হিসেবে দেখুন',
    otpTitle: 'নম্বর যাচাই করুন',
    otpSub: (phone: string) => `${phone} নম্বরে পাঠানো ৪ সংখ্যার কোড দিন`,
    otpLabel: '৪ সংখ্যার ওটিপি কোড',
    otpHint: 'ডেমো কোড: ১২৩৪',
    fillDemo: 'ডেমো কোড দিন',
    verifyBtn: 'যাচাই করে ট্রিপ দেখুন',
    editBtn: 'তথ্য পরিবর্তন করুন',
    errorPhone: 'সঠিক মোবাইল নম্বর দিন (কমপক্ষে ১১ ডিজিট)',
    errorOtp: '৪ সংখ্যার কোড দিন',
  },
  en: {
    badge: 'Rider Sign In & Verification',
    title: 'Start your deliveries',
    subtitle: 'Sign in with your mobile number and vehicle details to view assigned trips.',
    nameLabel: 'Rider Name',
    namePlaceholder: 'e.g. Rashed Mia',
    phoneLabel: 'Mobile Number',
    phonePlaceholder: '018XXXXXXXX',
    vehicleLabel: 'Vehicle & Plate No.',
    vehiclePlaceholder: 'e.g. Pickup Van • Bogura T-1234',
    sendOtp: 'Send Verification Code',
    demoBypass: 'Continue with demo rider',
    otpTitle: 'Verify your number',
    otpSub: (phone: string) => `Enter the 4-digit code sent to ${phone}`,
    otpLabel: '4-digit OTP Code',
    otpHint: 'Demo code: 1234',
    fillDemo: 'Use demo code',
    verifyBtn: 'Verify & View Trips',
    editBtn: 'Edit details',
    errorPhone: 'Please enter a valid 11-digit mobile number',
    errorOtp: 'Please enter a 4-digit code',
  },
} as const;

export function RiderAuthScreen({
  lang,
  onChangeLang,
  onAuthenticated,
}: RiderAuthScreenProps) {
  const t = RIDER_TRANSLATIONS[lang];
  const copy = RIDER_AUTH_COPY[lang];

  const [step, setStep] = useState<'details' | 'otp'>('details');
  const [riderName, setRiderName] = useState(
    lang === 'bn' ? 'রাশেদ মিয়া' : 'Rashed Mia'
  );
  const [phone, setPhone] = useState('01812345678');
  const [vehicle, setVehicle] = useState(
    lang === 'bn' ? 'পিকআপ ভ্যান • বগুড়া ট-১২৩৪' : 'Pickup Van • Bogura T-1234'
  );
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
      <View style={styles.header}>
        <Text style={styles.brandTitle}>{t.brand}</Text>

        <View style={styles.langWrap}>
          <TouchableOpacity
            activeOpacity={0.8}
            style={[styles.langBtn, lang === 'bn' && styles.langBtnActive]}
            onPress={() => onChangeLang('bn')}
          >
            <Text style={[styles.langText, lang === 'bn' && styles.langTextActive]}>
              বাংলা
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
            <Truck color={RIDER_COLORS.teal} size={14} strokeWidth={2.2} />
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
              <Text style={styles.label}>{copy.nameLabel}</Text>
              <View style={styles.inputRow}>
                <User color={RIDER_COLORS.textMuted} size={18} strokeWidth={2} />
                <TextInput
                  style={styles.input}
                  value={riderName}
                  onChangeText={setRiderName}
                  placeholder={copy.namePlaceholder}
                  placeholderTextColor={RIDER_COLORS.textMuted}
                />
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>{copy.phoneLabel}</Text>
              <View style={styles.inputRow}>
                <Phone color={RIDER_COLORS.textMuted} size={18} strokeWidth={2} />
                <Text style={styles.prefix}>+880</Text>
                <TextInput
                  style={styles.input}
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                  placeholder={copy.phonePlaceholder}
                  placeholderTextColor={RIDER_COLORS.textMuted}
                  maxLength={14}
                />
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>{copy.vehicleLabel}</Text>
              <View style={styles.inputRow}>
                <Truck color={RIDER_COLORS.textMuted} size={18} strokeWidth={2} />
                <TextInput
                  style={styles.input}
                  value={vehicle}
                  onChangeText={setVehicle}
                  placeholder={copy.vehiclePlaceholder}
                  placeholderTextColor={RIDER_COLORS.textMuted}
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
              <ArrowRight color={RIDER_COLORS.white} size={18} strokeWidth={2.4} />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.formCard}>
            <View style={styles.otpInfoBanner}>
              <ShieldCheck color={RIDER_COLORS.teal} size={20} strokeWidth={2.2} />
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
                placeholderTextColor={RIDER_COLORS.textMuted}
              />
            </View>

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <TouchableOpacity
              activeOpacity={0.86}
              style={styles.primaryBtn}
              onPress={handleVerify}
            >
              <CheckCircle2 color={RIDER_COLORS.white} size={18} strokeWidth={2.4} />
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
    backgroundColor: RIDER_COLORS.bg,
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
    fontSize: 21,
    fontWeight: '800',
    color: RIDER_COLORS.teal,
    letterSpacing: -0.3,
  },
  langWrap: {
    flexDirection: 'row',
    backgroundColor: RIDER_COLORS.surfaceMuted,
    borderRadius: 20,
    padding: 3,
    borderWidth: 1,
    borderColor: RIDER_COLORS.border,
  },
  langBtn: {
    paddingHorizontal: 10,
    height: 30,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  langBtnActive: {
    backgroundColor: RIDER_COLORS.teal,
  },
  langText: {
    fontSize: 12,
    fontWeight: '800',
    color: RIDER_COLORS.textSecondary,
  },
  langTextActive: {
    color: RIDER_COLORS.white,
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
    backgroundColor: RIDER_COLORS.surfaceTint,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 4,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: RIDER_COLORS.teal,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: RIDER_COLORS.teal,
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 13.5,
    fontWeight: '500',
    color: RIDER_COLORS.textMuted,
    lineHeight: 20,
  },
  formCard: {
    backgroundColor: RIDER_COLORS.surface,
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: RIDER_COLORS.border,
    gap: 14,
    ...buyerCardShadow,
  },
  fieldGroup: {
    gap: 6,
  },
  label: {
    fontSize: 12.5,
    fontWeight: '700',
    color: RIDER_COLORS.textSecondary,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: RIDER_COLORS.bg,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: RIDER_COLORS.border,
    paddingHorizontal: 12,
    height: 48,
  },
  prefix: {
    fontSize: 14,
    fontWeight: '700',
    color: RIDER_COLORS.teal,
    paddingRight: 4,
    borderRightWidth: 1,
    borderRightColor: RIDER_COLORS.borderStrong,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: RIDER_COLORS.text,
  },
  otpInfoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: RIDER_COLORS.surfaceTint,
    borderRadius: 14,
    padding: 12,
  },
  otpInfoText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: RIDER_COLORS.teal,
  },
  fillDemoBtn: {
    backgroundColor: RIDER_COLORS.white,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  fillDemoText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: RIDER_COLORS.teal,
  },
  otpInput: {
    backgroundColor: RIDER_COLORS.bg,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: RIDER_COLORS.borderStrong,
    height: 58,
    textAlign: 'center',
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 12,
    color: RIDER_COLORS.teal,
  },
  errorText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#B43C18',
  },
  primaryBtn: {
    backgroundColor: RIDER_COLORS.teal,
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
    color: RIDER_COLORS.white,
  },
  secondaryBtn: {
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: RIDER_COLORS.surfaceMuted,
  },
  secondaryBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: RIDER_COLORS.teal,
  },
  skipWrap: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  skipText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: RIDER_COLORS.textSecondary,
    textDecorationLine: 'underline',
  },
});
