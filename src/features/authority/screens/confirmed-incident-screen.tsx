import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

import { useSession } from '@/features/auth';
import { fetchEvent, type EventDetail, useEventQuery } from '@/features/events';
import {
  Button,
  CheckIcon,
  LoadingIndicator,
  MAPS_AVAILABLE,
  ScreenLayout,
} from '@/shared/components';
import { palette, radius, spacing, typography } from '@/shared/theme';

import { RouteLinks } from '../components/route-links';

// «Autoridad / Aviso recibido · Mapa y app de rutas» (Figma 522:7392).
const CHECK_SIZE = 56;
const CHECK_ICON_SIZE = 28;
const CHECK_STROKE = 2.4;
const MAP_HEIGHT = 284;
const STREET_SPAN = 0.006;
const ENTRY_OFFSET = 16;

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
      ) : detail.error ? (
        <Button label="Reintentar" variant="secondary" onPress={detail.reload} />
      ) : (
        <LoadingIndicator accessibilityLabel="Cargando incidencia" />
      )}
    </ScreenLayout>
  );
}

function ConfirmedContent({ event }: { event: EventDetail }) {
  const session = useSession();
  const [progress] = useState(() => new Animated.Value(0));
  const decidedByMe =
    session.status === 'signed-in' && event.decision?.actorId === session.account.id;
  const author = decidedByMe ? 'ti' : (event.decision?.actorName ?? 'una autoridad');

  // Entrada tras deslizar para confirmar: el check crece y el mapa sube con un fundido.
  useEffect(() => {
    Animated.spring(progress, { toValue: 1, useNativeDriver: true, friction: 7 }).start();
  }, [progress]);

  const checkStyle = { transform: [{ scale: progress }] };
  const contentStyle = {
    opacity: progress,
    transform: [
      {
        translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [ENTRY_OFFSET, 0] }),
      },
    ],
  };

  return (
    <>
      <View accessible accessibilityRole="header" style={styles.hero}>
        <Animated.View style={[styles.check, checkStyle]}>
          <CheckIcon color={palette.neutral[0]} size={CHECK_ICON_SIZE} strokeWidth={CHECK_STROKE} />
        </Animated.View>
        <Text style={styles.title}>Incidencia confirmada</Text>
        <Text style={styles.subtitle}>{`Confirmada por ${author} · Acude al lugar`}</Text>
      </View>
      <Animated.View style={[styles.route, contentStyle]}>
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
  subtitle: { ...typography.caption12, color: palette.neutral[500], textAlign: 'center' },
  route: { gap: spacing[12] },
  // El mapa nativo de Android no recorta sus esquinas: lo hace el contenedor.
  map: { height: MAP_HEIGHT, borderRadius: radius[16], overflow: 'hidden' },
  mapView: { flex: 1 },
  business: { ...typography.label14, color: palette.neutral[900] },
  address: { ...typography.body14, color: palette.neutral[500] },
  caption: { ...typography.caption12, color: palette.neutral[500] },
});
