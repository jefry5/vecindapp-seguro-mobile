import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { fetchEvents, useEventQuery } from '@/features/events';
import {
  BellIcon,
  CameraIcon,
  EmptyNote,
  HeroHeader,
  HeroMetric,
  HeroStatus,
  QueryFeedback,
  ScreenLayout,
} from '@/shared/components';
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
            live={monitoring}
            label={monitoring ? 'Monitoreo activo' : 'Ninguna cámara en monitoreo'}
          />
          <View style={styles.metrics}>
            <HeroMetric
              value={cameraCount}
              label={cameraCount === 1 ? 'Cámara activa' : 'Cámaras activas'}
              icon={
                <CameraIcon
                  color={palette.signal[100]}
                  accentColor={palette.signal[500]}
                  size={18}
                  strokeWidth={1.8}
                />
              }
            />
            <HeroMetric
              value={pending.data ? alertCount : null}
              label="Alertas por revisar"
              alert={alertCount > 0}
              icon={
                <BellIcon
                  color={alertCount > 0 ? palette.critical[500] : palette.signal[100]}
                  size={18}
                  strokeWidth={1.8}
                />
              }
            />
          </View>
        </HeroHeader>
      }
    >
      <Text accessibilityRole="header" style={styles.groupTitle}>
        Actividad reciente
      </Text>
      <QueryFeedback
        loading={pending.loading && !pending.data}
        error={pending.error}
        onRetry={pending.reload}
      />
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
