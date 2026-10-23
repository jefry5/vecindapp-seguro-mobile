import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, spacing, typography } from '@/shared/theme';

import { ArrowRightIcon } from './icons';

const HEIGHT = 64;
const HANDLE_SIZE = 48;
const ARROW_SIZE = 24;
const ARROW_STROKE = 2.4;

// Solo la forma de Figma: registrar la decisión requiere el contrato de API, así que no se
// desliza ni muestra éxito. El gesto tendrá una alternativa accesible al integrarse.
export function SlideToConfirm({ label }: { label: string }) {
  return (
    <View
      accessible
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: true }}
      accessibilityHint="Disponible al conectar la app con el servidor"
      style={styles.track}
    >
      <View style={styles.handle}>
        <ArrowRightIcon
          color={palette.midnight[900]}
          size={ARROW_SIZE}
          strokeWidth={ARROW_STROKE}
        />
      </View>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: HEIGHT,
    justifyContent: 'center',
    borderRadius: radius[16],
    backgroundColor: palette.danger[600],
  },
  handle: {
    position: 'absolute',
    left: spacing[8],
    width: HANDLE_SIZE,
    height: HANDLE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius[12],
    backgroundColor: palette.neutral[0],
  },
  label: {
    ...typography.label14,
    color: palette.neutral[0],
    textAlign: 'center',
    paddingHorizontal: HANDLE_SIZE + spacing[8],
  },
});
