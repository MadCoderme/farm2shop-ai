import { Platform, ViewStyle } from 'react-native';

export const COLORS = {
  bg: '#FAF9F0',
  surface: '#FFFFFF',
  surfaceMuted: '#EFEFD3',
  surfaceWarm: '#FBFBF2',
  border: '#E2E2C5',
  borderStrong: '#CBCBA8',

  primary: '#253F19',
  primaryMid: '#365C24',
  primaryBright: '#4B7B32',
  primaryDark: '#253F19',
  primarySoft: '#F5F5DC',
  primaryTint: '#F9F9EC',
  primaryBorder: '#DFDFBD',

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
