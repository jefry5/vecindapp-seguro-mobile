import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import {
  dismissalReasonLabels,
  fetchEvent,
  formatEventTime,
  type DismissalReason,
  useEventQuery,
} from '@/features/events';
import {
  Button,
  ContextPanel,
  FeedbackBanner,
  InfoList,
  LoadingIndicator,
  ScreenLayout,
  SectionHeader,
  StatusPill,
  type InfoRow,
} from '@/shared/components';
import { palette, typography } from '@/shared/theme';

import { ReviewTimeline } from '../components/review-timeline';
import { RouteLinks } from '../components/route-links';
import { REVIEW_DESCRIPTION, reviewLabels } from '../review-labels';

const decisionSteps = {
  confirmed: '4 · Incidencia confirmada',
  dismissed: '4 · Alerta descartada',
} as const;

export function ReviewStatusScreen() {
  const router = useRouter();
  const { incidenciaId } = useLocalSearchParams<{ incidenciaId: string }>();
  const detail = useEventQuery(() => fetchEvent(incidenciaId), incidenciaId);
  const event = detail.data;
  const corrected = event?.reviewStatus === 'pending';

  const steps: InfoRow[] = [
    { text: '1 · Detectada en el video de la cámara', style: 'step' },
    { text: '2 · Alerta enviada a la app', style: 'step' },
    { text: '3 · Evidencia revisada por una persona', style: 'step' },
  ];
  if (event?.decision && !corrected)
    steps.push({ text: decisionSteps[event.decision.outcome], style: 'stepDone' });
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

  return (
    <ScreenLayout actions={actions}>
      <SectionHeader
        context="AUTORIDAD · HISTORIAL"
        title="Estado de alerta"
        description={REVIEW_DESCRIPTION}
        onBack={() => router.back()}
      />
      {event ? (
        <>
          <StatusPill
            label={reviewLabels[event.reviewStatus]}
            tone={corrected ? 'pending' : 'resolved'}
          />
          <Text accessibilityRole="header" style={styles.title}>
            {corrected ? 'Devuelta a revisión' : 'Revisión completada'}
          </Text>
          <Text style={styles.description}>
            {`${event.camera.name} · ${formatEventTime(event.occurredAt)}`}
          </Text>
          {corrected ? (
            <FeedbackBanner
              tone="info"
              title="Pendiente de una nueva decisión"
              description="La decisión anterior se conserva en la trazabilidad. Revisa la evidencia y decide otra vez."
            />
          ) : (
            <InfoList rows={steps} />
          )}
          {event.reviewStatus === 'confirmed' && event.businessPoint && (
            <RouteLinks destination={event.businessPoint} />
          )}
          {event.decision && !corrected && (
            <ContextPanel
              tone="light"
              eyebrow={`DECISIÓN · ${event.decision.actorName.toUpperCase()}`}
              title={
                reason ? (dismissalReasonLabels[reason] ?? 'Motivo registrado') : 'Observación'
              }
              description={event.decision.observation ?? 'Sin observación adicional.'}
            />
          )}
          <ReviewTimeline activity={event.activity} />
        </>
      ) : detail.error ? (
        <Button label="Reintentar" variant="secondary" onPress={detail.reload} />
      ) : (
        <LoadingIndicator accessibilityLabel="Cargando estado" />
      )}
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.signalHeading28, color: palette.midnight[900] },
  description: { ...typography.signalBody14Comfortable, color: palette.neutral[500] },
});
