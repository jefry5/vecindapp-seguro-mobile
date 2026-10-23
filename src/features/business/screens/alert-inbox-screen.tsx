import { useLocalSearchParams, useRouter } from 'expo-router';

import { severityLabels } from '../alert-labels';
import { AlertCard } from '../components/alert-card';
import { BusinessScreen } from '../components/business-screen';
import { ListHeader } from '../components/list-header';
import { SourceTabs, type AlertSource } from '../components/source-tabs';
import {
  activeAlertCounts,
  activeSimulatedNearbyNotices,
  pendingSimulatedAlerts,
} from '../simulation/monitoring-data';

export function AlertInboxScreen() {
  const router = useRouter();
  const { origen } = useLocalSearchParams<{ origen?: AlertSource }>();
  const source: AlertSource = origen === 'cerca' ? 'cerca' : 'negocio';

  return (
    <BusinessScreen gap={16}>
      <ListHeader
        title="Alertas"
        actionLabel="Historial"
        onAction={() => router.push({ pathname: '/alertas/historial', params: { origen: source } })}
      />
      <SourceTabs
        selected={source}
        counts={activeAlertCounts}
        onSelect={(selected) => router.setParams({ origen: selected })}
      />
      {source === 'negocio'
        ? pendingSimulatedAlerts.map((alert) => (
            <AlertCard
              key={alert.id}
              priority={alert.priority}
              severityLabel={severityLabels[alert.priority]}
              title={alert.title}
              context="Tu negocio"
              description={`${alert.place} · ${alert.time}`}
              status="Pendiente de la autoridad"
              actionLabel="Ver mi alerta"
              onPress={() =>
                router.push({ pathname: '/alertas/[alertaId]', params: { alertaId: alert.id } })
              }
            />
          ))
        : activeSimulatedNearbyNotices.map((notice) => (
            <AlertCard
              key={notice.id}
              priority="high"
              severityLabel="PRIORIDAD ALTA"
              title={notice.title}
              context="Negocio cercano"
              description={`Aprox. ${notice.distanceMeters} m · ${notice.time}`}
              status="Pendiente de verificación"
              actionLabel="Ver aviso cercano"
              onPress={() =>
                router.push({
                  pathname: '/alertas/cercanas/[avisoId]',
                  params: { avisoId: notice.id },
                })
              }
            />
          ))}
    </BusinessScreen>
  );
}
