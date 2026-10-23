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
  Pick<TextStyle, 'fontFamily' | 'fontWeight' | 'fontSize' | 'lineHeight' | 'letterSpacing'>
>;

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
} as const satisfies Record<string, TypographyToken>;

export type TypographyVariant = keyof typeof typography;
