import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import {
  Button,
  ContextPanel,
  InfoList,
  type InfoRow,
  ScreenLayout,
  SectionHeader,
  StatusPill,
} from '@/shared/components';
import { palette, typography } from '@/shared/theme';

import { REVIEW_DESCRIPTION, reviewLabels } from '../review-labels';
import { findSimulatedIncident } from '../simulation/review-data';

const decisionSteps = {
  confirmed: '4 · Incidencia confirmada',
  dismissed: '4 · Alerta descartada',
} as const;

export function ReviewStatusScreen() {
  const router = useRouter();
  const { incidenciaId } = useLocalSearchParams<{ incidenciaId: string }>();
  const incident = findSimulatedIncident(incidenciaId);

  if (!incident || incident.review === 'pending') {
    return <Redirect href="/autoridad/historial" />;
  }

  const expired = incident.review === 'expired';
  const steps: InfoRow[] = [
    { text: '1 · Detectada por el dispositivo local', style: 'step' },
    { text: '2 · Alerta enviada a la app', style: 'step' },
  ];
  if (incident.review === 'expired') {
    steps.push({ text: '3 · Plazo de revisión finalizado', style: 'step' });
  } else {
    steps.push(
      { text: '3 · Evidencia revisada por una persona', style: 'step' },
      { text: decisionSteps[incident.review], style: 'stepDone' },
    );
  }

  return (
    <ScreenLayout
      actions={
        <Button
          label="Ver evidencia"
          variant="secondary"
          onPress={() =>
            router.push({
              pathname: '/autoridad/historial/[incidenciaId]/evidencia',
              params: { incidenciaId: incident.id },
            })
          }
        />
      }
    >
      <SectionHeader
        context="AUTORIDAD · HISTORIAL"
        title="Estado de alerta"
        description={REVIEW_DESCRIPTION}
        onBack={() => router.back()}
      />
      <StatusPill label={reviewLabels[incident.review]} tone="resolved" />
      <Text accessibilityRole="header" style={styles.title}>
        {expired ? 'Plazo de revisión finalizado' : 'Revisión completada'}
      </Text>
      <Text style={styles.description}>{`${incident.place} · ${incident.time}`}</Text>
      <InfoList rows={steps} />
      {incident.observation && (
        <ContextPanel
          tone="light"
          eyebrow="TU ESPACIO SEGURO"
          title="Observación"
          description={incident.observation}
        />
      )}
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.signalHeading28, color: palette.midnight[900] },
  description: { ...typography.signalBody14Comfortable, color: palette.neutral[500] },
});
