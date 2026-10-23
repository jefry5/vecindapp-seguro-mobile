import { useRouter } from 'expo-router';
import { useState } from 'react';

import { BellIcon, FilterRow, RecordCard, ScreenLayout, SectionHeader } from '@/shared/components';
import { palette } from '@/shared/theme';

import { reviewLabels } from '../review-labels';
import { reviewedSimulatedIncidents, type IncidentReview } from '../simulation/review-data';

type ReviewFilter = 'all' | Extract<IncidentReview, 'confirmed' | 'dismissed'>;

const filters = [
  { value: 'all', label: 'Todos' },
  { value: 'confirmed', label: 'Confirmadas' },
  { value: 'dismissed', label: 'Descartadas' },
] as const satisfies readonly { value: ReviewFilter; label: string }[];

const ICON_SIZE = 24;
const BELL_STROKE = 1.65;

export function HistoryScreen() {
  const router = useRouter();
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const incidents = reviewedSimulatedIncidents.filter(
    (incident) => filter === 'all' || incident.review === filter,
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
      {incidents.map((incident) => (
        <RecordCard
          key={incident.id}
          title={incident.title}
          description={`${incident.place} · ${incident.time}`}
          badge={reviewLabels[incident.review]}
          tone={incident.review === 'confirmed' ? 'positive' : 'neutral'}
          icon={
            <BellIcon color={palette.neutral[500]} size={ICON_SIZE} strokeWidth={BELL_STROKE} />
          }
          onPress={() =>
            router.push({
              pathname: '/autoridad/historial/[incidenciaId]',
              params: { incidenciaId: incident.id },
            })
          }
        />
      ))}
    </ScreenLayout>
  );
}
