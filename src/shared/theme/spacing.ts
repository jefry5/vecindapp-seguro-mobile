/**
 * Escala de espaciado (px lógicos).
 *
 * Fuente de verdad: variables `Space/*` de la colección «VecindApp / Dimension» de Figma.
 * La clave es el nombre de la variable (`Space/16` → `spacing[16]`). La escala base documentada
 * en «00 — Foundations» es 4–64; 2, 6, 7, 10, 14, 18 y 28 son variables de la misma colección
 * que usan los componentes.
 */
export const spacing = {
  2: 2,
  4: 4,
  6: 6,
  7: 7,
  8: 8,
  10: 10,
  12: 12,
  14: 14,
  16: 16,
  18: 18,
  20: 20,
  24: 24,
  28: 28,
  32: 32,
  40: 40,
  48: 48,
  64: 64,
} as const;

export type SpacingToken = keyof typeof spacing;
