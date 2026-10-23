import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { Button, EvidencePreview, ScreenLayout, SectionHeader } from '@/shared/components';
import { palette, typography } from '@/shared/theme';

import { SignalsPanel } from '../components/signals-panel';
import { SlideToConfirm } from '../components/slide-to-confirm';
import { REVIEW_DESCRIPTION } from '../review-labels';
import { findSimulatedIncident } from '../simulation/review-data';

export function IncidentEvidenceScreen() {
  const router = useRouter();
  const { incidenciaId } = useLocalSearchParams<{ incidenciaId: string }>();
  const incident = findSimulatedIncident(incidenciaId);

  if (!incident) {
    return <Redirect href="/autoridad/incidencias" />;
  }

  if (incident.review !== 'pending') {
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
        <EvidencePreview title="Clip de evidencia" clipSeconds={incident.clipSeconds} />
        <SignalsPanel signals={incident.signals} />
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout
      actions={
        <>
          <SlideToConfirm label="Desliza para confirmar" />
          {/* Descartar registra una decisión: se conecta con el contrato de API. */}
          <Button label="Descartar alerta" variant="secondary" disabled />
          <Text style={styles.hint}>Revisa el clip y desliza para confirmar.</Text>
        </>
      }
    >
      <SectionHeader
        context="AUTORIDAD · INCIDENCIAS"
        title="Evidencia"
        description={REVIEW_DESCRIPTION}
        onBack={() => router.back()}
      />
      <EvidencePreview title="Clip de evidencia" clipSeconds={incident.clipSeconds} />
      <SignalsPanel signals={incident.signals} />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  hint: { ...typography.caption12, color: palette.neutral[500] },
});
