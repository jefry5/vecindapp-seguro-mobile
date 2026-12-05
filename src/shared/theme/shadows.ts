import type { ViewStyle } from 'react-native';

// Sombras CSS (`boxShadow`) en tonos de neutral-900. Tres niveles bastan: tarjeta en reposo,
// elemento elevado (toasts, barra fija) y superposición (hojas y diálogos).
export const shadows = {
  elevation01: {
    boxShadow: '0px 1px 2px 0px rgba(16, 24, 40, 0.05), 0px 1px 3px 0px rgba(16, 24, 40, 0.06)',
  },
  raised: {
    boxShadow: '0px 4px 12px -2px rgba(16, 24, 40, 0.10), 0px 2px 4px -2px rgba(16, 24, 40, 0.06)',
  },
  overlay: {
    boxShadow: '0px 12px 32px -4px rgba(16, 24, 40, 0.18), 0px 4px 8px -4px rgba(16, 24, 40, 0.08)',
  },
} as const satisfies Record<string, ViewStyle>;

export type ShadowToken = keyof typeof shadows;
