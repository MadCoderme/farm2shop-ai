import { Platform, ViewStyle } from 'react-native';

export const COLORS = {
  bg: '#F6F7F2',
  surface: '#FFFFFF',
  surfaceMuted: '#EDF2EB',
  surfaceWarm: '#FBFBF2',
  border: '#DCE5D9',
  borderStrong: '#C4D2C0',

  primary: '#1D4C35',
  primaryMid: '#296346',
  primaryBright: '#3B7A57',
  primaryDark: '#1D4C35',
  primarySoft: '#E6EFE4',
  primaryTint: '#EEF5EC',
  primaryBorder: '#C7DAC3',

  peachBg: '#FCECE5',
  peachBorder: '#F5CFC0',
  peachText: '#B43C18',

  blue: '#1D4ED8',
  blueSoft: '#EFF6FF',
  blueBorder: '#BFDBFE',

  amber: '#B45309',
  amberSoft: '#FEF3C7',
  amberBorder: '#FDE68A',

  indigo: '#253F19',
  indigoSoft: '#F5F5DC',
  indigoBorder: '#DFDFBD',

  danger: '#DC2626',
  dangerSoft: '#FEF2F2',
  dangerBorder: '#FECACA',

  text: '#1A2B12',
  textSecondary: '#3B4F30',
  textMuted: '#5D7052',
  white: '#FFFFFF',
} as const;

export const BUYER_COLORS = {
  bg: '#F5F6FA',
  surface: '#FFFFFF',
  surfaceMuted: '#EAEEF7',
  surfaceTint: '#DFE9FB',
  border: '#D4DEEE',
  borderStrong: '#B8C8E0',

  navy: '#08233F',
  navyMid: '#10345C',
  navySoft: '#DFE9FB',

  goldCard: '#DFE9FB',
  goldBadge: '#FFFFFF',
  goldText: '#08233F',

  peachBg: '#FCECE5',
  peachBorder: '#F5CFC0',
  peachText: '#B43C18',

  accentBlue: '#08233F',
  success: '#08233F',
  successSoft: '#DFE9FB',
  warning: '#B45309',
  warningSoft: '#DFE9FB',
  danger: '#C2410C',
  dangerSoft: '#FCECE5',

  text: '#08233F',
  textSecondary: '#364A63',
  textMuted: '#63758D',
  white: '#FFFFFF',
} as const;

export const RIDER_COLORS = {
  bg: '#F4F7F7',
  surface: '#FFFFFF',
  surfaceMuted: '#E9F0F0',
  surfaceTint: '#E0ECEB',
  border: '#D2E0DF',
  borderStrong: '#B6CAC8',

  teal: '#133C3B',
  tealMid: '#1F5654',
  tealSoft: '#E0ECEB',

  amberBg: '#FEF3C7',
  amberText: '#92400E',

  text: '#102423',
  textSecondary: '#3B5453',
  textMuted: '#647C7B',
  white: '#FFFFFF',
} as const;

export const cardShadow: ViewStyle = Platform.select({
  ios: {
    shadowColor: '#253F19',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
  },
  android: {
    elevation: 2,
  },
  default: {
    shadowColor: '#253F19',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
  },
});

export const buyerCardShadow: ViewStyle = Platform.select({
  ios: {
    shadowColor: '#08233F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
  },
  android: {
    elevation: 2,
  },
  default: {
    shadowColor: '#08233F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
  },
});

export const heroShadow: ViewStyle = Platform.select({
  ios: {
    shadowColor: '#253F19',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.22,
    shadowRadius: 20,
  },
  android: {
    elevation: 6,
  },
  default: {
    shadowColor: '#253F19',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.22,
    shadowRadius: 20,
  },
});
