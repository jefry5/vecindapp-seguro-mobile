import type { ViewStyle } from 'react-native';

/**
 * Elevaciones.
 *
 * Fuente de verdad: estilo de efecto «Elevation/01» de Figma
 * (drop shadow, x 0, y 4, blur 12, spread 0, color #0F172A al 8 %).
 * Se expresa con `boxShadow`, que React Native aplica igual en Android e iOS.
 */
export const shadows = {
  elevation01: {
    boxShadow: '0px 4px 12px 0px rgba(15, 23, 42, 0.08)',
  },
} as const satisfies Record<string, ViewStyle>;

export type ShadowToken = keyof typeof shadows;
