export const sizes = {
  minTouchTarget: 48,
} as const;

export type SizeToken = keyof typeof sizes;
