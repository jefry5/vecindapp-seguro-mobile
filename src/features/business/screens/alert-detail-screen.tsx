import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import {
  dismissalReasonLabels,
  eventTypeLabel,
  fetchEvent,
  formatEventTime,
  priorityNames,
  reviewStatusLabels,
  type DismissalReason,
  type EventDetail,
  useEventQuery,
} from '@/features/events';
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

type AlertViewProps = { event: EventDetail; onOpenEvidence: () => void };

export function AlertDetailScreen() {
  const router = useRouter();
  const { alertaId } = useLocalSearchParams<{ alertaId: string }>();
  const detail = useEventQuery(() => fetchEvent(alertaId), alertaId);

  const openEvidence = () =>
    router.push({ pathname: '/alertas/[alertaId]/evidencia', params: { alertaId } });

  if (!detail.data) {
    return (
      <ScreenLayout>
        <SectionHeader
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
    <ScreenLayout
      hero={
        <HeroHeader
          onBack={() => router.back()}
          eyebrow="Detalle de alerta"
          title={eventTypeLabel(event.type)}
          subtitle={`${event.camera.name} · ${formatEventTime(event.occurredAt)}`}
        >
          <View style={styles.statusRow}>
            <HeroStatus
              tone={event.severity === 'high' ? 'critical' : 'attention'}
              label={`Prioridad ${priorityNames[event.severity]}`}
            />
            <HeroStatus tone="attention" label={reviewStatusLabels.pending} />
          </View>
        </HeroHeader>
      }
      actions={<Button label="Ver evidencia" onPress={onOpenEvidence} />}
    >
      <StepProgress steps={['Detectada', 'Con la autoridad', 'Decisión']} current={1} />
      <ContextPanel
        tone="light"
        eyebrow="ESTADO DE LA REVISIÓN"
        title="Aún no es un incidente confirmado"
        description="Puedes ver el clip de tu negocio. Solo la autoridad confirma o descarta."
      />
    </ScreenLayout>
  );
}

const decisionLabels = {
  confirmed: 'Confirmada',
  dismissed: 'Descartada',
} as const;

function ReviewedAlert({ event, onOpenEvidence }: AlertViewProps) {
  const router = useRouter();
  const reason = event.decision?.reason as DismissalReason | null | undefined;
  const outcome = event.decision?.outcome;

  return (
    <ScreenLayout
      hero={
        <HeroHeader
          onBack={() => router.back()}
          eyebrow="Verificación de la autoridad"
          title={eventTypeLabel(event.type)}
          subtitle={`${event.camera.name} · ${formatEventTime(event.occurredAt)}`}
        >
          <View style={styles.statusRow}>
            <HeroStatus
              tone={event.reviewStatus === 'confirmed' ? 'critical' : 'positive'}
              label={reviewStatusLabels[event.reviewStatus]}
            />
          </View>
        </HeroHeader>
      }
      actions={<Button label="Ver evidencia" variant="secondary" onPress={onOpenEvidence} />}
    >
      <StepProgress
        steps={['Detectada', 'Revisada', outcome ? decisionLabels[outcome] : 'Decisión']}
        current={outcome ? 3 : 2}
      />
      {(reason || event.decision?.observation) && (
        <ContextPanel
          tone="light"
          eyebrow="DECISIÓN DE LA AUTORIDAD"
          title={reason ? (dismissalReasonLabels[reason] ?? 'Motivo registrado') : 'Observación'}
          description={event.decision?.observation ?? 'Sin observación adicional.'}
        />
      )}
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  statusRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing[8] },
});
