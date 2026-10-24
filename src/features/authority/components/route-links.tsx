import { Linking, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/shared/components';
import { palette, spacing, typography } from '@/shared/theme';

type Destination = { latitude: number; longitude: number };

const routeProviders = [
  {
    label: 'Abrir en Google Maps',
    url: ({ latitude, longitude }: Destination) =>
      `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`,
  },
  {
    label: 'Abrir en Waze',
    url: ({ latitude, longitude }: Destination) =>
      `https://waze.com/ul?ll=${latitude},${longitude}&navigate=yes`,
  },
] as const;

// GEO-ROUTE: abrir la ruta no confirma ni cambia la incidencia; la app externa usa su ubicación.
export function RouteLinks({ destination }: { destination: Destination }) {
  return (
    <View style={styles.routes}>
      <Text style={styles.title}>Ruta al negocio</Text>
      {routeProviders.map((provider) => (
        <Button
          key={provider.label}
          label={provider.label}
          variant="secondary"
          onPress={() => void Linking.openURL(provider.url(destination))}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  routes: { gap: spacing[8] },
  title: { ...typography.label14, color: palette.neutral[900] },
});
