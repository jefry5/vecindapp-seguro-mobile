import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';

import { Button, SectionHeader } from '@/shared/components';

import { BusinessScreen } from '../components/business-screen';
import { ContextPanel } from '../components/context-panel';
import { EvidencePreview } from '../components/evidence-preview';
import { findSimulatedAlert } from '../simulation/monitoring-data';

export function EvidenceScreen() {
  const router = useRouter();
  const { alertaId } = useLocalSearchParams<{ alertaId: string }>();
  const alert = findSimulatedAlert(alertaId);

  if (!alert) {
    return <Redirect href="/alertas" />;
  }

  const archived = alert.review !== 'pending';

  return (
    <BusinessScreen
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
        description={`Clip breve asociado al evento · ${alert.place}`}
        onBack={() => router.back()}
      />
      <EvidencePreview title="Clip de evidencia" clipSeconds={alert.clipSeconds} />
      <ContextPanel
        tone="light"
        eyebrow="TU ESPACIO SEGURO"
        title="Señales detectadas"
        description={alert.signals}
      />
    </BusinessScreen>
  );
}
