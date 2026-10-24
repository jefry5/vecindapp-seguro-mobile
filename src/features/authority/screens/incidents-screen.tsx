import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import {
  eventTypeLabel,
  fetchEvents,
  formatEventTime,
  severityLabels,
  type EventSummary,
} from '@/features/events';
import { useApiQuery } from '@/shared/api';
import {
  AlertCard,
  BellIcon,
  Button,
  ContextPanel,
  FilterRow,
  LoadingIndicator,
  RecordCard,
  ResultState,
  ScreenLayout,
  SectionHeader,
} from '@/shared/components';
import { palette, typography } from '@/shared/theme';

import { REVIEW_DESCRIPTION, reviewActionLabels, reviewLabels } from '../review-labels';

type IncidentFilter = 'all' | 'pending' | 'history';

const filters = [
  { value: 'all', label: 'Todas' },
  { value: 'pending', label: 'Pendientes' },
  { value: 'history', label: 'Historial' },
] as const satisfies readonly { value: IncidentFilter; label: string }[];

const ICON_SIZE = 24;
const BELL_STROKE = 1.65;

const fetchScopeEvents = () => fetchEvents();

export function IncidentsScreen() {
  const router = useRouter();
  const [filter, setFilter] = useState<Exclude<IncidentFilter, 'history'>>('all');
  const events = useApiQuery(fetchScopeEvents, 'authority-events');
  const pending = events.data?.filter((event) => event.reviewStatus === 'pending') ?? [];
  const latestReviewed = events.data?.find((event) => event.reviewStatus !== 'pending');

  const openIncident = (event: EventSummary) =>
    router.push({
      pathname: '/autoridad/incidencias/[incidenciaId]',
      params: { incidenciaId: event.id },
    });

  if (events.data && pending.length === 0 && !latestReviewed) {
    return (
      <ScreenLayout>
        <SectionHeader
          context="AUTORIDAD · INCIDENCIAS"
          title="Incidencias"
          description={REVIEW_DESCRIPTION}
        />
        <ResultState
          tone="neutral"
          title="No tienes incidencias pendientes"
          description="Las nuevas asignaciones aparecerán aquí. Puedes consultar tus revisiones en Historial."
          icon={
            <BellIcon color={palette.neutral[700]} size={ICON_SIZE} strokeWidth={BELL_STROKE} />
          }
        />
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout gap={16}>
      <SectionHeader
        context="AUTORIDAD · INCIDENCIAS"
        title="Incidencias"
        description="Eventos asignados que necesitan tu revisión."
      />
      <FilterRow
        options={filters}
        selected={filter}
        onSelect={(selected) =>
          selected === 'history' ? router.navigate('/autoridad/historial') : setFilter(selected)
        }
      />
      {!!events.error && <Button label="Reintentar" variant="secondary" onPress={events.reload} />}
      {events.loading && !events.data && <LoadingIndicator accessibilityLabel="Cargando" />}
      {pending.map((event) => (
        <AlertCard
          key={event.id}
          priority={event.severity === 'high' ? 'high' : 'medium'}
          severityLabel={severityLabels[event.severity]}
          title={eventTypeLabel(event.type)}
          description={`${event.business.name} · ${event.camera.name} · ${formatEventTime(event.occurredAt)}`}
          status="Revisión pendiente"
          actionLabel={reviewActionLabels[event.severity]}
          onPress={() => openIncident(event)}
        />
      ))}
      {filter === 'all' && latestReviewed ? (
        <>
          <RecordCard
            title="Evento revisado"
            description={`${latestReviewed.camera.name} · ${formatEventTime(latestReviewed.occurredAt)}`}
            badge={reviewLabels[latestReviewed.reviewStatus]}
            icon={
              <BellIcon color={palette.neutral[500]} size={ICON_SIZE} strokeWidth={BELL_STROKE} />
            }
            onPress={() =>
              router.push(
                {
                  pathname: '/autoridad/historial/[incidenciaId]',
                  params: { incidenciaId: latestReviewed.id },
                },
                { withAnchor: true },
              )
            }
          />
          <Text style={styles.footnote}>
            La IA detecta señales. Revisa la evidencia antes de confirmar una incidencia.
          </Text>
        </>
      ) : (
        <ContextPanel
          tone="light"
          eyebrow="TU ESPACIO SEGURO"
          title="Revisión responsable"
          description="La IA señala un posible evento. Revisa la evidencia antes de registrar una decisión."
        />
      )}
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  footnote: { ...typography.caption12, color: palette.neutral[500] },
});
