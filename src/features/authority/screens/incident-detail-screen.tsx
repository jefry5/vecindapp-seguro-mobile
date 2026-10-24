import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { eventTypeLabel, fetchEvent, formatEventTime } from '@/features/events';
import { useApiQuery } from '@/shared/api';
import {
  Button,
  ContextPanel,
  InfoList,
  LoadingIndicator,
  ScreenLayout,
  SectionHeader,
  StatusPill,
} from '@/shared/components';
import { palette, typography } from '@/shared/theme';

import { priorityDetails, REVIEW_DESCRIPTION, reviewLabels } from '../review-labels';

export function IncidentDetailScreen() {
  const router = useRouter();
  const { incidenciaId } = useLocalSearchParams<{ incidenciaId: string }>();
  const detail = useApiQuery(() => fetchEvent(incidenciaId), incidenciaId);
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

  return (
    <ScreenLayout
      actions={event ? <Button label="Ver evidencia" onPress={openEvidence} /> : undefined}
    >
      <SectionHeader
        context="AUTORIDAD · INCIDENCIAS"
        title="Detalle de alerta"
        description={REVIEW_DESCRIPTION}
        onBack={() => router.back()}
      />
      {event ? (
        <>
          <StatusPill label={reviewLabels.pending} tone="pending" />
          <Text accessibilityRole="header" style={styles.title}>
            {eventTypeLabel(event.type)}
          </Text>
          <Text style={styles.description}>
            Se detectaron señales que necesitan revisión humana.
          </Text>
          <InfoList
            rows={[
              { text: `${event.business.name} · ${event.camera.name}`, style: 'heading' },
              { text: formatEventTime(event.occurredAt), style: 'meta' },
              {
                text: priorityDetails[event.severity],
                style: event.severity === 'high' ? 'priorityHigh' : 'priorityMedium',
              },
            ]}
          />
          <ContextPanel
            tone="light"
            eyebrow="TU ESPACIO SEGURO"
            title="Aún no es un incidente confirmado"
            description="Examina el clip y el contexto antes de decidir."
          />
        </>
      ) : detail.error ? (
        <Button label="Reintentar" variant="secondary" onPress={detail.reload} />
      ) : (
        <LoadingIndicator accessibilityLabel="Cargando incidencia" />
      )}
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.signalHeading28, color: palette.midnight[900] },
  description: { ...typography.signalBody14Comfortable, color: palette.neutral[500] },
});
