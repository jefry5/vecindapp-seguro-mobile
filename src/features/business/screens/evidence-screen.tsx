import { useLocalSearchParams, useRouter } from 'expo-router';

import { EvidencePlayer, eventTypeLabel, fetchEvent } from '@/features/events';
import { useApiQuery } from '@/shared/api';
import { Button, ContextPanel, ScreenLayout, SectionHeader } from '@/shared/components';

import { QueryFeedback } from '../components/query-feedback';

export function EvidenceScreen() {
  const router = useRouter();
  const { alertaId } = useLocalSearchParams<{ alertaId: string }>();
  const detail = useApiQuery(() => fetchEvent(alertaId), alertaId);
  const event = detail.data;
  const archived = !!event && event.reviewStatus !== 'pending';

  return (
    <ScreenLayout
      actions={
        archived ? (
          <Button
            label="Volver al historial"
            onPress={() => router.dismissTo('/alertas/historial')}
          />
        ) : (
          <Button label="Volver al detalle" onPress={() => router.back()} />
        )
      }
    >
      <SectionHeader
        context={archived ? 'NEGOCIO · HISTORIAL' : 'NEGOCIO · ALERTAS'}
        title="Evidencia"
        description={`Clip breve asociado al evento · ${event?.camera.name ?? ''}`}
        onBack={() => router.back()}
      />
      {event ? (
        <>
          <EvidencePlayer eventId={event.id} evidence={event.evidence} />
          <ContextPanel
            tone="light"
            eyebrow="TU ESPACIO SEGURO"
            title="Señales detectadas"
            description={`${eventTypeLabel(event.type)}. La detección puede equivocarse; la autoridad revisará la evidencia.`}
          />
        </>
      ) : (
        <QueryFeedback loading={detail.loading} error={detail.error} onRetry={detail.reload} />
      )}
    </ScreenLayout>
  );
}
