import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import {
  AlertCard,
  BellIcon,
  ContextPanel,
  FilterRow,
  RecordCard,
  ResultState,
  ScreenLayout,
  SectionHeader,
} from '@/shared/components';
import { palette, typography } from '@/shared/theme';

import {
  REVIEW_DESCRIPTION,
  reviewActionLabels,
  reviewLabels,
  severityLabels,
} from '../review-labels';
import { useSimulatedAuthorityScenario } from '../simulation/authority-session';
import {
  latestReviewedSimulatedIncident,
  pendingSimulatedIncidents,
} from '../simulation/review-data';

type IncidentFilter = 'all' | 'pending' | 'history';

const filters = [
  { value: 'all', label: 'Todas' },
  { value: 'pending', label: 'Pendientes' },
  { value: 'history', label: 'Historial' },
] as const satisfies readonly { value: IncidentFilter; label: string }[];

const ICON_SIZE = 24;
const BELL_STROKE = 1.65;

export function IncidentsScreen() {
  const router = useRouter();
  const scenario = useSimulatedAuthorityScenario();
  const [filter, setFilter] = useState<Exclude<IncidentFilter, 'history'>>('all');

  if (scenario === 'first-use') {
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

  const reviewed = latestReviewedSimulatedIncident;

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
      {pendingSimulatedIncidents.map((incident) => (
        <AlertCard
          key={incident.id}
          priority={incident.priority}
          severityLabel={severityLabels[incident.priority]}
          title={incident.title}
          description={`${incident.place} · ${incident.time}`}
          status="Revisión pendiente"
          actionLabel={reviewActionLabels[incident.priority]}
          onPress={() =>
            router.push({
              pathname: '/autoridad/incidencias/[incidenciaId]',
              params: { incidenciaId: incident.id },
            })
          }
        />
      ))}
      {filter === 'all' && reviewed ? (
        <>
          <RecordCard
            title={reviewed.title}
            description={`${reviewed.place} · ${reviewed.time}`}
            badge={reviewLabels[reviewed.review]}
            icon={
              <BellIcon color={palette.neutral[500]} size={ICON_SIZE} strokeWidth={BELL_STROKE} />
            }
            onPress={() =>
              router.push(
                {
                  pathname: '/autoridad/historial/[incidenciaId]',
                  params: { incidenciaId: reviewed.id },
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
