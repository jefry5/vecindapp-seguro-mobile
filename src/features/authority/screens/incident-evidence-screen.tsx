import { useLocalSearchParams, usePathname, useRouter } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useSession } from '@/features/auth';
import {
  decideEvent,
  dismissalReasonLabels,
  EvidencePlayer,
  eventTypeLabel,
  fetchEvent,
  refreshEvents,
  type DecisionInput,
  type DismissalReason,
  type EventDetail,
  useEventQuery,
} from '@/features/events';
import { isApiError, useIdempotencyKey } from '@/shared/api';
import {
  Button,
  FeedbackToast,
  FilterRow,
  LoadingIndicator,
  ScreenLayout,
  SectionHeader,
  TextField,
  type FeedbackToastTone,
  QueryFeedback,
} from '@/shared/components';
import { palette, spacing, typography } from '@/shared/theme';

import { DecisionOwner, ViewerCount, type ReviewerEntry } from '../components/shared-review';
import { SignalsPanel } from '../components/signals-panel';
import { SlideToConfirm } from '../components/slide-to-confirm';
import { useReviewPresence } from '../hooks/use-review-presence';
import { REVIEW_DESCRIPTION } from '../review-labels';

type Feedback = { tone: FeedbackToastTone; title: string; description: string };

const OBSERVATION_MAX_LENGTH = 1000;

const reasonOptions = (Object.keys(dismissalReasonLabels) as DismissalReason[]).map((value) => ({
  value,
  label: dismissalReasonLabels[value],
}));

const ALREADY_DECIDED: Feedback = {
  tone: 'warning',
  title: 'Otra autoridad ya decidió',
  description: 'Mostramos el estado vigente de este evento.',
};

const SAVE_FAILED: Feedback = {
  tone: 'error',
  title: 'No pudimos guardar tu decisión',
  description: 'El evento sigue pendiente. Revisa tu conexión e inténtalo de nuevo.',
};

// Tras confirmar, «Incidencia confirmada» con el mapa y la ruta (Figma 522:7392).
function openConfirmed(router: ReturnType<typeof useRouter>, incidenciaId: string) {
  router.push({
    pathname: '/autoridad/incidencias/[incidenciaId]/confirmada',
    params: { incidenciaId },
  });
}

export function IncidentEvidenceScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const session = useSession();
  const { incidenciaId } = useLocalSearchParams<{ incidenciaId: string }>();
  const detail = useEventQuery(() => fetchEvent(incidenciaId), incidenciaId);
  const event = detail.data;
  const fromHistory = pathname.startsWith('/autoridad/historial');
  const account = session.status === 'signed-in' ? session.account : null;
  // Presencia durante la revisión, también en solo lectura (Figma 502:6962).
  const others = useReviewPresence(incidenciaId, !fromHistory);
  const reviewers: ReviewerEntry[] = [
    ...(account ? [{ name: account.name, isSelf: true }] : []),
    ...others.map((other) => ({ name: other.name, isSelf: false })),
  ];

  const header = (
    <SectionHeader
      context={fromHistory ? 'AUTORIDAD · HISTORIAL' : 'AUTORIDAD · INCIDENCIAS'}
      title="Evidencia"
      description={REVIEW_DESCRIPTION}
      onBack={() => router.back()}
      accessory={!fromHistory && reviewers.length > 0 && <ViewerCount reviewers={reviewers} />}
    />
  );

  if (!event) {
    return (
      <ScreenLayout>
        {header}
        {
          <QueryFeedback
            loading={!detail.error}
            error={detail.error}
            onRetry={detail.reload}
            loadingLabel="Cargando evidencia"
          />
        }
      </ScreenLayout>
    );
  }

  if (event.reviewStatus === 'pending') {
    return <PendingEvidence event={event} header={header} onStale={detail.reload} />;
  }

  if (fromHistory) {
    return (
      <ScreenLayout
        actions={
          <Button
            label="Volver al historial"
            onPress={() => router.dismissTo('/autoridad/historial')}
          />
        }
      >
        {header}
        <EvidencePlayer eventId={event.id} evidence={event.evidence} />
        <SignalsPanel signals={eventTypeLabel(event.type)} />
      </ScreenLayout>
    );
  }

  return (
    <DecidedEvidence
      event={event}
      header={header}
      decidedByMe={!!account && event.decision?.actorId === account.id}
    />
  );
}

type DecidedEvidenceProps = { event: EventDetail; header: ReactNode; decidedByMe: boolean };

