/**
 * Radios de esquina (px lógicos).
 *
 * Fuente de verdad: variables `Radius/*` de la colección «VecindApp / Dimension» de Figma.
 * La escala documentada en «00 — Foundations» es 8, 12, 16, 24 y Pill; 14 es una variable de la
 * misma colección que usan los componentes.
 */
export const radius = {
  8: 8,
  12: 12,
  14: 14,
  16: 16,
  24: 24,
  /** Radius/Pill: forma de cápsula. */
  pill: 999,
} as const;

export type RadiusToken = keyof typeof radius;
