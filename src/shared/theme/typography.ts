import type { TextStyle } from 'react-native';

// Public Sans, la misma familia del panel web. Cada peso es un archivo propio cargado con
// expo-font en el layout raíz; por eso el peso se elige con `fontFamily` y no con `fontWeight`
// (Android sintetizaría negritas sobre el archivo regular).
export const fontFamily = {
  regular: 'PublicSans_400Regular',
  medium: 'PublicSans_500Medium',
  semiBold: 'PublicSans_600SemiBold',
  bold: 'PublicSans_700Bold',
} as const;

export type FontWeightName = keyof typeof fontFamily;

type TypographyToken = Required<Pick<TextStyle, 'fontFamily' | 'fontSize' | 'letterSpacing'>> &
  Pick<TextStyle, 'lineHeight' | 'fontVariant' | 'textTransform'>;

function text(
  weight: FontWeightName,
  fontSize: number,
  lineHeight?: number,
  letterSpacing = 0,
): TypographyToken {
  return {
    fontFamily: fontFamily[weight],
    fontSize,
    letterSpacing,
    ...(lineHeight === undefined ? {} : { lineHeight: Math.round(lineHeight) }),
  };
}

// Los títulos grandes se aprietan levemente: a ese tamaño el espaciado por defecto se ve suelto.
const TIGHT = -0.3;

export const typography = {
  display32: text('bold', 32, 40, -0.5),
  heading24: text('bold', 24, 32, TIGHT),
  heading20: text('semiBold', 20, 28, -0.2),
  body16: text('regular', 16, 24),
  body14: text('regular', 14, 20),
  label14: text('semiBold', 14, 20),
  caption12: text('medium', 12, 16),
  // Títulos de sección en mayúsculas, como los encabezados de panel de la web.
  overline12: { ...text('semiBold', 12, 16, 0.6), textTransform: 'uppercase' },

  signalLabel15: text('semiBold', 15, 20),
  signalBody15: text('regular', 15, 22),
  signalLabel14: text('semiBold', 14),
  signalLabel13: text('semiBold', 13, 18),
  signalLabel13Relaxed: text('semiBold', 13, 13 * 1.45),
  signalLabel12: text('semiBold', 12),

  signalHeading29: text('bold', 29, 29 * 1.18, -0.4),
  signalLabel16: text('semiBold', 16, 22),
  signalBody16Relaxed: text('regular', 16, 16 * 1.45),
  signalBody15Relaxed: text('regular', 15, 15 * 1.45),
  signalLabel14Relaxed: text('semiBold', 14, 14 * 1.45),
  signalLabel14RelaxedMedium: text('medium', 14, 14 * 1.45),
  signalBody13: text('regular', 13, 19),
  signalLabel12Relaxed: text('semiBold', 12, 12 * 1.45),
  signalBody12Relaxed: text('regular', 12, 12 * 1.45),

  signalLabel13Comfortable: text('semiBold', 13, 13 * 1.4),
  signalLabel12Comfortable: text('semiBold', 12, 12 * 1.4),
  signalHeading28: text('bold', 28, 28 * 1.18, -0.4),
  signalLabel14Comfortable: text('semiBold', 14, 14 * 1.4),
  signalBody14Comfortable: text('regular', 14, 14 * 1.4),
  signalBody13Comfortable: text('regular', 13, 13 * 1.4),
  signalBody12Comfortable: text('regular', 12, 12 * 1.4),

  timelineStep13: text('medium', 13, 13 * 1.4),
  // Indicadores destacados (Inicio): grandes y tabulares, como las cifras del Tablero web.
  metric28: { ...text('bold', 28, 34, -0.5), fontVariant: ['tabular-nums'] },
  groupTitle18: text('semiBold', 18, 18 * 1.4, -0.2),
  brandWordmark18: text('bold', 18, 18 * 1.45, -0.2),
} as const satisfies Record<string, TypographyToken>;

export type TypographyVariant = keyof typeof typography;