// Decisión aceptada: el video sigue visible y la incidencia queda en solo lectura.
function DecidedEvidence({ event, header, decidedByMe }: DecidedEvidenceProps) {
  const router = useRouter();
  const backToIncidents = (
    <Button
      label="Volver a incidencias"
      variant="secondary"
      onPress={() => router.dismissTo('/autoridad/incidencias')}
    />
  );
  const openStatus = () =>
    event.reviewStatus === 'confirmed'
      ? openConfirmed(router, event.id)
      : router.push(
          { pathname: '/autoridad/historial/[incidenciaId]', params: { incidenciaId: event.id } },
          { withAnchor: true },
        );

  return (
    <ScreenLayout
      actions={
        decidedByMe ? (
          <>
            {/* Tras confirmar se pasa al mapa; tras descartar, aquí queda constancia de la decisión. */}
            {event.reviewStatus === 'dismissed' && event.decision && (
              <DecisionOwner decision={event.decision} />
            )}
            <Button
              label={event.reviewStatus === 'confirmed' ? 'Abrir mapa y ruta' : 'Ver estado'}
              onPress={openStatus}
            />
            {backToIncidents}
            <Text style={styles.hint}>
              Las demás autoridades verán la incidencia en solo lectura.
            </Text>
          </>
        ) : (
          <>
            {event.decision && <DecisionOwner decision={event.decision} />}
            {backToIncidents}
            <Text style={styles.hint}>
              La decisión está cerrada. Puedes seguir viendo el video.
            </Text>
          </>
        )
      }
    >
      {header}
      <EvidencePlayer eventId={event.id} evidence={event.evidence} />
      <SignalsPanel signals={eventTypeLabel(event.type)} />
    </ScreenLayout>
  );
}

type PendingEvidenceProps = { event: EventDetail; header: ReactNode; onStale: () => void };

function PendingEvidence({ event, header, onStale }: PendingEvidenceProps) {
  const router = useRouter();
  const idempotencyKeyFor = useIdempotencyKey();
  const [dismissing, setDismissing] = useState(false);
  const [reason, setReason] = useState<DismissalReason>('incorrect_detection');
  const [observation, setObservation] = useState('');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  // Tras decidir, la pantalla se recarga y muestra la decisión en solo lectura (Figma 502:7105).
  const decide = async (decision: DecisionInput) => {
    if (saving) return;
    setSaving(true);
    setFeedback(null);
    try {
      await decideEvent(event, decision, idempotencyKeyFor({ id: event.id, ...decision }));
      refreshEvents();
      if (decision.outcome === 'confirmed') openConfirmed(router, event.id);
    } catch (error) {
      const conflict = isApiError(error) && error.status === 409;
      setFeedback(conflict ? ALREADY_DECIDED : SAVE_FAILED);
      if (conflict) onStale();
    } finally {
      setSaving(false);
    }
  };

  const trimmedObservation = observation.trim() || undefined;

  return (
    <ScreenLayout
      actions={
        <>
          {feedback && <FeedbackToast {...feedback} onDismiss={() => setFeedback(null)} />}
          {saving && <LoadingIndicator accessibilityLabel="Guardando decisión" />}
          {dismissing ? (
            <>
              <Button
                label={saving ? 'Guardando…' : 'Confirmar descarte'}
                disabled={saving}
                onPress={() =>
                  decide({ outcome: 'dismissed', reason, observation: trimmedObservation })
                }
              />
              <Button
                label="Volver"
                variant="secondary"
                disabled={saving}
                onPress={() => setDismissing(false)}
              />
            </>
          ) : (
            <>
              <SlideToConfirm
                label="Desliza para confirmar"
                disabled={saving}
                onConfirm={() => decide({ outcome: 'confirmed' })}
              />
              <Button
                label="Descartar alerta"
                variant="secondary"
                disabled={saving}
                onPress={() => setDismissing(true)}
              />
              <Text style={styles.hint}>Revisa el clip y desliza para confirmar.</Text>
            </>
          )}
        </>
      }
    >
      {header}
      <EvidencePlayer eventId={event.id} evidence={event.evidence} />
      <SignalsPanel signals={eventTypeLabel(event.type)} />
      {dismissing && (
        <View style={styles.dismissal}>
          <Text style={styles.dismissalTitle}>Motivo del descarte</Text>
          <FilterRow options={reasonOptions} selected={reason} onSelect={setReason} />
          <TextField
            label="Observación (opcional)"
            placeholder="Describe lo que observaste"
            density="compact"
            multiline
            value={observation}
            maxLength={OBSERVATION_MAX_LENGTH}
            onChangeText={setObservation}
          />
        </View>
      )}
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  hint: { ...typography.signalBody13Comfortable, color: palette.neutral[600] },
  dismissal: { gap: spacing[12] },
  dismissalTitle: { ...typography.label14, color: palette.neutral[900] },
});
