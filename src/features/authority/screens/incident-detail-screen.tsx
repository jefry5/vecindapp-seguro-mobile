import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { eventTypeLabel, fetchEvent, formatEventTime, useEventQuery } from '@/features/events';
import {
  Button,
  ContextPanel,
  HeroHeader,
  HeroStatus,
  QueryFeedback,
  ScreenLayout,
  SectionHeader,
  StepProgress,
} from '@/shared/components';
import { spacing } from '@/shared/theme';

import { priorityDetails, reviewLabels } from '../review-labels';

export function IncidentDetailScreen() {
  const router = useRouter();
  const { incidenciaId } = useLocalSearchParams<{ incidenciaId: string }>();
  const detail = useEventQuery(() => fetchEvent(incidenciaId), incidenciaId);
  const event = detail.data;

  // Ya decidido (por esta u otra autoridad): se muestra su estado en Historial.
  if (event && event.reviewStatus !== 'pending') {
    return (
      <Redirect
        href={{ pathname: '/autoridad/historial/[incidenciaId]', params: { incidenciaId } }}
      />
    );
  }

  const openEvidence = () =>
    router.push({
      pathname: '/autoridad/incidencias/[incidenciaId]/evidencia',
      params: { incidenciaId },
    });

  if (!event) {
    return (
      <ScreenLayout>
        <SectionHeader title="Detalle de alerta" onBack={() => router.back()} />
        <QueryFeedback
          loading={!detail.error}
          error={detail.error}
          onRetry={detail.reload}
          loadingLabel="Cargando incidencia"
        />
      </ScreenLayout>
    );
  }

  // Lo esencial (qué, dónde, cuándo, prioridad) va en la banda; el cuerpo solo explica el paso.
  return (
    <ScreenLayout
      hero={
        <HeroHeader
          onBack={() => router.back()}
          eyebrow="Detalle de alerta"
          title={eventTypeLabel(event.type)}
          subtitle={`${event.business.name} · ${event.camera.name} · ${formatEventTime(event.occurredAt)}`}
        >
          <View style={styles.statusRow}>
            <HeroStatus
              tone={event.severity === 'high' ? 'critical' : 'attention'}
              label={priorityDetails[event.severity]}
            />
            <HeroStatus tone="attention" label={reviewLabels.pending} />
          </View>
        </HeroHeader>
      }
      actions={<Button label="Ver evidencia" onPress={openEvidence} />}
    >
      <StepProgress steps={['Detectada', 'Evidencia', 'Decisión']} current={1} />
      <ContextPanel
        tone="light"
        eyebrow="ESTADO DE LA REVISIÓN"
        title="Aún no es un incidente confirmado"
        description="Examina el clip y el contexto antes de decidir."
      />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  statusRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing[8] },
});
