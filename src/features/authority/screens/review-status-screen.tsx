import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import {
  dismissalReasonLabels,
  eventTypeLabel,
  fetchEvent,
  formatEventTime,
  type DismissalReason,
  useEventQuery,
} from '@/features/events';
import {
  Button,
  ContextPanel,
  FeedbackBanner,
  HeroHeader,
  HeroStatus,
  ScreenLayout,
  SectionHeader,
  StepProgress,
  QueryFeedback,
} from '@/shared/components';
import { spacing } from '@/shared/theme';

import { ReviewTimeline } from '../components/review-timeline';
import { RouteLinks } from '../components/route-links';
import { reviewLabels } from '../review-labels';

const outcomeLabels = {
  confirmed: 'Confirmada',
  dismissed: 'Descartada',
} as const;

export function ReviewStatusScreen() {
  const router = useRouter();
  const { incidenciaId } = useLocalSearchParams<{ incidenciaId: string }>();
  const detail = useEventQuery(() => fetchEvent(incidenciaId), incidenciaId);
  const event = detail.data;
  const corrected = event?.reviewStatus === 'pending';

  const reason = event?.decision?.reason as DismissalReason | null | undefined;

  const openEvidence = () =>
    router.push({
      pathname: '/autoridad/historial/[incidenciaId]/evidencia',
      params: { incidenciaId },
    });

  const actions = !event ? undefined : corrected ? (
    <Button
      label="Revisar de nuevo"
      onPress={() =>
        router.push(
          { pathname: '/autoridad/incidencias/[incidenciaId]', params: { incidenciaId } },
          { withAnchor: true },
        )
      }
    />
  ) : (
    <>
      <Button label="Ver evidencia" variant="secondary" onPress={openEvidence} />
      <Button
        label="Corregir decisión"
        variant="ghost"
        accessibilityHint="Devuelve la incidencia a pendiente para revisarla otra vez"
        onPress={() =>
          router.push({
            pathname: '/autoridad/historial/[incidenciaId]/corregir',
            params: { incidenciaId },
          })
        }
      />
    </>
  );

  if (!event) {
    return (
      <ScreenLayout>
        <SectionHeader title="Estado de alerta" onBack={() => router.back()} />
        <QueryFeedback
          loading={!detail.error}
          error={detail.error}
          onRetry={detail.reload}
          loadingLabel="Cargando estado"
        />
      </ScreenLayout>
    );
  }

  const outcome = corrected ? undefined : event.decision?.outcome;

  return (
    <ScreenLayout
      actions={actions}
      hero={
        <HeroHeader
          onBack={() => router.back()}
          eyebrow={corrected ? 'Devuelta a revisión' : 'Revisión completada'}
          title={eventTypeLabel(event.type)}
          subtitle={`${event.camera.name} · ${formatEventTime(event.occurredAt)}`}
        >
          <View style={styles.statusRow}>
            <HeroStatus
              tone={
                corrected
                  ? 'attention'
                  : event.reviewStatus === 'confirmed'
                    ? 'critical'
                    : 'positive'
              }
              label={reviewLabels[event.reviewStatus]}
            />
          </View>
        </HeroHeader>
      }
    >
      <StepProgress
        steps={['Detectada', 'Revisada', outcome ? outcomeLabels[outcome] : 'Decisión']}
        current={outcome ? 3 : 1}
      />
      {corrected && (
        <FeedbackBanner
          tone="info"
          title="Pendiente de una nueva decisión"
          description="La decisión anterior se conserva en la trazabilidad. Revisa la evidencia y decide otra vez."
        />
      )}
      {event.reviewStatus === 'confirmed' && event.businessPoint && (
        <RouteLinks destination={event.businessPoint} />
      )}
      {event.decision && !corrected && (reason || event.decision.observation) && (
        <ContextPanel
          tone="light"
          eyebrow={`DECISIÓN · ${event.decision.actorName.toUpperCase()}`}
          title={reason ? (dismissalReasonLabels[reason] ?? 'Motivo registrado') : 'Observación'}
          description={event.decision.observation ?? 'Sin observación adicional.'}
        />
      )}
      <ReviewTimeline activity={event.activity} />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  statusRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing[8] },
});
