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
  // Estilos «Signal/*» de las pantallas de acceso.
  signalHeading29: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.bold,
    fontSize: 29,
    lineHeight: 29 * 1.18,
    letterSpacing: 0,
  },
  signalLabel16: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.semiBold,
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: 0,
  },
  signalBody16Relaxed: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.regular,
    fontSize: 16,
    lineHeight: 16 * 1.45,
    letterSpacing: 0,
  },
  signalBody15Relaxed: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.regular,
    fontSize: 15,
    lineHeight: 15 * 1.45,
    letterSpacing: 0,
  },
  signalLabel14Relaxed: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.semiBold,
    fontSize: 14,
    lineHeight: 14 * 1.45,
    letterSpacing: 0,
  },
  signalLabel14RelaxedMedium: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.medium,
    fontSize: 14,
    lineHeight: 14 * 1.45,
    letterSpacing: 0,
  },
  signalBody13: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.regular,
    fontSize: 13,
    lineHeight: 19,
    letterSpacing: 0,
  },
  signalLabel12Relaxed: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.semiBold,
    fontSize: 12,
    lineHeight: 12 * 1.45,
    letterSpacing: 0,
  },
  signalBody12Relaxed: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.regular,
    fontSize: 12,
    lineHeight: 12 * 1.45,
    letterSpacing: 0,
  },
  // Estilos «Signal/*» de la app del negocio.
  signalLabel13Comfortable: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.semiBold,
    fontSize: 13,
    lineHeight: 13 * 1.4,
    letterSpacing: 0,
  },
  signalLabel12Comfortable: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.semiBold,
    fontSize: 12,
    lineHeight: 12 * 1.4,
    letterSpacing: 0,
  },
  signalLabel11: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.semiBold,
    fontSize: 11,
    letterSpacing: 0,
  },
  signalHeading28: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.bold,
    fontSize: 28,
    lineHeight: 28 * 1.18,
    letterSpacing: 0,
  },
  signalLabel14Comfortable: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.semiBold,
    fontSize: 14,
    lineHeight: 14 * 1.4,
    letterSpacing: 0,
  },
  signalBody14Comfortable: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.regular,
    fontSize: 14,
    lineHeight: 14 * 1.4,
    letterSpacing: 0,
  },
  signalBody13Comfortable: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.regular,
    fontSize: 13,
    lineHeight: 13 * 1.4,
    letterSpacing: 0,
  },
  signalBody12Comfortable: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.regular,
    fontSize: 12,
    lineHeight: 12 * 1.4,
    letterSpacing: 0,
  },
  signalLabel11Comfortable: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.semiBold,
    fontSize: 11,
    lineHeight: 11 * 1.4,
    letterSpacing: 0,
  },
  signalBody11Comfortable: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.regular,
    fontSize: 11,
    lineHeight: 11 * 1.4,
    letterSpacing: 0,
  },
  // Pasos de la trazabilidad de una alerta: valor de Figma sin estilo de texto.
  timelineStep13: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.medium,
    fontSize: 13,
    lineHeight: 13 * 1.4,
    letterSpacing: 0,
  },
  // Cifras del resumen de Inicio: valor de Figma sin estilo de texto.
  metric21: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.bold,
    fontSize: 21,
    lineHeight: 21 * 1.4,
    letterSpacing: 0,
  },
  // Título de grupo «Sistema local» del menú Negocio: valor de Figma sin estilo de texto.
  groupTitle18: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.semiBold,
    fontSize: 18,
    lineHeight: 18 * 1.4,
    letterSpacing: 0,
  },
  // Marca «VecindApp Seguro» de la bienvenida: valor de Figma sin estilo de texto.
  brandWordmark18: {
    fontFamily: fontFamily.base,
    fontWeight: fontWeight.bold,
    fontSize: 18,
    lineHeight: 18 * 1.45,
    letterSpacing: 0,
  },
} as const satisfies Record<string, TypographyToken>;

export type TypographyVariant = keyof typeof typography;
