import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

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
  FeedbackBanner,
  FeedbackToast,
  FilterRow,
  LoadingIndicator,
  ScreenLayout,
  SectionHeader,
  TextField,
  type FeedbackToastTone,
} from '@/shared/components';
import { palette, spacing, typography } from '@/shared/theme';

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

function reviewingTitle(names: string[]) {
  const [first, ...rest] = names;
  if (rest.length === 0) return `${first} también está revisando esta incidencia`;
  return `${first} y ${rest.length} más también están revisando esta incidencia`;
}

export function IncidentEvidenceScreen() {
  const router = useRouter();
  const { incidenciaId } = useLocalSearchParams<{ incidenciaId: string }>();
  const detail = useEventQuery(() => fetchEvent(incidenciaId), incidenciaId);
  const event = detail.data;

  if (!event) {
    return (
      <ScreenLayout>
        <SectionHeader
          context="AUTORIDAD · INCIDENCIAS"
          title="Evidencia"
          description={REVIEW_DESCRIPTION}
          onBack={() => router.back()}
        />
        {detail.error ? (
          <Button label="Reintentar" variant="secondary" onPress={detail.reload} />
        ) : (
          <LoadingIndicator accessibilityLabel="Cargando evidencia" />
        )}
      </ScreenLayout>
    );
  }

  if (event.reviewStatus !== 'pending') {
    return (
      <ScreenLayout
        actions={
          <Button
            label="Volver al historial"
            onPress={() => router.dismissTo('/autoridad/historial')}
          />
        }
      >
        <SectionHeader
          context="AUTORIDAD · HISTORIAL"
          title="Evidencia"
          description={REVIEW_DESCRIPTION}
          onBack={() => router.back()}
        />
        <EvidencePlayer eventId={event.id} evidence={event.evidence} />
        <SignalsPanel signals={eventTypeLabel(event.type)} />
      </ScreenLayout>
    );
  }

  return <PendingEvidence event={event} onStale={detail.reload} />;
}

function PendingEvidence({ event, onStale }: { event: EventDetail; onStale: () => void }) {
  const router = useRouter();
  const idempotencyKeyFor = useIdempotencyKey();
  const [dismissing, setDismissing] = useState(false);
  const [reason, setReason] = useState<DismissalReason>('incorrect_detection');
  const [observation, setObservation] = useState('');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const reviewers = useReviewPresence(event.id);

  const decide = async (decision: DecisionInput) => {
    if (saving) return;
    setSaving(true);
    setFeedback(null);
    try {
      await decideEvent(event, decision, idempotencyKeyFor({ id: event.id, ...decision }));
      refreshEvents();
      router.replace(
        { pathname: '/autoridad/historial/[incidenciaId]', params: { incidenciaId: event.id } },
        { withAnchor: true },
      );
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
      <SectionHeader
        context="AUTORIDAD · INCIDENCIAS"
        title="Evidencia"
        description={REVIEW_DESCRIPTION}
        onBack={() => router.back()}
      />
      {reviewers.length > 0 && (
        <FeedbackBanner
          tone="warning"
          title={reviewingTitle(reviewers.map((reviewer) => reviewer.name))}
          description="Coordina antes de decidir: solo vale la primera decisión registrada."
        />
      )}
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
  hint: { ...typography.caption12, color: palette.neutral[500] },
  dismissal: { gap: spacing[12] },
  dismissalTitle: { ...typography.label14, color: palette.neutral[900] },
});
