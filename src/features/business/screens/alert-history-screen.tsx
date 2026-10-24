import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';

import { fetchEvents, type ReviewStatus } from '@/features/events';
import { useApiQuery } from '@/shared/api';
import { FilterRow, RecordCard, ScreenLayout, ShieldAlertIcon } from '@/shared/components';
import { palette } from '@/shared/theme';

import { EventRow } from '../components/event-row';
import { ListHeader } from '../components/list-header';
import { QueryFeedback } from '../components/query-feedback';
import { SourceTabs, type AlertSource } from '../components/source-tabs';
import { activeAlertCounts, closedSimulatedNearbyNotices } from '../simulation/monitoring-data';

type ReviewFilter = 'all' | Exclude<ReviewStatus, 'pending'>;

const filters = [
  { value: 'all', label: 'Todos' },
  { value: 'confirmed', label: 'Confirmadas' },
  { value: 'dismissed', label: 'Descartadas' },
] as const satisfies readonly { value: ReviewFilter; label: string }[];

const ICON_SIZE = 24;
const SHIELD_STROKE = 1.8;

const fetchOwnEvents = () => fetchEvents();

export function AlertHistoryScreen() {
  const router = useRouter();
  const { origen } = useLocalSearchParams<{ origen?: AlertSource }>();
  const source: AlertSource = origen === 'cerca' ? 'cerca' : 'negocio';
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const ownEvents = useApiQuery(fetchOwnEvents, 'own-all');
  const reviewed = (ownEvents.data ?? []).filter(
    (event) =>
      event.reviewStatus !== 'pending' && (filter === 'all' || event.reviewStatus === filter),
  );

  return (
    <ScreenLayout gap={16}>
      <ListHeader
        title="Historial"
        actionLabel="Ver activas"
        filledAction
        onAction={() => router.dismissTo({ pathname: '/alertas', params: { origen: source } })}
      />
      <SourceTabs
        selected={source}
        counts={activeAlertCounts}
        onSelect={(selected) => router.setParams({ origen: selected })}
      />
      {source === 'negocio' ? (
        <>
          <FilterRow options={filters} selected={filter} onSelect={setFilter} />
          <QueryFeedback
            loading={ownEvents.loading && !ownEvents.data}
            error={ownEvents.error}
            onRetry={ownEvents.reload}
          />
          {reviewed.map((event) => (
            <EventRow
              key={event.id}
              event={event}
              context="Tu negocio"
              onPress={() =>
                router.push({ pathname: '/alertas/[alertaId]', params: { alertaId: event.id } })
              }
            />
          ))}
        </>
      ) : (
        closedSimulatedNearbyNotices.map((notice) => (
          <RecordCard
            key={notice.id}
            title={notice.title}
            context="Negocio cercano"
            description={`Aprox. ${notice.distanceMeters} m · ${notice.time}`}
            badge="Descartado por la autoridad"
            icon={
              <ShieldAlertIcon
                color={palette.neutral[900]}
                size={ICON_SIZE}
                strokeWidth={SHIELD_STROKE}
              />
            }
            onPress={() =>
              router.push({
                pathname: '/alertas/cercanas/[avisoId]',
                params: { avisoId: notice.id },
              })
            }
          />
        ))
      )}
    </ScreenLayout>
  );
}
