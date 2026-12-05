import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';

import {
  correctEvent,
  dismissalReasonLabels,
  fetchEvent,
  refreshEvents,
  type Decision,
  type DismissalReason,
  type EventDetail,
  useEventQuery,
} from '@/features/events';
import { isApiError, useIdempotencyKey } from '@/shared/api';
import {
  Button,
  ContextPanel,
  FeedbackBanner,
  FeedbackToast,
  LoadingIndicator,
  ScreenLayout,
  SectionHeader,
  TextField,
  type FeedbackToastTone,
  QueryFeedback,
} from '@/shared/components';

import { reviewLabels } from '../review-labels';

type Feedback = { tone: FeedbackToastTone; title: string; description: string };

const REASON_MAX_LENGTH = 1000;

const CHANGED: Feedback = {
  tone: 'warning',
  title: 'La incidencia cambió',
  description: 'Otra autoridad la actualizó. Revisa su estado vigente antes de corregir.',
};

const SAVE_FAILED: Feedback = {
  tone: 'error',
  title: 'No pudimos registrar la corrección',
  description: 'La decisión sigue vigente. Revisa tu conexión e inténtalo de nuevo.',
};

export function CorrectDecisionScreen() {
  const router = useRouter();
  const { incidenciaId } = useLocalSearchParams<{ incidenciaId: string }>();
  const detail = useEventQuery(() => fetchEvent(incidenciaId), incidenciaId);
  const event = detail.data;

  if (event?.decision && event.reviewStatus !== 'pending') {
    return <CorrectionForm event={event} decision={event.decision} onStale={detail.reload} />;
  }

  return (
    <ScreenLayout
      actions={
        event ? (
          <Button label="Volver" variant="secondary" onPress={() => router.back()} />
        ) : undefined
      }
    >
      <SectionHeader
        context="AUTORIDAD · HISTORIAL"
        title="Corregir decisión"
        onBack={() => router.back()}
      />
      {event ? (
        <FeedbackBanner
          tone="info"
          title="No hay una decisión que corregir"
          description="La incidencia ya está pendiente de revisión."
        />
      ) : (
        <QueryFeedback
          loading={!detail.error}
          error={detail.error}
          onRetry={detail.reload}
          loadingLabel="Cargando incidencia"
        />
      )}
    </ScreenLayout>
  );
}

type CorrectionFormProps = { event: EventDetail; decision: Decision; onStale: () => void };

function CorrectionForm({ event, decision, onStale }: CorrectionFormProps) {
  const router = useRouter();
  const idempotencyKeyFor = useIdempotencyKey();
  const [reason, setReason] = useState('');
  const [reasonError, setReasonError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const dismissal = decision.reason as DismissalReason | null;

  const submit = async () => {
    const trimmed = reason.trim();
    if (!trimmed) {
      setReasonError('Explica por qué corriges la decisión.');
      return;
    }
    if (saving) return;
    setSaving(true);
    setFeedback(null);
    try {
      await correctEvent(event, trimmed, idempotencyKeyFor({ id: event.id, reason: trimmed }));
      refreshEvents();
      router.back();
    } catch (error) {
      const changed = isApiError(error) && (error.status === 409 || error.status === 422);
      setFeedback(changed ? CHANGED : SAVE_FAILED);
      if (changed) onStale();
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScreenLayout
      actions={
        <>
          {feedback && <FeedbackToast {...feedback} onDismiss={() => setFeedback(null)} />}
          {saving && <LoadingIndicator accessibilityLabel="Registrando corrección" />}
          <Button
            label={saving ? 'Registrando…' : 'Devolver a pendiente'}
            disabled={saving}
            onPress={submit}
          />
          <Button
            label="Cancelar"
            variant="secondary"
            disabled={saving}
            onPress={() => router.back()}
          />
        </>
      }
    >
      <SectionHeader
        context="AUTORIDAD · HISTORIAL"
        title="Corregir decisión"
        description="La incidencia vuelve a pendiente para revisarla otra vez."
        onBack={() => router.back()}
      />
      <ContextPanel
        tone="light"
        eyebrow={`DECISIÓN VIGENTE · ${decision.actorName.toUpperCase()}`}
        title={
          dismissal
            ? `${reviewLabels[event.reviewStatus]} · ${dismissalReasonLabels[dismissal] ?? 'Motivo registrado'}`
            : reviewLabels[event.reviewStatus]
        }
        description={decision.observation ?? 'Sin observación adicional.'}
      />
      <TextField
        label="Motivo de la corrección"
        placeholder="Ej.: Se confirmó por error al revisar otra cámara"
        multiline
        value={reason}
        maxLength={REASON_MAX_LENGTH}
        error={reasonError}
        disabled={saving}
        onChangeText={(text) => {
          setReason(text);
          if (reasonError) setReasonError(null);
        }}
      />
      <FeedbackBanner
        tone="info"
        title="Queda registrado"
        description="La decisión anterior no se borra. La corrección se guarda con tu nombre y motivo, y el negocio recibe la actualización."
      />
    </ScreenLayout>
  );
}
