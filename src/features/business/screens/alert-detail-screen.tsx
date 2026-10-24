import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import {
  dismissalReasonLabels,
  eventTypeLabel,
  fetchEvent,
  formatEventTime,
  priorityNames,
  reviewStatusLabels,
  type DismissalReason,
  type EventDetail,
} from '@/features/events';
import { useApiQuery } from '@/shared/api';
import {
  Button,
  ContextPanel,
  InfoList,
  ScreenLayout,
  SectionHeader,
  StatusPill,
  type InfoRow,
} from '@/shared/components';
import { palette, typography } from '@/shared/theme';

import { QueryFeedback } from '../components/query-feedback';

type AlertViewProps = { event: EventDetail; onOpenEvidence: () => void };

export function AlertDetailScreen() {
  const router = useRouter();
  const { alertaId } = useLocalSearchParams<{ alertaId: string }>();
  const detail = useApiQuery(() => fetchEvent(alertaId), alertaId);

  const openEvidence = () =>
    router.push({ pathname: '/alertas/[alertaId]/evidencia', params: { alertaId } });

  if (!detail.data) {
    return (
      <ScreenLayout>
        <SectionHeader
          context="NEGOCIO · ALERTAS"
          title="Detalle de alerta"
          description="Tu espacio seguro"
          onBack={() => router.back()}
        />
        <QueryFeedback loading={detail.loading} error={detail.error} onRetry={detail.reload} />
      </ScreenLayout>
    );
  }

  return detail.data.reviewStatus === 'pending' ? (
    <PendingAlert event={detail.data} onOpenEvidence={openEvidence} />
  ) : (
    <ReviewedAlert event={detail.data} onOpenEvidence={openEvidence} />
  );
}

function PendingAlert({ event, onOpenEvidence }: AlertViewProps) {
  const router = useRouter();

  return (
    <ScreenLayout actions={<Button label="Ver evidencia" onPress={onOpenEvidence} />}>
      <SectionHeader
        context="NEGOCIO · ALERTAS"
        title="Detalle de alerta"
        description={`${event.business.name} · tu espacio seguro`}
        onBack={() => router.back()}
      />
      <StatusPill label={reviewStatusLabels.pending} tone="pending" />
      <Text accessibilityRole="header" style={styles.title}>
        {eventTypeLabel(event.type)}
      </Text>
      <Text style={styles.description}>
        Se detectaron señales de riesgo. La autoridad verificará la incidencia.
      </Text>
      <InfoList
        rows={[
          { text: `${event.business.name} · ${event.camera.name}`, style: 'heading' },
          { text: formatEventTime(event.occurredAt), style: 'meta' },
          {
            text: `Prioridad ${priorityNames[event.severity]} · ${reviewStatusLabels.pending}`,
            style: event.severity === 'high' ? 'priorityHigh' : 'priorityMedium',
          },
        ]}
      />
      <ContextPanel
        tone="light"
        eyebrow="TU ESPACIO SEGURO"
        title="Aún no es un incidente confirmado"
        description="Consulta los detalles y el clip de tu negocio. Solo la autoridad puede confirmar o descartar."
      />
    </ScreenLayout>
  );
}

const decisionSteps = {
  confirmed: '4 · Confirmada por la autoridad',
  dismissed: '4 · Descartada por la autoridad',
} as const;

function ReviewedAlert({ event, onOpenEvidence }: AlertViewProps) {
  const router = useRouter();
  const steps: InfoRow[] = [
    { text: '1 · Detectada por el dispositivo local', style: 'step' },
    { text: '2 · Alerta enviada a la app', style: 'step' },
    { text: '3 · Evidencia revisada por la autoridad', style: 'step' },
  ];
  if (event.decision)
    steps.push({ text: decisionSteps[event.decision.outcome], style: 'stepDone' });
  const reason = event.decision?.reason as DismissalReason | null | undefined;

  return (
    <ScreenLayout
      actions={<Button label="Ver evidencia" variant="secondary" onPress={onOpenEvidence} />}
    >
      <SectionHeader
        context="NEGOCIO · ALERTAS"
        title="Estado de alerta"
        description={`${event.business.name} · tu espacio seguro`}
        onBack={() => router.back()}
      />
      <StatusPill label={reviewStatusLabels[event.reviewStatus]} tone="resolved" />
      <Text accessibilityRole="header" style={styles.title}>
        Verificación de la autoridad
      </Text>
      <Text style={styles.description}>
        {`${event.camera.name} · ${formatEventTime(event.occurredAt)}`}
      </Text>
      <InfoList rows={steps} />
      {(reason || event.decision?.observation) && (
        <ContextPanel
          tone="light"
          eyebrow="TU ESPACIO SEGURO"
          title={reason ? (dismissalReasonLabels[reason] ?? 'Motivo registrado') : 'Observación'}
          description={event.decision?.observation ?? 'Sin observación adicional.'}
        />
      )}
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.signalHeading28, color: palette.midnight[900] },
  description: { ...typography.signalBody14Comfortable, color: palette.neutral[500] },
});
