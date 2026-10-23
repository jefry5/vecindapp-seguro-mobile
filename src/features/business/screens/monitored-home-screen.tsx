import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { SectionHeader } from '@/shared/components';
import { palette, radius, spacing, typography } from '@/shared/theme';

import { severityLabels } from '../alert-labels';
import { AlertCard } from '../components/alert-card';
import { BusinessScreen } from '../components/business-screen';
import { ContextPanel } from '../components/context-panel';
import { useSimulatedBusinessName } from '../simulation/business-session';
import { pendingSimulatedAlerts, simulatedCameras } from '../simulation/monitoring-data';

export function MonitoredHomeScreen() {
  const router = useRouter();
  const businessName = useSimulatedBusinessName();
  const latestAlert = pendingSimulatedAlerts[0];
  const cameraCount = simulatedCameras.length;
  const alertCount = pendingSimulatedAlerts.length;

  return (
    <BusinessScreen>
      <SectionHeader
        context="VECINDAPP SEGURO"
        title="Tu negocio, de un vistazo"
        description={`${businessName} · información de ejemplo`}
      />
      <ContextPanel
        tone="dark"
        eyebrow="MONITOREO ACTIVO"
        title="Tu negocio está conectado"
        description={`${cameraCount} cámaras en monitoreo. Tienes ${alertCount} alertas por consultar.`}
      />
      <View style={styles.metrics}>
        <Metric value={cameraCount} label="Cámaras activas" />
        <Metric value={alertCount} label="Alertas por revisar" />
      </View>
      <Text accessibilityRole="header" style={styles.groupTitle}>
        Actividad reciente
      </Text>
      {latestAlert && (
        <AlertCard
          priority={latestAlert.priority}
          severityLabel={severityLabels[latestAlert.priority]}
          title={latestAlert.title}
          description={`${latestAlert.place} · ${latestAlert.time}`}
          status="Pendiente de la autoridad"
          actionLabel="Ver detalles"
          onPress={() =>
            router.push(
              { pathname: '/alertas/[alertaId]', params: { alertaId: latestAlert.id } },
              { withAnchor: true },
            )
          }
        />
      )}
    </BusinessScreen>
  );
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
});
