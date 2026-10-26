import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { fetchEvents, useEventQuery } from '@/features/events';
import { ContextPanel, ScreenLayout, SectionHeader } from '@/shared/components';
import { palette, radius, spacing, typography } from '@/shared/theme';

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
    <ScreenLayout>
      <SectionHeader
        context="VECINDAPP SEGURO"
        title="Tu negocio, de un vistazo"
        description={`${business?.name ?? ''} · tu espacio seguro`}
      />
      <ContextPanel
        tone="dark"
        eyebrow={monitoring ? 'MONITOREO ACTIVO' : 'MONITOREO EN PAUSA'}
        title={monitoring ? 'Tu negocio está conectado' : 'Ninguna cámara está en monitoreo'}
        description={`${monitoring ? plural(cameraCount, 'cámara en monitoreo', 'cámaras en monitoreo') : 'Revisa el equipo local en Negocio'}. Tienes ${plural(alertCount, 'alerta', 'alertas')} por consultar.`}
      />
      <View style={styles.metrics}>
        <Metric value={cameraCount} label="Cámaras activas" />
        <Metric value={alertCount} label="Alertas por revisar" />
      </View>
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
        pending.data && <Text style={styles.empty}>Sin alertas pendientes.</Text>
      )}
    </ScreenLayout>
  );
}

function plural(count: number, one: string, many: string) {
  return `${count} ${count === 1 ? one : many}`;
}

function Metric({ value, label }: { value: number; label: string }) {
  return (
    <View accessible accessibilityLabel={`${value} ${label}`} style={styles.metric}>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  metrics: { flexDirection: 'row', gap: spacing[12] },
  metric: {
    flex: 1,
    gap: spacing[2],
    padding: spacing[12],
    borderRadius: radius[12],
    backgroundColor: palette.neutral[0],
  },
  metricValue: { ...typography.metric21, color: palette.midnight[900] },
  metricLabel: { ...typography.signalBody11Comfortable, color: palette.neutral[500] },
  groupTitle: { ...typography.groupTitle18, color: palette.midnight[900] },
  empty: { ...typography.body14, color: palette.neutral[500] },
});
