import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { Button, SectionHeader } from '@/shared/components';
import { palette, typography } from '@/shared/theme';

import { capitalize, priorityNames, reviewLabels } from '../alert-labels';
import { BusinessScreen } from '../components/business-screen';
import { ContextPanel } from '../components/context-panel';
import { EvidencePreview } from '../components/evidence-preview';
import { InfoList, type InfoRow } from '../components/info-list';
import { StatusPill } from '../components/status-pill';
import { useSimulatedBusinessName } from '../simulation/business-session';
import { findSimulatedAlert, type SimulatedAlert } from '../simulation/monitoring-data';

type AlertViewProps = { alert: SimulatedAlert; onOpenEvidence: () => void };

export function AlertDetailScreen() {
  const router = useRouter();
  const { alertaId } = useLocalSearchParams<{ alertaId: string }>();
  const alert = findSimulatedAlert(alertaId);

  if (!alert) {
    return <Redirect href="/alertas" />;
  }

  const openEvidence = () =>
    router.push({ pathname: '/alertas/[alertaId]/evidencia', params: { alertaId: alert.id } });

  return alert.review === 'pending' ? (
    <PendingAlert alert={alert} onOpenEvidence={openEvidence} />
  ) : (
    <ReviewedAlert alert={alert} onOpenEvidence={openEvidence} />
  );
}

function PendingAlert({ alert, onOpenEvidence }: AlertViewProps) {
  const router = useRouter();
  const businessName = useSimulatedBusinessName();

  return (
    <BusinessScreen actions={<Button label="Ver evidencia" onPress={onOpenEvidence} />}>
      <SectionHeader
        context="NEGOCIO · ALERTAS"
        title="Detalle de alerta"
        description={`${businessName} · tu espacio seguro`}
        onBack={() => router.back()}
      />
      <StatusPill label={reviewLabels.pending} tone="pending" />
      <Text accessibilityRole="header" style={styles.title}>
        {alert.title}
      </Text>
      <Text style={styles.description}>
        Se detectaron señales de riesgo. La autoridad verificará la incidencia.
      </Text>
      <InfoList
        rows={[
          { text: `${businessName} · ${alert.place}`, style: 'heading' },
          {
            text: `${capitalize(alert.time)} · duración del clip: ${alert.clipSeconds} s`,
            style: 'meta',
          },
          {
            text: `Prioridad ${priorityNames[alert.priority]} · ${reviewLabels.pending}`,
            style: alert.priority === 'high' ? 'priorityHigh' : 'priorityMedium',
          },
        ]}
      />
      <EvidencePreview
        title="Ver clip de evidencia"
        clipSeconds={alert.clipSeconds}
        onPress={onOpenEvidence}
      />
      <ContextPanel
        tone="light"
        eyebrow="TU ESPACIO SEGURO"
        title="Aún no es un incidente confirmado"
        description="Consulta los detalles y el clip de tu negocio. Solo la autoridad puede confirmar o descartar."
      />
    </BusinessScreen>
  );
}

const reviewedSteps = {
  confirmed: '4 · Confirmada por la autoridad',
  dismissed: '4 · Descartada por la autoridad',
} as const;

function ReviewedAlert({ alert, onOpenEvidence }: AlertViewProps) {
  const router = useRouter();
  const businessName = useSimulatedBusinessName();
  const expired = alert.review === 'expired';
  const steps: InfoRow[] = [
    { text: '1 · Detectada por el dispositivo local', style: 'step' },
    { text: '2 · Alerta enviada a la app', style: 'step' },
  ];
  if (alert.review === 'confirmed' || alert.review === 'dismissed') {
    steps.push(
      { text: '3 · Evidencia revisada por la autoridad', style: 'step' },
      { text: reviewedSteps[alert.review], style: 'stepDone' },
    );
  } else {
    steps.push({ text: '3 · Plazo de revisión finalizado', style: 'step' });
  }

  return (
    <BusinessScreen
      actions={<Button label="Ver evidencia" variant="secondary" onPress={onOpenEvidence} />}
    >
      <SectionHeader
        context="NEGOCIO · ALERTAS"
        title="Estado de alerta"
        description={`${businessName} · tu espacio seguro`}
        onBack={() => router.back()}
      />
      <StatusPill label={reviewLabels[alert.review]} tone="resolved" />
      <Text accessibilityRole="header" style={styles.title}>
        {expired ? 'Plazo de revisión finalizado' : 'Verificación de la autoridad'}
      </Text>
      <Text style={styles.description}>{`${alert.place} · ${alert.time}`}</Text>
      <InfoList rows={steps} />
      {alert.observation && (
        <ContextPanel
          tone="light"
          eyebrow="TU ESPACIO SEGURO"
          title="Observación de la autoridad"
          description={alert.observation}
        />
      )}
    </BusinessScreen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.signalHeading28, color: palette.midnight[900] },
  description: { ...typography.signalBody14Comfortable, color: palette.neutral[500] },
});
