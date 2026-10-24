import { useLocalSearchParams, useRouter } from 'expo-router';

import {
  eventTypeLabel,
  fetchEvents,
  fetchNearbyNotices,
  formatEventTime,
  isActiveNearbyNotice,
  reviewStatusLabels,
  severityLabels,
} from '@/features/events';
import { useApiQuery } from '@/shared/api';
import { AlertCard, BellIcon, ResultState, ScreenLayout } from '@/shared/components';
import { palette } from '@/shared/theme';

import { ListHeader } from '../components/list-header';
import { QueryFeedback } from '../components/query-feedback';
import { NearbyNoticeRow } from '../components/nearby-notice-row';
import { SourceTabs, type AlertSource } from '../components/source-tabs';

const ICON_SIZE = 24;
const BELL_STROKE = 1.65;

const fetchActiveOwnEvents = () => fetchEvents({ reviewStatus: 'pending' });

export function AlertInboxScreen() {
  const router = useRouter();
  const { origen } = useLocalSearchParams<{ origen?: AlertSource }>();
  const source: AlertSource = origen === 'cerca' ? 'cerca' : 'negocio';
  const ownEvents = useApiQuery(fetchActiveOwnEvents, 'own-pending');
  const nearby = useApiQuery(fetchNearbyNotices, 'nearby');
  const activeNearby = nearby.data?.filter(isActiveNearbyNotice) ?? [];
  const counts = { negocio: ownEvents.data?.length ?? 0, cerca: activeNearby.length };

  return (
    <ScreenLayout gap={16}>
      <ListHeader
        title="Alertas"
        actionLabel="Historial"
        onAction={() => router.push({ pathname: '/alertas/historial', params: { origen: source } })}
      />
      <SourceTabs
        selected={source}
        counts={counts}
        onSelect={(selected) => router.setParams({ origen: selected })}
      />
      {source === 'negocio' ? (
        <>
          <QueryFeedback
            loading={ownEvents.loading && !ownEvents.data}
            error={ownEvents.error}
            onRetry={ownEvents.reload}
          />
          {ownEvents.data?.length === 0 && (
            <ResultState
              tone="neutral"
              title="Sin alertas por ahora"
              description="Aquí verás los eventos de tu negocio que esperan la revisión de la autoridad."
              icon={
                <BellIcon color={palette.neutral[700]} size={ICON_SIZE} strokeWidth={BELL_STROKE} />
              }
            />
          )}
          {ownEvents.data?.map((event) => (
            <AlertCard
              key={event.id}
              priority={event.severity === 'high' ? 'high' : 'medium'}
              severityLabel={severityLabels[event.severity]}
              title={eventTypeLabel(event.type)}
              context="Tu negocio"
              description={`${event.camera.name} · ${formatEventTime(event.occurredAt)}`}
              status={reviewStatusLabels[event.reviewStatus]}
              actionLabel="Ver mi alerta"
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
          {nearby.data && activeNearby.length === 0 && (
            <ResultState
              tone="neutral"
              title="Sin avisos cercanos"
              description="Aquí verás posibles atracos de prioridad alta dentro de 500 m de tu negocio."
              icon={
                <BellIcon color={palette.neutral[700]} size={ICON_SIZE} strokeWidth={BELL_STROKE} />
              }
            />
          )}
          {activeNearby.map((notice) => (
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
