import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';

import { palette } from '@/shared/theme';

import { reviewLabels } from '../alert-labels';
import { BusinessScreen } from '../components/business-screen';
import { FilterRow } from '../components/filter-row';
import { BellIcon, ShieldAlertIcon } from '../components/icons';
import { ListHeader } from '../components/list-header';
import { RecordCard } from '../components/record-card';
import { SourceTabs, type AlertSource } from '../components/source-tabs';
import {
  activeAlertCounts,
  closedSimulatedNearbyNotices,
  reviewedSimulatedAlerts,
  type AlertReview,
} from '../simulation/monitoring-data';

type ReviewFilter = 'all' | Extract<AlertReview, 'confirmed' | 'dismissed'>;

const filters = [
  { value: 'all', label: 'Todos' },
  { value: 'confirmed', label: 'Confirmadas' },
  { value: 'dismissed', label: 'Descartadas' },
] as const satisfies readonly { value: ReviewFilter; label: string }[];

const ICON_SIZE = 24;
const BELL_STROKE = 1.65;
const SHIELD_STROKE = 1.8;

export function AlertHistoryScreen() {
  const router = useRouter();
  const { origen } = useLocalSearchParams<{ origen?: AlertSource }>();
  const source: AlertSource = origen === 'cerca' ? 'cerca' : 'negocio';
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const alerts = reviewedSimulatedAlerts.filter(
    (alert) => filter === 'all' || alert.review === filter,
  );

  return (
    <BusinessScreen gap={16}>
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
          {alerts.map((alert) => (
            <RecordCard
              key={alert.id}
              title={alert.title}
              context="Tu negocio"
              description={`${alert.place} · ${alert.time}`}
              badge={reviewLabels[alert.review]}
              tone={alert.review === 'confirmed' ? 'positive' : 'neutral'}
              icon={
                <BellIcon color={palette.neutral[500]} size={ICON_SIZE} strokeWidth={BELL_STROKE} />
              }
              onPress={() =>
                router.push({ pathname: '/alertas/[alertaId]', params: { alertaId: alert.id } })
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
    </BusinessScreen>
  );
}
