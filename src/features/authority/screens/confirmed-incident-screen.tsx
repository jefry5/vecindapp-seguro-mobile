import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, ReduceMotion, ZoomIn } from 'react-native-reanimated';
import MapView, { Marker } from 'react-native-maps';

import { useSession } from '@/features/auth';
import { fetchEvent, type EventDetail, useEventQuery } from '@/features/events';
import {
  Button,
  CheckIcon,
  MAPS_AVAILABLE,
  ScreenLayout,
  QueryFeedback,
} from '@/shared/components';
import { palette, radius, spacing, typography } from '@/shared/theme';

import { RouteLinks } from '../components/route-links';

// «Autoridad / Aviso recibido · Mapa y app de rutas» (Figma 522:7392).
const CHECK_SIZE = 56;
const CHECK_ICON_SIZE = 28;
const CHECK_STROKE = 2.4;
const MAP_HEIGHT = 284;
const STREET_SPAN = 0.006;
// Entrada tras deslizar para confirmar (momento poco frecuente): el check aparece con un leve
// rebote desde 0,6 (nunca desde cero) y la ruta sube con un fundido justo después.
const checkEntering = ZoomIn.withInitialValues({ transform: [{ scale: 0.6 }] })
  .springify()
  .duration(400)
  .dampingRatio(0.7)
  .reduceMotion(ReduceMotion.System);
const routeEntering = FadeInDown.delay(120).duration(360).reduceMotion(ReduceMotion.System);

export function ConfirmedIncidentScreen() {
  const router = useRouter();
  const { incidenciaId } = useLocalSearchParams<{ incidenciaId: string }>();
  const detail = useEventQuery(() => fetchEvent(incidenciaId), incidenciaId);
  const event = detail.data;

  // Si la confirmación se corrigió, la incidencia vuelve a su detalle.
  if (event && event.reviewStatus !== 'confirmed') {
    return (
      <Redirect
        href={{ pathname: '/autoridad/incidencias/[incidenciaId]', params: { incidenciaId } }}
      />
    );
  }

  return (
    <ScreenLayout
      actions={
        <Button
          label="Volver a incidencias"
          variant="ghost"
          onPress={() => router.dismissTo('/autoridad/incidencias')}
        />
      }
    >
      {event ? (
        <ConfirmedContent event={event} />
      ) : (
        <QueryFeedback
          loading={!detail.error}
          error={detail.error}
          onRetry={detail.reload}
          loadingLabel="Cargando incidencia"
        />
      )}
    </ScreenLayout>
  );
}

function ConfirmedContent({ event }: { event: EventDetail }) {
  const session = useSession();
  const decidedByMe =
    session.status === 'signed-in' && event.decision?.actorId === session.account.id;
  const author = decidedByMe ? 'ti' : (event.decision?.actorName ?? 'una autoridad');

  return (
    <>
      <View accessible accessibilityRole="header" style={styles.hero}>
        <Animated.View entering={checkEntering} style={styles.check}>
          <CheckIcon color={palette.neutral[0]} size={CHECK_ICON_SIZE} strokeWidth={CHECK_STROKE} />
        </Animated.View>
        <Text style={styles.title}>Incidencia confirmada</Text>
        <Text style={styles.subtitle}>{`Confirmada por ${author} · Acude al lugar`}</Text>
      </View>
      <Animated.View entering={routeEntering} style={styles.route}>
        {event.businessPoint && MAPS_AVAILABLE && (
          <View style={styles.map}>
            <MapView
              accessibilityLabel={`Mapa del negocio ${event.business.name}`}
              style={styles.mapView}
              initialRegion={{
                ...event.businessPoint,
                latitudeDelta: STREET_SPAN,
                longitudeDelta: STREET_SPAN,
              }}
              toolbarEnabled={false}
            >
              <Marker coordinate={event.businessPoint} pinColor={palette.danger[600]} />
            </MapView>
          </View>
        )}
        <Text style={styles.business}>{event.business.name}</Text>
        {event.businessAddress && <Text style={styles.address}>{event.businessAddress}</Text>}
        {event.businessPoint ? (
          <>
            <Text style={styles.caption}>Destino verificado · Ruta desde tu ubicación</Text>
            <RouteLinks destination={event.businessPoint} />
          </>
        ) : (
          <Text style={styles.caption}>El negocio aún no confirmó su ubicación en el mapa.</Text>
        )}
      </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', gap: spacing[8] },
  check: {
    width: CHECK_SIZE,
    height: CHECK_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: palette.success[600],
  },
  title: { ...typography.heading20, color: palette.neutral[900], textAlign: 'center' },
  subtitle: {
    ...typography.signalBody13Comfortable,
    color: palette.neutral[600],
    textAlign: 'center',
  },
  route: { gap: spacing[12] },
  // El mapa nativo de Android no recorta sus esquinas: lo hace el contenedor.
  map: { height: MAP_HEIGHT, borderRadius: radius.xl, overflow: 'hidden' },
  mapView: { flex: 1 },
  business: { ...typography.label14, color: palette.neutral[900] },
  address: { ...typography.body14, color: palette.neutral[600] },
  caption: { ...typography.caption12, color: palette.neutral[600] },
});
