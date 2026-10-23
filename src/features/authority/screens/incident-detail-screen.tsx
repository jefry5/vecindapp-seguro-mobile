import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import {
  Button,
  ContextPanel,
  EvidencePreview,
  InfoList,
  ScreenLayout,
  SectionHeader,
  StatusPill,
} from '@/shared/components';
import { palette, typography } from '@/shared/theme';

import {
  capitalize,
  priorityDetails,
  REVIEW_DESCRIPTION,
  reviewLabels,
  SIMULATED_SITE_NAME,
} from '../review-labels';
import { findSimulatedIncident } from '../simulation/review-data';

export function IncidentDetailScreen() {
  const router = useRouter();
  const { incidenciaId } = useLocalSearchParams<{ incidenciaId: string }>();
  const incident = findSimulatedIncident(incidenciaId);

  if (!incident || incident.review !== 'pending') {
    return <Redirect href="/autoridad/incidencias" />;
  }

  const openEvidence = () =>
    router.push({
      pathname: '/autoridad/incidencias/[incidenciaId]/evidencia',
      params: { incidenciaId: incident.id },
    });

  return (
    <ScreenLayout actions={<Button label="Ver evidencia" onPress={openEvidence} />}>
      <SectionHeader
        context="AUTORIDAD · INCIDENCIAS"
        title="Detalle de alerta"
        description={REVIEW_DESCRIPTION}
        onBack={() => router.back()}
      />
      <StatusPill label={reviewLabels.pending} tone="pending" />
      <Text accessibilityRole="header" style={styles.title}>
        {incident.title}
      </Text>
      <Text style={styles.description}>Se detectaron señales que necesitan revisión humana.</Text>
      <InfoList
        rows={[
          { text: `${SIMULATED_SITE_NAME} · ${incident.place}`, style: 'heading' },
          {
            text: `${capitalize(incident.time)} · duración del clip: ${incident.clipSeconds} s`,
            style: 'meta',
          },
          {
            text: priorityDetails[incident.priority],
            style: incident.priority === 'high' ? 'priorityHigh' : 'priorityMedium',
          },
        ]}
      />
      <EvidencePreview
        title="Ver clip de evidencia"
        clipSeconds={incident.clipSeconds}
        onPress={openEvidence}
      />
      <ContextPanel
        tone="light"
        eyebrow="TU ESPACIO SEGURO"
        title="Aún no es un incidente confirmado"
        description="Examina el clip y el contexto antes de decidir."
      />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.signalHeading28, color: palette.midnight[900] },
  description: { ...typography.signalBody14Comfortable, color: palette.neutral[500] },
});
