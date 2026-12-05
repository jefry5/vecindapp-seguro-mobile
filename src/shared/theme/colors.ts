// brand 200/300/800, neutral 600 y los pasos 100/200/500/800 de estados vienen de componentes
// de Figma que aún no tienen variable.
export const palette = {
  brand: {
    50: '#EDF1FF',
    100: '#DDE5FF',
    200: '#BFDBFE',
    300: '#93C5FD',
    600: '#3157D5',
    700: '#2545B5',
    800: '#1E3A8A',
    900: '#0B1526',
  },
  neutral: {
    0: '#FFFFFF',
    50: '#F6F8FB',
    100: '#EDF1F5',
    200: '#DDE3EA',
    300: '#A1AEBF',
    400: '#7E8898',
    500: '#667085',
    600: '#475569',
    700: '#344054',
    900: '#101828',
  },
  success: {
    50: '#E7F9F5',
    100: '#DCFCE7',
    200: '#BBF7D0',
    500: '#16A34A',
    600: '#087D73',
    800: '#166534',
  },
  warning: {
    50: '#FFF5E5',
    100: '#FEF3C7',
    200: '#FDE68A',
    500: '#D97706',
    600: '#9B5A00',
    800: '#92400E',
  },
  danger: {
    50: '#FFF0F1',
    100: '#FEE2E2',
    200: '#FECACA',
    500: '#DC2626',
    600: '#D72E42',
    800: '#991B1B',
  },
  signal: {
    50: '#E7F9F5',
    100: '#D3F1EB',
    500: '#20C7B7',
    700: '#087D73',
  },
  attention: {
    500: '#F5A524',
  },
  critical: {
    500: '#F04452',
  },
  midnight: {
    900: '#0B1526',
  },
} as const;

export const signalColors = {
  midnight: palette.midnight[900],
  cloud: palette.neutral[50],
  signal: palette.signal[500],
  attention: palette.attention[500],
  critical: palette.critical[500],
  action: palette.brand[600],
} as const;

// Figma «Network / Blocking overlay»: Brand/900 al 55 % sobre la pantalla bloqueada.
export const overlayColors = {
  blocking: 'rgba(11, 21, 38, 0.55)',
  // Halo turquesa (signal 500 al 14 %) para iconos sobre la banda azul marino.
  signalGlow: 'rgba(32, 199, 183, 0.14)',
  // Superficies y bordes translúcidos sobre la banda azul marino.
  onDarkSurface: 'rgba(255, 255, 255, 0.08)',
  onDarkBorder: 'rgba(255, 255, 255, 0.14)',
  // Fondo del icono de una cifra en alerta (critical 500 al 16 %).
  criticalGlow: 'rgba(240, 68, 82, 0.16)',
} as const;

export type Palette = typeof palette;
export type SignalColor = keyof typeof signalColors;
