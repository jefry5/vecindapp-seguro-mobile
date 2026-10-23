import { Platform, type TextStyle } from 'react-native';

// Figma usa Inter; al no estar incluida en la app se usa la fuente del sistema (SF Pro / Roboto).
export const fontFamily = {
  base: Platform.select({ ios: 'System', android: 'sans-serif', default: 'System' }),
} as const;

export const fontWeight = {
  regular: '400',
  medium: '500',
  semiBold: '600',
  bold: '700',
} as const satisfies Record<string, NonNullable<TextStyle['fontWeight']>>;

type TypographyToken = Required<
  Pick<TextStyle, 'fontFamily' | 'fontWeight' | 'fontSize' | 'letterSpacing'>
> &
  Pick<TextStyle, 'lineHeight'>;

export const typography = {
  display32: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.bold,
    fontSize: 32,
    lineHeight: 40,
    letterSpacing: 0,
  },
  heading24: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.bold,
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: 0,
  },
  heading20: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.semiBold,
    fontSize: 20,
    lineHeight: 28,
    letterSpacing: 0,
  },
  body16: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.regular,
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0,
  },
  body14: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.regular,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
  },
  label14: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.semiBold,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
  },
  caption12: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.medium,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0,
  },
  // Estilos «Signal/*» de Figma usados por los componentes; sin lineHeight equivale a «Auto».
  signalLabel15: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.semiBold,
    fontSize: 15,
    lineHeight: 19,
    letterSpacing: 0,
  },
  signalBody15: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.regular,
    fontSize: 15,
    lineHeight: 22,
    letterSpacing: 0,
  },
  signalLabel14: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.semiBold,
    fontSize: 14,
    letterSpacing: 0,
  },
  signalLabel13: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.semiBold,
    fontSize: 13,
    lineHeight: 17,
    letterSpacing: 0,
  },
  signalLabel13Relaxed: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.semiBold,
    fontSize: 13,
    lineHeight: 13 * 1.45,
    letterSpacing: 0,
  },
  signalLabel12: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.semiBold,
    fontSize: 12,
    letterSpacing: 0,
  },
  signalBody11: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.regular,
    fontSize: 11,
    letterSpacing: 0,
  },
} as const satisfies Record<string, TypographyToken>;

export type TypographyVariant = keyof typeof typography;
