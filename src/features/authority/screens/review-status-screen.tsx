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
  InfoList,
  LoadingIndicator,
  ScreenLayout,
  SectionHeader,
  StatusPill,
  type InfoRow,
} from '@/shared/components';
import { palette, typography } from '@/shared/theme';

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

  const steps: InfoRow[] = [
    { text: '1 · Detectada por el dispositivo local', style: 'step' },
    { text: '2 · Alerta enviada a la app', style: 'step' },
    { text: '3 · Evidencia revisada por una persona', style: 'step' },
  ];
  if (event?.decision)
    steps.push({ text: decisionSteps[event.decision.outcome], style: 'stepDone' });
  const reason = event?.decision?.reason as DismissalReason | null | undefined;

  return (
    <ScreenLayout
      actions={
        event ? (
          <Button
            label="Ver evidencia"
            variant="secondary"
            onPress={() =>
              router.push({
                pathname: '/autoridad/historial/[incidenciaId]/evidencia',
                params: { incidenciaId },
              })
            }
          />
        ) : undefined
      }
    >
      <SectionHeader
        context="AUTORIDAD · HISTORIAL"
        title="Estado de alerta"
        description={REVIEW_DESCRIPTION}
        onBack={() => router.back()}
      />
      {event ? (
        <>
          <StatusPill label={reviewLabels[event.reviewStatus]} tone="resolved" />
          <Text accessibilityRole="header" style={styles.title}>
            Revisión completada
          </Text>
          <Text style={styles.description}>
            {`${event.camera.name} · ${formatEventTime(event.occurredAt)}`}
          </Text>
          <InfoList rows={steps} />
          {event.reviewStatus === 'confirmed' && event.businessPoint && (
            <RouteLinks destination={event.businessPoint} />
          )}
          {event.decision && (
            <ContextPanel
              tone="light"
              eyebrow={`DECISIÓN · ${event.decision.actorName.toUpperCase()}`}
              title={
                reason ? (dismissalReasonLabels[reason] ?? 'Motivo registrado') : 'Observación'
              }
              description={event.decision.observation ?? 'Sin observación adicional.'}
            />
          )}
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
