import { useRouter } from 'expo-router';
import { useState } from 'react';

import {
  eventTypeLabel,
  fetchEvents,
  formatEventTime,
  type ReviewStatus,
  useEventQuery,
} from '@/features/events';
import {
  BellIcon,
  Button,
  FilterRow,
  LoadingIndicator,
  RecordCard,
  ResultState,
  ScreenLayout,
  SectionHeader,
} from '@/shared/components';
import { palette } from '@/shared/theme';

import { reviewLabels } from '../review-labels';

type ReviewFilter = 'all' | Exclude<ReviewStatus, 'pending'>;

const filters = [
  { value: 'all', label: 'Todos' },
  { value: 'confirmed', label: 'Confirmadas' },
  { value: 'dismissed', label: 'Descartadas' },
] as const satisfies readonly { value: ReviewFilter; label: string }[];

const ICON_SIZE = 24;
const BELL_STROKE = 1.65;

const fetchScopeEvents = () => fetchEvents();

export function HistoryScreen() {
  const router = useRouter();
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const events = useEventQuery(fetchScopeEvents, 'authority-history');
  const reviewed = (events.data ?? []).filter(
    (event) =>
      event.reviewStatus !== 'pending' && (filter === 'all' || event.reviewStatus === filter),
  );

  return (
    <ScreenLayout gap={16}>
      <SectionHeader
        context="AUTORIDAD · HISTORIAL"
        title="Historial"
        description="Consulta tus evaluaciones y el seguimiento."
        onBack={() => router.navigate('/autoridad/incidencias')}
        backLabel="Volver a incidencias"
      />
      <FilterRow options={filters} selected={filter} onSelect={setFilter} />
      {!!events.error && <Button label="Reintentar" variant="secondary" onPress={events.reload} />}
      {events.loading && !events.data && <LoadingIndicator accessibilityLabel="Cargando" />}
      {events.data && reviewed.length === 0 && (
        <ResultState
          tone="neutral"
          title="Sin revisiones todavía"
          description="Aquí verás las incidencias confirmadas o descartadas de tu ámbito."
          icon={
            <BellIcon color={palette.neutral[700]} size={ICON_SIZE} strokeWidth={BELL_STROKE} />
          }
        />
      )}
      {reviewed.map((event) => (
        <RecordCard
          key={event.id}
          title={eventTypeLabel(event.type)}
          description={`${event.camera.name} · ${formatEventTime(event.occurredAt)}`}
          badge={reviewLabels[event.reviewStatus]}
          tone={event.reviewStatus === 'confirmed' ? 'positive' : 'neutral'}
          icon={
            <BellIcon color={palette.neutral[500]} size={ICON_SIZE} strokeWidth={BELL_STROKE} />
          }
          onPress={() =>
            router.push({
              pathname: '/autoridad/historial/[incidenciaId]',
              params: { incidenciaId: event.id },
            })
          }
        />
      ))}
    </ScreenLayout>
  );
}
