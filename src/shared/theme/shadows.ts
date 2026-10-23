import type { ViewStyle } from 'react-native';

export const shadows = {
  elevation01: {
    boxShadow: '0px 4px 12px 0px rgba(15, 23, 42, 0.08)',
  },
} as const satisfies Record<string, ViewStyle>;

export type ShadowToken = keyof typeof shadows;
