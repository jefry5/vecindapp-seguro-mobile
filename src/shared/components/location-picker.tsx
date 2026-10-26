import Constants, { ExecutionEnvironment } from 'expo-constants';
import { useRef, useState } from 'react';
import { Modal, Platform, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker, type MapPressEvent } from 'react-native-maps';

import { overlayColors, palette, radius, spacing, typography } from '@/shared/theme';

import { Button } from './button';
import { TextLink } from './text-link';

export type MapPoint = { latitude: number; longitude: number };

const MAP_HEIGHT = 180;
const DIALOG_MAP_HEIGHT = 160;
// Centro de Lima: vista inicial cuando el negocio aún no tiene punto.
const DEFAULT_CENTER: MapPoint = { latitude: -12.0464, longitude: -77.0428 };
const CITY_SPAN = 0.08;
const STREET_SPAN = 0.006;

// Sin clave de Google Maps, el mapa nativo de Android cierra la app: entonces no se dibuja.
// Expo Go trae su propia clave e iOS usa Apple Maps.
export const MAPS_AVAILABLE =
  Platform.OS === 'ios' ||
  Constants.executionEnvironment === ExecutionEnvironment.StoreClient ||
  Constants.expoConfig?.extra?.googleMapsConfigured === true;

function formatPoint({ latitude, longitude }: MapPoint) {
  return `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
}

function regionAround(point: MapPoint, span: number) {
  return { ...point, latitudeDelta: span, longitudeDelta: span };
}

type LocationPickerProps = {
  point: MapPoint | null;
  locating: boolean;
  issue: string | null;
  onPointChange: (point: MapPoint) => void;
  onLocateDevice: () => Promise<MapPoint | null>;
};

// GEO-POINT: tocar el mapa o usar la ubicación propone un punto; solo cuenta al confirmarlo.
export function LocationPicker({
  point,
  locating,
  issue,
  onPointChange,
  onLocateDevice,
}: LocationPickerProps) {
  const [candidate, setCandidate] = useState<MapPoint | null>(null);
  const map = useRef<MapView>(null);

  const propose = (next: MapPoint | null) => next && setCandidate(next);
  const help = locating
    ? 'Obteniendo tu ubicación…'
    : !MAPS_AVAILABLE
      ? point
        ? `Ubicación confirmada: ${formatPoint(point)}. Usa tu ubicación para cambiarla.`
        : 'El mapa no está disponible en esta versión. Usa tu ubicación para proponer el punto.'
      : point
        ? 'Ubicación confirmada. Toca el mapa para cambiarla.'
        : 'Toca el mapa para confirmar el punto.';

  return (
    <View style={styles.location}>
      <View style={styles.heading}>
        <Text style={styles.label}>Ubicación del negocio</Text>
        <View style={styles.action}>
          <TextLink
            label="Usar mi ubicación"
            onPress={async () => propose(await onLocateDevice())}
          />
        </View>
      </View>
      {MAPS_AVAILABLE && (
        <View style={styles.map}>
          <MapView
            ref={map}
            accessibilityLabel="Mapa del negocio. Toca para elegir el punto."
            style={styles.mapView}
            initialRegion={regionAround(point ?? DEFAULT_CENTER, point ? STREET_SPAN : CITY_SPAN)}
            onPress={(event: MapPressEvent) => propose(event.nativeEvent.coordinate)}
            toolbarEnabled={false}
          >
            {point && <Marker coordinate={point} pinColor={palette.signal[700]} />}
          </MapView>
        </View>
      )}
      <Text accessibilityLiveRegion="polite" style={issue ? styles.issue : styles.help}>
        {issue ?? help}
      </Text>
      <ConfirmLocationDialog
        candidate={candidate}
        onConfirm={(confirmed) => {
          onPointChange(confirmed);
          setCandidate(null);
          map.current?.animateToRegion(regionAround(confirmed, STREET_SPAN));
        }}
        onCancel={() => setCandidate(null)}
      />
    </View>
  );
}

type ConfirmLocationDialogProps = {
  candidate: MapPoint | null;
  onConfirm: (point: MapPoint) => void;
  onCancel: () => void;
};

function ConfirmLocationDialog({ candidate, onConfirm, onCancel }: ConfirmLocationDialogProps) {
  return (
    <Modal transparent visible={!!candidate} animationType="fade" onRequestClose={onCancel}>
      <View style={styles.scrim}>
        <View accessibilityViewIsModal style={styles.dialog}>
          <Text accessibilityRole="header" style={styles.dialogTitle}>
            Confirma la ubicación
          </Text>
          <Text style={styles.dialogDescription}>
            Verifica el punto del negocio antes de guardar.
          </Text>
          {candidate && !MAPS_AVAILABLE && (
            <Text style={styles.dialogDescription}>{formatPoint(candidate)}</Text>
          )}
          {candidate && MAPS_AVAILABLE && (
            <View style={styles.dialogMap}>
              <MapView
                accessibilityLabel="Punto propuesto del negocio"
                style={styles.mapView}
                initialRegion={regionAround(candidate, STREET_SPAN)}
                scrollEnabled={false}
                zoomEnabled={false}
                toolbarEnabled={false}
              >
                <Marker coordinate={candidate} pinColor={palette.signal[700]} />
              </MapView>
            </View>
          )}
          <Button label="Usar este punto" onPress={() => candidate && onConfirm(candidate)} />
          <Button label="Cancelar" variant="ghost" onPress={onCancel} />
        </View>
      </View>
    </Modal>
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
  // El mapa nativo no admite borderRadius: recorta el contenedor.
  map: { height: MAP_HEIGHT, borderRadius: radius[14], overflow: 'hidden' },
  mapView: { flex: 1 },
  help: { ...typography.signalBody12Relaxed, color: palette.neutral[500] },
  issue: { ...typography.signalBody12Relaxed, color: palette.danger[600] },
  scrim: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing[24],
    backgroundColor: overlayColors.blocking,
  },
  dialog: {
    gap: spacing[12],
    padding: spacing[16],
    borderRadius: radius[16],
    backgroundColor: palette.neutral[0],
  },
  dialogTitle: { ...typography.label14, color: palette.midnight[900] },
  dialogDescription: { ...typography.caption12, color: palette.neutral[500] },
  dialogMap: { height: DIALOG_MAP_HEIGHT, borderRadius: radius[12], overflow: 'hidden' },
});
