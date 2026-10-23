import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { SectionHeader } from '@/shared/components';
import { palette, typography } from '@/shared/theme';

import { capitalize, reviewLabels, severityLabels } from '../alert-labels';
import { AlertCard } from '../components/alert-card';
import { BusinessScreen } from '../components/business-screen';
import { FilterRow } from '../components/filter-row';
import { BellIcon } from '../components/icons';
import { RecordCard } from '../components/record-card';
import {
  findSimulatedCamera,
  simulatedAlerts,
  type AlertPriority,
  type SimulatedAlert,
} from '../simulation/monitoring-data';

type PriorityFilter = 'all' | AlertPriority;

const filters = [
  { value: 'all', label: 'Todos' },
  { value: 'high', label: 'Alta' },
  { value: 'medium', label: 'Media' },
] as const satisfies readonly { value: PriorityFilter; label: string }[];

const ICON_SIZE = 24;
const ICON_STROKE = 1.65;

export function CameraEventsScreen() {
  const router = useRouter();
  const { camaraId } = useLocalSearchParams<{ camaraId: string }>();
  const [filter, setFilter] = useState<PriorityFilter>('all');
  const camera = findSimulatedCamera(camaraId);

  if (!camera) {
    return <Redirect href="/camaras" />;
  }

  const events = simulatedAlerts.filter(
    (alert) => alert.cameraId === camera.id && (filter === 'all' || alert.priority === filter),
  );
  const openAlert = (alert: SimulatedAlert) =>
    router.push(
      { pathname: '/alertas/[alertaId]', params: { alertaId: alert.id } },
      { withAnchor: true },
    );

  return (
    <BusinessScreen>
      <SectionHeader
        context="NEGOCIO · CÁMARAS"
        title="Eventos de la cámara"
        description={`${camera.name} · eventos generados por el dispositivo local.`}
        onBack={() => router.back()}
      />
      <FilterRow options={filters} selected={filter} onSelect={setFilter} />
      {events.length === 0 && <Text style={styles.empty}>No hay eventos con esta prioridad.</Text>}
      {events.map((alert) => {
        const summary = `${capitalize(alert.time)} · clip ${alert.clipSeconds} s`;
        return alert.review === 'pending' ? (
          <AlertCard
            key={alert.id}
            priority={alert.priority}
            severityLabel={severityLabels[alert.priority]}
            title={alert.title}
            description={summary}
            status={reviewLabels.pending}
            actionLabel="Ver detalles"
            onPress={() => openAlert(alert)}
          />
        ) : (
          <RecordCard
            key={alert.id}
            title={alert.title}
            description={summary}
            badge={reviewLabels[alert.review]}
            tone={alert.review === 'confirmed' ? 'positive' : 'neutral'}
            icon={
              <BellIcon color={palette.neutral[500]} size={ICON_SIZE} strokeWidth={ICON_STROKE} />
            }
            onPress={() => openAlert(alert)}
          />
        );
      })}
    </BusinessScreen>
  );
}

const styles = StyleSheet.create({
  empty: { ...typography.body14, color: palette.neutral[500] },
});
