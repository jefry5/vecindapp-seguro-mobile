import type { TextStyle } from 'react-native';

/**
 * Tipografía de VecindApp Seguro.
 *
 * Fuente de verdad: estilos de texto locales de Figma documentados en «00 — Foundations»
 * (sección Typography). Familia única: Inter. Los valores están en px lógicos (dp/pt) y el
 * interlineado es absoluto, tal como se define en Figma; el escalado de texto del sistema
 * no se bloquea.
 *
 * Nota: la carga de la fuente Inter (expo-font) queda fuera de este alcance; hasta que se
 * registre, React Native usará la fuente del sistema.
 */
export const fontFamily = {
  inter: 'Inter',
} as const;

/** Pesos de Inter usados en Figma (Regular, Medium, Semi Bold, Bold). */
export const fontWeight = {
  regular: '400',
  medium: '500',
  semiBold: '600',
  bold: '700',
} as const satisfies Record<string, NonNullable<TextStyle['fontWeight']>>;

type TypographyToken = Required<
  Pick<TextStyle, 'fontFamily' | 'fontWeight' | 'fontSize' | 'lineHeight' | 'letterSpacing'>
>;

/** Escala tipográfica. Cada clave corresponde a un estilo de texto de Figma (`Heading/24` → `heading24`). */
export const typography = {
  /** Display/32 · Inter Bold 32/40 */
  display32: {
    fontFamily: fontFamily.inter,
    fontWeight: fontWeight.bold,
    fontSize: 32,
    lineHeight: 40,
    letterSpacing: 0,
  },
  /** Heading/24 · Inter Bold 24/32 */
  heading24: {
    fontFamily: fontFamily.inter,
    fontWeight: fontWeight.bold,
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: 0,
  },
  /** Heading/20 · Inter Semi Bold 20/28 */
  heading20: {
    fontFamily: fontFamily.inter,
    fontWeight: fontWeight.semiBold,
    fontSize: 20,
    lineHeight: 28,
    letterSpacing: 0,
  },
  /** Body/16 · Inter Regular 16/24 */
  body16: {
    fontFamily: fontFamily.inter,
    fontWeight: fontWeight.regular,
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0,
  },
  /** Body/14 · Inter Regular 14/20 */
  body14: {
    fontFamily: fontFamily.inter,
    fontWeight: fontWeight.regular,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
  },
  /** Label/14 · Inter Semi Bold 14/20 */
  label14: {
    fontFamily: fontFamily.inter,
    fontWeight: fontWeight.semiBold,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
  },
  /** Caption/12 · Inter Medium 12/16 */
  caption12: {
    fontFamily: fontFamily.inter,
    fontWeight: fontWeight.medium,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0,
  },
} as const satisfies Record<string, TypographyToken>;

export type TypographyVariant = keyof typeof typography;
