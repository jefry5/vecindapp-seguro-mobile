/**
 * Tamaños de referencia (px lógicos).
 *
 * Fuente de verdad: «Principios de implementación» de «00 — Foundations» en Figma
 * («Área táctil ≥ 48 px»).
 */
export const sizes = {
  /** Lado mínimo del área táctil de cualquier elemento interactivo. */
  minTouchTarget: 48,
} as const;

export type SizeToken = keyof typeof sizes;
