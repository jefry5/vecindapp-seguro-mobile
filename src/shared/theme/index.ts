/**
 * Foundations de diseño de VecindApp Seguro (punto de entrada único).
 *
 * Importa siempre desde aquí: `import { theme } from '@/shared/theme';`
 */
import { palette, signalColors } from './colors';
import { radius } from './radius';
import { shadows } from './shadows';
import { sizes } from './sizes';
import { spacing } from './spacing';
import { fontFamily, fontWeight, typography } from './typography';

export { palette, signalColors } from './colors';
export type { Palette, SignalColor } from './colors';
export { radius } from './radius';
export type { RadiusToken } from './radius';
export { shadows } from './shadows';
export type { ShadowToken } from './shadows';
export { sizes } from './sizes';
export type { SizeToken } from './sizes';
export { spacing } from './spacing';
export type { SpacingToken } from './spacing';
export { fontFamily, fontWeight, typography } from './typography';
export type { TypographyVariant } from './typography';

export const theme = {
  palette,
  signalColors,
  typography,
  fontFamily,
  fontWeight,
  spacing,
  radius,
  shadows,
  sizes,
} as const;

export type Theme = typeof theme;
