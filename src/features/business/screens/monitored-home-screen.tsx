import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { fetchEvents, useEventQuery } from '@/features/events';
import { HeroHeader, HeroMetric, HeroStatus, ScreenLayout, EmptyNote } from '@/shared/components';
import { palette, spacing, typography } from '@/shared/theme';

import { EventRow } from '../components/event-row';
import { useBusinessSummary, useCurrentBusiness } from '../session/current-business';

const fetchPendingEvents = () => fetchEvents({ reviewStatus: 'pending' });

export function MonitoredHomeScreen() {
  const router = useRouter();
  const business = useCurrentBusiness();
  const summary = useBusinessSummary();
  const pending = useEventQuery(fetchPendingEvents, 'home-pending');
  const cameraCount = summary?.monitoredCameraCount ?? 0;
  const alertCount = pending.data?.length ?? 0;
  const latestAlert = pending.data?.[0];
  const monitoring = cameraCount > 0;

  return (
    <ScreenLayout
      hero={
        <HeroHeader eyebrow="Tu negocio, de un vistazo" title={business?.name ?? 'Tu negocio'}>
          <HeroStatus
            tone={monitoring ? 'positive' : 'attention'}
            label={monitoring ? 'Monitoreo activo' : 'Ninguna cámara en monitoreo'}
          />
          <View style={styles.metrics}>
            <HeroMetric
              value={cameraCount}
              label={cameraCount === 1 ? 'Cámara activa' : 'Cámaras activas'}
            />
            <HeroMetric value={alertCount} label="Alertas por revisar" alert={alertCount > 0} />
          </View>
        </HeroHeader>
      }
    >
      <Text accessibilityRole="header" style={styles.groupTitle}>
        Actividad reciente
      </Text>
      {latestAlert ? (
        <EventRow
          event={latestAlert}
          onPress={() =>
            router.push(
              { pathname: '/alertas/[alertaId]', params: { alertaId: latestAlert.id } },
              { withAnchor: true },
            )
          }
        />
      ) : (
        pending.data && <EmptyNote message="Sin alertas pendientes. Todo en calma." />
      )}
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  metrics: { flexDirection: 'row', gap: spacing[12] },
  groupTitle: { ...typography.overline12, color: palette.neutral[600] },
});
