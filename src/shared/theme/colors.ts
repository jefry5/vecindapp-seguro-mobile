export const palette = {
  brand: {
    50: '#EDF1FF',
    100: '#DDE5FF',
    600: '#3157D5',
    700: '#2545B5',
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
    700: '#344054',
    900: '#101828',
  },
  success: {
    50: '#E7F9F5',
    600: '#087D73',
  },
  warning: {
    50: '#FFF5E5',
    600: '#9B5A00',
  },
  danger: {
    50: '#FFF0F1',
    600: '#D72E42',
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

export type Palette = typeof palette;
export type SignalColor = keyof typeof signalColors;
