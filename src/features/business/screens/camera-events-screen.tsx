import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { fetchEvents, type Severity, useEventQuery } from '@/features/events';
import { FilterRow, ScreenLayout, SectionHeader } from '@/shared/components';
import { palette, typography } from '@/shared/theme';

import { EventRow } from '../components/event-row';
import { QueryFeedback } from '../components/query-feedback';

type PriorityFilter = 'all' | Severity;

const filters = [
  { value: 'all', label: 'Todos' },
  { value: 'high', label: 'Alta' },
  { value: 'medium', label: 'Media' },
] as const satisfies readonly { value: PriorityFilter; label: string }[];

export function CameraEventsScreen() {
  const router = useRouter();
  const { camaraId } = useLocalSearchParams<{ camaraId: string }>();
  const [filter, setFilter] = useState<PriorityFilter>('all');
  const cameraEvents = useEventQuery(() => fetchEvents({ cameraId: camaraId }), camaraId);
  const events = (cameraEvents.data ?? []).filter(
    (event) => filter === 'all' || event.severity === filter,
  );

  return (
    <ScreenLayout>
      <SectionHeader
        context="NEGOCIO · CÁMARAS"
        title="Eventos de la cámara"
        description={`${cameraEvents.data?.[0]?.camera.name ?? 'Cámara'} · eventos generados por el dispositivo local.`}
        onBack={() => router.back()}
      />
      <FilterRow options={filters} selected={filter} onSelect={setFilter} />
      <QueryFeedback
        loading={cameraEvents.loading && !cameraEvents.data}
        error={cameraEvents.error}
        onRetry={cameraEvents.reload}
      />
      {cameraEvents.data && events.length === 0 && (
        <Text style={styles.empty}>
          {filter === 'all'
            ? 'Aún no hay eventos de esta cámara.'
            : 'No hay eventos con esta prioridad.'}
        </Text>
      )}
      {events.map((event) => (
        <EventRow
          key={event.id}
          event={event}
          onPress={() =>
            router.push(
              { pathname: '/alertas/[alertaId]', params: { alertaId: event.id } },
              { withAnchor: true },
            )
          }
        />
      ))}
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  empty: { ...typography.body14, color: palette.neutral[500] },
});
