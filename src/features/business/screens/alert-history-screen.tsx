import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';

import {
  fetchEvents,
  fetchNearbyNotices,
  isActiveNearbyNotice,
  type ReviewStatus,
  useEventQuery,
} from '@/features/events';
import { BellIcon, FilterRow, ResultState, ScreenLayout } from '@/shared/components';
import { palette } from '@/shared/theme';

import { EventRow } from '../components/event-row';
import { NearbyNoticeRow } from '../components/nearby-notice-row';
import { ListHeader } from '../components/list-header';
import { QueryFeedback } from '../components/query-feedback';
import { SourceTabs, type AlertSource } from '../components/source-tabs';

type ReviewFilter = 'all' | Exclude<ReviewStatus, 'pending'>;

const filters = [
  { value: 'all', label: 'Todos' },
  { value: 'confirmed', label: 'Confirmadas' },
  { value: 'dismissed', label: 'Descartadas' },
] as const satisfies readonly { value: ReviewFilter; label: string }[];

const fetchOwnEvents = () => fetchEvents();

const ICON_SIZE = 24;
const BELL_STROKE = 1.65;

function EmptyHistory({ description }: { description: string }) {
  return (
    <ResultState
      tone="neutral"
      title="Sin historial todavía"
      description={description}
      icon={<BellIcon color={palette.neutral[700]} size={ICON_SIZE} strokeWidth={BELL_STROKE} />}
    />
  );
}

export function AlertHistoryScreen() {
  const router = useRouter();
  const { origen } = useLocalSearchParams<{ origen?: AlertSource }>();
  const source: AlertSource = origen === 'cerca' ? 'cerca' : 'negocio';
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const ownEvents = useEventQuery(fetchOwnEvents, 'own-all');
  const nearby = useEventQuery(fetchNearbyNotices, 'nearby');
  const closedNearby = nearby.data?.filter((notice) => !isActiveNearbyNotice(notice)) ?? [];
  const counts = {
    negocio: ownEvents.data?.filter((event) => event.reviewStatus === 'pending').length ?? 0,
    cerca: nearby.data?.filter(isActiveNearbyNotice).length ?? 0,
  };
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
        counts={counts}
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
          {ownEvents.data && reviewed.length === 0 && (
            <EmptyHistory description="Aquí verás las alertas de tu negocio que la autoridad ya confirmó o descartó." />
          )}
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
        <>
          <QueryFeedback
            loading={nearby.loading && !nearby.data}
            error={nearby.error}
            onRetry={nearby.reload}
          />
          {nearby.data && closedNearby.length === 0 && (
            <EmptyHistory description="Aquí verás los avisos cercanos que ya fueron verificados o vencieron." />
          )}
          {closedNearby.map((notice) => (
            <NearbyNoticeRow
              key={notice.eventId}
              notice={notice}
              onPress={() =>
                router.push({
                  pathname: '/alertas/cercanas/[avisoId]',
                  params: { avisoId: notice.eventId },
                })
              }
            />
          ))}
        </>
      )}
    </ScreenLayout>
  );
}
