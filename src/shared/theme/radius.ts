// Escala contenida, alineada con el panel web: esquinas suaves sin llegar a «burbuja».
// Acompáñalas de `borderCurve: 'continuous'` (curva continua de iOS; Android la ignora).
export const radius = {
  xs: 4,
  sm: 6,
  md: 8,
  lg: 10,
  xl: 12,
  xxl: 16,
  pill: 999,
} as const;

export type RadiusToken = keyof typeof radius;
