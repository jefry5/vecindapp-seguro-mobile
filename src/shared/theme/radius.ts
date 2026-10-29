export const radius = {
  8: 8,
  12: 12,
  14: 14,
  16: 16,
  24: 24,
  pill: 999,
} as const;

export type RadiusToken = keyof typeof radius;
