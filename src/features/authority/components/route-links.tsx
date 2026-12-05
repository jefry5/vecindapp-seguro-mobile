import type { ReactNode } from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import { palette, radius, spacing, typography } from '@/shared/theme';

import { GoogleMapsIcon, WazeIcon } from './brand-icons';

type Destination = { latitude: number; longitude: number };

// «Route / Navigation app icon» (Figma 326:228): accesos de 56 px con iconos de marca de 40 px.
const APP_TILE_SIZE = 56;
const PANEL_HEIGHT = 88;

// Enlaces universales: abren la app si está instalada y, si no, el navegador.
const routeProviders: { label: string; icon: ReactNode; url: (to: Destination) => string }[] = [
  {
    label: 'Abrir ruta en Google Maps',
    icon: <GoogleMapsIcon />,
    url: ({ latitude, longitude }) =>
      `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`,
  },
  {
    label: 'Abrir ruta en Waze',
    icon: <WazeIcon />,
    url: ({ latitude, longitude }) =>
      `https://waze.com/ul?ll=${latitude},${longitude}&navigate=yes`,
  },
];

// GEO-ROUTE: abrir la ruta no confirma ni cambia la incidencia; la app externa usa su ubicación.
export function RouteLinks({ destination }: { destination: Destination }) {
  return (
    <View style={styles.panel}>
      <View style={styles.copy}>
        <Text style={styles.title}>Iniciar ruta</Text>
        <Text style={styles.hint}>Elige tu app</Text>
      </View>
      <View style={styles.apps}>
        {routeProviders.map((provider) => (
          <Pressable
            key={provider.label}
            accessibilityRole="link"
            accessibilityLabel={provider.label}
            onPress={() => void Linking.openURL(provider.url(destination))}
            style={({ pressed }) => [styles.app, pressed && styles.pressed]}
          >
            {provider.icon}
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    minHeight: PANEL_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing[12],
    padding: spacing[16],
    borderRadius: radius.xxl,
    borderCurve: 'continuous',
    backgroundColor: palette.brand[900],
  },
  copy: { flexShrink: 1, gap: spacing[4] },
  title: { ...typography.signalLabel16, color: palette.neutral[0] },
  hint: { ...typography.signalBody13Comfortable, color: palette.neutral[300] },
  apps: { flexDirection: 'row', gap: spacing[12] },
  app: {
    width: APP_TILE_SIZE,
    height: APP_TILE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.xl,
    borderCurve: 'continuous',
    backgroundColor: palette.neutral[0],
  },
  pressed: { backgroundColor: palette.neutral[100] },
});
