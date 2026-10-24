import { useLocalSearchParams, useRouter } from 'expo-router';

import {
  eventTypeLabel,
  fetchEvents,
  formatEventTime,
  reviewStatusLabels,
  severityLabels,
} from '@/features/events';
import { useApiQuery } from '@/shared/api';
import { AlertCard, BellIcon, ResultState, ScreenLayout } from '@/shared/components';
import { palette } from '@/shared/theme';

import { ListHeader } from '../components/list-header';
import { QueryFeedback } from '../components/query-feedback';
import { SourceTabs, type AlertSource } from '../components/source-tabs';
import { activeAlertCounts, activeSimulatedNearbyNotices } from '../simulation/monitoring-data';

const ICON_SIZE = 24;
const BELL_STROKE = 1.65;

const fetchActiveOwnEvents = () => fetchEvents({ reviewStatus: 'pending' });

export function AlertInboxScreen() {
  const router = useRouter();
  const { origen } = useLocalSearchParams<{ origen?: AlertSource }>();
  const source: AlertSource = origen === 'cerca' ? 'cerca' : 'negocio';
  const ownEvents = useApiQuery(fetchActiveOwnEvents, 'own-pending');
  // SIMULACIÓN: los avisos cercanos se integran con el módulo de avisos.
  const counts = { negocio: ownEvents.data?.length ?? 0, cerca: activeAlertCounts.cerca };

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
        activeSimulatedNearbyNotices.map((notice) => (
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
        ))
      )}
    </ScreenLayout>
  );
}
