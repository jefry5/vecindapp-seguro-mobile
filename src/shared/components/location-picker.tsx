import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, spacing, typography } from '@/shared/theme';

import { TextLink } from './text-link';

const MAP_HEIGHT = 180;

type LocationPickerProps = {
  confirmed: boolean;
  locating: boolean;
  issue: string | null;
  onUseMyLocation: () => void;
};

// El mapa interactivo está pendiente; el punto se confirma con la ubicación del dispositivo.
export function LocationPicker({
  confirmed,
  locating,
  issue,
  onUseMyLocation,
}: LocationPickerProps) {
  const help = locating
    ? 'Obteniendo tu ubicación…'
    : confirmed
      ? 'Ubicación confirmada.'
      : 'Toca «Usar mi ubicación» para confirmar el punto.';

  return (
    <View style={styles.location}>
      <View style={styles.heading}>
        <Text style={styles.label}>Ubicación del negocio</Text>
        <View style={styles.action}>
          <TextLink label="Usar mi ubicación" onPress={onUseMyLocation} />
        </View>
      </View>
      <View accessibilityLabel="Mapa del negocio" style={styles.map} />
      <Text accessibilityLiveRegion="polite" style={issue ? styles.issue : styles.help}>
        {issue ?? help}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  location: { gap: spacing[6] },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing[12],
  },
  action: { paddingHorizontal: spacing[20] },
  label: { ...typography.signalLabel13, color: palette.midnight[900], flexShrink: 1 },
  map: { height: MAP_HEIGHT, borderRadius: radius[14], backgroundColor: palette.neutral[100] },
  help: { ...typography.signalBody12Relaxed, color: palette.neutral[500] },
  issue: { ...typography.signalBody12Relaxed, color: palette.danger[600] },
});
