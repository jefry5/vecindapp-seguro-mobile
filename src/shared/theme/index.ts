import { overlayColors, palette, signalColors } from './colors';
import { radius } from './radius';
import { shadows } from './shadows';
import { sizes } from './sizes';
import { spacing } from './spacing';
import { easing, motion } from './motion';
import { fontFamily, typography } from './typography';

export { overlayColors, palette, signalColors } from './colors';
export type { Palette, SignalColor } from './colors';
export { radius } from './radius';
export type { RadiusToken } from './radius';
export { shadows } from './shadows';
export type { ShadowToken } from './shadows';
export { sizes } from './sizes';
export type { SizeToken } from './sizes';
export { spacing } from './spacing';
export type { SpacingToken } from './spacing';
export { fontFamily, typography } from './typography';
export type { FontWeightName, TypographyVariant } from './typography';
export { easing, motion } from './motion';

export const theme = {
  palette,
  signalColors,
  overlayColors,
  typography,
  fontFamily,
  spacing,
  radius,
  shadows,
  sizes,
  motion,
  easing,
} as const;

export type Theme = typeof theme;
