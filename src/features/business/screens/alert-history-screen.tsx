import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';

import {
  fetchEvents,
  fetchNearbyNotices,
  isActiveNearbyNotice,
  type ReviewStatus,
} from '@/features/events';
import { useApiQuery } from '@/shared/api';
import { FilterRow, ScreenLayout } from '@/shared/components';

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

export function AlertHistoryScreen() {
  const router = useRouter();
  const { origen } = useLocalSearchParams<{ origen?: AlertSource }>();
  const source: AlertSource = origen === 'cerca' ? 'cerca' : 'negocio';
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const ownEvents = useApiQuery(fetchOwnEvents, 'own-all');
  const nearby = useApiQuery(fetchNearbyNotices, 'nearby');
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
        closedNearby.map((notice) => (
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
        ))
      )}
    </ScreenLayout>
  );
}
