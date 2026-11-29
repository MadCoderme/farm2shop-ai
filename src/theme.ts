import { Platform, ViewStyle } from 'react-native';

export const COLORS = {
  bg: '#F5F7F4',
  surface: '#FFFFFF',
  surfaceMuted: '#EDF2EB',
  surfaceWarm: '#F8FAF7',
  border: '#E1E8DE',
  borderStrong: '#CBD5C6',

  primary: '#166534',
  primaryMid: '#15803D',
  primaryDark: '#0F3D22',
  primarySoft: '#DCFCE7',
  primaryTint: '#ECFDF3',

  blue: '#1D4ED8',
  blueSoft: '#EFF6FF',
  blueBorder: '#BFDBFE',

  amber: '#B45309',
  amberSoft: '#FEF3C7',
  amberBorder: '#FDE68A',

  indigo: '#4338CA',
  indigoSoft: '#EEF2FF',
  indigoBorder: '#C7D2FE',

  danger: '#DC2626',
  dangerSoft: '#FEF2F2',
  dangerBorder: '#FECACA',

  text: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#64748B',
  white: '#FFFFFF',
} as const;

export const cardShadow: ViewStyle = Platform.select({
  ios: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
  },
  android: {
    elevation: 2,
  },
  default: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
  },
});

export const heroShadow: ViewStyle = Platform.select({
  ios: {
    shadowColor: '#0F3D22',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
  },
  android: {
    elevation: 6,
  },
  default: {
    shadowColor: '#0F3D22',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
  },
});
